// Minimal BLAKE3 (single-threaded, portable) — hashes stdin, prints 64 hex chars.
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>

static const uint32_t IV[8] = {0x6A09E667, 0xBB67AE85, 0x3C6EF372, 0xA54FF53A,
                               0x510E527F, 0x9B05688C, 0x1F83D9AB, 0x5BE0CD19};
static const uint8_t PERM[16] = {2, 6, 3, 10, 7, 0, 4, 13, 1, 11, 12, 5, 9, 14, 15, 8};
enum { CHUNK_START = 1, CHUNK_END = 2, PARENT = 4, ROOT = 8 };

static uint32_t rotr(uint32_t x, int n) { return (x >> n) | (x << (32 - n)); }
static void g(uint32_t *s, int a, int b, int c, int d, uint32_t x, uint32_t y) {
  s[a] = s[a] + s[b] + x; s[d] = rotr(s[d] ^ s[a], 16);
  s[c] = s[c] + s[d];     s[b] = rotr(s[b] ^ s[c], 12);
  s[a] = s[a] + s[b] + y; s[d] = rotr(s[d] ^ s[a], 8);
  s[c] = s[c] + s[d];     s[b] = rotr(s[b] ^ s[c], 7);
}
static void compress(const uint32_t cv[8], const uint32_t blk[16], uint64_t ctr,
                     uint32_t blen, uint32_t flags, uint32_t out[16]) {
  uint32_t s[16] = {cv[0], cv[1], cv[2], cv[3], cv[4], cv[5], cv[6], cv[7],
                    IV[0], IV[1], IV[2], IV[3], (uint32_t)ctr, (uint32_t)(ctr >> 32), blen, flags};
  uint32_t m[16]; memcpy(m, blk, 64);
  for (int r = 0; r < 7; r++) {
    g(s, 0, 4, 8, 12, m[0], m[1]);  g(s, 1, 5, 9, 13, m[2], m[3]);
    g(s, 2, 6, 10, 14, m[4], m[5]); g(s, 3, 7, 11, 15, m[6], m[7]);
    g(s, 0, 5, 10, 15, m[8], m[9]); g(s, 1, 6, 11, 12, m[10], m[11]);
    g(s, 2, 7, 8, 13, m[12], m[13]); g(s, 3, 4, 9, 14, m[14], m[15]);
    if (r < 6) { uint32_t t[16]; for (int i = 0; i < 16; i++) t[i] = m[PERM[i]]; memcpy(m, t, 64); }
  }
  for (int i = 0; i < 8; i++) { out[i] = s[i] ^ s[i + 8]; out[i + 8] = s[i + 8] ^ cv[i]; }
}
static void load_block(const uint8_t *p, size_t n, uint32_t blk[16]) {
  uint8_t b[64] = {0}; memcpy(b, p, n);
  for (int i = 0; i < 16; i++) blk[i] = b[4*i] | b[4*i+1] << 8 | b[4*i+2] << 16 | (uint32_t)b[4*i+3] << 24;
}
// chunk -> chaining value (or root output if is_root)
static void chunk_cv(const uint8_t *p, size_t n, uint64_t ctr, int is_root, uint32_t cv[8]) {
  uint32_t h[8]; memcpy(h, IV, 32);
  size_t nblocks = n == 0 ? 1 : (n + 63) / 64;
  for (size_t i = 0; i < nblocks; i++) {
    size_t off = i * 64, bl = n - off > 64 ? 64 : n - off;
    uint32_t blk[16], out[16]; load_block(p + off, bl, blk);
    uint32_t f = 0; if (i == 0) f |= CHUNK_START; if (i == nblocks - 1) { f |= CHUNK_END; if (is_root) f |= ROOT; }
    compress(h, blk, ctr, (uint32_t)bl, f, out); memcpy(h, out, 32);
  }
  memcpy(cv, h, 32);
}
static void parent_cv(const uint32_t l[8], const uint32_t r[8], int is_root, uint32_t cv[8]) {
  uint32_t blk[16], out[16]; memcpy(blk, l, 32); memcpy(blk + 8, r, 32);
  compress(IV, blk, 0, 64, PARENT | (is_root ? ROOT : 0), out); memcpy(cv, out, 32);
}
int main(void) {
  size_t cap = 1 << 20, n = 0; uint8_t *buf = malloc(cap); size_t r;
  while ((r = fread(buf + n, 1, cap - n, stdin)) > 0) { n += r; if (n == cap) { cap *= 2; buf = realloc(buf, cap); } }
  size_t nchunks = n == 0 ? 1 : (n + 1023) / 1024;
  uint32_t cv[8];
  if (nchunks == 1) { chunk_cv(buf, n, 0, 1, cv); }
  else {
    // stack-based tree merge per spec
    uint32_t (*stack)[8] = malloc(64 * 32); int sl = 0;
    for (size_t c = 0; c < nchunks; c++) {
      size_t off = c * 1024, len = n - off > 1024 ? 1024 : n - off;
      uint32_t ccv[8]; chunk_cv(buf + off, len, c, 0, ccv);
      if (c == nchunks - 1) {
        // final: merge everything right-to-left, root on last
        memcpy(cv, ccv, 32);
        while (sl > 0) { sl--; parent_cv(stack[sl], cv, sl == 0, cv); }
      } else {
        uint64_t total = c + 1;
        memcpy(stack[sl++], ccv, 32);
        while ((total & 1) == 0) { sl--; uint32_t t[8]; parent_cv(stack[sl - 1], stack[sl], 0, t); memcpy(stack[sl - 1], t, 32); total >>= 1; }
      }
    }
  }
  for (int i = 0; i < 8; i++) for (int j = 0; j < 4; j++) printf("%02x", (cv[i] >> (8 * j)) & 0xff);
  printf("\n"); return 0;
}
