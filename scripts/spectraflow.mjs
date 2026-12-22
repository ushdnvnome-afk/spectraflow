var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// node_modules/jpeg-js/lib/encoder.js
var require_encoder = __commonJS({
  "node_modules/jpeg-js/lib/encoder.js"(exports, module) {
    var btoa2 = btoa2 || function(buf) {
      return Buffer.from(buf).toString("base64");
    };
    function JPEGEncoder(quality) {
      var self = this;
      var fround = Math.round;
      var ffloor = Math.floor;
      var YTable = new Array(64);
      var UVTable = new Array(64);
      var fdtbl_Y = new Array(64);
      var fdtbl_UV = new Array(64);
      var YDC_HT;
      var UVDC_HT;
      var YAC_HT;
      var UVAC_HT;
      var bitcode = new Array(65535);
      var category = new Array(65535);
      var outputfDCTQuant = new Array(64);
      var DU = new Array(64);
      var byteout = [];
      var bytenew = 0;
      var bytepos = 7;
      var YDU = new Array(64);
      var UDU = new Array(64);
      var VDU = new Array(64);
      var clt = new Array(256);
      var RGB_YUV_TABLE = new Array(2048);
      var currentQuality;
      var ZigZag = [
        0,
        1,
        5,
        6,
        14,
        15,
        27,
        28,
        2,
        4,
        7,
        13,
        16,
        26,
        29,
        42,
        3,
        8,
        12,
        17,
        25,
        30,
        41,
        43,
        9,
        11,
        18,
        24,
        31,
        40,
        44,
        53,
        10,
        19,
        23,
        32,
        39,
        45,
        52,
        54,
        20,
        22,
        33,
        38,
        46,
        51,
        55,
        60,
        21,
        34,
        37,
        47,
        50,
        56,
        59,
        61,
        35,
        36,
        48,
        49,
        57,
        58,
        62,
        63
      ];
      var std_dc_luminance_nrcodes = [0, 0, 1, 5, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0];
      var std_dc_luminance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      var std_ac_luminance_nrcodes = [0, 0, 2, 1, 3, 3, 2, 4, 3, 5, 5, 4, 4, 0, 0, 1, 125];
      var std_ac_luminance_values = [
        1,
        2,
        3,
        0,
        4,
        17,
        5,
        18,
        33,
        49,
        65,
        6,
        19,
        81,
        97,
        7,
        34,
        113,
        20,
        50,
        129,
        145,
        161,
        8,
        35,
        66,
        177,
        193,
        21,
        82,
        209,
        240,
        36,
        51,
        98,
        114,
        130,
        9,
        10,
        22,
        23,
        24,
        25,
        26,
        37,
        38,
        39,
        40,
        41,
        42,
        52,
        53,
        54,
        55,
        56,
        57,
        58,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        83,
        84,
        85,
        86,
        87,
        88,
        89,
        90,
        99,
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        115,
        116,
        117,
        118,
        119,
        120,
        121,
        122,
        131,
        132,
        133,
        134,
        135,
        136,
        137,
        138,
        146,
        147,
        148,
        149,
        150,
        151,
        152,
        153,
        154,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        178,
        179,
        180,
        181,
        182,
        183,
        184,
        185,
        186,
        194,
        195,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        210,
        211,
        212,
        213,
        214,
        215,
        216,
        217,
        218,
        225,
        226,
        227,
        228,
        229,
        230,
        231,
        232,
        233,
        234,
        241,
        242,
        243,
        244,
        245,
        246,
        247,
        248,
        249,
        250
      ];
      var std_dc_chrominance_nrcodes = [0, 0, 3, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
      var std_dc_chrominance_values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
      var std_ac_chrominance_nrcodes = [0, 0, 2, 1, 2, 4, 4, 3, 4, 7, 5, 4, 4, 0, 1, 2, 119];
      var std_ac_chrominance_values = [
        0,
        1,
        2,
        3,
        17,
        4,
        5,
        33,
        49,
        6,
        18,
        65,
        81,
        7,
        97,
        113,
        19,
        34,
        50,
        129,
        8,
        20,
        66,
        145,
        161,
        177,
        193,
        9,
        35,
        51,
        82,
        240,
        21,
        98,
        114,
        209,
        10,
        22,
        36,
        52,
        225,
        37,
        241,
        23,
        24,
        25,
        26,
        38,
        39,
        40,
        41,
        42,
        53,
        54,
        55,
        56,
        57,
        58,
        67,
        68,
        69,
        70,
        71,
        72,
        73,
        74,
        83,
        84,
        85,
        86,
        87,
        88,
        89,
        90,
        99,
        100,
        101,
        102,
        103,
        104,
        105,
        106,
        115,
        116,
        117,
        118,
        119,
        120,
        121,
        122,
        130,
        131,
        132,
        133,
        134,
        135,
        136,
        137,
        138,
        146,
        147,
        148,
        149,
        150,
        151,
        152,
        153,
        154,
        162,
        163,
        164,
        165,
        166,
        167,
        168,
        169,
        170,
        178,
        179,
        180,
        181,
        182,
        183,
        184,
        185,
        186,
        194,
        195,
        196,
        197,
        198,
        199,
        200,
        201,
        202,
        210,
        211,
        212,
        213,
        214,
        215,
        216,
        217,
        218,
        226,
        227,
        228,
        229,
        230,
        231,
        232,
        233,
        234,
        242,
        243,
        244,
        245,
        246,
        247,
        248,
        249,
        250
      ];
      function initQuantTables(sf) {
        var YQT = [
          16,
          11,
          10,
          16,
          24,
          40,
          51,
          61,
          12,
          12,
          14,
          19,
          26,
          58,
          60,
          55,
          14,
          13,
          16,
          24,
          40,
          57,
          69,
          56,
          14,
          17,
          22,
          29,
          51,
          87,
          80,
          62,
          18,
          22,
          37,
          56,
          68,
          109,
          103,
          77,
          24,
          35,
          55,
          64,
          81,
          104,
          113,
          92,
          49,
          64,
          78,
          87,
          103,
          121,
          120,
          101,
          72,
          92,
          95,
          98,
          112,
          100,
          103,
          99
        ];
        for (var i = 0; i < 64; i++) {
          var t = ffloor((YQT[i] * sf + 50) / 100);
          if (t < 1) {
            t = 1;
          } else if (t > 255) {
            t = 255;
          }
          YTable[ZigZag[i]] = t;
        }
        var UVQT = [
          17,
          18,
          24,
          47,
          99,
          99,
          99,
          99,
          18,
          21,
          26,
          66,
          99,
          99,
          99,
          99,
          24,
          26,
          56,
          99,
          99,
          99,
          99,
          99,
          47,
          66,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99,
          99
        ];
        for (var j = 0; j < 64; j++) {
          var u = ffloor((UVQT[j] * sf + 50) / 100);
          if (u < 1) {
            u = 1;
          } else if (u > 255) {
            u = 255;
          }
          UVTable[ZigZag[j]] = u;
        }
        var aasf = [
          1,
          1.387039845,
          1.306562965,
          1.175875602,
          1,
          0.785694958,
          0.5411961,
          0.275899379
        ];
        var k = 0;
        for (var row = 0; row < 8; row++) {
          for (var col = 0; col < 8; col++) {
            fdtbl_Y[k] = 1 / (YTable[ZigZag[k]] * aasf[row] * aasf[col] * 8);
            fdtbl_UV[k] = 1 / (UVTable[ZigZag[k]] * aasf[row] * aasf[col] * 8);
            k++;
          }
        }
      }
      function computeHuffmanTbl(nrcodes, std_table) {
        var codevalue = 0;
        var pos_in_table = 0;
        var HT = new Array();
        for (var k = 1; k <= 16; k++) {
          for (var j = 1; j <= nrcodes[k]; j++) {
            HT[std_table[pos_in_table]] = [];
            HT[std_table[pos_in_table]][0] = codevalue;
            HT[std_table[pos_in_table]][1] = k;
            pos_in_table++;
            codevalue++;
          }
          codevalue *= 2;
        }
        return HT;
      }
      function initHuffmanTbl() {
        YDC_HT = computeHuffmanTbl(std_dc_luminance_nrcodes, std_dc_luminance_values);
        UVDC_HT = computeHuffmanTbl(std_dc_chrominance_nrcodes, std_dc_chrominance_values);
        YAC_HT = computeHuffmanTbl(std_ac_luminance_nrcodes, std_ac_luminance_values);
        UVAC_HT = computeHuffmanTbl(std_ac_chrominance_nrcodes, std_ac_chrominance_values);
      }
      function initCategoryNumber() {
        var nrlower = 1;
        var nrupper = 2;
        for (var cat = 1; cat <= 15; cat++) {
          for (var nr = nrlower; nr < nrupper; nr++) {
            category[32767 + nr] = cat;
            bitcode[32767 + nr] = [];
            bitcode[32767 + nr][1] = cat;
            bitcode[32767 + nr][0] = nr;
          }
          for (var nrneg = -(nrupper - 1); nrneg <= -nrlower; nrneg++) {
            category[32767 + nrneg] = cat;
            bitcode[32767 + nrneg] = [];
            bitcode[32767 + nrneg][1] = cat;
            bitcode[32767 + nrneg][0] = nrupper - 1 + nrneg;
          }
          nrlower <<= 1;
          nrupper <<= 1;
        }
      }
      function initRGBYUVTable() {
        for (var i = 0; i < 256; i++) {
          RGB_YUV_TABLE[i] = 19595 * i;
          RGB_YUV_TABLE[i + 256 >> 0] = 38470 * i;
          RGB_YUV_TABLE[i + 512 >> 0] = 7471 * i + 32768;
          RGB_YUV_TABLE[i + 768 >> 0] = -11059 * i;
          RGB_YUV_TABLE[i + 1024 >> 0] = -21709 * i;
          RGB_YUV_TABLE[i + 1280 >> 0] = 32768 * i + 8421375;
          RGB_YUV_TABLE[i + 1536 >> 0] = -27439 * i;
          RGB_YUV_TABLE[i + 1792 >> 0] = -5329 * i;
        }
      }
      function writeBits(bs) {
        var value = bs[0];
        var posval = bs[1] - 1;
        while (posval >= 0) {
          if (value & 1 << posval) {
            bytenew |= 1 << bytepos;
          }
          posval--;
          bytepos--;
          if (bytepos < 0) {
            if (bytenew == 255) {
              writeByte(255);
              writeByte(0);
            } else {
              writeByte(bytenew);
            }
            bytepos = 7;
            bytenew = 0;
          }
        }
      }
      function writeByte(value) {
        byteout.push(value);
      }
      function writeWord(value) {
        writeByte(value >> 8 & 255);
        writeByte(value & 255);
      }
      function fDCTQuant(data, fdtbl) {
        var d0, d1, d2, d3, d4, d5, d6, d7;
        var dataOff = 0;
        var i;
        var I8 = 8;
        var I64 = 64;
        for (i = 0; i < I8; ++i) {
          d0 = data[dataOff];
          d1 = data[dataOff + 1];
          d2 = data[dataOff + 2];
          d3 = data[dataOff + 3];
          d4 = data[dataOff + 4];
          d5 = data[dataOff + 5];
          d6 = data[dataOff + 6];
          d7 = data[dataOff + 7];
          var tmp0 = d0 + d7;
          var tmp7 = d0 - d7;
          var tmp1 = d1 + d6;
          var tmp6 = d1 - d6;
          var tmp2 = d2 + d5;
          var tmp5 = d2 - d5;
          var tmp3 = d3 + d4;
          var tmp4 = d3 - d4;
          var tmp10 = tmp0 + tmp3;
          var tmp13 = tmp0 - tmp3;
          var tmp11 = tmp1 + tmp2;
          var tmp12 = tmp1 - tmp2;
          data[dataOff] = tmp10 + tmp11;
          data[dataOff + 4] = tmp10 - tmp11;
          var z1 = (tmp12 + tmp13) * 0.707106781;
          data[dataOff + 2] = tmp13 + z1;
          data[dataOff + 6] = tmp13 - z1;
          tmp10 = tmp4 + tmp5;
          tmp11 = tmp5 + tmp6;
          tmp12 = tmp6 + tmp7;
          var z5 = (tmp10 - tmp12) * 0.382683433;
          var z2 = 0.5411961 * tmp10 + z5;
          var z4 = 1.306562965 * tmp12 + z5;
          var z3 = tmp11 * 0.707106781;
          var z11 = tmp7 + z3;
          var z13 = tmp7 - z3;
          data[dataOff + 5] = z13 + z2;
          data[dataOff + 3] = z13 - z2;
          data[dataOff + 1] = z11 + z4;
          data[dataOff + 7] = z11 - z4;
          dataOff += 8;
        }
        dataOff = 0;
        for (i = 0; i < I8; ++i) {
          d0 = data[dataOff];
          d1 = data[dataOff + 8];
          d2 = data[dataOff + 16];
          d3 = data[dataOff + 24];
          d4 = data[dataOff + 32];
          d5 = data[dataOff + 40];
          d6 = data[dataOff + 48];
          d7 = data[dataOff + 56];
          var tmp0p2 = d0 + d7;
          var tmp7p2 = d0 - d7;
          var tmp1p2 = d1 + d6;
          var tmp6p2 = d1 - d6;
          var tmp2p2 = d2 + d5;
          var tmp5p2 = d2 - d5;
          var tmp3p2 = d3 + d4;
          var tmp4p2 = d3 - d4;
          var tmp10p2 = tmp0p2 + tmp3p2;
          var tmp13p2 = tmp0p2 - tmp3p2;
          var tmp11p2 = tmp1p2 + tmp2p2;
          var tmp12p2 = tmp1p2 - tmp2p2;
          data[dataOff] = tmp10p2 + tmp11p2;
          data[dataOff + 32] = tmp10p2 - tmp11p2;
          var z1p2 = (tmp12p2 + tmp13p2) * 0.707106781;
          data[dataOff + 16] = tmp13p2 + z1p2;
          data[dataOff + 48] = tmp13p2 - z1p2;
          tmp10p2 = tmp4p2 + tmp5p2;
          tmp11p2 = tmp5p2 + tmp6p2;
          tmp12p2 = tmp6p2 + tmp7p2;
          var z5p2 = (tmp10p2 - tmp12p2) * 0.382683433;
          var z2p2 = 0.5411961 * tmp10p2 + z5p2;
          var z4p2 = 1.306562965 * tmp12p2 + z5p2;
          var z3p2 = tmp11p2 * 0.707106781;
          var z11p2 = tmp7p2 + z3p2;
          var z13p2 = tmp7p2 - z3p2;
          data[dataOff + 40] = z13p2 + z2p2;
          data[dataOff + 24] = z13p2 - z2p2;
          data[dataOff + 8] = z11p2 + z4p2;
          data[dataOff + 56] = z11p2 - z4p2;
          dataOff++;
        }
        var fDCTQuant2;
        for (i = 0; i < I64; ++i) {
          fDCTQuant2 = data[i] * fdtbl[i];
          outputfDCTQuant[i] = fDCTQuant2 > 0 ? fDCTQuant2 + 0.5 | 0 : fDCTQuant2 - 0.5 | 0;
        }
        return outputfDCTQuant;
      }
      function writeAPP0() {
        writeWord(65504);
        writeWord(16);
        writeByte(74);
        writeByte(70);
        writeByte(73);
        writeByte(70);
        writeByte(0);
        writeByte(1);
        writeByte(1);
        writeByte(0);
        writeWord(1);
        writeWord(1);
        writeByte(0);
        writeByte(0);
      }
      function writeAPP1(exifBuffer) {
        if (!exifBuffer) return;
        writeWord(65505);
        if (exifBuffer[0] === 69 && exifBuffer[1] === 120 && exifBuffer[2] === 105 && exifBuffer[3] === 102) {
          writeWord(exifBuffer.length + 2);
        } else {
          writeWord(exifBuffer.length + 5 + 2);
          writeByte(69);
          writeByte(120);
          writeByte(105);
          writeByte(102);
          writeByte(0);
        }
        for (var i = 0; i < exifBuffer.length; i++) {
          writeByte(exifBuffer[i]);
        }
      }
      function writeSOF0(width, height) {
        writeWord(65472);
        writeWord(17);
        writeByte(8);
        writeWord(height);
        writeWord(width);
        writeByte(3);
        writeByte(1);
        writeByte(17);
        writeByte(0);
        writeByte(2);
        writeByte(17);
        writeByte(1);
        writeByte(3);
        writeByte(17);
        writeByte(1);
      }
      function writeDQT() {
        writeWord(65499);
        writeWord(132);
        writeByte(0);
        for (var i = 0; i < 64; i++) {
          writeByte(YTable[i]);
        }
        writeByte(1);
        for (var j = 0; j < 64; j++) {
          writeByte(UVTable[j]);
        }
      }
      function writeDHT() {
        writeWord(65476);
        writeWord(418);
        writeByte(0);
        for (var i = 0; i < 16; i++) {
          writeByte(std_dc_luminance_nrcodes[i + 1]);
        }
        for (var j = 0; j <= 11; j++) {
          writeByte(std_dc_luminance_values[j]);
        }
        writeByte(16);
        for (var k = 0; k < 16; k++) {
          writeByte(std_ac_luminance_nrcodes[k + 1]);
        }
        for (var l = 0; l <= 161; l++) {
          writeByte(std_ac_luminance_values[l]);
        }
        writeByte(1);
        for (var m = 0; m < 16; m++) {
          writeByte(std_dc_chrominance_nrcodes[m + 1]);
        }
        for (var n = 0; n <= 11; n++) {
          writeByte(std_dc_chrominance_values[n]);
        }
        writeByte(17);
        for (var o = 0; o < 16; o++) {
          writeByte(std_ac_chrominance_nrcodes[o + 1]);
        }
        for (var p = 0; p <= 161; p++) {
          writeByte(std_ac_chrominance_values[p]);
        }
      }
      function writeCOM(comments) {
        if (typeof comments === "undefined" || comments.constructor !== Array) return;
        comments.forEach((e) => {
          if (typeof e !== "string") return;
          writeWord(65534);
          var l = e.length;
          writeWord(l + 2);
          var i;
          for (i = 0; i < l; i++)
            writeByte(e.charCodeAt(i));
        });
      }
      function writeSOS() {
        writeWord(65498);
        writeWord(12);
        writeByte(3);
        writeByte(1);
        writeByte(0);
        writeByte(2);
        writeByte(17);
        writeByte(3);
        writeByte(17);
        writeByte(0);
        writeByte(63);
        writeByte(0);
      }
      function processDU(CDU, fdtbl, DC, HTDC, HTAC) {
        var EOB = HTAC[0];
        var M16zeroes = HTAC[240];
        var pos;
        var I16 = 16;
        var I63 = 63;
        var I64 = 64;
        var DU_DCT = fDCTQuant(CDU, fdtbl);
        for (var j = 0; j < I64; ++j) {
          DU[ZigZag[j]] = DU_DCT[j];
        }
        var Diff = DU[0] - DC;
        DC = DU[0];
        if (Diff == 0) {
          writeBits(HTDC[0]);
        } else {
          pos = 32767 + Diff;
          writeBits(HTDC[category[pos]]);
          writeBits(bitcode[pos]);
        }
        var end0pos = 63;
        for (; end0pos > 0 && DU[end0pos] == 0; end0pos--) {
        }
        ;
        if (end0pos == 0) {
          writeBits(EOB);
          return DC;
        }
        var i = 1;
        var lng;
        while (i <= end0pos) {
          var startpos = i;
          for (; DU[i] == 0 && i <= end0pos; ++i) {
          }
          var nrzeroes = i - startpos;
          if (nrzeroes >= I16) {
            lng = nrzeroes >> 4;
            for (var nrmarker = 1; nrmarker <= lng; ++nrmarker)
              writeBits(M16zeroes);
            nrzeroes = nrzeroes & 15;
          }
          pos = 32767 + DU[i];
          writeBits(HTAC[(nrzeroes << 4) + category[pos]]);
          writeBits(bitcode[pos]);
          i++;
        }
        if (end0pos != I63) {
          writeBits(EOB);
        }
        return DC;
      }
      function initCharLookupTable() {
        var sfcc = String.fromCharCode;
        for (var i = 0; i < 256; i++) {
          clt[i] = sfcc(i);
        }
      }
      this.encode = function(image, quality2) {
        var time_start = (/* @__PURE__ */ new Date()).getTime();
        if (quality2) setQuality(quality2);
        byteout = new Array();
        bytenew = 0;
        bytepos = 7;
        writeWord(65496);
        writeAPP0();
        writeCOM(image.comments);
        writeAPP1(image.exifBuffer);
        writeDQT();
        writeSOF0(image.width, image.height);
        writeDHT();
        writeSOS();
        var DCY = 0;
        var DCU = 0;
        var DCV = 0;
        bytenew = 0;
        bytepos = 7;
        this.encode.displayName = "_encode_";
        var imageData = image.data;
        var width = image.width;
        var height = image.height;
        var quadWidth = width * 4;
        var tripleWidth = width * 3;
        var x, y = 0;
        var r, g, b;
        var start, p, col, row, pos;
        while (y < height) {
          x = 0;
          while (x < quadWidth) {
            start = quadWidth * y + x;
            p = start;
            col = -1;
            row = 0;
            for (pos = 0; pos < 64; pos++) {
              row = pos >> 3;
              col = (pos & 7) * 4;
              p = start + row * quadWidth + col;
              if (y + row >= height) {
                p -= quadWidth * (y + 1 + row - height);
              }
              if (x + col >= quadWidth) {
                p -= x + col - quadWidth + 4;
              }
              r = imageData[p++];
              g = imageData[p++];
              b = imageData[p++];
              YDU[pos] = (RGB_YUV_TABLE[r] + RGB_YUV_TABLE[g + 256 >> 0] + RGB_YUV_TABLE[b + 512 >> 0] >> 16) - 128;
              UDU[pos] = (RGB_YUV_TABLE[r + 768 >> 0] + RGB_YUV_TABLE[g + 1024 >> 0] + RGB_YUV_TABLE[b + 1280 >> 0] >> 16) - 128;
              VDU[pos] = (RGB_YUV_TABLE[r + 1280 >> 0] + RGB_YUV_TABLE[g + 1536 >> 0] + RGB_YUV_TABLE[b + 1792 >> 0] >> 16) - 128;
            }
            DCY = processDU(YDU, fdtbl_Y, DCY, YDC_HT, YAC_HT);
            DCU = processDU(UDU, fdtbl_UV, DCU, UVDC_HT, UVAC_HT);
            DCV = processDU(VDU, fdtbl_UV, DCV, UVDC_HT, UVAC_HT);
            x += 32;
          }
          y += 8;
        }
        if (bytepos >= 0) {
          var fillbits = [];
          fillbits[1] = bytepos + 1;
          fillbits[0] = (1 << bytepos + 1) - 1;
          writeBits(fillbits);
        }
        writeWord(65497);
        if (typeof module === "undefined") return new Uint8Array(byteout);
        return Buffer.from(byteout);
        var jpegDataUri = "data:image/jpeg;base64," + btoa2(byteout.join(""));
        byteout = [];
        var duration = (/* @__PURE__ */ new Date()).getTime() - time_start;
        return jpegDataUri;
      };
      function setQuality(quality2) {
        if (quality2 <= 0) {
          quality2 = 1;
        }
        if (quality2 > 100) {
          quality2 = 100;
        }
        if (currentQuality == quality2) return;
        var sf = 0;
        if (quality2 < 50) {
          sf = Math.floor(5e3 / quality2);
        } else {
          sf = Math.floor(200 - quality2 * 2);
        }
        initQuantTables(sf);
        currentQuality = quality2;
      }
      function init() {
        var time_start = (/* @__PURE__ */ new Date()).getTime();
        if (!quality) quality = 50;
        initCharLookupTable();
        initHuffmanTbl();
        initCategoryNumber();
        initRGBYUVTable();
        setQuality(quality);
        var duration = (/* @__PURE__ */ new Date()).getTime() - time_start;
      }
      init();
    }
    if (typeof module !== "undefined") {
      module.exports = encode;
    } else if (typeof window !== "undefined") {
      window["jpeg-js"] = window["jpeg-js"] || {};
      window["jpeg-js"].encode = encode;
    }
    function encode(imgData, qu) {
      if (typeof qu === "undefined") qu = 50;
      var encoder = new JPEGEncoder(qu);
      var data = encoder.encode(imgData, qu);
      return {
        data,
        width: imgData.width,
        height: imgData.height
      };
    }
  }
});

// node_modules/jpeg-js/lib/decoder.js
var require_decoder = __commonJS({
  "node_modules/jpeg-js/lib/decoder.js"(exports, module) {
    var JpegImage = (function jpegImage() {
      "use strict";
      var dctZigZag = new Int32Array([
        0,
        1,
        8,
        16,
        9,
        2,
        3,
        10,
        17,
        24,
        32,
        25,
        18,
        11,
        4,
        5,
        12,
        19,
        26,
        33,
        40,
        48,
        41,
        34,
        27,
        20,
        13,
        6,
        7,
        14,
        21,
        28,
        35,
        42,
        49,
        56,
        57,
        50,
        43,
        36,
        29,
        22,
        15,
        23,
        30,
        37,
        44,
        51,
        58,
        59,
        52,
        45,
        38,
        31,
        39,
        46,
        53,
        60,
        61,
        54,
        47,
        55,
        62,
        63
      ]);
      var dctCos1 = 4017;
      var dctSin1 = 799;
      var dctCos3 = 3406;
      var dctSin3 = 2276;
      var dctCos6 = 1567;
      var dctSin6 = 3784;
      var dctSqrt2 = 5793;
      var dctSqrt1d2 = 2896;
      function constructor() {
      }
      function buildHuffmanTable(codeLengths, values) {
        var k = 0, code = [], i, j, length = 16;
        while (length > 0 && !codeLengths[length - 1])
          length--;
        code.push({ children: [], index: 0 });
        var p = code[0], q;
        for (i = 0; i < length; i++) {
          for (j = 0; j < codeLengths[i]; j++) {
            p = code.pop();
            p.children[p.index] = values[k];
            while (p.index > 0) {
              if (code.length === 0)
                throw new Error("Could not recreate Huffman Table");
              p = code.pop();
            }
            p.index++;
            code.push(p);
            while (code.length <= i) {
              code.push(q = { children: [], index: 0 });
              p.children[p.index] = q.children;
              p = q;
            }
            k++;
          }
          if (i + 1 < length) {
            code.push(q = { children: [], index: 0 });
            p.children[p.index] = q.children;
            p = q;
          }
        }
        return code[0].children;
      }
      function decodeScan(data, offset, frame, components, resetInterval, spectralStart, spectralEnd, successivePrev, successive, opts) {
        var precision = frame.precision;
        var samplesPerLine = frame.samplesPerLine;
        var scanLines = frame.scanLines;
        var mcusPerLine = frame.mcusPerLine;
        var progressive = frame.progressive;
        var maxH = frame.maxH, maxV = frame.maxV;
        var startOffset = offset, bitsData = 0, bitsCount = 0;
        function readBit() {
          if (bitsCount > 0) {
            bitsCount--;
            return bitsData >> bitsCount & 1;
          }
          bitsData = data[offset++];
          if (bitsData == 255) {
            var nextByte = data[offset++];
            if (nextByte) {
              throw new Error("unexpected marker: " + (bitsData << 8 | nextByte).toString(16));
            }
          }
          bitsCount = 7;
          return bitsData >>> 7;
        }
        function decodeHuffman(tree) {
          var node = tree, bit;
          while ((bit = readBit()) !== null) {
            node = node[bit];
            if (typeof node === "number")
              return node;
            if (typeof node !== "object")
              throw new Error("invalid huffman sequence");
          }
          return null;
        }
        function receive(length) {
          var n2 = 0;
          while (length > 0) {
            var bit = readBit();
            if (bit === null) return;
            n2 = n2 << 1 | bit;
            length--;
          }
          return n2;
        }
        function receiveAndExtend(length) {
          var n2 = receive(length);
          if (n2 >= 1 << length - 1)
            return n2;
          return n2 + (-1 << length) + 1;
        }
        function decodeBaseline(component2, zz) {
          var t = decodeHuffman(component2.huffmanTableDC);
          var diff = t === 0 ? 0 : receiveAndExtend(t);
          zz[0] = component2.pred += diff;
          var k2 = 1;
          while (k2 < 64) {
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15)
                break;
              k2 += 16;
              continue;
            }
            k2 += r;
            var z = dctZigZag[k2];
            zz[z] = receiveAndExtend(s);
            k2++;
          }
        }
        function decodeDCFirst(component2, zz) {
          var t = decodeHuffman(component2.huffmanTableDC);
          var diff = t === 0 ? 0 : receiveAndExtend(t) << successive;
          zz[0] = component2.pred += diff;
        }
        function decodeDCSuccessive(component2, zz) {
          zz[0] |= readBit() << successive;
        }
        var eobrun = 0;
        function decodeACFirst(component2, zz) {
          if (eobrun > 0) {
            eobrun--;
            return;
          }
          var k2 = spectralStart, e = spectralEnd;
          while (k2 <= e) {
            var rs = decodeHuffman(component2.huffmanTableAC);
            var s = rs & 15, r = rs >> 4;
            if (s === 0) {
              if (r < 15) {
                eobrun = receive(r) + (1 << r) - 1;
                break;
              }
              k2 += 16;
              continue;
            }
            k2 += r;
            var z = dctZigZag[k2];
            zz[z] = receiveAndExtend(s) * (1 << successive);
            k2++;
          }
        }
        var successiveACState = 0, successiveACNextValue;
        function decodeACSuccessive(component2, zz) {
          var k2 = spectralStart, e = spectralEnd, r = 0;
          while (k2 <= e) {
            var z = dctZigZag[k2];
            var direction = zz[z] < 0 ? -1 : 1;
            switch (successiveACState) {
              case 0:
                var rs = decodeHuffman(component2.huffmanTableAC);
                var s = rs & 15, r = rs >> 4;
                if (s === 0) {
                  if (r < 15) {
                    eobrun = receive(r) + (1 << r);
                    successiveACState = 4;
                  } else {
                    r = 16;
                    successiveACState = 1;
                  }
                } else {
                  if (s !== 1)
                    throw new Error("invalid ACn encoding");
                  successiveACNextValue = receiveAndExtend(s);
                  successiveACState = r ? 2 : 3;
                }
                continue;
              case 1:
              // skipping r zero items
              case 2:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                else {
                  r--;
                  if (r === 0)
                    successiveACState = successiveACState == 2 ? 3 : 0;
                }
                break;
              case 3:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                else {
                  zz[z] = successiveACNextValue << successive;
                  successiveACState = 0;
                }
                break;
              case 4:
                if (zz[z])
                  zz[z] += (readBit() << successive) * direction;
                break;
            }
            k2++;
          }
          if (successiveACState === 4) {
            eobrun--;
            if (eobrun === 0)
              successiveACState = 0;
          }
        }
        function decodeMcu(component2, decode2, mcu2, row, col) {
          var mcuRow = mcu2 / mcusPerLine | 0;
          var mcuCol = mcu2 % mcusPerLine;
          var blockRow = mcuRow * component2.v + row;
          var blockCol = mcuCol * component2.h + col;
          if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
            return;
          decode2(component2, component2.blocks[blockRow][blockCol]);
        }
        function decodeBlock(component2, decode2, mcu2) {
          var blockRow = mcu2 / component2.blocksPerLine | 0;
          var blockCol = mcu2 % component2.blocksPerLine;
          if (component2.blocks[blockRow] === void 0 && opts.tolerantDecoding)
            return;
          decode2(component2, component2.blocks[blockRow][blockCol]);
        }
        var componentsLength = components.length;
        var component, i, j, k, n;
        var decodeFn;
        if (progressive) {
          if (spectralStart === 0)
            decodeFn = successivePrev === 0 ? decodeDCFirst : decodeDCSuccessive;
          else
            decodeFn = successivePrev === 0 ? decodeACFirst : decodeACSuccessive;
        } else {
          decodeFn = decodeBaseline;
        }
        var mcu = 0, marker;
        var mcuExpected;
        if (componentsLength == 1) {
          mcuExpected = components[0].blocksPerLine * components[0].blocksPerColumn;
        } else {
          mcuExpected = mcusPerLine * frame.mcusPerColumn;
        }
        if (!resetInterval) resetInterval = mcuExpected;
        var h, v;
        while (mcu < mcuExpected) {
          for (i = 0; i < componentsLength; i++)
            components[i].pred = 0;
          eobrun = 0;
          if (componentsLength == 1) {
            component = components[0];
            for (n = 0; n < resetInterval; n++) {
              decodeBlock(component, decodeFn, mcu);
              mcu++;
            }
          } else {
            for (n = 0; n < resetInterval; n++) {
              for (i = 0; i < componentsLength; i++) {
                component = components[i];
                h = component.h;
                v = component.v;
                for (j = 0; j < v; j++) {
                  for (k = 0; k < h; k++) {
                    decodeMcu(component, decodeFn, mcu, j, k);
                  }
                }
              }
              mcu++;
              if (mcu === mcuExpected) break;
            }
          }
          if (mcu === mcuExpected) {
            do {
              if (data[offset] === 255) {
                if (data[offset + 1] !== 0) {
                  break;
                }
              }
              offset += 1;
            } while (offset < data.length - 2);
          }
          bitsCount = 0;
          marker = data[offset] << 8 | data[offset + 1];
          if (marker < 65280) {
            throw new Error("marker was not found");
          }
          if (marker >= 65488 && marker <= 65495) {
            offset += 2;
          } else
            break;
        }
        return offset - startOffset;
      }
      function buildComponentData(frame, component) {
        var lines = [];
        var blocksPerLine = component.blocksPerLine;
        var blocksPerColumn = component.blocksPerColumn;
        var samplesPerLine = blocksPerLine << 3;
        var R = new Int32Array(64), r = new Uint8Array(64);
        function quantizeAndInverse(zz, dataOut, dataIn) {
          var qt = component.quantizationTable;
          var v0, v1, v2, v3, v4, v5, v6, v7, t;
          var p = dataIn;
          var i2;
          for (i2 = 0; i2 < 64; i2++)
            p[i2] = zz[i2] * qt[i2];
          for (i2 = 0; i2 < 8; ++i2) {
            var row = 8 * i2;
            if (p[1 + row] == 0 && p[2 + row] == 0 && p[3 + row] == 0 && p[4 + row] == 0 && p[5 + row] == 0 && p[6 + row] == 0 && p[7 + row] == 0) {
              t = dctSqrt2 * p[0 + row] + 512 >> 10;
              p[0 + row] = t;
              p[1 + row] = t;
              p[2 + row] = t;
              p[3 + row] = t;
              p[4 + row] = t;
              p[5 + row] = t;
              p[6 + row] = t;
              p[7 + row] = t;
              continue;
            }
            v0 = dctSqrt2 * p[0 + row] + 128 >> 8;
            v1 = dctSqrt2 * p[4 + row] + 128 >> 8;
            v2 = p[2 + row];
            v3 = p[6 + row];
            v4 = dctSqrt1d2 * (p[1 + row] - p[7 + row]) + 128 >> 8;
            v7 = dctSqrt1d2 * (p[1 + row] + p[7 + row]) + 128 >> 8;
            v5 = p[3 + row] << 4;
            v6 = p[5 + row] << 4;
            t = v0 - v1 + 1 >> 1;
            v0 = v0 + v1 + 1 >> 1;
            v1 = t;
            t = v2 * dctSin6 + v3 * dctCos6 + 128 >> 8;
            v2 = v2 * dctCos6 - v3 * dctSin6 + 128 >> 8;
            v3 = t;
            t = v4 - v6 + 1 >> 1;
            v4 = v4 + v6 + 1 >> 1;
            v6 = t;
            t = v7 + v5 + 1 >> 1;
            v5 = v7 - v5 + 1 >> 1;
            v7 = t;
            t = v0 - v3 + 1 >> 1;
            v0 = v0 + v3 + 1 >> 1;
            v3 = t;
            t = v1 - v2 + 1 >> 1;
            v1 = v1 + v2 + 1 >> 1;
            v2 = t;
            t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
            v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
            v7 = t;
            t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
            v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
            v6 = t;
            p[0 + row] = v0 + v7;
            p[7 + row] = v0 - v7;
            p[1 + row] = v1 + v6;
            p[6 + row] = v1 - v6;
            p[2 + row] = v2 + v5;
            p[5 + row] = v2 - v5;
            p[3 + row] = v3 + v4;
            p[4 + row] = v3 - v4;
          }
          for (i2 = 0; i2 < 8; ++i2) {
            var col = i2;
            if (p[1 * 8 + col] == 0 && p[2 * 8 + col] == 0 && p[3 * 8 + col] == 0 && p[4 * 8 + col] == 0 && p[5 * 8 + col] == 0 && p[6 * 8 + col] == 0 && p[7 * 8 + col] == 0) {
              t = dctSqrt2 * dataIn[i2 + 0] + 8192 >> 14;
              p[0 * 8 + col] = t;
              p[1 * 8 + col] = t;
              p[2 * 8 + col] = t;
              p[3 * 8 + col] = t;
              p[4 * 8 + col] = t;
              p[5 * 8 + col] = t;
              p[6 * 8 + col] = t;
              p[7 * 8 + col] = t;
              continue;
            }
            v0 = dctSqrt2 * p[0 * 8 + col] + 2048 >> 12;
            v1 = dctSqrt2 * p[4 * 8 + col] + 2048 >> 12;
            v2 = p[2 * 8 + col];
            v3 = p[6 * 8 + col];
            v4 = dctSqrt1d2 * (p[1 * 8 + col] - p[7 * 8 + col]) + 2048 >> 12;
            v7 = dctSqrt1d2 * (p[1 * 8 + col] + p[7 * 8 + col]) + 2048 >> 12;
            v5 = p[3 * 8 + col];
            v6 = p[5 * 8 + col];
            t = v0 - v1 + 1 >> 1;
            v0 = v0 + v1 + 1 >> 1;
            v1 = t;
            t = v2 * dctSin6 + v3 * dctCos6 + 2048 >> 12;
            v2 = v2 * dctCos6 - v3 * dctSin6 + 2048 >> 12;
            v3 = t;
            t = v4 - v6 + 1 >> 1;
            v4 = v4 + v6 + 1 >> 1;
            v6 = t;
            t = v7 + v5 + 1 >> 1;
            v5 = v7 - v5 + 1 >> 1;
            v7 = t;
            t = v0 - v3 + 1 >> 1;
            v0 = v0 + v3 + 1 >> 1;
            v3 = t;
            t = v1 - v2 + 1 >> 1;
            v1 = v1 + v2 + 1 >> 1;
            v2 = t;
            t = v4 * dctSin3 + v7 * dctCos3 + 2048 >> 12;
            v4 = v4 * dctCos3 - v7 * dctSin3 + 2048 >> 12;
            v7 = t;
            t = v5 * dctSin1 + v6 * dctCos1 + 2048 >> 12;
            v5 = v5 * dctCos1 - v6 * dctSin1 + 2048 >> 12;
            v6 = t;
            p[0 * 8 + col] = v0 + v7;
            p[7 * 8 + col] = v0 - v7;
            p[1 * 8 + col] = v1 + v6;
            p[6 * 8 + col] = v1 - v6;
            p[2 * 8 + col] = v2 + v5;
            p[5 * 8 + col] = v2 - v5;
            p[3 * 8 + col] = v3 + v4;
            p[4 * 8 + col] = v3 - v4;
          }
          for (i2 = 0; i2 < 64; ++i2) {
            var sample2 = 128 + (p[i2] + 8 >> 4);
            dataOut[i2] = sample2 < 0 ? 0 : sample2 > 255 ? 255 : sample2;
          }
        }
        requestMemoryAllocation(samplesPerLine * blocksPerColumn * 8);
        var i, j;
        for (var blockRow = 0; blockRow < blocksPerColumn; blockRow++) {
          var scanLine = blockRow << 3;
          for (i = 0; i < 8; i++)
            lines.push(new Uint8Array(samplesPerLine));
          for (var blockCol = 0; blockCol < blocksPerLine; blockCol++) {
            quantizeAndInverse(component.blocks[blockRow][blockCol], r, R);
            var offset = 0, sample = blockCol << 3;
            for (j = 0; j < 8; j++) {
              var line = lines[scanLine + j];
              for (i = 0; i < 8; i++)
                line[sample + i] = r[offset++];
            }
          }
        }
        return lines;
      }
      function clampTo8bit(a) {
        return a < 0 ? 0 : a > 255 ? 255 : a;
      }
      constructor.prototype = {
        load: function load(path2) {
          var xhr = new XMLHttpRequest();
          xhr.open("GET", path2, true);
          xhr.responseType = "arraybuffer";
          xhr.onload = (function() {
            var data = new Uint8Array(xhr.response || xhr.mozResponseArrayBuffer);
            this.parse(data);
            if (this.onload)
              this.onload();
          }).bind(this);
          xhr.send(null);
        },
        parse: function parse2(data) {
          var maxResolutionInPixels = this.opts.maxResolutionInMP * 1e3 * 1e3;
          var offset = 0, length = data.length;
          function readUint16() {
            var value = data[offset] << 8 | data[offset + 1];
            offset += 2;
            return value;
          }
          function readDataBlock() {
            var length2 = readUint16();
            var array = data.subarray(offset, offset + length2 - 2);
            offset += array.length;
            return array;
          }
          function prepareComponents(frame2) {
            var maxH2 = 1, maxV2 = 1;
            var component2, componentId2;
            for (componentId2 in frame2.components) {
              if (frame2.components.hasOwnProperty(componentId2)) {
                component2 = frame2.components[componentId2];
                if (maxH2 < component2.h) maxH2 = component2.h;
                if (maxV2 < component2.v) maxV2 = component2.v;
              }
            }
            var mcusPerLine = Math.ceil(frame2.samplesPerLine / 8 / maxH2);
            var mcusPerColumn = Math.ceil(frame2.scanLines / 8 / maxV2);
            for (componentId2 in frame2.components) {
              if (frame2.components.hasOwnProperty(componentId2)) {
                component2 = frame2.components[componentId2];
                var blocksPerLine = Math.ceil(Math.ceil(frame2.samplesPerLine / 8) * component2.h / maxH2);
                var blocksPerColumn = Math.ceil(Math.ceil(frame2.scanLines / 8) * component2.v / maxV2);
                var blocksPerLineForMcu = mcusPerLine * component2.h;
                var blocksPerColumnForMcu = mcusPerColumn * component2.v;
                var blocksToAllocate = blocksPerColumnForMcu * blocksPerLineForMcu;
                var blocks = [];
                requestMemoryAllocation(blocksToAllocate * 256);
                for (var i2 = 0; i2 < blocksPerColumnForMcu; i2++) {
                  var row = [];
                  for (var j2 = 0; j2 < blocksPerLineForMcu; j2++)
                    row.push(new Int32Array(64));
                  blocks.push(row);
                }
                component2.blocksPerLine = blocksPerLine;
                component2.blocksPerColumn = blocksPerColumn;
                component2.blocks = blocks;
              }
            }
            frame2.maxH = maxH2;
            frame2.maxV = maxV2;
            frame2.mcusPerLine = mcusPerLine;
            frame2.mcusPerColumn = mcusPerColumn;
          }
          var jfif = null;
          var adobe = null;
          var pixels = null;
          var frame, resetInterval;
          var quantizationTables = [], frames = [];
          var huffmanTablesAC = [], huffmanTablesDC = [];
          var fileMarker = readUint16();
          var malformedDataOffset = -1;
          this.comments = [];
          if (fileMarker != 65496) {
            throw new Error("SOI not found");
          }
          fileMarker = readUint16();
          while (fileMarker != 65497) {
            var i, j, l;
            switch (fileMarker) {
              case 65280:
                break;
              case 65504:
              // APP0 (Application Specific)
              case 65505:
              // APP1
              case 65506:
              // APP2
              case 65507:
              // APP3
              case 65508:
              // APP4
              case 65509:
              // APP5
              case 65510:
              // APP6
              case 65511:
              // APP7
              case 65512:
              // APP8
              case 65513:
              // APP9
              case 65514:
              // APP10
              case 65515:
              // APP11
              case 65516:
              // APP12
              case 65517:
              // APP13
              case 65518:
              // APP14
              case 65519:
              // APP15
              case 65534:
                var appData = readDataBlock();
                if (fileMarker === 65534) {
                  var comment = String.fromCharCode.apply(null, appData);
                  this.comments.push(comment);
                }
                if (fileMarker === 65504) {
                  if (appData[0] === 74 && appData[1] === 70 && appData[2] === 73 && appData[3] === 70 && appData[4] === 0) {
                    jfif = {
                      version: { major: appData[5], minor: appData[6] },
                      densityUnits: appData[7],
                      xDensity: appData[8] << 8 | appData[9],
                      yDensity: appData[10] << 8 | appData[11],
                      thumbWidth: appData[12],
                      thumbHeight: appData[13],
                      thumbData: appData.subarray(14, 14 + 3 * appData[12] * appData[13])
                    };
                  }
                }
                if (fileMarker === 65505) {
                  if (appData[0] === 69 && appData[1] === 120 && appData[2] === 105 && appData[3] === 102 && appData[4] === 0) {
                    this.exifBuffer = appData.subarray(5, appData.length);
                  }
                }
                if (fileMarker === 65518) {
                  if (appData[0] === 65 && appData[1] === 100 && appData[2] === 111 && appData[3] === 98 && appData[4] === 101 && appData[5] === 0) {
                    adobe = {
                      version: appData[6],
                      flags0: appData[7] << 8 | appData[8],
                      flags1: appData[9] << 8 | appData[10],
                      transformCode: appData[11]
                    };
                  }
                }
                break;
              case 65499:
                var quantizationTablesLength = readUint16();
                var quantizationTablesEnd = quantizationTablesLength + offset - 2;
                while (offset < quantizationTablesEnd) {
                  var quantizationTableSpec = data[offset++];
                  requestMemoryAllocation(64 * 4);
                  var tableData = new Int32Array(64);
                  if (quantizationTableSpec >> 4 === 0) {
                    for (j = 0; j < 64; j++) {
                      var z = dctZigZag[j];
                      tableData[z] = data[offset++];
                    }
                  } else if (quantizationTableSpec >> 4 === 1) {
                    for (j = 0; j < 64; j++) {
                      var z = dctZigZag[j];
                      tableData[z] = readUint16();
                    }
                  } else
                    throw new Error("DQT: invalid table spec");
                  quantizationTables[quantizationTableSpec & 15] = tableData;
                }
                break;
              case 65472:
              // SOF0 (Start of Frame, Baseline DCT)
              case 65473:
              // SOF1 (Start of Frame, Extended DCT)
              case 65474:
                readUint16();
                frame = {};
                frame.extended = fileMarker === 65473;
                frame.progressive = fileMarker === 65474;
                frame.precision = data[offset++];
                frame.scanLines = readUint16();
                frame.samplesPerLine = readUint16();
                frame.components = {};
                frame.componentsOrder = [];
                var pixelsInFrame = frame.scanLines * frame.samplesPerLine;
                if (pixelsInFrame > maxResolutionInPixels) {
                  var exceededAmount = Math.ceil((pixelsInFrame - maxResolutionInPixels) / 1e6);
                  throw new Error(`maxResolutionInMP limit exceeded by ${exceededAmount}MP`);
                }
                var componentsCount = data[offset++], componentId;
                var maxH = 0, maxV = 0;
                for (i = 0; i < componentsCount; i++) {
                  componentId = data[offset];
                  var h = data[offset + 1] >> 4;
                  var v = data[offset + 1] & 15;
                  var qId = data[offset + 2];
                  if (h <= 0 || v <= 0) {
                    throw new Error("Invalid sampling factor, expected values above 0");
                  }
                  frame.componentsOrder.push(componentId);
                  frame.components[componentId] = {
                    h,
                    v,
                    quantizationIdx: qId
                  };
                  offset += 3;
                }
                prepareComponents(frame);
                frames.push(frame);
                break;
              case 65476:
                var huffmanLength = readUint16();
                for (i = 2; i < huffmanLength; ) {
                  var huffmanTableSpec = data[offset++];
                  var codeLengths = new Uint8Array(16);
                  var codeLengthSum = 0;
                  for (j = 0; j < 16; j++, offset++) {
                    codeLengthSum += codeLengths[j] = data[offset];
                  }
                  requestMemoryAllocation(16 + codeLengthSum);
                  var huffmanValues = new Uint8Array(codeLengthSum);
                  for (j = 0; j < codeLengthSum; j++, offset++)
                    huffmanValues[j] = data[offset];
                  i += 17 + codeLengthSum;
                  (huffmanTableSpec >> 4 === 0 ? huffmanTablesDC : huffmanTablesAC)[huffmanTableSpec & 15] = buildHuffmanTable(codeLengths, huffmanValues);
                }
                break;
              case 65501:
                readUint16();
                resetInterval = readUint16();
                break;
              case 65500:
                readUint16();
                readUint16();
                break;
              case 65498:
                var scanLength = readUint16();
                var selectorsCount = data[offset++];
                var components = [], component;
                for (i = 0; i < selectorsCount; i++) {
                  component = frame.components[data[offset++]];
                  var tableSpec = data[offset++];
                  component.huffmanTableDC = huffmanTablesDC[tableSpec >> 4];
                  component.huffmanTableAC = huffmanTablesAC[tableSpec & 15];
                  components.push(component);
                }
                var spectralStart = data[offset++];
                var spectralEnd = data[offset++];
                var successiveApproximation = data[offset++];
                var processed = decodeScan(
                  data,
                  offset,
                  frame,
                  components,
                  resetInterval,
                  spectralStart,
                  spectralEnd,
                  successiveApproximation >> 4,
                  successiveApproximation & 15,
                  this.opts
                );
                offset += processed;
                break;
              case 65535:
                if (data[offset] !== 255) {
                  offset--;
                }
                break;
              default:
                if (data[offset - 3] == 255 && data[offset - 2] >= 192 && data[offset - 2] <= 254) {
                  offset -= 3;
                  break;
                } else if (fileMarker === 224 || fileMarker == 225) {
                  if (malformedDataOffset !== -1) {
                    throw new Error(`first unknown JPEG marker at offset ${malformedDataOffset.toString(16)}, second unknown JPEG marker ${fileMarker.toString(16)} at offset ${(offset - 1).toString(16)}`);
                  }
                  malformedDataOffset = offset - 1;
                  const nextOffset = readUint16();
                  if (data[offset + nextOffset - 2] === 255) {
                    offset += nextOffset - 2;
                    break;
                  }
                }
                throw new Error("unknown JPEG marker " + fileMarker.toString(16));
            }
            fileMarker = readUint16();
          }
          if (frames.length != 1)
            throw new Error("only single frame JPEGs supported");
          for (var i = 0; i < frames.length; i++) {
            var cp = frames[i].components;
            for (var j in cp) {
              cp[j].quantizationTable = quantizationTables[cp[j].quantizationIdx];
              delete cp[j].quantizationIdx;
            }
          }
          this.width = frame.samplesPerLine;
          this.height = frame.scanLines;
          this.jfif = jfif;
          this.adobe = adobe;
          this.components = [];
          for (var i = 0; i < frame.componentsOrder.length; i++) {
            var component = frame.components[frame.componentsOrder[i]];
            this.components.push({
              lines: buildComponentData(frame, component),
              scaleX: component.h / frame.maxH,
              scaleY: component.v / frame.maxV
            });
          }
        },
        getData: function getData(width, height) {
          var scaleX = this.width / width, scaleY = this.height / height;
          var component1, component2, component3, component4;
          var component1Line, component2Line, component3Line, component4Line;
          var x, y;
          var offset = 0;
          var Y, Cb, Cr, K, C, M, Ye, R, G, B;
          var colorTransform;
          var dataLength = width * height * this.components.length;
          requestMemoryAllocation(dataLength);
          var data = new Uint8Array(dataLength);
          switch (this.components.length) {
            case 1:
              component1 = this.components[0];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  Y = component1Line[0 | x * component1.scaleX * scaleX];
                  data[offset++] = Y;
                }
              }
              break;
            case 2:
              component1 = this.components[0];
              component2 = this.components[1];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  Y = component1Line[0 | x * component1.scaleX * scaleX];
                  data[offset++] = Y;
                  Y = component2Line[0 | x * component2.scaleX * scaleX];
                  data[offset++] = Y;
                }
              }
              break;
            case 3:
              colorTransform = true;
              if (this.adobe && this.adobe.transformCode)
                colorTransform = true;
              else if (typeof this.opts.colorTransform !== "undefined")
                colorTransform = !!this.opts.colorTransform;
              component1 = this.components[0];
              component2 = this.components[1];
              component3 = this.components[2];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  if (!colorTransform) {
                    R = component1Line[0 | x * component1.scaleX * scaleX];
                    G = component2Line[0 | x * component2.scaleX * scaleX];
                    B = component3Line[0 | x * component3.scaleX * scaleX];
                  } else {
                    Y = component1Line[0 | x * component1.scaleX * scaleX];
                    Cb = component2Line[0 | x * component2.scaleX * scaleX];
                    Cr = component3Line[0 | x * component3.scaleX * scaleX];
                    R = clampTo8bit(Y + 1.402 * (Cr - 128));
                    G = clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                    B = clampTo8bit(Y + 1.772 * (Cb - 128));
                  }
                  data[offset++] = R;
                  data[offset++] = G;
                  data[offset++] = B;
                }
              }
              break;
            case 4:
              if (!this.adobe)
                throw new Error("Unsupported color mode (4 components)");
              colorTransform = false;
              if (this.adobe && this.adobe.transformCode)
                colorTransform = true;
              else if (typeof this.opts.colorTransform !== "undefined")
                colorTransform = !!this.opts.colorTransform;
              component1 = this.components[0];
              component2 = this.components[1];
              component3 = this.components[2];
              component4 = this.components[3];
              for (y = 0; y < height; y++) {
                component1Line = component1.lines[0 | y * component1.scaleY * scaleY];
                component2Line = component2.lines[0 | y * component2.scaleY * scaleY];
                component3Line = component3.lines[0 | y * component3.scaleY * scaleY];
                component4Line = component4.lines[0 | y * component4.scaleY * scaleY];
                for (x = 0; x < width; x++) {
                  if (!colorTransform) {
                    C = component1Line[0 | x * component1.scaleX * scaleX];
                    M = component2Line[0 | x * component2.scaleX * scaleX];
                    Ye = component3Line[0 | x * component3.scaleX * scaleX];
                    K = component4Line[0 | x * component4.scaleX * scaleX];
                  } else {
                    Y = component1Line[0 | x * component1.scaleX * scaleX];
                    Cb = component2Line[0 | x * component2.scaleX * scaleX];
                    Cr = component3Line[0 | x * component3.scaleX * scaleX];
                    K = component4Line[0 | x * component4.scaleX * scaleX];
                    C = 255 - clampTo8bit(Y + 1.402 * (Cr - 128));
                    M = 255 - clampTo8bit(Y - 0.3441363 * (Cb - 128) - 0.71413636 * (Cr - 128));
                    Ye = 255 - clampTo8bit(Y + 1.772 * (Cb - 128));
                  }
                  data[offset++] = 255 - C;
                  data[offset++] = 255 - M;
                  data[offset++] = 255 - Ye;
                  data[offset++] = 255 - K;
                }
              }
              break;
            default:
              throw new Error("Unsupported color mode");
          }
          return data;
        },
        copyToImageData: function copyToImageData(imageData, formatAsRGBA) {
          var width = imageData.width, height = imageData.height;
          var imageDataArray = imageData.data;
          var data = this.getData(width, height);
          var i = 0, j = 0, x, y;
          var Y, K, C, M, R, G, B;
          switch (this.components.length) {
            case 1:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  Y = data[i++];
                  imageDataArray[j++] = Y;
                  imageDataArray[j++] = Y;
                  imageDataArray[j++] = Y;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            case 3:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  R = data[i++];
                  G = data[i++];
                  B = data[i++];
                  imageDataArray[j++] = R;
                  imageDataArray[j++] = G;
                  imageDataArray[j++] = B;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            case 4:
              for (y = 0; y < height; y++) {
                for (x = 0; x < width; x++) {
                  C = data[i++];
                  M = data[i++];
                  Y = data[i++];
                  K = data[i++];
                  R = 255 - clampTo8bit(C * (1 - K / 255) + K);
                  G = 255 - clampTo8bit(M * (1 - K / 255) + K);
                  B = 255 - clampTo8bit(Y * (1 - K / 255) + K);
                  imageDataArray[j++] = R;
                  imageDataArray[j++] = G;
                  imageDataArray[j++] = B;
                  if (formatAsRGBA) {
                    imageDataArray[j++] = 255;
                  }
                }
              }
              break;
            default:
              throw new Error("Unsupported color mode");
          }
        }
      };
      var totalBytesAllocated = 0;
      var maxMemoryUsageBytes = 0;
      function requestMemoryAllocation(increaseAmount = 0) {
        var totalMemoryImpactBytes = totalBytesAllocated + increaseAmount;
        if (totalMemoryImpactBytes > maxMemoryUsageBytes) {
          var exceededAmount = Math.ceil((totalMemoryImpactBytes - maxMemoryUsageBytes) / 1024 / 1024);
          throw new Error(`maxMemoryUsageInMB limit exceeded by at least ${exceededAmount}MB`);
        }
        totalBytesAllocated = totalMemoryImpactBytes;
      }
      constructor.resetMaxMemoryUsage = function(maxMemoryUsageBytes_) {
        totalBytesAllocated = 0;
        maxMemoryUsageBytes = maxMemoryUsageBytes_;
      };
      constructor.getBytesAllocated = function() {
        return totalBytesAllocated;
      };
      constructor.requestMemoryAllocation = requestMemoryAllocation;
      return constructor;
    })();
    if (typeof module !== "undefined") {
      module.exports = decode;
    } else if (typeof window !== "undefined") {
      window["jpeg-js"] = window["jpeg-js"] || {};
      window["jpeg-js"].decode = decode;
    }
    function decode(jpegData, userOpts = {}) {
      var defaultOpts = {
        // "undefined" means "Choose whether to transform colors based on the image’s color model."
        colorTransform: void 0,
        useTArray: false,
        formatAsRGBA: true,
        tolerantDecoding: true,
        maxResolutionInMP: 100,
        // Don't decode more than 100 megapixels
        maxMemoryUsageInMB: 512
        // Don't decode if memory footprint is more than 512MB
      };
      var opts = { ...defaultOpts, ...userOpts };
      var arr = new Uint8Array(jpegData);
      var decoder3 = new JpegImage();
      decoder3.opts = opts;
      JpegImage.resetMaxMemoryUsage(opts.maxMemoryUsageInMB * 1024 * 1024);
      decoder3.parse(arr);
      var channels = opts.formatAsRGBA ? 4 : 3;
      var bytesNeeded = decoder3.width * decoder3.height * channels;
      try {
        JpegImage.requestMemoryAllocation(bytesNeeded);
        var image = {
          width: decoder3.width,
          height: decoder3.height,
          exifBuffer: decoder3.exifBuffer,
          data: opts.useTArray ? new Uint8Array(bytesNeeded) : Buffer.alloc(bytesNeeded)
        };
        if (decoder3.comments.length > 0) {
          image["comments"] = decoder3.comments;
        }
      } catch (err) {
        if (err instanceof RangeError) {
          throw new Error("Could not allocate enough memory for the image. Required: " + bytesNeeded);
        }
        if (err instanceof ReferenceError) {
          if (err.message === "Buffer is not defined") {
            throw new Error("Buffer is not globally defined in this environment. Consider setting useTArray to true");
          }
        }
        throw err;
      }
      decoder3.copyToImageData(image, opts.formatAsRGBA);
      return image;
    }
  }
});

// node_modules/jpeg-js/index.js
var require_jpeg_js = __commonJS({
  "node_modules/jpeg-js/index.js"(exports, module) {
    var encode = require_encoder();
    var decode = require_decoder();
    module.exports = {
      encode,
      decode
    };
  }
});

// src/agentSkills/spectraflow/cli.ts
import { createHash as createHash2 } from "node:crypto";
import { mkdir, open, readdir, readFile, rmdir, stat, unlink, writeFile } from "node:fs/promises";
import { basename, dirname, extname, join, relative, resolve, sep } from "node:path";
import { parseArgs } from "node:util";
import { fileURLToPath } from "node:url";

// src/modules/uvvis/units.ts
var UVVIS_WAVELENGTH_UNITS = ["nm", "um", "angstrom"];
var UVVIS_SIGNAL_UNITS = ["absorbance", "transmittance", "percentTransmittance"];
function wavelengthToNm(value, unit) {
  if (!UVVIS_WAVELENGTH_UNITS.includes(unit)) throw new Error("\u6CE2\u957F\u5355\u4F4D\u65E0\u6548\u3002");
  const result = value * { nm: 1, um: 1e3, angstrom: 0.1 }[unit];
  if (!Number.isFinite(result) || result <= 0) throw new Error("\u6CE2\u957F\u5FC5\u987B\u4E3A\u6709\u9650\u6B63\u6570\u3002");
  return result;
}
function inspectUVVisHeaders(xHeader = "", signalHeader2 = "") {
  const x = xHeader.toLowerCase().replace(/[μµ]/g, "u");
  const y = signalHeader2.toLowerCase();
  if (/wavenumber|raman|shift|cm\s*[-^]?\s*1|cm⁻¹|2\s*(theta|θ)|two.?theta|\btime\b|\b(ns|ps)\b|时间|波数|衍射/.test(x)) {
    throw new Error("\u6570\u636E\u5F02\u5E38\uFF1A\u6A2A\u5750\u6807\u4E0D\u662F\u6CE2\u957F\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u662F\u5426\u4E0E UV-Vis \u6A21\u5757\u5339\u914D\u3002");
  }
  if (/lifetime|荧光|fluorescence|photoluminescence|\bcounts\b/.test(y)) {
    throw new Error("\u6570\u636E\u5F02\u5E38\uFF1A\u4FE1\u53F7\u4E0D\u662F\u5438\u5149\u5EA6\u6216\u900F\u8FC7\u7387\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E0E UV-Vis \u6A21\u5757\u5339\u914D\u3002");
  }
  const xMatches = [
    .../\bnm\b|纳米/.test(x) ? ["nm"] : [],
    .../\bum\b|微米/.test(x) ? ["um"] : [],
    .../angstrom|ångström|\bå\b|埃|[[(]å[)\]]/.test(x) ? ["angstrom"] : []
  ];
  const hasAbsorbance = /absorbance|吸光度|^a$|^abs\.?$/.test(y.trim());
  const hasTransmittance = /transmittance|透过率|%\s*t\b|^t$/.test(y.trim());
  const yMatches = [
    .../absorbance|吸光度|^a$|^abs\.?$/.test(y.trim()) ? ["absorbance"] : [],
    ...hasTransmittance && /%|percent|百分/.test(y) ? ["percentTransmittance"] : [],
    ...hasTransmittance && /fraction|分数|0\s*[-–]\s*1/.test(y) ? ["transmittance"] : []
  ];
  return {
    wavelengthUnit: xMatches.length === 1 ? xMatches[0] : null,
    signalUnit: yMatches.length === 1 ? yMatches[0] : null,
    wavelengthConflict: xMatches.length > 1,
    signalConflict: yMatches.length > 1 || hasAbsorbance && hasTransmittance
  };
}
function signalUnitLabel(unit) {
  return { absorbance: "\u5438\u5149\u5EA6 A", transmittance: "\u900F\u8FC7\u7387 T\uFF08\u5206\u6570\uFF09", percentTransmittance: "\u900F\u8FC7\u7387\uFF08%T\uFF09" }[unit];
}

// src/modules/uvvis/parser.ts
var UVVIS_LIMITS = Object.freeze({ fileBytes: 32 * 1024 * 1024, points: 5e5, samples: 32 });
var numeric = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
function parseCell(cell) {
  if (cell === void 0 || !cell.trim()) return { value: null, issue: "missing" };
  if (!numeric.test(cell.trim())) return { value: null, issue: /^(nan|[-+]?inf(?:inity)?)$/i.test(cell.trim()) ? "nonFinite" : "nonNumeric" };
  const value = Number(cell);
  return Number.isFinite(value) ? { value, issue: null } : { value: null, issue: "nonFinite" };
}
function splitDelimited(line, delimiter) {
  const cells = [];
  let cell = "";
  let quoted = false;
  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (quoted && line[i + 1] === '"') {
        cell += '"';
        i++;
      } else quoted = !quoted;
    } else if (char === delimiter && !quoted) {
      cells.push(cell.trim());
      cell = "";
    } else cell += char;
  }
  if (quoted) throw new Error("\u5F15\u53F7\u4E0D\u5B8C\u6574\uFF1B\u9996\u7248\u4E0D\u652F\u6301\u8DE8\u884C CSV \u5B57\u6BB5\u3002");
  cells.push(cell.trim());
  return cells;
}
function inspectUVVisText(content, fileName) {
  if (new TextEncoder().encode(content).byteLength > UVVIS_LIMITS.fileBytes) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32MB\u3002");
  const rows2 = [];
  let headers = null;
  let delimiter = null;
  let started = false;
  for (const [index, line] of content.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/).entries()) {
    if (!line.trim() || /^\s*(#|\/\/|!)/.test(line)) continue;
    if (delimiter === null) delimiter = line.includes("	") ? "	" : line.includes(";") ? ";" : line.includes(",") ? "," : " ";
    const cells = delimiter === " " ? line.trim().replace(/\s+([([][^)\]]+[)\]])/g, "\0$1").split(/\s+/).map((cell) => cell.replace(/\u0000/g, " ")) : splitDelimited(line, delimiter);
    if (delimiter === ";" && cells.some((cell) => /^[+-]?\d+,\d+$/.test(cell))) throw new Error(`\u7B2C ${index + 1} \u884C\u4F7F\u7528\u5C0F\u6570\u9017\u53F7\uFF0C\u8BF7\u5148\u8F6C\u6362\u4E3A\u5C0F\u6570\u70B9\u3002`);
    if (!started && !headers && cells.length >= 2 && cells.some((cell) => new RegExp("\\p{L}", "u").test(cell)) && cells.every((cell) => !numeric.test(cell) && parseCell(cell).issue !== "nonFinite")) {
      headers = Object.freeze(cells);
      continue;
    }
    started = true;
    rows2.push(Object.freeze({ line: index + 1, cells: Object.freeze(cells) }));
    if (rows2.length > UVVIS_LIMITS.points) throw new Error("\u5355\u6587\u4EF6\u8D85\u8FC7 500000 \u884C\u3002");
  }
  if (!rows2.length) throw new Error("\u672A\u627E\u5230 UV-Vis \u6570\u636E\u884C\u3002");
  const columnCount = Math.max(headers?.length ?? 0, rows2.reduce((max, row) => Math.max(max, row.cells.length), 0));
  if (columnCount < 2) throw new Error("UV-Vis \u81F3\u5C11\u9700\u8981\u6CE2\u957F\u548C\u4FE1\u53F7\u4E24\u5217\u3002");
  return Object.freeze({ fileName, headers, rows: Object.freeze(rows2), columnCount });
}
function uvvisRawColumns(table, xColumn, signalColumn) {
  const x = [], y = [];
  for (const row of table.rows) {
    const value = parseCell(row.cells[xColumn]).value;
    if (value === null || value <= 0) throw new Error(`\u7B2C ${row.line} \u884C\u6CE2\u957F\u5217\u65E0\u6548\u3002`);
    x.push(value);
    y.push(parseCell(row.cells[signalColumn]).value);
  }
  if (y.filter((value) => value !== null).length < 2) throw new Error("\u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u6709\u6548\u4FE1\u53F7\u70B9\u3002");
  return { x, y };
}
function confirmUVVisImport(table, options = {}) {
  if (options.sourceKind !== void 0 && !["user", "synthetic"].includes(options.sourceKind)) throw new Error("\u6570\u636E\u6765\u6E90\u7C7B\u578B\u65E0\u6548\u3002");
  if ((options.sourceDescription?.length ?? 0) > 2e3) throw new Error("\u6765\u6E90\u8BF4\u660E\u8FC7\u957F\u3002");
  if (table.columnCount > 2 && (options.xColumn === void 0 || options.signalColumn === void 0)) throw new Error("\u591A\u5217\u6587\u4EF6\u5FC5\u987B\u663E\u5F0F\u9009\u62E9\u6CE2\u957F\u5217\u548C\u4FE1\u53F7\u5217\u3002");
  const xColumn = options.xColumn ?? 0;
  const signalColumn = options.signalColumn ?? 1;
  if ([xColumn, signalColumn].some((col) => !Number.isInteger(col) || col < 0 || col >= table.columnCount) || xColumn === signalColumn) throw new Error("\u8BF7\u9009\u62E9\u4E0D\u540C\u4E14\u6709\u6548\u7684\u6CE2\u957F\u5217\u548C\u4FE1\u53F7\u5217\u3002");
  const suggested = inspectUVVisHeaders(table.headers?.[xColumn], table.headers?.[signalColumn]);
  const wavelengthUnit = options.wavelengthUnit ?? suggested.wavelengthUnit;
  const signalUnit = options.signalUnit ?? suggested.signalUnit;
  if (!wavelengthUnit || !UVVIS_WAVELENGTH_UNITS.includes(wavelengthUnit)) throw new Error("\u8BF7\u786E\u8BA4\u6CE2\u957F\u5355\u4F4D\uFF08nm\u3001\u03BCm \u6216 \xC5\uFF09\u3002");
  if (!signalUnit || !UVVIS_SIGNAL_UNITS.includes(signalUnit)) throw new Error("\u8BF7\u786E\u8BA4\u4FE1\u53F7\u662F\u5438\u5149\u5EA6 A\u3001\u900F\u8FC7\u7387 T \u5206\u6570\u8FD8\u662F %T\u3002");
  const conflicts = suggested.wavelengthConflict || suggested.signalConflict || suggested.wavelengthUnit && suggested.wavelengthUnit !== wavelengthUnit || suggested.signalUnit && suggested.signalUnit !== signalUnit;
  if (conflicts && !options.overrideHeaderUnits) throw new Error("\u9009\u62E9\u5355\u4F4D\u4E0E\u8868\u5934\u51B2\u7A81\uFF0C\u8BF7\u660E\u786E\u786E\u8BA4\u8986\u76D6\u8868\u5934\u3002");
  const invalidXLines = [];
  const invalidSignalLines = [];
  const points = [];
  for (const row of table.rows) {
    const input = parseCell(row.cells[xColumn]);
    if (input.value === null || input.value <= 0) {
      invalidXLines.push(row.line);
      continue;
    }
    let x;
    try {
      x = wavelengthToNm(input.value, wavelengthUnit);
    } catch {
      invalidXLines.push(row.line);
      continue;
    }
    const signal = parseCell(row.cells[signalColumn]);
    if (signal.issue) invalidSignalLines.push(row.line);
    points.push(Object.freeze({ x, ...signal }));
  }
  if (invalidXLines.length && options.invalidXPolicy !== "skip") throw new Error(`\u65E0\u6548\u6CE2\u957F\u884C\uFF1A${invalidXLines.join("\u3001")}\uFF1B\u8BF7\u4FEE\u6B63\u6216\u663E\u5F0F\u9009\u62E9\u8DF3\u8FC7\u3002`);
  const reordered = points.some((p, i) => i > 0 && p.x < points[i - 1].x);
  points.sort((a, b) => a.x - b.x);
  const buckets = /* @__PURE__ */ new Map();
  for (const point of points) {
    const group = buckets.get(point.x) ?? [];
    group.push(point);
    buckets.set(point.x, group);
  }
  const duplicateCount = points.length - buckets.size;
  if (duplicateCount && options.duplicatePolicy !== "mean") throw new Error(`\u53D1\u73B0 ${duplicateCount} \u4E2A\u91CD\u590D\u6CE2\u957F\uFF1B\u8BF7\u663E\u5F0F\u9009\u62E9\u5E73\u5747\u5408\u5E76\u6216\u4FEE\u6B63\u6587\u4EF6\u3002`);
  const merged = Array.from(buckets.values(), (group) => {
    if (group.length === 1) return group[0];
    if (group.some((p) => p.value === null)) throw new Error("\u91CD\u590D\u6CE2\u957F\u5305\u542B\u65E0\u6548\u4FE1\u53F7\uFF0C\u4E0D\u80FD\u5E73\u5747\u5408\u5E76\uFF1B\u8BF7\u4FEE\u6B63\u6587\u4EF6\u3002");
    const value = group.reduce((sum, p) => sum + p.value / group.length, 0);
    if (!Number.isFinite(value)) throw new Error("\u91CD\u590D\u70B9\u5E73\u5747\u53D1\u751F\u6EA2\u51FA\u3002");
    return Object.freeze({ x: group[0].x, value, issue: null });
  });
  if (merged.length < 2 || merged.filter((p) => p.value !== null).length < 2) throw new Error("\u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u4E0D\u540C\u6CE2\u957F\u7684\u6709\u6548\u4FE1\u53F7\u70B9\u3002");
  return Object.freeze({
    fileName: table.fileName,
    source: table,
    points: Object.freeze(merged),
    metadata: Object.freeze({
      wavelengthUnit,
      signalUnit,
      xColumn,
      signalColumn,
      wavelengthUnitSource: options.wavelengthUnit === void 0 ? "header" : "user",
      signalUnitSource: options.signalUnit === void 0 ? "header" : "user",
      sourceKind: options.sourceKind ?? "user",
      sourceDescription: options.sourceDescription?.trim() || null
    }),
    report: Object.freeze({
      sourceRows: table.rows.length,
      invalidXLines: Object.freeze(invalidXLines),
      invalidSignalLines: Object.freeze(invalidSignalLines),
      reordered,
      duplicateCount,
      warnings: Object.freeze([
        ...conflicts ? ["\u7528\u6237\u660E\u786E\u8986\u76D6\u8868\u5934\u5355\u4F4D\u3002"] : [],
        ...reordered ? ["\u5DF2\u6309\u6CE2\u957F\u5347\u5E8F\u6392\u5217\uFF1B\u539F\u59CB\u884C\u4FDD\u7559\u3002"] : [],
        ...duplicateCount ? [`\u5DF2\u663E\u5F0F\u5E73\u5747\u5408\u5E76 ${duplicateCount} \u4E2A\u91CD\u590D\u6CE2\u957F\uFF1B\u539F\u59CB\u884C\u4FDD\u7559\u3002`] : [],
        ...invalidXLines.length ? [`\u5DF2\u663E\u5F0F\u8DF3\u8FC7 ${invalidXLines.length} \u884C\u65E0\u6548\u6CE2\u957F\u3002`] : [],
        ...invalidSignalLines.length ? [`${invalidSignalLines.length} \u4E2A\u65E0\u6548\u4FE1\u53F7\u70B9\u4FDD\u7559\u4E3A\u7A7A\u503C\u4E0E\u539F\u56E0\u3002`] : []
      ])
    })
  });
}

// src/modules/uvvis/range.ts
function validateUVVisRange(range) {
  if (range !== null && (range.length !== 2 || !range.every(Number.isFinite) || range[0] <= 0 || range[0] >= range[1])) throw new Error("\u6CE2\u957F\u8303\u56F4\u5FC5\u987B\u662F\u9012\u589E\u7684\u6709\u9650\u6B63\u6570\uFF08nm\uFF09\u3002");
}
function inUVVisRange(x, range) {
  return range === null || x >= range[0] && x <= range[1];
}

// src/utils/spectrumColumn.ts
function spectrumAxisShape(values) {
  if (values.length < 2) return { monotonic: false, regular: false };
  const first = values[0], last = values[values.length - 1];
  const step = (last - first) / (values.length - 1);
  if (!Number.isFinite(step) || step === 0) return { monotonic: false, regular: false };
  const tolerance = Math.max(Math.abs(step) * 0.02, Math.max(Math.abs(first), Math.abs(last)) * Number.EPSILON * 16);
  let regular = values.length >= 4;
  for (let i = 1; i < values.length; i++) {
    const delta = values[i] - values[i - 1];
    if (!Number.isFinite(delta) || Math.sign(delta) !== Math.sign(step)) return { monotonic: false, regular: false };
    regular &&= Math.abs(delta - step) <= tolerance;
  }
  return { monotonic: true, regular };
}

// src/modules/uvvis/importFlow.ts
function uvvisColumnPlans(table) {
  const columns = Array.from({ length: table.columnCount }, (_, i) => i);
  const headers = table.headers ?? [];
  const named = columns.filter((i) => /wavelength|波长|\blambda\b|λ|^(nm|[uμµ]m|å)$/i.test(headers[i]?.trim() ?? ""));
  if (named.length > 1) throw new Error("\u627E\u5230\u591A\u5217\u6CE2\u957F\uFF0C\u8BF7\u6309\u6BCF\u6761\u8C31\u5206\u522B\u5BFC\u51FA\u3002");
  const regular = (i) => spectrumAxisShape(table.rows.map((row) => row.cells[i]?.trim() ? Number(row.cells[i]) : NaN)).regular;
  const xColumn = named[0] ?? (table.columnCount === 2 && !headers.length && !regular(0) && regular(1) ? 1 : 0);
  const signalColumns = columns.filter((i) => i !== xColumn && (!headers.length || table.columnCount === 2 || !/^(?:index|point|序号|\d+)$|uncertainty|standard deviation|误差/i.test(headers[i] ?? "")));
  if (!signalColumns.length || signalColumns.length > 32 || signalColumns.length * table.rows.length > 5e5) throw new Error("\u53EF\u8BFB\u53D6\u7684\u8C31\u6570\u6216\u70B9\u6570\u8D85\u51FA\u9650\u5236\u3002");
  return signalColumns.map((signalColumn) => {
    const hints = inspectUVVisHeaders(headers[xColumn], headers[signalColumn]);
    const options = { xColumn, signalColumn };
    const ready = !!hints.wavelengthUnit && !!hints.signalUnit && !hints.wavelengthConflict && !hints.signalConflict;
    const name = signalColumns.length === 1 ? table.fileName : `${table.fileName.slice(0, 150)} \xB7 ${headers[signalColumn]?.slice(0, 200) || `\u7B2C ${signalColumn + 1} \u5217`}`;
    return { table: name === table.fileName ? table : { ...table, fileName: name }, options, hints, ready };
  });
}

// src/components/spectra/publicationPlot.ts
var PUBLICATION_PNG_SCALE = 1200 / 96;

// src/modules/uvvis/conversion.ts
function convertUVVisSignal(points, from, to) {
  if (![from, to].every((unit) => UVVIS_SIGNAL_UNITS.includes(unit))) throw new Error("\u4FE1\u53F7\u5355\u4F4D\u65E0\u6548\u3002");
  if (from === to) return points;
  return Object.freeze(points.map((point) => {
    if (point.value === null) return point;
    const invalid3 = (issue) => Object.freeze({ x: point.x, value: null, issue });
    if (!Number.isFinite(point.value)) return invalid3("nonFinite");
    let value;
    if (from === "absorbance") {
      value = 10 ** (-point.value + (to === "percentTransmittance" ? 2 : 0));
      if (!Number.isFinite(value)) return invalid3("overflow");
      if (value === 0) return invalid3("underflow");
    } else if (to === "absorbance") {
      if (point.value <= 0) return invalid3("nonPositiveTransmittance");
      value = (from === "percentTransmittance" ? 2 : 0) - Math.log10(point.value);
    } else value = from === "transmittance" ? point.value * 100 : point.value / 100;
    if (!Number.isFinite(value)) return invalid3("overflow");
    if (to === "transmittance" && value === 0 && point.value !== 0 && from === "percentTransmittance") return invalid3("underflow");
    return Object.freeze({ x: point.x, value, issue: null });
  }));
}

// src/modules/uvvis/processing.ts
function validateUVVisPoints(points) {
  if (points.length < 2 || points.some((p, i) => !Number.isFinite(p.x) || p.x <= 0 || i > 0 && p.x <= points[i - 1].x || p.value !== null && (!Number.isFinite(p.value) || p.issue !== null) || p.value === null && !p.issue)) throw new Error("\u5149\u8C31\u5750\u6807\u6216\u6709\u6548\u6027\u72B6\u6001\u4E0D\u5408\u6CD5\u3002");
}

// src/modules/uvvis/export.ts
function uvvisDisplayModel(state, scope = {}) {
  const active = state.samples.find((s) => s.id === state.activeId);
  if (!active) throw new Error("\u6CA1\u6709\u5F53\u524D\u6837\u54C1\u3002");
  const ids = scope.ids ? new Set(scope.ids) : null;
  const curves = state.samples.filter((s) => ids ? ids.has(s.id) : s.display.visible).map((s) => ({ id: s.id, normalizationValid: true, normalized: s.display.normalized === true, name: `${s.name}${s.operations.some((op) => op.type === "blank") ? " \xB7 \u76F8\u5BF9\u7A7A\u767D\uFF08\u4EC5\u5904\u7406\u533A\uFF09" : ""}${s.processingStale ? " \xB7 \u8FC7\u671F" : ""}`, color: s.display.color, points: s.operations.length ? convertUVVisSignal(s.working, "absorbance", active.display.unit) : convertUVVisSignal(s.raw.points, s.raw.metadata.signalUnit, active.display.unit) }));
  for (const c of curves) if (c.normalized) {
    const factor = c.points.reduce((m, p) => Math.max(m, p.value ?? -Infinity), -Infinity);
    c.normalizationValid = Number.isFinite(factor) && factor > 0;
    c.points = c.points.map((p) => ({ ...p, value: p.value === null || !Number.isFinite(factor) || factor <= 0 ? null : p.value / factor }));
  }
  const normalized = curves.some((c) => c.normalized), mixed = normalized && curves.some((c) => !c.normalized);
  return { curves, normalizationUnavailable: curves.some((c) => !c.normalizationValid), unit: active.display.unit, range: scope.range !== void 0 ? scope.range : active.display.range, normalized, mixed, label: mixed ? "\u6DF7\u5408\u663E\u793A\uFF08\u90E8\u5206\u66F2\u7EBF\u5DF2\u5F52\u4E00\u5316\uFF09" : normalized ? "\u5F52\u4E00\u5316\u5F3A\u5EA6" : signalUnitLabel(active.display.unit) };
}

// src/modules/uvvis/peaks.ts
var DEFAULT_UVVIS_PEAK_SETTINGS = Object.freeze({ minProminence: 0.01, minSeparationNm: 5, minWidthNm: 0, maxPeaks: 50 });
function validateUVVisPeakSettings(s) {
  if (![s.minProminence, s.minSeparationNm, s.minWidthNm].every((v) => Number.isFinite(v) && v >= 0) || !Number.isInteger(s.maxPeaks) || s.maxPeaks < 1 || s.maxPeaks > 2e3) throw new Error("\u68C0\u5CF0\u53C2\u6570\u5FC5\u987B\u975E\u8D1F\uFF0C\u5CF0\u6570\u4E0A\u9650\u987B\u4E3A1\u20132000\u3002");
}
var MinimumTree = class {
  size = 1;
  values;
  constructor(points) {
    while (this.size < points.length) this.size *= 2;
    this.values = new Float64Array(this.size * 2);
    this.values.fill(Infinity);
    points.forEach((p, i) => {
      this.values[this.size + i] = p.value;
    });
    for (let i = this.size - 1; i; i--) this.values[i] = Math.min(this.values[2 * i], this.values[2 * i + 1]);
  }
  minimum(start, end) {
    let a = start + this.size;
    let b = end + this.size;
    let result = Infinity;
    while (a <= b) {
      if (a % 2) result = Math.min(result, this.values[a++]);
      if (!(b % 2)) result = Math.min(result, this.values[b--]);
      a >>>= 1;
      b >>>= 1;
    }
    return result;
  }
  crossing(start, end, level, last, node = 1, a = 0, b = this.size - 1) {
    if (b < start || a > end || this.values[node] > level) return -1;
    if (a === b) return a;
    const mid = a + b >>> 1;
    const first = last ? this.crossing(start, end, level, last, node * 2 + 1, mid + 1, b) : this.crossing(start, end, level, last, node * 2, a, mid);
    if (first !== -1) return first;
    return last ? this.crossing(start, end, level, last, node * 2, a, mid) : this.crossing(start, end, level, last, node * 2 + 1, mid + 1, b);
  }
};
function segmentPeaks(points) {
  if (points.length < 3) return [];
  const left = new Int32Array(points.length);
  const right = new Int32Array(points.length);
  const stack = [];
  for (let i = 0; i < points.length; i++) {
    while (stack.length && points[stack[stack.length - 1]].value <= points[i].value) stack.pop();
    left[i] = stack.length ? stack[stack.length - 1] : 0;
    stack.push(i);
  }
  stack.length = 0;
  for (let i = points.length - 1; i >= 0; i--) {
    while (stack.length && points[stack[stack.length - 1]].value <= points[i].value) stack.pop();
    right[i] = stack.length ? stack[stack.length - 1] : points.length - 1;
    stack.push(i);
  }
  const tree = new MinimumTree(points);
  const result = [];
  for (let i = 1; i < points.length - 1; i++) {
    if (points[i].value <= points[i - 1].value) continue;
    const start = i;
    while (i + 1 < points.length && points[i + 1].value === points[start].value) i++;
    const end = i;
    if (end === points.length - 1 || points[end + 1].value >= points[start].value) continue;
    const height = points[start].value;
    const base = Math.max(tree.minimum(left[start], start), tree.minimum(end, right[end]));
    const prominence = height - base;
    if (!Number.isFinite(prominence)) throw new Error("\u5CF0\u7A81\u51FA\u5EA6\u53D1\u751F\u6570\u503C\u6EA2\u51FA\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u3002");
    if (!(prominence > 0)) continue;
    const level = height / 2 + base / 2;
    const a = tree.crossing(left[start], start - 1, level, true);
    const b = tree.crossing(end + 1, right[end], level, false);
    const cross = (p, q) => p.x + (level - p.value) / (q.value - p.value) * (q.x - p.x);
    const width = a >= 0 && b >= 0 ? cross(points[b - 1], points[b]) - cross(points[a], points[a + 1]) : null;
    result.push(Object.freeze({ position: points[start].x / 2 + points[end].x / 2, absorbance: height, prominence, halfProminenceWidthNm: width !== null && Number.isFinite(width) && width >= 0 ? width : null }));
  }
  return result;
}
function detectUVVisPeaks(points, range, settings = DEFAULT_UVVIS_PEAK_SETTINGS) {
  validateUVVisPoints(points);
  validateUVVisRange(range);
  validateUVVisPeakSettings(settings);
  const candidates = [];
  let segment = [];
  const flush = () => {
    for (const peak of segmentPeaks(segment)) candidates.push(peak);
    segment = [];
  };
  for (const point of points) {
    if (point.value !== null && inUVVisRange(point.x, range)) segment.push(point);
    else flush();
  }
  flush();
  const selected = [];
  for (const peak of candidates.filter((p) => p.prominence >= settings.minProminence && (p.halfProminenceWidthNm ?? 0) >= settings.minWidthNm).sort((a, b) => b.prominence - a.prominence || a.position - b.position)) {
    let lo = 0;
    let hi = selected.length;
    while (lo < hi) {
      const mid = lo + hi >>> 1;
      if (selected[mid].position < peak.position) lo = mid + 1;
      else hi = mid;
    }
    if (lo > 0 && peak.position - selected[lo - 1].position < settings.minSeparationNm || lo < selected.length && selected[lo].position - peak.position < settings.minSeparationNm) continue;
    selected.splice(lo, 0, peak);
    if (selected.length >= settings.maxPeaks) break;
  }
  return Object.freeze(selected);
}
function defaultUVVisPeaks(points, range, revision) {
  const differences = [];
  for (let i = 1; i < points.length; i++) {
    const a = points[i - 1], b = points[i];
    if (a.value !== null && b.value !== null && inUVVisRange(a.x, range) && inUVVisRange(b.x, range)) differences.push(b.value - a.value);
  }
  const median8 = (v) => {
    v.sort((a, b) => a - b);
    const m = Math.floor(v.length / 2);
    return v.length ? v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2 : 0;
  };
  const flips = differences.slice(1).filter((v, i) => v * differences[i] < 0).length;
  const center = median8(differences.slice()), noise = differences.length >= 16 && flips > differences.length / 4 ? median8(differences.map((v) => Math.abs(v - center))) / (0.6744897501960817 * Math.SQRT2) : 0;
  const settings = Object.freeze({ ...DEFAULT_UVVIS_PEAK_SETTINGS, minProminence: Math.max(DEFAULT_UVVIS_PEAK_SETTINGS.minProminence, 6 * noise) });
  return Object.freeze({ points: detectUVVisPeaks(points, range, settings), range, settings, revision });
}
function nearestUVVisIndex(points, x) {
  if (!points.length || !Number.isFinite(x)) return -1;
  if (x <= points[0].x) return 0;
  const last = points.length - 1;
  if (x >= points[last].x) return last;
  let lo = 0;
  let hi = last;
  while (lo + 1 < hi) {
    const mid = lo + hi >>> 1;
    if (points[mid].x <= x) lo = mid;
    else hi = mid;
  }
  return x - points[lo].x <= points[hi].x - x ? lo : hi;
}
function uvvisPeakMarks(points, peaks, edits) {
  const marks = /* @__PURE__ */ new Map();
  for (const peak of peaks ?? []) {
    const index = nearestUVVisIndex(points, peak.position);
    if (index < 0 || edits.excluded.includes(index)) continue;
    marks.set(index, { index, position: peak.position, absorbance: peak.absorbance, prominence: peak.prominence, manual: false });
  }
  for (const index of edits.manual) {
    if (!Number.isInteger(index) || index < 0 || index >= points.length || points[index].value === null) continue;
    const existing = marks.get(index);
    marks.set(index, existing ? { ...existing, manual: true } : { index, position: points[index].x, absorbance: points[index].value, prominence: 0, manual: true });
  }
  return [...marks.values()].sort((left, right) => left.index - right.index);
}

// src/modules/uvvis/state.ts
var initialUVVisState = { samples: [], activeId: null };
var colors = ["#38bdf8", "#fb923c", "#a78bfa", "#34d399", "#f472b6", "#facc15"];
var idleTask = () => ({ status: "idle", jobId: null, revision: null, error: null, kind: null });
function clearTasks(samples) {
  return samples.map((s) => s.task.status === "processing" || s.preview ? { ...s, preview: null, task: idleTask() } : s);
}
function invalidateReferences(samples, changedId) {
  return samples.map((s) => s.id !== changedId && (s.operations.some((op) => op.type === "blank" && op.referenceId === changedId) || s.preview?.result.operation.type === "blank" && s.preview.result.operation.referenceId === changedId) ? { ...s, preview: null, peaks: null, task: idleTask(), processingStale: s.processingStale || s.operations.some((op) => op.type === "blank" && op.referenceId === changedId) } : s);
}
function createUVVisSample(raw, id) {
  if (!id.trim()) throw new Error("\u6837\u54C1 ID \u4E0D\u80FD\u4E3A\u7A7A\u3002");
  const working = convertUVVisSignal(raw.points, raw.metadata.signalUnit, "absorbance");
  let peaks = null;
  try {
    peaks = defaultUVVisPeaks(working, null, 0);
  } catch {
    peaks = null;
  }
  return {
    id,
    name: raw.fileName,
    raw,
    working,
    revision: 0,
    operations: [],
    processingStale: false,
    preview: null,
    peaks,
    peakEdits: { manual: [], excluded: [] },
    peakLabels: { enabled: true },
    task: idleTask(),
    display: { visible: true, range: null, unit: raw.metadata.signalUnit, color: colors[0] },
    processingRange: null,
    analysisRange: null
  };
}
var EMPTY_EDITS = Object.freeze({ manual: Object.freeze([]), excluded: Object.freeze([]) });
function peakEdits(edits, length) {
  if (!edits) return EMPTY_EDITS;
  const clean = (values) => Object.freeze([...new Set(values)].filter((index) => Number.isSafeInteger(index) && index >= 0 && index < length).sort((a, b) => a - b));
  const manual = clean(edits.manual ?? []), excluded = clean(edits.excluded ?? []).filter((index) => !manual.includes(index));
  return Object.freeze({ manual, excluded: Object.freeze(excluded) });
}
function uvvisReducer(state, action) {
  if (action.type === "visibility") return { ...state, samples: state.samples.map((s) => ({ ...s, display: { ...s.display, visible: action.visible } })) };
  if (action.type === "normalize") {
    if (!action.ids.length) throw new Error("\u8BF7\u5148\u52FE\u9009\u6570\u636E\u3002");
    const active = state.samples.find((s) => s.id === state.activeId);
    if (!active) return state;
    if (action.enabled) for (const s of state.samples.filter((s2) => action.ids.includes(s2.id))) {
      const points = s.operations.length ? convertUVVisSignal(s.working, "absorbance", active.display.unit) : convertUVVisSignal(s.raw.points, s.raw.metadata.signalUnit, active.display.unit);
      if (points.reduce((max, p) => Math.max(max, p.value ?? -Infinity), -Infinity) <= 0) throw new Error("\u6570\u636E\u6CA1\u6709\u6B63\u5CF0\u503C\uFF0C\u65E0\u6CD5\u5F52\u4E00\u5316\u3002");
    }
    return { ...state, samples: state.samples.map((s) => action.ids.includes(s.id) ? { ...s, display: { ...s.display, normalized: action.enabled } } : s) };
  }
  if (action.type === "calibration") return { ...state, calibration: structuredClone(action.config) };
  if (action.type === "add") {
    if (!action.samples.length) return state;
    const all = [...state.samples, ...action.samples];
    if (all.length > UVVIS_LIMITS.samples || all.reduce((n, s) => n + s.raw.source.rows.length, 0) > UVVIS_LIMITS.points) throw new Error("\u8D85\u8FC7 32 \u6837\u54C1\u6216\u603B\u8BA1 500000 \u539F\u59CB\u6570\u636E\u884C\u3002");
    if (new Set(all.map((s) => s.id)).size !== all.length) throw new Error("\u6837\u54C1 ID \u91CD\u590D\u3002");
    const usedColors = new Set(state.samples.map((sample2) => sample2.display.color));
    const additions = action.samples.map((sample2, index) => {
      const color = colors.find((candidate) => !usedColors.has(candidate)) ?? colors[(state.samples.length + index) % colors.length];
      usedColors.add(color);
      return { ...sample2, display: { ...sample2.display, color } };
    });
    return { ...state, samples: [...clearTasks(state.samples), ...additions], activeId: state.activeId ?? action.samples[0].id };
  }
  const sample = state.samples.find((s) => s.id === action.id);
  if (!sample) return state;
  if (action.type === "select") return action.id === state.activeId ? state : { ...state, samples: clearTasks(state.samples), activeId: action.id };
  if (action.type === "delete") {
    if (state.samples.some((s) => s.operations.some((op) => op.type === "blank" && op.referenceId === action.id))) throw new Error("\u5176\u4ED6\u6837\u54C1\u4ECD\u5F15\u7528\u6B64\u7A7A\u767D\uFF1B\u8BF7\u5148\u91CD\u7F6E\u5F15\u7528\u6837\u54C1\uFF0C\u518D\u5220\u9664\u6587\u4EF6\u3002");
    const position = state.samples.findIndex((s) => s.id === action.id);
    const samples2 = clearTasks(state.samples.filter((s) => s.id !== action.id));
    const fallback = samples2[Math.min(position, samples2.length - 1)]?.id ?? null;
    return { ...state, samples: samples2, activeId: state.activeId === action.id ? fallback : state.activeId, ...state.calibration ? { calibration: { ...state.calibration, blankId: state.calibration.blankId === action.id ? null : state.calibration.blankId, rows: state.calibration.rows.filter((r) => r.sampleId !== action.id) } } : {} };
  }
  let next;
  if (action.type === "start") {
    if (state.activeId !== action.id || sample.revision !== action.revision || !action.jobId) throw new Error("\u6837\u54C1\u6216\u7248\u672C\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u8BA1\u7B97\u3002");
    if (sample.processingStale) throw new Error("\u7A7A\u767D\u5F15\u7528\u5DF2\u53D8\u5316\uFF1B\u8BF7\u91CD\u7F6E\u5F53\u524D\u6837\u54C1\u5E76\u91CD\u65B0\u5904\u7406\u3002");
    if (state.samples.some((s) => s.task.status === "processing")) throw new Error("\u5DF2\u6709\u4EFB\u52A1\u6B63\u5728\u8BA1\u7B97\uFF0C\u8BF7\u5148\u53D6\u6D88\u3002");
    next = { ...sample, preview: null, task: { status: "processing", kind: action.kind, jobId: action.jobId, revision: action.revision, error: null } };
  } else if (action.type === "cancel" || action.type === "error" || action.type === "preview" || action.type === "peaks") {
    if (sample.task.status !== "processing" || sample.task.jobId !== action.jobId || state.activeId !== action.id || action.type !== "cancel" && (sample.revision !== action.revision || sample.task.revision !== action.revision)) return state;
    if (action.type === "cancel") next = { ...sample, task: idleTask(), preview: null };
    else if (action.type === "error") next = { ...sample, task: { ...idleTask(), status: "error", error: action.message }, preview: null };
    else if (action.type === "preview") {
      if (sample.task.kind !== "processing") return state;
      const result = action.result;
      validateUVVisPoints(result.points);
      if (![result.affectedCount, result.uncoveredCount].every((n) => Number.isSafeInteger(n) && n >= 0 && n <= sample.working.length) || result.affectedCount < 2 || !Array.isArray(result.warnings) || result.warnings.some((w) => typeof w !== "string" || w.length > 1e4)) throw new Error("\u5904\u7406\u7ED3\u679C\u6458\u8981\u65E0\u6548\u3002");
      if (!["automaticBackground", "smoothing", "constantBackground", "anchorBackground", "blank"].includes(result.operation.type)) throw new Error("\u672A\u77E5\u5904\u7406\u7ED3\u679C\u3002");
      if (result.points.length !== sample.working.length || result.baseline.length !== sample.working.length || result.points.some((p, i) => p.x !== sample.working[i].x) || result.baseline.some((p, i) => p.x !== sample.working[i].x || p.value !== null && !Number.isFinite(p.value))) throw new Error("\u5904\u7406\u7ED3\u679C\u5750\u6807\u6216\u70B9\u6570\u5F02\u5E38\uFF1B\u4FDD\u7559\u73B0\u6709\u6570\u636E\u3002");
      if (JSON.stringify(result.operation.range) !== JSON.stringify(sample.processingRange)) throw new Error("\u5904\u7406\u8303\u56F4\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8\u3002");
      const operation = result.operation;
      if (operation.type === "blank") {
        const reference = state.samples.find((s) => s.id === operation.referenceId);
        if (!reference || reference.id === sample.id || reference.revision !== operation.referenceRevision) return { ...state, samples: state.samples.map((s) => s.id === sample.id ? { ...s, task: idleTask(), preview: null } : s) };
      }
      next = { ...sample, preview: { result, revision: sample.revision, jobId: action.jobId }, task: idleTask() };
    } else {
      if (sample.task.kind !== "peaks") return state;
      validateUVVisPeakSettings(action.settings);
      if (action.points.length > action.settings.maxPeaks || action.points.some((p) => ![p.position, p.absorbance, p.prominence].every(Number.isFinite) || sample.analysisRange && (p.position < sample.analysisRange[0] || p.position > sample.analysisRange[1]) || p.position < sample.working[0].x || p.position > sample.working[sample.working.length - 1].x || p.prominence <= 0 || p.halfProminenceWidthNm !== null && (!Number.isFinite(p.halfProminenceWidthNm) || p.halfProminenceWidthNm < 0))) throw new Error("\u68C0\u5CF0\u7ED3\u679C\u5F02\u5E38\uFF1B\u4FDD\u7559\u73B0\u6709\u6570\u636E\u3002");
      next = { ...sample, peaks: { points: Object.freeze(action.points.map((p) => Object.freeze({ ...p }))), range: sample.analysisRange, settings: Object.freeze({ ...action.settings }), revision: sample.revision }, task: idleTask() };
    }
  } else if (action.type === "clearPreview") next = { ...sample, preview: null, task: idleTask() };
  else if (action.type === "clearPeaks") next = { ...sample, peaks: defaultUVVisPeaks(sample.working, sample.analysisRange, sample.revision), task: idleTask() };
  else if (action.type === "peakEdit") {
    const length = sample.working.length;
    const valid2 = (values) => Array.isArray(values) && values.length <= 5e3 && values.every((index) => Number.isSafeInteger(index) && index >= 0 && index < length);
    if (!valid2(action.edits.manual) || !valid2(action.edits.excluded)) throw new Error("\u5CF0\u6807\u6CE8\u8BB0\u5F55\u65E0\u6548\u3002");
    next = { ...sample, peakEdits: peakEdits(action.edits, length) };
  } else if (action.type === "peakLabels") {
    if (typeof action.enabled !== "boolean") throw new Error("\u5CF0\u663E\u9690\u8BBE\u7F6E\u65E0\u6548\u3002");
    next = { ...sample, peakLabels: Object.freeze({ enabled: action.enabled }) };
  } else if (action.type === "applyPreview") {
    if (state.activeId !== sample.id || !sample.preview || sample.preview.revision !== sample.revision || sample.processingStale || state.samples.some((s) => s.task.status === "processing")) throw new Error("\u65E0\u53EF\u5E94\u7528\u7684\u6709\u6548\u9884\u89C8\uFF0C\u8BF7\u91CD\u65B0\u8BA1\u7B97\u3002");
    const result = sample.preview.result;
    const operation = result.operation;
    if (operation.type === "blank" && !state.samples.some((s) => s.id === operation.referenceId && s.revision === operation.referenceRevision)) throw new Error("\u7A7A\u767D\u5DF2\u53D8\u5316\uFF0C\u8BF7\u91CD\u65B0\u9884\u89C8\u3002");
    if (sample.operations.length >= 100) throw new Error("\u5904\u7406\u8BB0\u5F55\u8FBE\u5230100\u6761\u4E0A\u9650\uFF0C\u8BF7\u91CD\u7F6E\u6216\u53E6\u5EFA\u5DE5\u7A0B\u3002");
    const working = Object.freeze(result.points.map((p) => Object.freeze({ ...p })));
    next = { ...sample, working, revision: sample.revision + 1, operations: Object.freeze([...sample.operations, result.operation]), preview: null, peaks: defaultUVVisPeaks(working, sample.analysisRange, sample.revision + 1), task: idleTask() };
  } else if (action.type === "draft") next = { ...sample, draft: structuredClone(action.draft) };
  else if (action.type === "reset") {
    next = { ...createUVVisSample(sample.raw, sample.id), name: sample.name, revision: sample.revision + 1 };
    next.display.color = sample.display.color;
    next.peakLabels = { enabled: true };
    next.peaks = next.peaks ? { ...next.peaks, revision: next.revision } : null;
  } else if (action.type === "rename") {
    const name = action.name.trim();
    if (!name || name.length > 200) throw new Error("\u6837\u54C1\u540D\u79F0\u5FC5\u987B\u4E3A 1\u2013200 \u5B57\u3002");
    next = { ...sample, name };
  } else if (action.type === "range") {
    validateUVVisRange(action.range);
    next = {
      ...sample,
      [action.kind]: action.range === null ? null : Object.freeze([...action.range]),
      preview: null,
      task: idleTask(),
      ...action.kind === "analysisRange" ? { peaks: defaultUVVisPeaks(sample.working, action.range, sample.revision) } : {}
    };
  } else {
    const patch = action.patch;
    if (patch.range !== void 0) validateUVVisRange(patch.range);
    if (patch.unit !== void 0 && !UVVIS_SIGNAL_UNITS.includes(patch.unit)) throw new Error("\u663E\u793A\u4FE1\u53F7\u5355\u4F4D\u65E0\u6548\u3002");
    if (patch.color !== void 0 && !/^#[\da-f]{6}$/i.test(patch.color)) throw new Error("\u989C\u8272\u683C\u5F0F\u65E0\u6548\u3002");
    if (patch.visible !== void 0 && typeof patch.visible !== "boolean") throw new Error("\u53EF\u89C1\u6027\u65E0\u6548\u3002");
    next = { ...sample, display: { ...sample.display, ...patch, ...patch.range === void 0 ? {} : { range: patch.range === null ? null : Object.freeze([...patch.range]) } } };
  }
  const samples = state.samples.map((s) => s.id === action.id ? next : s);
  return { ...state, samples: action.type === "reset" || action.type === "applyPreview" ? invalidateReferences(samples, action.id) : samples };
}

// src/agentSkills/spectraflow/uvvisNative/instrumentBinary.ts
var InstrumentBinary = class {
  view;
  bytes;
  format;
  constructor(buffer, format) {
    this.format = format;
    this.view = new DataView(buffer);
    this.bytes = new Uint8Array(buffer);
    if (buffer.byteLength > 32 * 1024 * 1024) this.fail("\u6587\u4EF6\u8D85\u8FC7 32MB");
  }
  fail(message) {
    throw new Error(`${this.format}\uFF1A${message}\u3002\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u3001\u7248\u672C\u662F\u5426\u53D7\u652F\u6301\u53CA\u5F53\u524D\u6A21\u5757\u662F\u5426\u5339\u914D\u3002`);
  }
  span(offset, size, end = this.bytes.length) {
    if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(size) || offset < 0 || size < 0 || offset + size > end || end > this.bytes.length) this.fail("\u8BB0\u5F55\u6216\u6570\u636E\u6307\u9488\u8D8A\u754C");
  }
  u16(offset) {
    this.span(offset, 2);
    return this.view.getUint16(offset, true);
  }
  u32(offset) {
    this.span(offset, 4);
    return this.view.getUint32(offset, true);
  }
  f32(offset) {
    this.span(offset, 4);
    return this.view.getFloat32(offset, true);
  }
  f64(offset) {
    this.span(offset, 8);
    return this.view.getFloat64(offset, true);
  }
  text(offset, size) {
    this.span(offset, size);
    return new TextDecoder("windows-1252").decode(this.bytes.subarray(offset, offset + size)).replace(/\0.*$/s, "").trim();
  }
};
function instrumentSignature(buffer) {
  const bytes = new Uint8Array(buffer);
  const ascii = new TextDecoder().decode(bytes.subarray(0, 18));
  if (ascii.startsWith("IIHIDTAG")) return "fds";
  if (bytes[0] === 17 && ascii.slice(1) === "Varian UV-VIS-NIR") return "dsw";
  return null;
}

// src/agentSkills/spectraflow/uvvisNative/caryDsw.ts
function inspectCaryDsw(buffer, fileName) {
  const b = new InstrumentBinary(buffer, "Cary DSW");
  if (instrumentSignature(buffer) !== "dsw") b.fail("\u4E0D\u662F\u53EF\u8BC6\u522B\u7684 Varian UV-VIS-NIR \u6587\u4EF6");
  b.span(0, 66);
  const scans = [];
  let start = 66, total = 0;
  while (start < b.bytes.length) {
    if (scans.length >= UVVIS_LIMITS.samples) b.fail("\u5355\u6587\u4EF6\u8C31\u6570\u8D85\u8FC7 32");
    b.span(start, 1047);
    if (b.u32(start - 4) !== 15 || b.text(start, 15) !== "TContinuumStore") b.fail("\u5149\u8C31\u8BB0\u5F55\u7C7B\u522B\u4E0D\u652F\u6301");
    const size = b.u32(start + 15), end = start + size;
    b.span(start, size);
    if (b.u32(start + 19) !== 606 || b.u32(start + 23) !== 149 || b.text(start + 71, 4) !== "nacS") b.fail("\u5C1A\u4E0D\u652F\u6301\u8BE5\u8BB0\u5F55\u5E03\u5C40");
    const count = b.u32(start + 43);
    if (count < 2 || count > UVVIS_LIMITS.points || (total += count) > UVVIS_LIMITS.points) b.fail("\u6587\u4EF6\u70B9\u6570\u8D85\u8FC7 500000 \u6216\u4E0D\u8DB3 2 \u70B9");
    const data = start + 1047, metadata = data + count * 8, trailer = end - 104;
    b.span(data, count * 8, end);
    if (metadata >= trailer || b.u32(trailer) !== 100) b.fail("\u6570\u636E\u957F\u5EA6\u6216\u8BB0\u5F55\u5C3E\u90E8\u4E0D\u5339\u914D");
    const strings = [];
    let cursor = metadata;
    while (cursor < trailer) {
      b.span(cursor, 4, trailer);
      const length = b.u32(cursor);
      cursor += 4;
      if (length > 2e3) b.fail("\u5143\u4FE1\u606F\u5B57\u7B26\u4E32\u8FC7\u957F");
      b.span(cursor, length, trailer);
      const value = new TextDecoder("windows-1252").decode(b.bytes.subarray(cursor, cursor + length)).trim();
      if (/[\x00-\x08\x0b-\x1f]/.test(value)) b.fail("\u5143\u4FE1\u606F\u7ED3\u6784\u65E0\u6548");
      strings.push(value);
      cursor += length;
      if (strings.length > 256) b.fail("\u5143\u4FE1\u606F\u6570\u91CF\u8FC7\u591A");
    }
    if (!strings.some((s) => /^Scan Version 6\.6\./.test(s)) || !strings.some((s) => /^Collection Time:/.test(s))) b.fail("\u5C1A\u4E0D\u652F\u6301\u8BE5\u8F6F\u4EF6\u7248\u672C\u6216\u5143\u4FE1\u606F\u7F3A\u5931");
    const rows2 = Array.from({ length: count }, (_, i) => ({ line: i + 1, cells: [String(b.f32(data + i * 8)), String(b.f32(data + i * 8 + 4))] }));
    const xs = rows2.map((r) => Number(r.cells[0]));
    const ascending = xs[1] > xs[0];
    if (xs.some((x, i) => !Number.isFinite(x) || x <= 0 || i > 0 && (ascending ? x <= xs[i - 1] : x >= xs[i - 1]))) b.fail("\u6CE2\u957F\u5E8F\u5217\u65E0\u6548");
    const lo = Math.min(xs[0], xs[count - 1]), hi = Math.max(xs[0], xs[count - 1]);
    if (lo !== b.f32(start + 27) || hi !== b.f32(start + 31)) b.fail("\u6CE2\u957F\u8303\u56F4\u4E0E\u8BB0\u5F55\u5934\u4E0D\u5339\u914D");
    const title = strings[0] || `\u626B\u63CF ${scans.length + 1}`;
    const summary = strings.filter((s) => /^Collection Time:|^Scan Version |^Instrument\s|^Instrument Version/.test(s));
    scans.push({
      table: { fileName: `${fileName.slice(0, 120)} \xB7 ${title.slice(0, 55)} [${scans.length + 1}]`, headers: ["Wavelength (nm)", "Signal"], rows: rows2, columnCount: 2 },
      description: `\u539F\u751F Cary DSW\uFF1B\u6587\u4EF6 ${fileName}\uFF1B\u539F\u6807\u7B7E ${title}\uFF1B${summary.join("\uFF1B")}\u3002${count} \u70B9\uFF0C${lo}\u2013${hi} nm\u3002\u4FDD\u7559\u539F\u751F float32 \u6570\u503C\uFF1B\u7EB5\u8F74\u5355\u4F4D\u7531\u7528\u6237\u786E\u8BA4\u3002`
    });
    start = end;
  }
  if (!scans.length || start !== b.bytes.length) b.fail("\u6CA1\u6709\u5B8C\u6574\u5149\u8C31\u8BB0\u5F55");
  return scans;
}
function confirmCaryDsw(scans, options) {
  if ((options.xColumn ?? 0) !== 0 || (options.signalColumn ?? 1) !== 1 || (options.wavelengthUnit ?? "nm") !== "nm" || options.overrideHeaderUnits) throw new Error("DSW \u539F\u751F\u6CE2\u957F\u4E3A nm\uFF0C\u4E0D\u80FD\u66F4\u6362\u6570\u636E\u5217\u6216\u6CE2\u957F\u5355\u4F4D\u3002");
  return scans.map((scan) => confirmUVVisImport(scan.table, { ...options, wavelengthUnit: void 0, sourceKind: "user", sourceDescription: scan.description }));
}

// src/agentSkills/spectraflow/uvvisNative/native.ts
function toArrayBuffer(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function describeError(error) {
  return error instanceof Error ? error.message : String(error);
}
function rawSignal(row, column) {
  const cell = row?.cells[column]?.trim();
  if (!cell) return null;
  const value = Number(cell);
  return Number.isFinite(value) ? value : null;
}
function buildSample(index, name, description, data, error) {
  if (!data) {
    return {
      index,
      name,
      description,
      xColumn: -1,
      signalColumn: -1,
      wavelengthUnit: "nm",
      signalUnit: "absorbance",
      pointCount: 0,
      rawOrder: "unknown",
      firstRaw: [NaN, null],
      lastRaw: [NaN, null],
      defaultRangeNm: [NaN, NaN],
      points: [],
      report: { sourceRows: 0, invalidXLines: [], invalidSignalLines: [], reordered: false, duplicateCount: 0, warnings: [] },
      error
    };
  }
  const { points } = data;
  const firstSourceRow = data.source.rows[0];
  const lastSourceRow = data.source.rows[data.source.rows.length - 1];
  const x0 = firstSourceRow ? Number(firstSourceRow.cells[data.metadata.xColumn]) : NaN;
  const xn = lastSourceRow ? Number(lastSourceRow.cells[data.metadata.xColumn]) : NaN;
  const rawOrder = !Number.isFinite(x0) || !Number.isFinite(xn) || x0 === xn ? "unknown" : xn > x0 ? "ascending" : "descending";
  return {
    index,
    name,
    description,
    xColumn: data.metadata.xColumn,
    signalColumn: data.metadata.signalColumn,
    wavelengthUnit: data.metadata.wavelengthUnit,
    signalUnit: data.metadata.signalUnit,
    pointCount: points.length,
    rawOrder,
    firstRaw: [x0, rawSignal(firstSourceRow, data.metadata.signalColumn)],
    lastRaw: [xn, rawSignal(lastSourceRow, data.metadata.signalColumn)],
    defaultRangeNm: [points[0].x, points[points.length - 1].x],
    points,
    report: {
      sourceRows: data.report.sourceRows,
      invalidXLines: data.report.invalidXLines,
      invalidSignalLines: data.report.invalidSignalLines,
      reordered: data.report.reordered,
      duplicateCount: data.report.duplicateCount,
      warnings: data.report.warnings
    },
    error
  };
}
function formatFromSignature(signature) {
  return signature === "dsw" ? "dsw" : signature === "fds" ? "fds" : "text";
}
function splitLine(line, delimiter) {
  if (delimiter === " ") return line.trim().split(/\s+/);
  const d = delimiter ?? ",";
  return line.split(d).map((cell) => cell.trim().replace(/^"|"$/g, "").replace(/""/g, '"'));
}
function detectPairedShape(content) {
  const lines = content.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/).filter((line) => line.trim());
  if (lines.length < 3) return null;
  const delimiter = lines[0].includes("	") ? "	" : lines[0].includes(",") ? "," : " ";
  const rawLabels = splitLine(lines[0], delimiter);
  const hasTrailingCell = rawLabels.length % 2 === 1 && rawLabels[rawLabels.length - 1] === "";
  const labels = hasTrailingCell ? rawLabels.slice(0, -1) : rawLabels;
  if (labels.length < 2 || labels.length % 2 !== 0 || labels.some((label, i) => i % 2 === 1 ? label !== "" : !new RegExp("\\p{L}", "u").test(label))) return null;
  const rawUnits = splitLine(lines[1], delimiter);
  if (rawUnits.length !== rawLabels.length) return null;
  const unitHeaders = hasTrailingCell ? rawUnits.slice(0, -1) : rawUnits;
  if (unitHeaders.length !== labels.length) return null;
  const pairsOk = unitHeaders.every((header, i) => i % 2 === 0 ? /^wavelength\s*\(nm\)$/i.test(header.trim()) : /^(abs|absorbance)$/i.test(header.trim()));
  return pairsOk ? { names: labels.filter((_, i) => i % 2 === 0), unitHeaders, columnCount: rawLabels.length } : null;
}
function pairedRest(content) {
  const lines = content.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/);
  while (lines.length && !lines[0].trim()) lines.shift();
  lines.shift();
  return lines;
}
function independentLabels(names) {
  const reserved = new Set(names);
  const used = /* @__PURE__ */ new Set();
  return names.map((name) => {
    if (!used.has(name)) {
      used.add(name);
      return name;
    }
    let n = 2;
    let candidate = `${name} (${n})`;
    while (used.has(candidate) || reserved.has(candidate)) {
      n += 1;
      candidate = `${name} (${n})`;
    }
    used.add(candidate);
    return candidate;
  });
}
function pairedTable(content, name, shape) {
  const table = inspectUVVisText(pairedRest(content).join("\n"), name);
  if (table.columnCount !== shape.columnCount || shape.names.some((_, i) => table.headers?.[2 * i] !== shape.unitHeaders[2 * i] || table.headers?.[2 * i + 1] !== shape.unitHeaders[2 * i + 1])) {
    throw new Error("UV-Vis \u914D\u5BF9\u6837\u54C1\u8868\u5934\u5F02\u5E38\u3002");
  }
  if (shape.names.length > UVVIS_LIMITS.samples || shape.names.length * table.rows.length > UVVIS_LIMITS.points) {
    throw new Error("\u53EF\u8BFB\u53D6\u7684\u8C31\u6570\u6216\u70B9\u6570\u8D85\u51FA\u9650\u5236\u3002");
  }
  return table;
}
function analyze(input, confirm) {
  const { name, bytes } = input;
  const signature = bytes.byteLength >= 18 ? instrumentSignature(toArrayBuffer(bytes)) : null;
  const evidence = [];
  const base = { fileName: name, byteLength: bytes.byteLength, signature, evidence };
  if (bytes.byteLength > UVVIS_LIMITS.fileBytes) {
    return { ...base, format: formatFromSignature(signature), error: "\u6587\u4EF6\u8D85\u8FC7 32MB\u3002", samples: [] };
  }
  if (signature === "fds") {
    return { ...base, format: "fds", error: "\u68C0\u6D4B\u5230 Hitachi FDS \u7B7E\u540D\uFF1B\u8BE5\u539F\u751F\u683C\u5F0F\u5C5E\u4E8E PL\uFF0C\u4E0D\u5C5E\u4E8E UV-Vis \u6A21\u5757\u3002", samples: [] };
  }
  if (signature === "dsw") {
    try {
      const scans = inspectCaryDsw(toArrayBuffer(bytes), name);
      evidence.push(`\u539F\u751F\u7B7E\u540D \u201CVarian UV-VIS-NIR\u201D\uFF1B\u8BB0\u5F55\u6570 ${scans.length}`);
      if (scans[0]) evidence.push(scans[0].description);
      const samples = scans.map((scan, i) => {
        try {
          const [data] = confirmCaryDsw([scan], confirm);
          return {
            summary: buildSample(i, scan.table.fileName, scan.description, data, null),
            data,
            label: data.fileName,
            sourceLabel: data.fileName,
            sourceTable: scan.table
          };
        } catch (error) {
          return {
            summary: buildSample(i, scan.table.fileName, scan.description, null, describeError(error)),
            data: null,
            label: scan.table.fileName,
            sourceLabel: scan.table.fileName,
            sourceTable: scan.table
          };
        }
      });
      return { ...base, format: "dsw", error: null, samples };
    } catch (error) {
      return { ...base, format: "dsw", error: describeError(error), samples: [] };
    }
  }
  try {
    const content = input.text ?? new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    const shape = detectPairedShape(content);
    if (shape) {
      const table2 = pairedTable(content, name, shape);
      evidence.push(`\u9996\u884C\u6837\u54C1\u6807\u7B7E\uFF1A${shape.names.join("\u3001")}`);
      evidence.push(`\u5355\u4F4D\u884C\uFF1A${shape.unitHeaders.join(" | ")}`);
      const labels = independentLabels(shape.names);
      const samples2 = shape.names.map((sourceLabel, i) => {
        const label = labels[i];
        try {
          const data = confirmUVVisImport(table2, {
            xColumn: i * 2,
            signalColumn: i * 2 + 1,
            ...confirm,
            sourceDescription: confirm.sourceDescription ?? `\u914D\u5BF9\u5217\u6587\u5B57\u8C31 \xB7 \u539F\u6837\u54C1\u540D\uFF1A${sourceLabel}`
          });
          return {
            // Override only fileName; data.source stays the original shared table.
            summary: buildSample(i, label, `\u914D\u5BF9\u5217 ${i * 2 + 1}/${i * 2 + 2}\uFF0C\u539F\u6837\u54C1\u540D ${sourceLabel}`, data, null),
            data: { ...data, fileName: label },
            label,
            sourceLabel,
            sourceTable: table2
          };
        } catch (error) {
          return {
            summary: buildSample(i, label, `\u914D\u5BF9\u5217 ${i * 2 + 1}/${i * 2 + 2}`, null, describeError(error)),
            data: null,
            label,
            sourceLabel,
            sourceTable: table2
          };
        }
      });
      return { ...base, format: "text-paired", error: null, samples: samples2 };
    }
    const table = inspectUVVisText(content, name);
    const plans = uvvisColumnPlans(table);
    evidence.push(`\u8868\u5934\uFF1A${table.headers?.join(" | ") ?? "\uFF08\u65E0\u8868\u5934\uFF09"}`);
    evidence.push(`\u5217\u6570 ${table.columnCount}\uFF0C\u6570\u636E\u884C ${table.rows.length}`);
    const samples = plans.map((plan, i) => {
      try {
        const data = confirmUVVisImport(plan.table, { ...plan.options, ...confirm });
        return {
          summary: buildSample(i, plan.table.fileName, `\u6587\u5B57\u8C31\u7B2C ${plan.options.signalColumn + 1} \u5217`, data, null),
          data,
          label: data.fileName,
          sourceLabel: data.fileName,
          sourceTable: plan.table
        };
      } catch (error) {
        return {
          summary: buildSample(i, plan.table.fileName, `\u6587\u5B57\u8C31\u7B2C ${plan.options.signalColumn + 1} \u5217`, null, describeError(error)),
          data: null,
          label: plan.table.fileName,
          sourceLabel: plan.table.fileName,
          sourceTable: plan.table
        };
      }
    });
    return { ...base, format: "text", error: null, samples };
  } catch (error) {
    return { ...base, format: formatFromSignature(signature), error: describeError(error), samples: [] };
  }
}
function strictSamples(input, confirm) {
  const a = analyze(input, confirm);
  if (a.error) throw new Error(a.error);
  const failures = a.samples.filter((sample) => !sample.data);
  if (failures.length) throw new Error(failures.map((sample) => `${sample.summary.name}\uFF1A${sample.summary.error}`).join("\uFF1B"));
  return a.samples.map((sample) => ({
    label: sample.label,
    sourceLabel: sample.sourceLabel,
    data: sample.data,
    sourceTable: sample.sourceTable
  }));
}
function readUvvisNativeWireSamples(input, confirm = {}) {
  return strictSamples(input, confirm).map((sample, index) => ({ index, ...sample }));
}

// src/agentSkills/spectraflow/uvvis.ts
var workspaceUrl = "https://www.spectraflow.cn/?module=uvvis";
var sampleId = "spectraflow-uvvis-1";
function toArrayBuffer2(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function preparePreview(text2, name, units, range) {
  const table = inspectUVVisText(text2, name);
  if (table.columnCount !== 2) throw new Error("\u9996\u7248\u652F\u6301\u4E24\u5217\u3001\u5355\u6761 UV-Vis \u5149\u8C31\u3002\u8BF7\u4ECE\u4EEA\u5668\u8F6F\u4EF6\u5355\u72EC\u5BFC\u51FA\u4E00\u6761\u8C31\u3002");
  const [{ options }] = uvvisColumnPlans(table);
  const headers = table.headers ?? [];
  const hints = inspectUVVisHeaders(headers[options.xColumn], headers[options.signalColumn]);
  const wavelengthUnit = units.wavelengthUnit ?? hints.wavelengthUnit;
  const signalUnit = units.signalUnit ?? hints.signalUnit;
  if (units.wavelengthUnit && (hints.wavelengthConflict || hints.wavelengthUnit && units.wavelengthUnit !== hints.wavelengthUnit) || units.signalUnit && (hints.signalConflict || hints.signalUnit && units.signalUnit !== hints.signalUnit)) {
    throw new Error("\u6307\u5B9A\u5355\u4F4D\u4E0E\u8868\u5934\u51B2\u7A81\uFF0C\u8BF7\u5148\u6838\u5BF9\u5E76\u4FEE\u6B63\u6587\u4EF6\u3002");
  }
  if (!wavelengthUnit || !signalUnit) {
    const columns = uvvisRawColumns(table, options.xColumn, options.signalColumn);
    return {
      kind: "raw",
      technique: "uvvis",
      name,
      ...columns,
      xLabel: hints.wavelengthUnit ? `\u6CE2\u957F\uFF08${hints.wavelengthUnit}\uFF09` : "\u6A2A\u5750\u6807\uFF08\u5355\u4F4D\u672A\u6CE8\u660E\uFF09",
      yLabel: hints.signalUnit ? signalUnitLabel(hints.signalUnit) : "\u539F\u59CB\u4FE1\u53F7\uFF08\u5355\u4F4D\u672A\u6CE8\u660E\uFF09"
    };
  }
  const raw = confirmUVVisImport(table, { ...options, ...units });
  const state = { activeId: sampleId, samples: [createUVVisSample(raw, sampleId)] };
  return { kind: "uvvis", technique: "uvvis", state: withViewRange(state, range), initialRange: range, notes: [] };
}
function withViewRange(state, range) {
  const sample = state.samples.find((item) => item.id === state.activeId) ?? state.samples[0];
  if (!sample) throw new Error("\u6CA1\u6709\u5F53\u524D\u6837\u54C1\u3002");
  if (range && (range[0] < sample.raw.points[0].x || range[1] > sample.raw.points[sample.raw.points.length - 1].x)) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08nm\uFF09\u3002");
  }
  return uvvisReducer(state, { type: "display", id: sample.id, patch: { range } });
}
function prepareUvvisPreview(input, options) {
  const bytes = input.bytes;
  const signature = bytes.byteLength >= 18 ? instrumentSignature(toArrayBuffer2(bytes)) : null;
  let text2;
  let useNative = signature === "dsw";
  if (signature === "fds") throw new Error("\u68C0\u6D4B\u5230 Hitachi FDS \u7B7E\u540D\uFF1B\u8BE5\u539F\u751F\u683C\u5F0F\u5C5E\u4E8E PL\uFF0C\u4E0D\u5C5E\u4E8E UV-Vis \u6A21\u5757\u3002");
  if (!useNative) {
    text2 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    const table = inspectUVVisText(text2, input.name);
    if (table.columnCount > 2) useNative = true;
  }
  if (!useNative) {
    const preview2 = preparePreview(text2, input.name, { wavelengthUnit: options.wavelengthUnit, signalUnit: options.signalUnit }, options.range);
    return { preview: preview2, summary: preview2.kind === "uvvis" ? summarizeUvvisPreview(preview2) : null };
  }
  const confirm = {
    wavelengthUnit: options.wavelengthUnit,
    signalUnit: options.signalUnit,
    overrideHeaderUnits: options.overrideHeaderUnits
  };
  const wire = readUvvisNativeWireSamples({ name: input.name, bytes, text: text2 }, confirm);
  const samples = wire.map((sample, index) => createUVVisSample(sample.data, index === 0 ? sampleId : `spectraflow-uvvis-${index + 1}`));
  let state = uvvisReducer(initialUVVisState, { type: "add", samples });
  if (options.range) state = withViewRange(state, options.range);
  const preview = { kind: "uvvis", technique: "uvvis", state, initialRange: options.range, notes: [] };
  return { preview, summary: summarizeUvvisPreview(preview) };
}
function prepareUvvisMultiPreview(inputs, options) {
  const merged = [];
  const usedNames = /* @__PURE__ */ new Map();
  let counter = 0;
  for (const input of inputs) {
    const prepared = prepareUvvisPreview(input, options);
    if (prepared.preview.kind !== "uvvis") {
      throw new Error(`${input.name}\uFF1A\u8BE5\u6587\u4EF6\u7684\u6CE2\u957F/\u4FE1\u53F7\u5355\u4F4D\u5F85\u786E\u8BA4\uFF0C\u65E0\u6CD5\u5E76\u5165\u591A\u6587\u4EF6 UV-Vis \u5BF9\u6BD4\u9884\u89C8\u3002\u8BF7\u7528 --wavelength-unit / --signal-unit \u6307\u5B9A\u5355\u4F4D\uFF0C\u6216\u6539\u7528\u5E26\u5355\u4F4D\u8868\u5934\u7684\u6587\u4EF6\u3002`);
    }
    for (const sample of prepared.preview.state.samples) {
      counter += 1;
      const base = sample.name || input.name;
      const occurrence = (usedNames.get(base) ?? 0) + 1;
      usedNames.set(base, occurrence);
      merged.push({ ...sample, id: `spectraflow-uvvis-${counter}`, name: occurrence === 1 ? base : `${base}\uFF08${occurrence}\uFF09` });
    }
  }
  let state = uvvisReducer(initialUVVisState, { type: "add", samples: merged });
  if (options.range) {
    const low = Math.min(...state.samples.map((sample) => sample.raw.points[0].x));
    const high = Math.max(...state.samples.map((sample) => sample.raw.points[sample.raw.points.length - 1].x));
    if (options.range[0] < low || options.range[1] > high) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08nm\uFF09\u3002");
    state = withViewRange(state, options.range);
  }
  const preview = { kind: "uvvis", technique: "uvvis", state, initialRange: options.range, notes: [] };
  return { preview, summary: summarizeUvvisPreview(preview) };
}
function rawOrderOf(sample) {
  const table = sample.raw.source;
  const rows2 = table.rows;
  if (!rows2.length) return "unknown";
  const x0 = Number(rows2[0].cells[sample.raw.metadata.xColumn]);
  const xn = Number(rows2[rows2.length - 1].cells[sample.raw.metadata.xColumn]);
  if (!Number.isFinite(x0) || !Number.isFinite(xn) || x0 === xn) return "unknown";
  return xn > x0 ? "ascending" : "descending";
}
function summarizeUvvisPreview(preview) {
  const state = preview.state;
  const active = state.samples.find((sample) => sample.id === state.activeId) ?? state.samples[0];
  const spectra = state.samples.map((sample) => {
    const marks = uvvisPeakMarks(sample.working, sample.peaks?.points ?? null, sample.peakEdits);
    return {
      id: sample.id,
      name: sample.name,
      sourceDescription: sample.raw.metadata.sourceDescription,
      points: sample.raw.points.length,
      xRange: [sample.raw.points[0].x, sample.raw.points[sample.raw.points.length - 1].x],
      wavelengthUnit: "nm",
      signalUnit: sample.raw.metadata.signalUnit,
      displayUnit: sample.display.unit,
      wavelengthUnitSource: sample.raw.metadata.wavelengthUnitSource,
      signalUnitSource: sample.raw.metadata.signalUnitSource,
      rawOrder: rawOrderOf(sample),
      reportWarnings: [...sample.raw.report.warnings],
      operations: sample.operations.map((operation) => operation.type),
      normalized: Boolean(sample.display.normalized),
      visible: sample.display.visible,
      peakCount: marks.length,
      peakPositions: marks.map((mark) => mark.position),
      peaks: marks.map((mark) => ({
        position: mark.position,
        absorbance: mark.absorbance,
        prominence: mark.prominence,
        manual: mark.manual
      })),
      peakSettings: sample.peaks?.settings ?? null
    };
  });
  const fullRange = [
    Math.min(...state.samples.map((sample) => sample.raw.points[0].x)),
    Math.max(...state.samples.map((sample) => sample.raw.points[sample.raw.points.length - 1].x))
  ];
  const warnings = [];
  for (const sample of state.samples) {
    for (const warning of sample.raw.report.warnings) warnings.push(`${sample.name}\uFF1A${warning}`);
  }
  if (signatureHint(active)) warnings.push("\u7EB5\u8F74\u5355\u4F4D\u7531\u7528\u6237\u786E\u8BA4\uFF1B\u672A\u63A8\u7B97\u6D53\u5EA6\u6216\u6821\u51C6\u66F2\u7EBF\u3002");
  return {
    kind: "uvvis",
    technique: "uvvis",
    workspaceUrl,
    sampleCount: state.samples.length,
    activeName: active.name,
    viewMode: state.samples.length > 1 ? "comparison" : "sample",
    activeSignalUnit: active.raw.metadata.signalUnit,
    activeDisplayUnit: active.display.unit,
    displayUnitLabel: signalUnitLabel(active.display.unit),
    fullRange,
    initialRange: preview.initialRange,
    spectra,
    ...state.samples.length > 1 ? {
      comparison: {
        mode: "comparison",
        visibleNames: state.samples.filter((sample) => sample.display.visible).map((sample) => sample.name),
        omitted: 0
      }
    } : {},
    warnings
  };
}
function signatureHint(sample) {
  return sample.raw.metadata.signalUnitSource === "user";
}
function initialExportScope(state, options = {}) {
  const active = state.samples.find((sample) => sample.id === state.activeId) ?? state.samples[0];
  const comparing = options.comparing ?? state.samples.length > 1;
  const ids = comparing ? state.samples.filter((sample) => sample.display.visible).map((sample) => sample.id) : [active.id];
  const scope = { ids, range: comparing ? null : active.display.range };
  const { curves } = uvvisDisplayModel(state, scope);
  const labels = curves.flatMap((curve) => {
    const sample = state.samples.find((item) => item.id === curve.id);
    if (!sample || !sample.peakLabels.enabled) return [];
    return uvvisPeakMarks(sample.working, sample.peaks?.points ?? null, sample.peakEdits).flatMap((mark) => {
      const point = curve.points[mark.index];
      return point?.value != null ? [{ x: point.x, y: point.value, text: mark.position.toFixed(2), sampleId: sample.id }] : [];
    });
  });
  return { ...scope, labels };
}

// src/utils/witecParser.ts
var MAGIC = /* @__PURE__ */ new Set(["WIT_PRCT", "WIT_DATA", "WIT_PR06", "WIT_DA06"]);
var decoder = new TextDecoder("windows-1252");
function direct(tag, name) {
  return tag?.children.find((child) => child.name === name) ?? null;
}
function path(tag, ...names) {
  let current = tag ?? null;
  for (const name of names) current = direct(current, name);
  return current;
}
function scalar(tag) {
  if (!tag) return null;
  if (Array.isArray(tag.data)) return tag.data.length > 0 ? tag.data[0] : null;
  if (tag.data instanceof Uint8Array) return tag.data.length > 0 ? tag.data[0] : null;
  return tag.data;
}
function numberScalar(tag, label) {
  const raw = scalar(tag);
  const value = Number(raw);
  if (raw === null || !Number.isFinite(value)) throw new Error(`WITec \u6587\u4EF6\u7F3A\u5C11\u6709\u6548\u7684 ${label}\u3002`);
  return value;
}
function readStringArray(view, start, end) {
  const values = [];
  let offset = start;
  while (offset < end) {
    if (offset + 4 > end) throw new Error("WITec \u5B57\u7B26\u4E32\u8BB0\u5F55\u5DF2\u622A\u65AD\u3002");
    const length = view.getUint32(offset, true);
    offset += 4;
    if (offset + length > end) throw new Error("WITec \u5B57\u7B26\u4E32\u957F\u5EA6\u8D85\u51FA\u8BB0\u5F55\u8FB9\u754C\u3002");
    values.push(decoder.decode(new Uint8Array(view.buffer, view.byteOffset + offset, length)));
    offset += length;
  }
  return values.length === 1 ? values[0] : values;
}
function readNumericPayload(view, type, start, end) {
  const sizes = { 2: 8, 3: 4, 4: 8, 5: 4, 6: 2, 7: 1, 8: 1 };
  const size = sizes[type];
  if (!size || (end - start) % size !== 0) throw new Error(`\u4E0D\u652F\u6301\u6216\u635F\u574F\u7684 WITec \u6807\u7B7E\u7C7B\u578B\uFF1A${type}\u3002`);
  if (type === 7) return new Uint8Array(view.buffer.slice(view.byteOffset + start, view.byteOffset + end));
  const values = [];
  for (let offset = start; offset < end; offset += size) {
    if (type === 2) values.push(view.getFloat64(offset, true));
    else if (type === 3) values.push(view.getFloat32(offset, true));
    else if (type === 4) values.push(Number(view.getBigInt64(offset, true)));
    else if (type === 5) values.push(view.getInt32(offset, true));
    else if (type === 6) values.push(view.getUint16(offset, true));
    else if (type === 8) values.push(view.getUint8(offset) !== 0);
  }
  return values;
}
function readTag(view, headerOffset, fileOffset = 0) {
  if (headerOffset + 4 > view.byteLength) throw new Error("WITec \u6807\u7B7E\u5934\u5DF2\u622A\u65AD\u3002");
  const nameLength = view.getUint32(headerOffset, true);
  const nameStart = headerOffset + 4;
  const typeOffset = nameStart + nameLength;
  if (nameLength > 1e6 || typeOffset + 20 > view.byteLength) throw new Error("WITec \u6807\u7B7E\u5934\u65E0\u6548\u3002");
  const name = decoder.decode(new Uint8Array(view.buffer, view.byteOffset + nameStart, nameLength));
  const type = view.getUint32(typeOffset, true);
  const start = Number(view.getBigUint64(typeOffset + 4, true)) - fileOffset;
  const end = Number(view.getBigUint64(typeOffset + 12, true)) - fileOffset;
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < typeOffset + 20 || end < start || end > view.byteLength) {
    throw new Error(`WITec \u6807\u7B7E ${name || "(\u672A\u547D\u540D)"} \u7684\u6570\u636E\u8FB9\u754C\u65E0\u6548\u3002`);
  }
  if (type === 0) {
    const children2 = [];
    let offset = start;
    while (offset < end) {
      const child = readTag(view, offset, fileOffset);
      children2.push(child.tag);
      if (child.nextOffset <= offset || child.nextOffset > end) throw new Error("WITec \u5B50\u6807\u7B7E\u8D85\u51FA\u7236\u8BB0\u5F55\u8FB9\u754C\u3002");
      offset = child.nextOffset;
    }
    return { tag: { name, type, data: null, children: children2 }, nextOffset: end };
  }
  const data = type === 9 ? readStringArray(view, start, end) : readNumericPayload(view, type, start, end);
  return { tag: { name, type, data, children: [] }, nextOffset: end };
}
function decodeGraphValues(raw, dataType) {
  const view = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  const sizes = { 1: 8, 2: 4, 3: 2, 4: 1, 5: 4, 6: 2, 7: 1, 8: 1, 9: 4, 10: 8 };
  const size = sizes[dataType];
  if (!size || raw.byteLength % size !== 0) throw new Error(`\u4E0D\u652F\u6301\u7684 WITec Graph DataType\uFF1A${dataType}\u3002`);
  const values = [];
  for (let offset = 0; offset < raw.byteLength; offset += size) {
    if (dataType === 1) values.push(Number(view.getBigInt64(offset, true)));
    else if (dataType === 2) values.push(view.getInt32(offset, true));
    else if (dataType === 3) values.push(view.getInt16(offset, true));
    else if (dataType === 4) values.push(view.getInt8(offset));
    else if (dataType === 5) values.push(view.getUint32(offset, true));
    else if (dataType === 6) values.push(view.getUint16(offset, true));
    else if (dataType === 7 || dataType === 8) values.push(view.getUint8(offset));
    else if (dataType === 9) values.push(view.getFloat32(offset, true));
    else if (dataType === 10) values.push(view.getFloat64(offset, true));
  }
  return values;
}
function dataEntries(root) {
  const dataRoot = direct(root, "Data");
  if (!dataRoot) throw new Error("WITec \u9879\u76EE\u4E2D\u6CA1\u6709 Data \u5BF9\u8C61\u6811\u3002");
  const count = numberScalar(direct(dataRoot, "NumberOfData"), "NumberOfData");
  const entries = [];
  for (let index = 0; index < count; index += 1) {
    const className = String(scalar(direct(dataRoot, `DataClassName ${index}`)) ?? "");
    const tag = direct(dataRoot, `Data ${index}`);
    if (!className || !tag) break;
    const tdata = direct(tag, "TData");
    entries.push({
      id: numberScalar(direct(tdata, "ID"), `Data ${index} ID`),
      className,
      caption: String(scalar(direct(tdata, "Caption")) ?? `Spectrum ${index + 1}`),
      tag
    });
  }
  return entries;
}
function firstNumber(tag, ...names) {
  for (const name of names) {
    const child = direct(tag, name);
    if (child) return numberScalar(child, name);
  }
  throw new Error(`WITec \u5149\u8C31\u6807\u5B9A\u7F3A\u5C11 ${names.join("/")}\u3002`);
}
function numericArray(tag, label) {
  if (!tag || !Array.isArray(tag.data)) throw new Error(`WITec \u5149\u8C31\u6807\u5B9A\u7F3A\u5C11 ${label}\u3002`);
  return tag.data.map(Number);
}
function transformAxis(payload, pointCount2) {
  if (!payload) throw new Error("WITec \u6A2A\u8F74 Transformation \u6570\u636E\u7F3A\u5931\u3002");
  const index = Array.from({ length: pointCount2 }, (_, value) => value);
  if (payload.name === "TDSpectralTransformation") {
    const type = numberScalar(direct(payload, "SpectralTransformationType"), "SpectralTransformationType");
    if (type === 0) {
      const coefficients = numericArray(direct(payload, "Polynom"), "Polynom").slice(0, 3);
      return index.map((value) => coefficients.reduce((sum, coefficient, order) => sum + coefficient * value ** order, 0));
    }
    if (type === 1) {
      const nC = firstNumber(payload, "nC");
      const lambdaC = firstNumber(payload, "LambdaC");
      const gamma = firstNumber(payload, "Gamma");
      const delta = firstNumber(payload, "Delta");
      const m = firstNumber(payload, "m");
      const d = firstNumber(payload, "d");
      const pixelWidth = firstNumber(payload, "x");
      const focalLength = firstNumber(payload, "f");
      const alpha = Math.asin(lambdaC * m / d / (2 * Math.cos(gamma / 2))) - gamma / 2;
      const lh = focalLength * Math.cos(delta);
      const hCenter = focalLength * Math.sin(delta);
      const betaCenter = gamma + alpha;
      const betaH = betaCenter - delta;
      return index.map((value) => {
        const h = pixelWidth * (nC - value) - hCenter;
        const beta = betaH - Math.atan2(h, lh);
        return d / m * (Math.sin(alpha) + Math.sin(beta));
      });
    }
    if (type === 2) {
      const coefficients = numericArray(direct(payload, "FreePolynom"), "FreePolynom");
      const order = Math.min(numberScalar(direct(payload, "FreePolynomOrder"), "FreePolynomOrder"), coefficients.length - 1);
      const start = firstNumber(payload, "FreePolynomStartBin");
      const stop = Math.max(start, firstNumber(payload, "FreePolynomStopBin"));
      const polynomial = (value) => coefficients.slice(0, order + 1).reduce((sum, coefficient, degree) => sum + coefficient * value ** degree, 0);
      return index.map((value) => polynomial(Math.min(stop, Math.max(start, value))));
    }
    throw new Error(`\u6682\u4E0D\u652F\u6301 WITec SpectralTransformationType ${type}\u3002`);
  }
  throw new Error(`\u6682\u4E0D\u652F\u6301 WITec \u6A2A\u8F74\u8F6C\u6362\u7C7B\u578B ${payload.name}\u3002`);
}
function ramanShiftAxis(transform, interpretation, pointCount2) {
  const wavelengths = transformAxis(transform, pointCount2);
  const excitation = numberScalar(direct(interpretation, "ExcitationWaveLength"), "ExcitationWaveLength");
  if (!(excitation > 0) || wavelengths.some((value) => !(value > 0) || !Number.isFinite(value))) {
    throw new Error("WITec \u5149\u8C31\u8F74\u6807\u5B9A\u7684\u6FC0\u5149\u6CE2\u957F\u6216\u5149\u8C31\u8F74\u65E0\u6548\u3002");
  }
  return wavelengths.map((wavelength) => 1e7 * (1 / excitation - 1 / wavelength));
}
function readWitecRamanCalibration(transform, interpretation, pointCount2) {
  function calibrationTag(record, name) {
    const { tag, nextOffset } = readTag(new DataView(record.bytes), 0, record.fileOffset);
    if (tag.name !== name || tag.type !== 0 || nextOffset !== record.bytes.byteLength || numberScalar(direct(tag, "Version"), "\u6807\u5B9A\u8BB0\u5F55\u7248\u672C") !== 0) {
      throw new Error("\u65E0\u6CD5\u8BC6\u522B WITec \u5149\u8C31\u8F74\u6807\u5B9A\u8BB0\u5F55\u3002");
    }
    return tag;
  }
  return ramanShiftAxis(
    calibrationTag(transform, "TDSpectralTransformation"),
    calibrationTag(interpretation, "TDSpectralInterpretation"),
    pointCount2
  );
}
function graphToCandidate(entry, byId, sourceFileName) {
  const graph = direct(entry.tag, "TDGraph");
  if (!graph) return null;
  const sizeX = numberScalar(direct(graph, "SizeX"), "SizeX");
  const sizeY = numberScalar(direct(graph, "SizeY"), "SizeY");
  const pointCount2 = numberScalar(direct(graph, "SizeGraph"), "SizeGraph");
  if (sizeX !== 1 || sizeY !== 1 || pointCount2 < 20) return null;
  const raw = path(graph, "GraphData", "Data")?.data;
  if (!(raw instanceof Uint8Array)) throw new Error(`WITec \u5149\u8C31 ${entry.caption} \u7684\u5F3A\u5EA6\u6570\u636E\u7F3A\u5931\u3002`);
  const dataType = numberScalar(path(graph, "GraphData", "DataType"), "GraphData DataType");
  const yAxis = decodeGraphValues(raw, dataType);
  if (yAxis.length !== pointCount2 || yAxis.some((value) => !Number.isFinite(value))) {
    throw new Error(`WITec \u5149\u8C31 ${entry.caption} \u7684\u5F3A\u5EA6\u6570\u7EC4\u957F\u5EA6\u6216\u6570\u503C\u65E0\u6548\u3002`);
  }
  const transformId = numberScalar(direct(graph, "XTransformationID"), "XTransformationID");
  const interpretationId = numberScalar(direct(graph, "XInterpretationID"), "XInterpretationID");
  const transform = byId.get(transformId);
  const interpretation = byId.get(interpretationId);
  if (!transform || !interpretation || interpretation.className !== "TDSpectralInterpretation") {
    throw new Error(`WITec \u5149\u8C31 ${entry.caption} \u7F3A\u5C11\u53EF\u8BC6\u522B\u7684\u5149\u8C31\u8F74\u6807\u5B9A\u3002`);
  }
  const xAxis = ramanShiftAxis(direct(transform.tag, transform.className), direct(interpretation.tag, "TDSpectralInterpretation"), pointCount2);
  const fileName = `${sourceFileName.replace(/\.wip$/i, "")} [${entry.caption}].wip`;
  return {
    id: entry.id,
    caption: entry.caption,
    pointCount: pointCount2,
    xMin: Math.min(...xAxis),
    xMax: Math.max(...xAxis),
    spectrumData: {
      xAxis,
      yAxis,
      xLabel: "Raman Shift (cm\u207B\xB9)",
      yLabel: "Intensity",
      fileName,
      parsedAt: /* @__PURE__ */ new Date(),
      inferredType: "raman"
    }
  };
}
function parseWitecProject(buffer, sourceFileName) {
  const view = new DataView(buffer);
  if (view.byteLength < 12) throw new Error("WITec \u6587\u4EF6\u8FC7\u77ED\uFF0C\u65E0\u6CD5\u89E3\u6790\u3002");
  const magic2 = decoder.decode(new Uint8Array(buffer, 0, 8));
  if (!MAGIC.has(magic2)) throw new Error("\u8BE5\u6587\u4EF6\u4E0D\u662F\u53EF\u8BC6\u522B\u7684 WITec `.wip/.wid` \u6587\u4EF6\u3002");
  const root = readTag(view, 8).tag;
  const entries = dataEntries(root);
  const byId = new Map(entries.map((entry) => [entry.id, entry]));
  const graphs = entries.filter((entry) => entry.className === "TDGraph");
  const spectra = [];
  let unsupportedGraphCount = 0;
  for (const entry of graphs) {
    try {
      const spectrum = graphToCandidate(entry, byId, sourceFileName);
      if (spectrum) spectra.push(spectrum);
      else unsupportedGraphCount += 1;
    } catch {
      unsupportedGraphCount += 1;
    }
  }
  if (spectra.length === 0) {
    throw new Error(graphs.length > 0 ? "\u8BE5 WITec \u6587\u4EF6\u5305\u542B Graph \u6570\u636E\uFF0C\u4F46\u4E0D\u662F\u5F53\u524D\u652F\u6301\u7684\u4E00\u7EF4\u5355\u70B9\u5149\u8C31\uFF08\u53EF\u80FD\u662F\u7EBF\u626B\u63CF\u6216 Raman mapping\uFF09\u3002" : "\u8BE5 WITec \u6587\u4EF6\u4E2D\u6CA1\u6709\u627E\u5230\u4E00\u7EF4 TDGraph \u5149\u8C31\u3002");
  }
  return { spectra, unsupportedGraphCount };
}

// api/raman/numerics.js
function validateRamanSamples(x, y, minPoints = 2) {
  if (!Array.isArray(x) || !Array.isArray(y) || x.length !== y.length || x.length < minPoints) {
    throw new RangeError(`\u62C9\u66FC\u6570\u636E\u9700\u8981\u81F3\u5C11 ${minPoints} \u5BF9\u7B49\u957F\u7684\u6A2A\u5750\u6807\u4E0E\u5F3A\u5EA6\u3002`);
  }
  let direction = 0;
  for (let index = 0; index < x.length; index += 1) {
    if (!Number.isFinite(x[index]) || !Number.isFinite(y[index])) {
      throw new RangeError("\u62C9\u66FC\u6570\u636E\u5305\u542B\u975E\u6709\u9650\u6570\u503C\uFF0C\u8BF7\u68C0\u67E5\u539F\u59CB\u6570\u636E\u3002");
    }
    if (index > 0) {
      const step = x[index] - x[index - 1];
      if (!Number.isFinite(step) || step === 0 || direction && Math.sign(step) !== direction) {
        throw new RangeError("\u62C9\u66FC\u6A2A\u5750\u6807\u5FC5\u987B\u4E25\u683C\u5355\u8C03\uFF0C\u4E0D\u80FD\u5305\u542B\u91CD\u590D\u70B9\u6216\u6298\u8FD4\u3002");
      }
      direction = Math.sign(step);
    }
  }
  return direction;
}

// src/utils/ramanVendorTypes.ts
var RamanAxisRequired = class extends Error {
  needsUnit;
  needsLaser;
  constructor(needsUnit, needsLaser) {
    super(needsUnit ? "\u8BF7\u786E\u8BA4\u6587\u4EF6\u6A2A\u5750\u6807\u7684\u7269\u7406\u5355\u4F4D\u3002" : "\u6587\u4EF6\u6A2A\u5750\u6807\u9700\u8981\u8F6C\u6362\u4E3A\u62C9\u66FC\u4F4D\u79FB\uFF0C\u8BF7\u586B\u5199\u672C\u6B21\u6D4B\u91CF\u7684\u6FC0\u5149\u6CE2\u957F\u3002");
    this.name = "RamanAxisRequired";
    this.needsUnit = needsUnit;
    this.needsLaser = needsLaser;
  }
};
function ramanAxis(values, sourceUnit, options = {}, laserNm) {
  const unit = options.axisUnit ?? sourceUnit;
  if (!unit) throw new RamanAxisRequired(true, false);
  if (unit === "raman-shift") return values.slice();
  const laser = options.laserNm ?? laserNm;
  if (!Number.isFinite(laser) || !(laser > 0)) throw new RamanAxisRequired(false, true);
  if (values.some((value) => !(value > 0) || !Number.isFinite(value))) throw new Error("\u6CE2\u957F\uFF0F\u7EDD\u5BF9\u6CE2\u6570\u8F74\u5305\u542B\u65E0\u6548\u503C\u3002");
  return values.map((value) => unit === "wavelength-nm" ? 1e7 * (1 / laser - 1 / value) : 1e7 / laser - value);
}
function vendorRamanAxis(values, sourceUnit, options, laserNm) {
  const conversion = options.previewUnconvertedAxis ? { axisUnit: sourceUnit ?? options.axisUnit, laserNm: laserNm ?? options.laserNm } : options;
  try {
    return { x: ramanAxis(values, sourceUnit, conversion, laserNm) };
  } catch (error) {
    if (!options.previewUnconvertedAxis || !(error instanceof RamanAxisRequired)) throw error;
    const unit = conversion.axisUnit ?? sourceUnit;
    if (unit && values.some((value) => !Number.isFinite(value) || value <= 0)) throw new Error("\u6CE2\u957F\uFF0F\u7EDD\u5BF9\u6CE2\u6570\u8F74\u5305\u542B\u65E0\u6548\u503C\u3002");
    const label = unit === "wavelength-nm" ? "\u6CE2\u957F\uFF08nm\uFF09" : unit === "wavenumber-cm-1" ? "\u7EDD\u5BF9\u6CE2\u6570\uFF08cm\u207B\xB9\uFF09" : "\u6A2A\u5750\u6807\uFF08\u5355\u4F4D\u672A\u6CE8\u660E\uFF09";
    return { x: values, rawAxis: { label, needsUnit: error.needsUnit, needsLaser: error.needsLaser } };
  }
}
function vendorSpectrum(x, y, fileName, id = 0, caption = "\u5149\u8C31 1", yLabel = "Intensity", rawAxis) {
  const direction = validateRamanSamples(x, y);
  const xAxis = direction < 0 ? [...x].reverse() : x.slice();
  const yAxis = direction < 0 ? [...y].reverse() : y.slice();
  return { id, caption, pointCount: x.length, xMin: xAxis[0], xMax: xAxis[xAxis.length - 1], ...rawAxis ? { rawAxis } : {}, spectrumData: {
    xAxis,
    yAxis,
    xLabel: rawAxis?.label ?? "Raman Shift (cm\u207B\xB9)",
    yLabel,
    fileName,
    parsedAt: /* @__PURE__ */ new Date(),
    inferredType: "raman"
  } };
}
function axisUnitFromLabel(label) {
  const normalized = label.toLowerCase().replace(/[\s_]/g, "").replace("\u207B\xB9", "^-1");
  if (/raman|shift|rel\.?1\/cm|relative|拉曼|位移/.test(normalized)) return "raman-shift";
  if (/wavelength|nanomet|^nm$|波长/.test(normalized)) return "wavelength-nm";
  if (/wavenumber|^1\/cm$|^cm\^?-1$|波数/.test(normalized)) return "wavenumber-cm-1";
  return void 0;
}

// src/utils/renishawWdfParser.ts
function parseRenishawWdf(buffer, fileName, options = {}) {
  const view = new DataView(buffer), bytes = new Uint8Array(buffer);
  const text2 = (offset, length) => new TextDecoder().decode(bytes.subarray(offset, offset + length)).replace(/\0.*$/s, "").trim();
  const fail3 = (message) => {
    throw new Error(`Renishaw WDF\uFF1A${message}\u3002`);
  };
  if (buffer.byteLength < 512 || buffer.byteLength > 128 * 1024 * 1024 || text2(0, 4) !== "WDF1") fail3("\u4E0D\u662F\u652F\u6301\u7684 WDF1 \u6587\u4EF6\u6216\u6587\u4EF6\u5927\u5C0F\u65E0\u6548");
  const u64 = (offset) => {
    const value = Number(view.getBigUint64(offset, true));
    if (!Number.isSafeInteger(value)) fail3("\u8BB0\u5F55\u957F\u5EA6\u8D85\u51FA\u5B89\u5168\u8303\u56F4");
    return value;
  };
  const blocks = /* @__PURE__ */ new Map();
  for (let offset = 0; offset < buffer.byteLength; ) {
    if (offset + 16 > buffer.byteLength) fail3("\u5757\u5934\u622A\u65AD");
    const name = text2(offset, 4), size = u64(offset + 8);
    if (size < 16 || size > buffer.byteLength - offset) fail3(`${name} \u5757\u957F\u5EA6\u65E0\u6548\u6216\u622A\u65AD`);
    if (["WDF1", "DATA", "XLST"].includes(name) && blocks.has(name)) fail3(`\u91CD\u590D\u7684 ${name} \u5757\uFF0C\u5E03\u5C40\u672A\u652F\u6301`);
    blocks.set(name, { offset, size });
    offset += size;
  }
  const header = blocks.get("WDF1"), data = blocks.get("DATA"), axis3 = blocks.get("XLST");
  if (!header || header.offset !== 0 || header.size !== 512 || view.getUint32(4, true) > 1 || !data || !axis3) fail3("\u5934\u7248\u672C\u6216\u5FC5\u987B\u7684\u6570\u636E\u5757\u672A\u652F\u6301");
  const points = view.getUint32(60, true), capacity = u64(64), count = u64(72);
  if (points < 2 || count < 1 || count !== capacity || count > 1e5 || points * count > 16e6) fail3("\u91C7\u96C6\u672A\u5B8C\u6210\u6216\u5149\u8C31\u5C3A\u5BF8\u65E0\u6548\uFF0F\u8FC7\u5927");
  if (view.getUint32(88, true) !== points || axis3.size !== 24 + points * 4 || data.size !== 16 + points * count * 4) fail3("\u8F74\u957F\u5EA6\u3001\u5F3A\u5EA6\u8BB0\u5F55\u4E0E\u5934\u4FE1\u606F\u4E0D\u4E00\u81F4");
  const dataType = view.getUint32(axis3.offset + 16, true), unit = view.getUint32(axis3.offset + 20, true);
  if (![1, 19].includes(dataType)) fail3("\u6A2A\u8F74\u4E0D\u662F\u53D7\u652F\u6301\u7684\u5149\u8C31\u8F74");
  if (![0, 1, 2, 3].includes(unit)) fail3("\u6A2A\u8F74\u5355\u4F4D\u4E0D\u662F\u53D7\u652F\u6301\u7684\u4F4D\u79FB\uFF0F\u6CE2\u957F\u5355\u4F4D");
  const storedAxis = Array.from({ length: points }, (_, index) => view.getFloat32(axis3.offset + 24 + index * 4, true));
  const laserWavenumber = view.getFloat32(156, true);
  const laserNm = laserWavenumber > 0 ? 1e7 / laserWavenumber : void 0;
  const { x, rawAxis } = vendorRamanAxis(storedAxis, unit === 1 ? "raman-shift" : unit === 3 ? "wavelength-nm" : void 0, options, laserNm);
  const title = text2(240, 272) || "Renishaw";
  const spectralUnit = view.getUint32(152, true);
  const yLabel = { 6: "Counts", 7: "Electrons", 18: "Relative intensity" }[spectralUnit] ?? "Intensity";
  const spectra = Array.from({ length: count }, (_, index) => {
    const y = Array.from({ length: points }, (_2, point) => view.getFloat32(data.offset + 16 + (index * points + point) * 4, true));
    return vendorSpectrum(x, y, count === 1 ? fileName : `${fileName} [${index + 1}]`, index, `${title} \xB7 \u5149\u8C31 ${index + 1}`, yLabel, rawAxis);
  });
  return {
    format: "Renishaw WiRE WDF1",
    spectra,
    unsupportedGraphCount: 0,
    notes: count > 1 ? ["\u6309\u91C7\u96C6\u987A\u5E8F\u4FDD\u7559\u5168\u90E8\u5149\u8C31\uFF0C\u9010\u6761\u9009\u62E9\uFF1B\u4E0D\u81EA\u52A8\u5E73\u5747\u6216\u751F\u6210\u7A7A\u95F4\u56FE\u3002"] : []
  };
}

// src/utils/ramanMatReader.ts
var MAX_BYTES = 64 * 1024 * 1024;
var MAX_VALUES = 8e6;
var fail = (message) => {
  throw new Error(`WITec MAT\uFF1A${message}\u3002\u8BF7\u4F7F\u7528 Suite \u5BFC\u51FA\u7684 Level-5 MAT \u6587\u4EF6\u3002`);
};
async function readRamanMat(buffer) {
  if (buffer.byteLength < 128 || buffer.byteLength > MAX_BYTES) fail("\u6587\u4EF6\u957F\u5EA6\u65E0\u6548\u6216\u8D85\u8FC7 64MB");
  const bytes = new Uint8Array(buffer), header = new TextDecoder().decode(bytes.subarray(0, 116));
  if (!header.startsWith("MATLAB 5.0 MAT-file")) fail("\u672A\u77E5\u7248\u672C\uFF08\u4E0D\u652F\u6301 v4\uFF0Fv7.3 HDF5\uFF09");
  const marker = String.fromCharCode(bytes[126], bytes[127]);
  if (marker !== "IM" && marker !== "MI") fail("\u5B57\u8282\u5E8F\u6807\u8BB0\u65E0\u6548");
  const little = marker === "IM";
  if (new DataView(buffer).getUint16(124, little) !== 256) fail("MAT \u7248\u672C\u4E0D\u652F\u6301");
  let totalValues = 0, totalBytes = buffer.byteLength;
  const tag = (view, offset, end) => {
    if (offset + 8 > end) fail("\u6570\u636E\u6807\u7B7E\u622A\u65AD");
    const smallType = view.getUint16(offset, little), smallSize = view.getUint16(offset + 2, little);
    const small = smallType > 0 && smallType <= 18 && smallSize > 0 && smallSize <= 4;
    const type = small ? smallType : view.getUint32(offset, little);
    const size = small ? smallSize : view.getUint32(offset + 4, little);
    const start = offset + (small ? 4 : 8), stop = start + size;
    const next = small ? offset + 8 : start + (type === 15 ? size : Math.ceil(size / 8) * 8);
    if (stop > end || next > end || next <= offset) fail("\u6570\u636E\u5143\u7D20\u8D8A\u754C\u6216\u7F3A\u5931\u586B\u5145");
    return { type, start, end: stop, next };
  };
  const numeric6 = (view, element) => {
    const lengths = { 1: 1, 2: 1, 3: 2, 4: 2, 5: 4, 6: 4, 7: 4, 9: 8, 12: 8, 13: 8, 16: 1, 17: 2, 18: 4 };
    const size = lengths[element.type];
    if (!size || (element.end - element.start) % size !== 0) fail("\u6570\u503C\u7C7B\u578B\u6216\u8BB0\u5F55\u957F\u5EA6\u672A\u652F\u6301");
    const length = (element.end - element.start) / size;
    totalValues += length;
    if (totalValues > MAX_VALUES) fail("\u89E3\u7801\u6570\u636E\u91CF\u8FC7\u5927");
    return Array.from({ length }, (_, index) => {
      const at2 = element.start + index * size;
      switch (element.type) {
        case 1:
          return view.getInt8(at2);
        case 2:
        case 16:
          return view.getUint8(at2);
        case 3:
          return view.getInt16(at2, little);
        case 4:
        case 17:
          return view.getUint16(at2, little);
        case 5:
          return view.getInt32(at2, little);
        case 6:
        case 18:
          return view.getUint32(at2, little);
        case 7:
          return view.getFloat32(at2, little);
        case 9:
          return view.getFloat64(at2, little);
        case 12:
        case 13: {
          const value = Number(element.type === 12 ? view.getBigInt64(at2, little) : view.getBigUint64(at2, little));
          if (!Number.isSafeInteger(value)) fail("64\u4F4D\u6574\u6570\u8D85\u51FA\u7CBE\u786E\u8868\u793A\u8303\u56F4");
          return value;
        }
        default:
          return fail("\u672A\u77E5\u6570\u503C\u7C7B\u578B");
      }
    });
  };
  const decodeMatrix = (view, element, depth) => {
    if (depth > 24 || element.type !== 14) fail("\u5D4C\u5957\u8FC7\u6DF1\u6216\u4E0D\u662F\u77E9\u9635\u8BB0\u5F55");
    let cursor = element.start;
    const read = () => {
      const next = tag(view, cursor, element.end);
      cursor = next.next;
      return next;
    };
    const flagsTag = read();
    if (flagsTag.type !== 6 || flagsTag.end - flagsTag.start !== 8) fail("\u6570\u7EC4\u6807\u5FD7\u65E0\u6548");
    const flags = view.getUint32(flagsTag.start, little), arrayClass = flags & 255;
    if (flags & 2048) fail("\u4E0D\u652F\u6301\u590D\u6570\u5149\u8C31");
    const dimensions4 = read();
    if (dimensions4.type !== 5) fail("\u7EF4\u6570\u7C7B\u578B\u65E0\u6548");
    const shape = numeric6(view, dimensions4);
    if (shape.length < 2 || shape.some((value2) => !Number.isSafeInteger(value2) || value2 < 0)) fail("\u77E9\u9635\u7EF4\u6570\u65E0\u6548");
    const count = shape.reduce((product, dimension) => product * dimension, 1);
    if (!Number.isSafeInteger(count) || count > MAX_VALUES) fail("\u77E9\u9635\u5C3A\u5BF8\u8FC7\u5927");
    const nameTag = read();
    if (![1, 2, 16].includes(nameTag.type)) fail("\u53D8\u91CF\u540D\u7C7B\u578B\u65E0\u6548");
    const name = new TextDecoder().decode(new Uint8Array(view.buffer, view.byteOffset + nameTag.start, nameTag.end - nameTag.start));
    let value;
    if (arrayClass === 1) {
      value = Array.from({ length: count }, () => decodeMatrix(view, read(), depth + 1).value);
    } else if (arrayClass === 2 || arrayClass === 3) {
      if (arrayClass === 3) {
        const className = read();
        if (![1, 2, 16].includes(className.type) || className.end - className.start > 1024) fail("\u5BF9\u8C61\u8BB0\u5F55\u7C7B\u540D\u65E0\u6548");
      }
      const fieldLengthTag = read();
      if (fieldLengthTag.type !== 5 || fieldLengthTag.end - fieldLengthTag.start !== 4) fail("\u7ED3\u6784\u4F53\u5B57\u6BB5\u957F\u5EA6\u65E0\u6548");
      const fieldLength = view.getInt32(fieldLengthTag.start, little), namesTag = read();
      if (count !== 1 || fieldLength < 1 || fieldLength > 1024 || (namesTag.end - namesTag.start) % fieldLength) fail("\u4EC5\u652F\u6301\u6807\u91CF\u7ED3\u6784\u4F53\u53CA\u5B8C\u6574\u5B57\u6BB5\u8868");
      const fields3 = new TextDecoder().decode(new Uint8Array(view.buffer, view.byteOffset + namesTag.start, namesTag.end - namesTag.start));
      const record = /* @__PURE__ */ Object.create(null);
      const fieldNames = Array.from({ length: fields3.length / fieldLength }, (_, index) => fields3.slice(index * fieldLength, (index + 1) * fieldLength).replace(/\0.*$/s, ""));
      if (new Set(fieldNames).size !== fieldNames.length || fieldNames.some((name2) => !name2)) fail("\u7ED3\u6784\u4F53\u5B57\u6BB5\u540D\u4E3A\u7A7A\u6216\u91CD\u590D");
      const isDataset = fieldNames.includes("data") && fieldNames.includes("axisscale");
      const lastRequired = Math.max(...["name", "type", "imagesize", "data", "axisscale"].map((name2) => fieldNames.indexOf(name2)));
      for (let index = 0; index < fields3.length; index += fieldLength) {
        const field = fields3.slice(index, index + fieldLength).replace(/\0.*$/s, "");
        if (!field || Object.prototype.hasOwnProperty.call(record, field)) fail("\u7ED3\u6784\u4F53\u5B57\u6BB5\u4E3A\u7A7A\u6216\u91CD\u590D");
        record[field] = decodeMatrix(view, read(), depth + 1).value;
        if (isDataset && index / fieldLength === lastRequired) {
          cursor = element.end;
          break;
        }
      }
      value = record;
    } else if (arrayClass === 4) {
      const chars = read();
      value = chars.type === 16 ? new TextDecoder().decode(new Uint8Array(view.buffer, view.byteOffset + chars.start, chars.end - chars.start)) : numeric6(view, chars).map((code) => String.fromCodePoint(code)).join("");
    } else if (arrayClass >= 6 && arrayClass <= 15) {
      const values = numeric6(view, read());
      if (values.length !== count) fail("\u6570\u503C\u6570\u91CF\u4E0E\u77E9\u9635\u5C3A\u5BF8\u4E0D\u4E00\u81F4");
      value = { kind: "numeric", shape, values };
    } else {
      return fail(`\u6570\u7EC4\u7C7B\u578B ${arrayClass} \u672A\u652F\u6301`);
    }
    if (cursor !== element.end) fail("\u77E9\u9635\u542B\u672A\u8BC6\u522B\u7684\u989D\u5916\u8BB0\u5F55");
    return { name, value };
  };
  const result = /* @__PURE__ */ Object.create(null);
  const decodeElements = async (chunk, offset, depth = 0) => {
    if (depth > 2) fail("\u4E0D\u652F\u6301\u5D4C\u5957\u538B\u7F29");
    const view = new DataView(chunk.buffer, chunk.byteOffset, chunk.byteLength);
    while (offset < chunk.length) {
      const element = tag(view, offset, chunk.length);
      offset = element.next;
      if (element.type === 15) {
        if (typeof DecompressionStream === "undefined") fail("\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u538B\u7F29MAT\u8BFB\u53D6");
        const compressed = chunk.slice(element.start, element.end);
        const reader = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate")).getReader();
        const parts = [];
        let length = 0;
        try {
          while (true) {
            const part = await reader.read();
            if (part.done) break;
            length += part.value.length;
            totalBytes += part.value.length;
            if (totalBytes > MAX_BYTES) {
              await reader.cancel();
              fail("\u89E3\u538B\u540E\u8D85\u8FC7 64MB");
            }
            parts.push(part.value);
          }
        } finally {
          reader.releaseLock();
        }
        const unpacked = new Uint8Array(length);
        let start = 0;
        parts.forEach((part) => {
          unpacked.set(part, start);
          start += part.length;
        });
        await decodeElements(unpacked, 0, depth + 1);
      } else {
        const matrix = decodeMatrix(view, element, 0);
        if (!matrix.name || Object.prototype.hasOwnProperty.call(result, matrix.name)) fail("\u9876\u5C42\u53D8\u91CF\u540D\u4E3A\u7A7A\u6216\u91CD\u590D");
        result[matrix.name] = matrix.value;
      }
    }
  };
  await decodeElements(bytes, 128);
  return result;
}

// src/utils/witecMatParser.ts
function isNumeric(node) {
  return !!node && typeof node === "object" && !Array.isArray(node) && node.kind === "numeric" && Array.isArray(node.values);
}
async function parseWitecMat(buffer, fileName, options = {}, asMaps = false) {
  const decoded = await readRamanMat(buffer);
  const datasets = [];
  const visit = (node) => {
    if (typeof node !== "object" || isNumeric(node)) return;
    if (Array.isArray(node)) {
      node.forEach(visit);
      return;
    }
    if ("data" in node && "axisscale" in node) datasets.push(node);
    else Object.values(node).forEach(visit);
  };
  Object.values(decoded).forEach(visit);
  if (datasets.length === 0) throw new Error("MAT \u4E2D\u6CA1\u6709 WITec Suite \u7684 data\uFF0Faxisscale \u8BB0\u5F55\u3002");
  const spectra = [];
  const maps = [];
  let nextSpectrumId = 0;
  for (const [datasetIndex, dataset] of datasets.entries()) {
    const data = dataset.data, axes = dataset.axisscale;
    if (!isNumeric(data) || !Array.isArray(axes)) throw new Error("WITec MAT \u7684\u5149\u8C31\u77E9\u9635\u6216\u8F74\u8BB0\u5F55\u65E0\u6548\u3002");
    const axis3 = axes.length === 4 ? axes[1] : axes[0];
    const unit = axes.length === 4 ? axes[3] : axes[1];
    if (![2, 4].includes(axes.length) || !isNumeric(axis3) || typeof unit !== "string" || axis3.values.length < 2 || axis3.shape.filter((value) => value > 1).length > 1) {
      throw new Error("WITec MAT \u5149\u8C31\u8F74\u7ED3\u6784\u672A\u652F\u6301\u3002");
    }
    const { x, rawAxis } = vendorRamanAxis(axis3.values, axisUnitFromLabel(unit), options);
    const points = x.length;
    const dimensions4 = data.shape.filter((value) => value > 1);
    if (dimensions4.length > 2 || dimensions4.length === 2 && data.shape[data.shape.length - 1] !== points || data.values.length % points !== 0) {
      throw new Error("WITec MAT \u6570\u636E\u77E9\u9635\u4E0E\u5149\u8C31\u8F74\u957F\u5EA6\u4E0D\u4E00\u81F4\u3002");
    }
    const count = data.values.length / points;
    if (count < 1 || count > 1e5) throw new Error("WITec MAT \u5149\u8C31\u6570\u91CF\u65E0\u6548\u6216\u8FC7\u5927\u3002");
    const image = dataset.imagesize;
    const size = isNumeric(image) ? image.values : void 0;
    if (count > 1 && (!size || size.length !== 2 || size.some((value) => !Number.isSafeInteger(value) || value < 1) || size[0] * size[1] !== count)) {
      throw new Error("WITec MAT \u7A7A\u95F4\u5C3A\u5BF8\u4E0E\u5149\u8C31\u6761\u6570\u4E0D\u4E00\u81F4\u3002");
    }
    const name = typeof dataset.name === "string" ? dataset.name : "WITec";
    if (asMaps && !rawAxis && size && size[0] > 1 && size[1] > 1 && size[0] * size[1] === count) {
      const direction = validateRamanSamples(x, Array.from({ length: points }, (_, point) => data.values[count * point]));
      if (!data.values.every(Number.isFinite)) throw new Error("WITec MAT \u5305\u542B\u975E\u6709\u9650\u5F3A\u5EA6\u3002");
      const values = new Float64Array(data.values.length);
      for (let point = 0; point < points; point++) {
        const channel = direction < 0 ? points - point - 1 : point;
        for (let row = 0; row < count; row++) values[row * points + channel] = data.values[row + point * count];
      }
      maps.push({
        fileName: datasets.length > 1 ? `${fileName} \xB7 ${name} [${datasetIndex + 1}]` : fileName,
        x: Array.from({ length: size[0] }, (_, i) => i),
        y: Array.from({ length: size[1] }, (_, i) => i),
        shift: direction < 0 ? x.slice().reverse() : x,
        values,
        transformedAxes: false,
        spatialUnit: "pixel",
        signalUnit: "a.u."
      });
      nextSpectrumId += count;
      continue;
    }
    for (let row = 0; row < count; row += 1) {
      const caption = count > 1 ? `${name} \xB7 (${row % size[0] + 1}, ${Math.floor(row / size[0]) + 1})` : name;
      const y = Array.from({ length: points }, (_, point) => data.values[row + count * point]);
      spectra.push(vendorSpectrum(x, y, count === 1 && datasets.length === 1 ? fileName : `${fileName} [${caption}]`, nextSpectrumId++, caption, void 0, rawAxis));
    }
  }
  return {
    format: "WITec Suite MAT",
    spectra,
    maps,
    unsupportedGraphCount: 0,
    notes: spectra.length > 1 ? ["\u4FDD\u7559\u5404\u91C7\u96C6\u4F4D\u7F6E\u7684\u5149\u8C31\uFF1B\u4F4D\u7F6E\u4E3A\u5BFC\u51FA\u77E9\u9635\u7D22\u5F15\uFF0C\u4E0D\u4EE3\u8868\u7269\u7406\u957F\u5EA6\u3002"] : []
  };
}

// src/utils/ramanVendorText.ts
function parseRamanVendorText(content, fileName, options = {}) {
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/);
  const oceanStart = lines.findIndex((line) => />>+\s*begin\s+spectral\s+data\s*<<+/i.test(line));
  const labspec = lines.slice(0, 100).some((line) => /^#\s*(?:Acq|Laser|LabSpec|Spectro|Grating|Exposure|Xaxis|Xunit|Axis|Instrument)[^=]*=/i.test(line));
  if (oceanStart < 0 && !labspec) return null;
  const metadata = /* @__PURE__ */ new Map();
  const numericLines = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line) continue;
    if (oceanStart >= 0 && index < oceanStart || labspec && line.startsWith("#")) {
      const match = line.match(/^#?\s*([^:=]+)[:=]\s*(.*)$/);
      if (match) metadata.set(match[1].trim().toLowerCase(), match[2].trim());
      continue;
    }
    if (oceanStart >= 0 && index === oceanStart) continue;
    if (oceanStart >= 0 && />>+\s*end\s+spectral\s+data\s*<<+/i.test(line)) {
      if (lines.slice(index + 1).some((value) => value.trim())) throw new Error("OceanView \u5149\u8C31\u7ED3\u675F\u6807\u8BB0\u540E\u542B\u672A\u77E5\u6570\u636E\u3002");
      break;
    }
    numericLines.push(lines[index]);
  }
  const headings = numericLines[0]?.trim().split(/\t|\s{2,}/);
  if (headings?.length === 2 && axisUnitFromLabel(headings[0]) && /intensity|counts|signal/i.test(headings[1])) {
    metadata.set("xaxis", headings[0]);
    numericLines.shift();
  }
  const rows2 = numericLines.map((line, index) => {
    const cells = line.includes("	") ? line.split("	") : line.trim().split(/\s+/);
    const values = cells.map((cell) => cell.trim() === "" ? NaN : Number(cell));
    if (index === 0 && labspec && values.length > 2 && cells[0].trim() === "") values[0] = 0;
    if (values.length < 2 || values.some((value) => !Number.isFinite(value))) throw new Error(`\u5382\u5546\u5149\u8C31\u6587\u672C\u7B2C ${index + 1} \u6761\u6570\u636E\u8BB0\u5F55\u65E0\u6548\uFF0C\u6574\u4EFD\u6587\u4EF6\u672A\u52A0\u8F7D\u3002`);
    return values;
  });
  if (rows2.length < 2 || rows2.some((row) => row.length !== rows2[0].length)) throw new Error("\u5382\u5546\u5149\u8C31\u6587\u672C\u7684\u884C\u5217\u6570\u4E0D\u4E00\u81F4\u3002");
  const mode = [...metadata].find(([key]) => /x.?axis|x.?unit|axis.?type|raman.?shift/.test(key));
  const sourceUnit = mode ? axisUnitFromLabel(`${mode[0]} ${mode[1]}`) : void 0;
  const laserEntry = [...metadata].find(([key]) => /(?:laser|excitation).*wavelength|^laser$|^excitation$/.test(key));
  const laser = laserEntry?.[1].match(/^\s*(\d+(?:\.\d+)?)\s*(?:nm)?\s*$/i);
  const laserNm = laser ? Number(laser[1]) : void 0;
  const format = oceanStart >= 0 ? "Ocean Insight OceanView TXT" : "HORIBA LabSpec TXT";
  if (rows2[0].length === 2) {
    const { x: x2, rawAxis: rawAxis2 } = vendorRamanAxis(rows2.map((row) => row[0]), sourceUnit, options, laserNm);
    return { format, spectra: [vendorSpectrum(x2, rows2.map((row) => row[1]), fileName, void 0, void 0, void 0, rawAxis2)], unsupportedGraphCount: 0 };
  }
  if (oceanStart >= 0) throw new Error("\u5F53\u524D OceanView TXT \u4EC5\u652F\u6301\u4E24\u5217\u5BFC\u51FA\u3002");
  const { x, rawAxis } = vendorRamanAxis(rows2[0].slice(1), sourceUnit, options, laserNm);
  const spectra = rows2.slice(1).map((row, index) => vendorSpectrum(x, row.slice(1), `${fileName} [${index + 1}]`, index, `\u5149\u8C31 ${index + 1} \xB7 \u5BFC\u51FA\u5750\u6807 ${row[0]}`, void 0, rawAxis));
  return { format, spectra, unsupportedGraphCount: 0, notes: ["\u6309 LabSpec \u5BFC\u51FA\u77E9\u9635\u9010\u884C\u4FDD\u7559\uFF0C\u4E0D\u81EA\u52A8\u5E73\u5747\u3002"] };
}

// src/utils/labSpec6Parser.ts
var LABSPEC6_MAGIC = "LabSpec6";
var MIN_POINTS = 20;
var MAX_POINTS = 1e7;
function asciiAt(bytes, offset, text2) {
  if (offset < 0 || offset + text2.length > bytes.length) return false;
  return [...text2].every((char, index) => bytes[offset + index] === char.charCodeAt(0));
}
function findAll(bytes, text2) {
  const offsets = [];
  for (let offset = 0; offset <= bytes.length - text2.length; offset += 1) {
    if (asciiAt(bytes, offset, text2)) offsets.push(offset);
  }
  return offsets;
}
function readAscii(bytes, start, end) {
  let text2 = "";
  for (let index = Math.max(0, start); index < Math.min(bytes.length, end); index += 1) {
    const value = bytes[index];
    text2 += value >= 32 && value <= 126 ? String.fromCharCode(value) : " ";
  }
  return text2;
}
function pointCountCandidates(view, tagOffset) {
  const counts = /* @__PURE__ */ new Set();
  const start = Math.max(0, tagOffset - 32);
  const end = Math.min(view.byteLength - 4, tagOffset + 128);
  for (let offset = start; offset <= end; offset += 1) {
    const value = view.getUint32(offset, true);
    if (value >= MIN_POINTS && value <= MAX_POINTS && value * 4 < view.byteLength) counts.add(value);
  }
  return [...counts];
}
function readFloatArray(view, offset, pointCount2) {
  if (offset < 0 || offset + pointCount2 * 4 > view.byteLength) return null;
  const values = new Array(pointCount2);
  for (let index = 0; index < pointCount2; index += 1) {
    const value = view.getFloat32(offset + index * 4, true);
    if (!Number.isFinite(value) || Math.abs(value) > 1e30) return null;
    values[index] = value;
  }
  return values;
}
function monotonicFraction(values) {
  let increasing = 0;
  let decreasing = 0;
  for (let index = 1; index < values.length; index += 1) {
    if (values[index] > values[index - 1]) increasing += 1;
    if (values[index] < values[index - 1]) decreasing += 1;
  }
  return Math.max(increasing, decreasing) / Math.max(1, values.length - 1);
}
function findSpectrumAxis(bytes, view) {
  const tags = findAll(bytes, "Spectr\0\0");
  const candidates = [];
  for (const tagOffset of tags) {
    const unitText = readAscii(bytes, tagOffset, tagOffset + 80);
    const unit = unitText.includes("1/cm") ? "cm-1" : unitText.includes("nm") ? "nm" : null;
    if (!unit) continue;
    for (const pointCount2 of pointCountCandidates(view, tagOffset)) {
      for (let offset = tagOffset + 8; offset <= tagOffset + 192; offset += 1) {
        if (offset < 76 || view.getUint32(offset - 76, true) !== pointCount2) continue;
        const values = readFloatArray(view, offset, pointCount2);
        if (!values || monotonicFraction(values) < 0.995) continue;
        let min = Number.POSITIVE_INFINITY;
        let max = Number.NEGATIVE_INFINITY;
        for (const value of values) {
          min = Math.min(min, value);
          max = Math.max(max, value);
        }
        if (max - min <= 0 || unit === "nm" && (min <= 0 || max > 1e5)) continue;
        candidates.push({ values, unit, offset, pointCount: pointCount2, tagOffset });
      }
    }
  }
  candidates.sort((left, right) => right.pointCount - left.pointCount || left.offset - right.offset);
  if (candidates.length > 0) return candidates[0];
  throw new Error("\u65E0\u6CD5\u5728 LabSpec 6 \u6587\u4EF6\u4E2D\u5B9A\u4F4D\u6709\u6548\u7684\u5149\u8C31\u6A2A\u8F74\u3002");
}
function findIntensityAxis(bytes, view, spectrum) {
  const tags = findAll(bytes, "Intens\0\0").filter((offset) => offset < spectrum.offset);
  const candidates = [];
  for (const tagOffset of tags.reverse()) {
    const counts = pointCountCandidates(view, tagOffset);
    if (!counts.includes(spectrum.pointCount)) continue;
    for (let offset = tagOffset + 8; offset <= tagOffset + 192; offset += 1) {
      if (offset + spectrum.pointCount * 4 > spectrum.offset) continue;
      const values = readFloatArray(view, offset, spectrum.pointCount);
      if (!values) continue;
      if (values.some((value) => Math.abs(value) > 1e20)) continue;
      const pointCountNearby = [offset - 4, offset - 28].some((candidate) => candidate >= 0 && view.getUint32(candidate, true) === spectrum.pointCount);
      if (!pointCountNearby) continue;
      candidates.push({
        values,
        unit: "counts",
        offset,
        pointCount: spectrum.pointCount,
        tagOffset,
        gap: spectrum.tagOffset - (offset + spectrum.pointCount * 4)
      });
    }
  }
  const validCandidates = candidates.filter((candidate) => candidate.gap >= 0 && candidate.gap <= 1024).sort((left, right) => left.gap - right.gap || left.offset - right.offset);
  const best = validCandidates[0];
  if (best) return best;
  throw new Error("\u65E0\u6CD5\u5728 LabSpec 6 \u6587\u4EF6\u4E2D\u5B9A\u4F4D\u4E0E\u6A2A\u8F74\u5339\u914D\u7684\u5F3A\u5EA6\u6570\u7EC4\u3002");
}
function findLaserWavelengthNm(bytes, view) {
  const laserTags = [...findAll(bytes, "Laser (nm)"), ...findAll(bytes, "Laser\0")];
  for (const tagOffset of laserTags) {
    const nearbyText = readAscii(bytes, tagOffset - 160, tagOffset + 200);
    const nominalValues = [...nearbyText.matchAll(/(?:^|\D)(244|325|355|405|442|457|473|488|514|532|561|594|633|660|785|830|1064)(?:\D|$)/g)].map((match) => Number(match[1]));
    const candidates = [];
    for (let offset = Math.max(0, tagOffset - 160); offset <= Math.min(view.byteLength - 8, tagOffset + 160); offset += 1) {
      const value = view.getFloat64(offset, true);
      if (Number.isFinite(value) && value >= 200 && value <= 2e3) candidates.push(value);
    }
    if (candidates.length === 0) continue;
    if (nominalValues.length > 0) {
      const ranked = candidates.map((value) => ({ value, distance: Math.min(...nominalValues.map((nominal) => Math.abs(value - nominal))) })).filter((candidate) => candidate.distance <= 25).sort((left, right) => left.distance - right.distance);
      if (ranked.length > 0) return ranked[0].value;
    }
    if (candidates.length === 1) return candidates[0];
  }
  return null;
}
function parseLabSpec6Spectrum(buffer) {
  const bytes = new Uint8Array(buffer);
  if (!asciiAt(bytes, 0, LABSPEC6_MAGIC)) throw new Error("\u8BE5\u6587\u4EF6\u4E0D\u662F\u53EF\u8BC6\u522B\u7684 LabSpec 6 \u5149\u8C31\u6587\u4EF6\u3002");
  const view = new DataView(buffer);
  const spectrum = findSpectrumAxis(bytes, view);
  const intensity = findIntensityAxis(bytes, view, spectrum);
  return { xAxis: spectrum.values, yAxis: intensity.values, unit: spectrum.unit };
}
function parseLabSpec6Raman(buffer, fileName, options = {}) {
  const bytes = new Uint8Array(buffer);
  const view = new DataView(buffer);
  const spectrum = parseLabSpec6Spectrum(buffer);
  let xAxis = spectrum.xAxis;
  let xLabel = "Raman Shift (cm\u207B\xB9)";
  if (spectrum.unit === "nm") {
    if (options.laserNm !== void 0 && (!Number.isFinite(options.laserNm) || options.laserNm <= 0)) throw new Error("\u6FC0\u5149\u6CE2\u957F\u5FC5\u987B\u4E3A\u6709\u9650\u6B63\u6570\u3002");
    const laserWavelengthNm = options.laserNm ?? findLaserWavelengthNm(bytes, view);
    if (!laserWavelengthNm) {
      if (!options.previewUnconvertedAxis) throw new Error("\u8BE5 LabSpec 6 \u6587\u4EF6\u4FDD\u5B58\u7684\u662F nm \u8F74\uFF0C\u4F46\u672A\u80FD\u53EF\u9760\u8BFB\u53D6\u6FC0\u5149\u6CE2\u957F\uFF0C\u65E0\u6CD5\u5B89\u5168\u6362\u7B97 Raman shift\u3002");
      xLabel = "\u6CE2\u957F\uFF08nm\uFF09";
    } else {
      xAxis = spectrum.xAxis.map((wavelength) => 1e7 / laserWavelengthNm - 1e7 / wavelength);
    }
  }
  if (xAxis.some((value) => !Number.isFinite(value)) || monotonicFraction(xAxis) < 0.995) {
    throw new Error("LabSpec 6 \u6A2A\u8F74\u6821\u9A8C\u5931\u8D25\uFF0C\u6587\u4EF6\u5E03\u5C40\u53EF\u80FD\u5C1A\u672A\u652F\u6301\u3002");
  }
  return {
    xAxis,
    yAxis: spectrum.yAxis,
    xLabel,
    yLabel: "Intensity (Cnt)",
    fileName,
    parsedAt: /* @__PURE__ */ new Date(),
    inferredType: "raman"
  };
}

// src/modules/raman/labSpecMappingStructure.ts
var maxMapBytes = 512 * 1024 * 1024;
var maxMapValues = 64e6;
var maxMapChannels = 16384;
var maxMapAxisPoints = 1024;
var mapHeaderBytes = 16 * 1024;
var mapMetadataBytes = 4 * 1024 * 1024;
var mapChunkBytes = 4 * 1024 * 1024;
var magic = "LabSpec6";
var mapType = "typm\0\0\0\0SpIm\0\0\0\0";
var exportTextHint = "\u53EF\u5728 LabSpec \u4E2D\u628A\u5F53\u524D\u9762\u626B\u5BFC\u51FA\u4E3A\u542B\u7A7A\u95F4\u5750\u6807\u7684\u5149\u8C31 TXT\uFF0C\u518D\u52A0\u8F7D\u8BE5 TXT\u3002";
function assertLabSpecMap(condition, detail, recovery = exportTextHint) {
  if (!condition) throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 LabSpec 6 \u9762\u626B\uFF1A${detail}\u3002${recovery}`);
}
function memoryByteSource(bytes) {
  return {
    size: bytes.length,
    u32(offset) {
      assertLabSpecMap(offset >= 0 && offset + 4 <= bytes.length, "\u8BB0\u5F55\u504F\u79FB\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
      return (bytes[offset] | bytes[offset + 1] << 8 | bytes[offset + 2] << 16 | bytes[offset + 3] << 24) >>> 0;
    },
    bytes(start, end) {
      assertLabSpecMap(start >= 0 && end >= start && end <= bytes.length, "\u8BB0\u5F55\u504F\u79FB\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
      return bytes.subarray(start, end);
    }
  };
}
function sparseByteSource(size, segments2) {
  const bytes = (start, end) => {
    assertLabSpecMap(start >= 0 && end >= start && end <= size, "\u8BB0\u5F55\u504F\u79FB\u8D85\u51FA\u6587\u4EF6\u8303\u56F4");
    for (const segment of segments2) {
      const local = start - segment.start;
      if (local >= 0 && local + (end - start) <= segment.bytes.length) {
        return segment.bytes.subarray(local, local + (end - start));
      }
    }
    throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 LabSpec 6 \u9762\u626B\uFF1A\u8BB0\u5F55\u5143\u6570\u636E\u8D85\u51FA\u5206\u5757\u8BFB\u53D6\u8303\u56F4\u3002${exportTextHint}`);
  };
  return {
    size,
    u32(offset) {
      const value = bytes(offset, offset + 4);
      return (value[0] | value[1] << 8 | value[2] << 16 | value[3] << 24) >>> 0;
    },
    bytes
  };
}
function at(source, offset, tag) {
  if (offset < 0 || offset + tag.length > source.size) return false;
  const value = source.bytes(offset, offset + tag.length);
  for (let i = 0; i < tag.length; i++) if (value[i] !== tag.charCodeAt(i)) return false;
  return true;
}
function locate(source, tag, start, end, valid2) {
  const limit = Math.min(end, source.size);
  if (start >= limit) return [];
  const haystack = source.bytes(start, limit);
  const matches = [];
  for (let i = haystack.indexOf(tag.charCodeAt(0)); i >= 0; i = haystack.indexOf(tag.charCodeAt(0), i + 1)) {
    const offset = start + i;
    if (at(source, offset, tag) && valid2(offset)) matches.push(offset);
  }
  return matches;
}
function descriptor(source, offset, unit) {
  return offset >= 40 && offset + 80 <= source.size && source.u32(offset - 8) === 1836087668 && source.u32(offset + 16) === 2087284341 && at(source, offset + 24, unit);
}
function dataOffset(source, record) {
  if (source.u32(record + 40) === 1835103459 && source.u32(record + 52) === 1) return record + 56;
  if (source.u32(record + 56) === 4105) return record + 80;
  return void 0;
}
function fallbackAxisOffset(source, record, size) {
  const start = record + 56;
  if (size < 2 || start + size * 4 > source.size) return void 0;
  const bytes = source.bytes(start, start + size * 4);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const values = [];
  for (let i = 0; i < size; i++) {
    const value = view.getFloat32(i * 4, true);
    if (!Number.isFinite(value) || Math.abs(value) > 1e7) return void 0;
    values.push(value);
  }
  const direction = Math.sign(values[1] - values[0]);
  if (!direction) return void 0;
  for (let i = 1; i < size; i++) if (Math.sign(values[i] - values[i - 1]) !== direction) return void 0;
  return start;
}
function monotonic(values) {
  const direction = Math.sign(values[1] - values[0]);
  return direction !== 0 && values.every((value, i) => i === 0 || Math.sign(value - values[i - 1]) === direction);
}
function readFloats(source, start, count, label) {
  const bytes = source.bytes(start, start + count * 4);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const values = new Array(count);
  for (let i = 0; i < count; i++) {
    const value = view.getFloat32(i * 4, true);
    assertLabSpecMap(Number.isFinite(value), `${label}\u5305\u542B\u975E\u6709\u9650\u503C`);
    values[i] = value;
  }
  return values;
}
function readLabSpecIntensity(source) {
  assertLabSpecMap(source.size <= maxMapBytes, "\u539F\u751F\u6587\u4EF6\u8D85\u8FC7 512 MiB");
  assertLabSpecMap(at(source, 0, magic) && at(source, 108, mapType), "\u672A\u77E5\u7684\u6587\u4EF6\u5934\u6216\u6D4B\u91CF\u7C7B\u578B");
  const matches = locate(
    source,
    "Intens\0\0",
    124,
    Math.min(16384, source.size),
    (i) => descriptor(source, i, "Cnt\0") && source.u32(i - 40) === 4105 && source.u32(i + 32) === 4102 && source.u32(i + 56) === 4105
  );
  assertLabSpecMap(matches.length === 1, "\u4E3B\u5F3A\u5EA6\u8BB0\u5F55\u7F3A\u5931\u6216\u4E0D\u552F\u4E00");
  const offset = matches[0];
  const total = source.u32(offset + 52);
  assertLabSpecMap(total > 0, "\u4E3B\u5F3A\u5EA6\u8BB0\u5F55\u957F\u5EA6\u65E0\u6548");
  assertLabSpecMap(
    total <= maxMapValues,
    `\u539F\u751F\u6587\u4EF6\u5305\u542B ${total.toLocaleString("en-US")} \u4E2A\u5F3A\u5EA6\u503C\uFF0C\u8D85\u8FC7\u5F53\u524D 6,400 \u4E07\u4E2A\u7684\u5BFC\u5165\u4E0A\u9650`
  );
  const dataStart = offset + 80;
  const dataEnd = dataStart + total * 4;
  assertLabSpecMap(Number.isSafeInteger(dataEnd) && dataEnd <= source.size, "\u4E3B\u5F3A\u5EA6\u957F\u5EA6\u4E0E\u8BB0\u5F55\u8FB9\u754C\u4E0D\u4E00\u81F4");
  return { offset, total, dataStart, dataEnd };
}
function parseLabSpecMapLayout(source) {
  const intensity = readLabSpecIntensity(source);
  const { total, dataStart, dataEnd } = intensity;
  assertLabSpecMap(
    dataEnd + 4 <= source.size && source.u32(dataEnd) === 4105,
    "\u4E3B\u5F3A\u5EA6\u957F\u5EA6\u4E0E\u8BB0\u5F55\u8FB9\u754C\u4E0D\u4E00\u81F4"
  );
  const metadataEnd = Math.min(source.size, dataEnd + mapMetadataBytes);
  const spectral = locate(
    source,
    "Spectr\0\0",
    dataEnd,
    metadataEnd,
    (i) => descriptor(source, i, "1/cm\0") && source.u32(i - 40) === 4102 && source.u32(i + 32) === 4105
  );
  assertLabSpecMap(spectral.length === 1, "\u62C9\u66FC\u4F4D\u79FB\u8BB0\u5F55\u7F3A\u5931\u6216\u4E0D\u552F\u4E00");
  const axisRecord = spectral[0];
  const shiftStart = dataOffset(source, axisRecord);
  assertLabSpecMap(shiftStart !== void 0, "\u62C9\u66FC\u4F4D\u79FB\u8BB0\u5F55\u5E03\u5C40\u672A\u77E5");
  const channels = source.u32(axisRecord - 20);
  assertLabSpecMap(channels >= 20 && channels <= maxMapChannels, "\u5149\u8C31\u91C7\u6837\u70B9\u6570\u4E0D\u53D7\u652F\u6301");
  const shiftEnd = shiftStart + channels * 4;
  assertLabSpecMap(shiftEnd + 4 <= source.size, "\u62C9\u66FC\u4F4D\u79FB\u8BB0\u5F55\u8D8A\u754C");
  if (shiftStart === axisRecord + 56) {
    assertLabSpecMap(source.u32(shiftEnd) === 4105, "\u62C9\u66FC\u4F4D\u79FB\u8BB0\u5F55\u8FB9\u754C\u4E0D\u4E00\u81F4");
  }
  const shift = readFloats(source, shiftStart, channels, "\u62C9\u66FC\u4F4D\u79FB\u8F74");
  assertLabSpecMap(monotonic(shift), "\u62C9\u66FC\u4F4D\u79FB\u8F74\u4E0D\u662F\u4E25\u683C\u5355\u8C03");
  const acquisition = locate(
    source,
    "acq\b",
    shiftEnd,
    metadataEnd,
    (i) => i >= 8 && source.u32(i - 8) === 4105
  )[0];
  assertLabSpecMap(acquisition !== void 0, "\u6210\u50CF\u7A7A\u95F4\u8BB0\u5F55\u4E0D\u5B8C\u6574");
  function readSpatialAxis(axis3) {
    const offsets = [axis3, axis3 + "A"].flatMap((label) => locate(
      source,
      label.padEnd(8, "\0"),
      shiftEnd,
      acquisition,
      (i) => descriptor(source, i, "\xB5m\0") && source.u32(i - 40) === 4102
    ));
    assertLabSpecMap(offsets.length === 1, `${axis3} \u7A7A\u95F4\u8F74\u7F3A\u5931\u6216\u4E0D\u552F\u4E00`);
    const offset = offsets[0];
    const declared = source.u32(offset - 20);
    const start = dataOffset(source, offset) ?? fallbackAxisOffset(source, offset, declared);
    assertLabSpecMap(start !== void 0, `${axis3} \u7A7A\u95F4\u8F74\u8BB0\u5F55\u5E03\u5C40\u672A\u77E5`);
    const size = declared;
    assertLabSpecMap(
      size >= 2 && size <= maxMapAxisPoints && start + size * 4 <= acquisition,
      `${axis3} \u8F74\u957F\u5EA6\u65E0\u6548`
    );
    const pixels = readFloats(source, start, size, `${axis3} \u7A7A\u95F4\u5750\u6807`);
    assertLabSpecMap(monotonic(pixels), `${axis3} \u7A7A\u95F4\u5750\u6807\u4E0D\u662F\u4E25\u683C\u5355\u8C03`);
    return { pixels, transformed: source.bytes(offset + 1, offset + 2)[0] === 65 };
  }
  const { pixels: x, transformed: transformedX } = readSpatialAxis("X");
  const { pixels: y, transformed: transformedY } = readSpatialAxis("Y");
  assertLabSpecMap(x.length * y.length * channels === total, "\u7A7A\u95F4\u5C3A\u5BF8\u3001\u5149\u8C31\u957F\u5EA6\u4E0E\u5F3A\u5EA6\u6570\u91CF\u4E0D\u4E00\u81F4");
  const reverse = shift[0] > shift[1];
  if (reverse) shift.reverse();
  return {
    total,
    dataStart,
    channels,
    pixels: x.length * y.length,
    shift,
    x,
    y,
    transformedAxes: transformedX || transformedY,
    reverse
  };
}

// src/modules/raman/labSpecMappingBinary.ts
function fillRows(view, startByte, layout, firstRow, lastRow, target) {
  const { channels, reverse } = layout;
  for (let row = firstRow; row < lastRow; row++) {
    const sourceRow = startByte + (row - firstRow) * channels * 4;
    const targetRow = row * channels;
    for (let channel = 0; channel < channels; channel++) {
      const value = view.getFloat32(sourceRow + (reverse ? channels - 1 - channel : channel) * 4, true);
      assertLabSpecMap(Number.isFinite(value), "\u6570\u636E\u5305\u542B\u975E\u6709\u9650\u503C");
      target[targetRow + channel] = value;
    }
  }
}
var LABSPEC6_MAGIC2 = "LabSpec6";
var LABSPEC6_MAP_TYPE = "typm\0\0\0\0SpIm\0\0\0\0";
function isLabSpecMapBinary(bytes) {
  if (bytes.length < 124) return false;
  for (let i = 0; i < LABSPEC6_MAGIC2.length; i++) if (bytes[i] !== LABSPEC6_MAGIC2.charCodeAt(i)) return false;
  for (let i = 0; i < LABSPEC6_MAP_TYPE.length; i++) if (bytes[108 + i] !== LABSPEC6_MAP_TYPE.charCodeAt(i)) return false;
  return true;
}
function labSpecMeasurementType(bytes) {
  if (bytes.length < 124) return null;
  for (let i = 0; i < LABSPEC6_MAGIC2.length; i++) if (bytes[i] !== LABSPEC6_MAGIC2.charCodeAt(i)) return null;
  for (let i = 0; i < 8; i++) if (bytes[108 + i] !== LABSPEC6_MAP_TYPE.charCodeAt(i)) return null;
  let type = "";
  for (let i = 116; i < 124; i++) {
    const code = bytes[i];
    if (code === 0) break;
    if (code < 32 || code > 126) return null;
    type += String.fromCharCode(code);
  }
  return type || null;
}
function parseLabSpecMap(buffer, fileName) {
  const layout = parseLabSpecMapLayout(memoryByteSource(new Uint8Array(buffer)));
  const values = new Float32Array(layout.total);
  fillRows(new DataView(buffer), layout.dataStart, layout, 0, layout.pixels, values);
  return { fileName, x: layout.x, y: layout.y, shift: layout.shift, values, transformedAxes: layout.transformedAxes };
}
async function readSlice(file, start, end) {
  const bytes = new Uint8Array(await file.slice(start, end).arrayBuffer());
  assertLabSpecMap(bytes.length === end - start, "\u6587\u4EF6\u8BFB\u53D6\u4E0D\u5B8C\u6574");
  return bytes;
}
async function loadLabSpecMapBinary(file, progress) {
  assertLabSpecMap(file.size <= maxMapBytes, "\u539F\u751F\u6587\u4EF6\u8D85\u8FC7 512 MiB");
  const headerEnd = Math.min(file.size, mapHeaderBytes);
  const header = await readSlice(file, 0, headerEnd);
  const headerSource = sparseByteSource(file.size, [{ start: 0, bytes: header }]);
  const intensity = readLabSpecIntensity(headerSource);
  const metadataEnd = Math.min(file.size, intensity.dataEnd + mapMetadataBytes);
  const metadata = intensity.dataEnd < metadataEnd ? await readSlice(file, intensity.dataEnd, metadataEnd) : new Uint8Array(0);
  const source = sparseByteSource(file.size, [
    { start: 0, bytes: header },
    { start: intensity.dataEnd, bytes: metadata }
  ]);
  const layout = parseLabSpecMapLayout(source);
  const values = new Float32Array(layout.total);
  const rowBytes = layout.channels * 4;
  const rowsPerChunk = Math.max(1, Math.floor(mapChunkBytes / rowBytes));
  for (let firstRow = 0; firstRow < layout.pixels; firstRow += rowsPerChunk) {
    const lastRow = Math.min(layout.pixels, firstRow + rowsPerChunk);
    const start = layout.dataStart + firstRow * rowBytes;
    const end = layout.dataStart + lastRow * rowBytes;
    const chunk = await readSlice(file, start, end);
    fillRows(new DataView(chunk.buffer, chunk.byteOffset, chunk.byteLength), 0, layout, firstRow, lastRow, values);
    progress?.(lastRow / layout.pixels);
  }
  return { fileName: file.name, x: layout.x, y: layout.y, shift: layout.shift, values, transformedAxes: layout.transformedAxes };
}

// src/utils/ramanVendorImport.ts
var maxRamanVendorFileBytes = 128 * 1024 * 1024;
function labSpec6Result(buffer, name, options) {
  const measureType = labSpecMeasurementType(new Uint8Array(buffer));
  if (measureType && measureType !== "Intens") {
    throw new Error(`${name}\uFF1A\u8BE5 LabSpec 6 \u6587\u4EF6\u662F typm=${measureType} \u7C7B\u578B\uFF08\u4E0D\u662F\u5355\u8C31 L6S \u6216\u9762\u626B L6M\uFF09\uFF1B\u79BB\u7EBF\u9884\u89C8\u4E0D\u652F\u6301\u8BE5\u7C7B\u578B\uFF0C\u8BF7\u5728 LabSpec \u8F6F\u4EF6\u4E2D\u5BFC\u51FA\u5149\u8C31\u6570\u636E\uFF08TXT/CSV\uFF09\u540E\u91CD\u8BD5\u3002`);
  }
  const spectrumData = parseLabSpec6Raman(buffer, name, options);
  const x = spectrumData.xAxis;
  const rawAxis = spectrumData.xLabel === "\u6CE2\u957F\uFF08nm\uFF09" ? { label: spectrumData.xLabel, needsUnit: false, needsLaser: true } : void 0;
  return {
    format: "HORIBA LabSpec 6",
    spectra: [{
      id: 0,
      caption: name,
      pointCount: x.length,
      xMin: Math.min(x[0], x[x.length - 1]),
      xMax: Math.max(x[0], x[x.length - 1]),
      spectrumData,
      rawAxis
    }],
    unsupportedGraphCount: 0
  };
}
async function readRamanVendorFile(file, options = {}) {
  if (file.size > maxRamanVendorFileBytes) throw new Error("\u5F53\u524D\u62C9\u66FC\u6587\u4EF6\u8BFB\u53D6\u4E0A\u9650\u4E3A 128MB\u3002");
  const suffix = file.name.split(".").pop()?.toLowerCase();
  if (suffix === "wip") return { ...parseWitecProject(await file.arrayBuffer(), file.name), format: "WITec WIP" };
  if (suffix === "wdf") return parseRenishawWdf(await file.arrayBuffer(), file.name, options);
  if (suffix === "mat") return parseWitecMat(await file.arrayBuffer(), file.name, options);
  if (suffix === "l6s" && options.previewUnconvertedAxis) return labSpec6Result(await file.arrayBuffer(), file.name, options);
  if (["txt", "tsv", "csv"].includes(suffix ?? "")) return parseRamanVendorText(await file.text(), file.name, options);
  const buffer = await file.arrayBuffer();
  const head = new TextDecoder("latin1").decode(new Uint8Array(buffer, 0, Math.min(32, buffer.byteLength)));
  if (head.startsWith("WIT_")) return { ...parseWitecProject(buffer, file.name), format: "WITec WIP" };
  if (head.startsWith("WDF1")) return parseRenishawWdf(buffer, file.name, options);
  if (head.startsWith("MATLAB 5.0 MAT-file")) return parseWitecMat(buffer, file.name, options);
  if (head.startsWith("LabSpec6") && options.previewUnconvertedAxis) {
    if (isLabSpecMapBinary(new Uint8Array(buffer))) return null;
    return labSpec6Result(buffer, file.name, options);
  }
  try {
    const text2 = new TextDecoder("utf-8", { fatal: true }).decode(buffer);
    return parseRamanVendorText(text2, file.name, options);
  } catch {
    return null;
  }
}

// src/utils/experimentDetection.ts
function splitFlexible(line) {
  const trimmed = line.trim();
  if (trimmed.includes(",")) {
    return trimmed.split(",").map((cell) => cell.trim());
  }
  if (trimmed.includes("	")) {
    return trimmed.split("	").map((cell) => cell.trim());
  }
  return trimmed.split(/\s+/).map((cell) => cell.trim()).filter(Boolean);
}
function parseNumericCell(cell) {
  const normalized = cell.trim().replace(/^\uFEFF/, "").replace(/^["']|["']$/g, "").replace(/\u2212/g, "-");
  if (!normalized) {
    return null;
  }
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
function normalizeHeaderCell(cell) {
  return cell.trim().replace(/^\uFEFF/, "").replace(/^["']|["']$/g, "").toLowerCase().replace(/\u207B/g, "-").replace(/\u00B9/g, "1").replace(/\s+/g, "_");
}
function isIdLikeHeader(header) {
  return /(^|_)(spectrum|sample|scan|row|point)?_?id$/.test(header) || header === "id" || header === "index" || header === "spectrum";
}
function scoreXHeader(header) {
  if (!header) {
    return 0;
  }
  if (isIdLikeHeader(header)) {
    return -8;
  }
  if (/(wavenumber|wave_number|raman_shift|shift|cm-?1|cm\^-?1|cm_?1|wavelength|nm|x_axis|^x$)/.test(header)) {
    return 10;
  }
  return 0;
}
function isXHeader(header) {
  return scoreXHeader(header) > 0;
}
function scoreYHeader(header) {
  if (!header) {
    return 0;
  }
  if (isIdLikeHeader(header)) {
    return -8;
  }
  if (/(intensity|counts?|signal|absorbance|absorb|transmittance|%t|a\.?u\.?|y_axis|^y$)/.test(header)) {
    return 10;
  }
  return 0;
}
function isYHeader(header) {
  return scoreYHeader(header) > 0;
}
function buildColumnStats(rows2, columnCount) {
  return Array.from({ length: columnCount }, (_, index) => {
    const values = rows2.map((row) => row.values[index]).filter((value) => typeof value === "number" && Number.isFinite(value));
    const min = values.length > 0 ? Math.min(...values) : Number.NaN;
    const max = values.length > 0 ? Math.max(...values) : Number.NaN;
    return {
      index,
      finiteCount: values.length,
      min,
      max,
      range: Number.isFinite(min) && Number.isFinite(max) ? max - min : 0
    };
  });
}
function findHeaderCells(rows2) {
  const firstNumericRowIndex = rows2.findIndex((row) => row.values.filter((value) => value !== null).length >= 2);
  const headerRow = rows2.slice(0, firstNumericRowIndex === -1 ? rows2.length : firstNumericRowIndex).reverse().find((row) => row.cells.some((cell) => /[a-zA-Z%]/.test(cell)));
  return headerRow?.cells.map(normalizeHeaderCell) ?? [];
}
function selectSpectrumColumns(rows2, headers) {
  const columnCount = Math.max(...rows2.map((row) => row.cells.length));
  const stats = buildColumnStats(rows2, columnCount);
  const viable = stats.filter((column) => column.finiteCount >= 20 && column.range > 0);
  if (viable.length < 2) {
    throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A\u4E00\u7EF4\u5149\u8C31\u6570\u636E\uFF0C\u7F3A\u5C11\u4E24\u5217\u6709\u6548\u6570\u503C\u3002");
  }
  const xHeaderColumns = viable.filter((column) => isXHeader(headers[column.index] ?? ""));
  const yHeaderColumns = viable.filter((column) => isYHeader(headers[column.index] ?? ""));
  for (const xColumn of xHeaderColumns) {
    for (const yColumn of yHeaderColumns) {
      if (xColumn.index === yColumn.index) {
        continue;
      }
      const pairedCount = rows2.filter((row) => row.values[xColumn.index] !== null && row.values[yColumn.index] !== null).length;
      if (pairedCount >= 20) {
        return { xIndex: xColumn.index, yIndex: yColumn.index };
      }
    }
  }
  const firstTwo = [stats[0], stats[1]];
  const hasUsefulHeader = headers.some((header) => isXHeader(header) || isYHeader(header));
  if (!hasUsefulHeader && firstTwo.every((column) => column && column.finiteCount >= 20 && column.range > 0)) {
    return { xIndex: 0, yIndex: 1 };
  }
  throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A\u4E00\u7EF4\u5149\u8C31\u6570\u636E\uFF0C\u672A\u627E\u5230\u6709\u6548\u7684\u6A2A\u5750\u6807\u548C\u5F3A\u5EA6\u5217\u3002");
}
function chooseDominantSpectrumRows(rows2, headers, xIndex, yIndex) {
  const idIndex = headers.findIndex(isIdLikeHeader);
  if (idIndex < 0 || idIndex === xIndex || idIndex === yIndex) {
    return rows2;
  }
  const groups = /* @__PURE__ */ new Map();
  for (const row of rows2) {
    if (row.values[xIndex] === null || row.values[yIndex] === null) {
      continue;
    }
    const groupKey = row.cells[idIndex]?.trim() ?? "";
    if (!groupKey) {
      continue;
    }
    const group = groups.get(groupKey) ?? [];
    group.push(row);
    groups.set(groupKey, group);
  }
  if (groups.size <= 1) {
    return rows2;
  }
  return [...groups.values()].sort((left, right) => right.length - left.length)[0] ?? rows2;
}
function collapseDuplicateX(points) {
  const byX = /* @__PURE__ */ new Map();
  points.forEach(([x, y], index) => {
    const current = byX.get(x);
    if (current) {
      current.sum += y;
      current.count += 1;
      return;
    }
    byX.set(x, { sum: y, count: 1, firstIndex: index });
  });
  return [...byX.entries()].sort((left, right) => left[1].firstIndex - right[1].firstIndex).map(([x, aggregate]) => [x, aggregate.sum / aggregate.count]);
}
function assertSpectrumMatchesExpectedType({
  expectedType,
  xHeader,
  yHeader
}) {
  if (!expectedType) {
    return;
  }
  if (expectedType === "raman") {
    const reasons = [];
    if (/(wavelength|\bnm\b)/.test(xHeader)) reasons.push(`\u6A2A\u5750\u6807\u8868\u5934\u300C${xHeader}\u300D\u662F\u6CE2\u957F\u800C\u4E0D\u662F\u62C9\u66FC\u4F4D\u79FB`);
    if (/(absorbance|absorb|transmittance|%t)/.test(yHeader)) reasons.push(`\u7EB5\u5750\u6807\u8868\u5934\u300C${yHeader}\u300D\u662F\u5438\u5149\u5EA6/\u900F\u8FC7\u7387`);
    if (reasons.length) {
      throw new Error(`\u6570\u636E\u5F02\u5E38\uFF1A${reasons.join("\uFF0C")}\uFF0C\u66F4\u50CF FTIR \u6216 UV-Vis \u5149\u8C31\uFF0C\u4E0E Raman \u6A21\u5757\u4E0D\u5339\u914D\uFF1B\u8BF7\u6838\u5BF9\u5B9E\u9A8C\u7C7B\u578B\u540E\u91CD\u8BD5\u3002`);
    }
  }
}
function parseSpectrum1DContent(content, fileName, options = {}) {
  const rows2 = content.split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const cells = splitFlexible(line);
    return {
      cells,
      values: cells.map(parseNumericCell)
    };
  }).filter((row) => row.cells.length >= 2);
  if (rows2.length < 20) {
    throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A\u4E00\u7EF4\u5149\u8C31\u6570\u636E\uFF0C\u6570\u503C\u70B9\u4E0D\u8DB3\u3002");
  }
  const headers = findHeaderCells(rows2);
  const { xIndex, yIndex } = selectSpectrumColumns(rows2, headers);
  const selectedRows = chooseDominantSpectrumRows(rows2, headers, xIndex, yIndex);
  const points = collapseDuplicateX(
    selectedRows.map((row) => [row.values[xIndex], row.values[yIndex]]).filter((point) => point[0] !== null && point[1] !== null)
  );
  if (points.length < 20) {
    throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A\u4E00\u7EF4\u5149\u8C31\u6570\u636E\uFF0C\u6570\u503C\u70B9\u4E0D\u8DB3\u3002");
  }
  const xAxis = points.map((point) => point[0]);
  const yAxis = points.map((point) => point[1]);
  const xMax = Math.max(...xAxis);
  const isDescending = xAxis[0] > xAxis[xAxis.length - 1];
  const xHeader = headers[xIndex] ?? "";
  const yHeader = headers[yIndex] ?? "";
  const hasWavenumberHeader = /(wavenumber|wave_number|cm-?1|cm\^-?1|cm_?1)/.test(xHeader);
  const hasFtirSignalHeader = /(transmittance|%t|absorbance|absorb)/.test(yHeader);
  assertSpectrumMatchesExpectedType({
    expectedType: options.expectedType,
    xHeader,
    yHeader
  });
  let inferredType = "raman";
  let xLabel = "Shift / Wavelength";
  if (isDescending || hasWavenumberHeader && hasFtirSignalHeader && xMax >= 1500) {
    inferredType = "ftir";
    xLabel = "Wavenumber (cm\u207B\xB9)";
  } else {
    inferredType = "raman";
    xLabel = "Raman Shift (cm\u207B\xB9)";
  }
  return {
    xAxis,
    yAxis,
    xLabel,
    yLabel: "Intensity / Absorbance",
    fileName,
    parsedAt: /* @__PURE__ */ new Date(),
    inferredType
  };
}

// src/modules/raman/ramanDefaultProcessing.ts
function quantile(values, fraction) {
  if (!values.length) return NaN;
  values.sort((a, b) => a - b);
  return values[Math.floor((values.length - 1) * fraction)];
}
function spectralWindow(axis3, y, low, high) {
  const values = [];
  for (let j = 0; j < axis3.length && axis3[j] <= high; j++) {
    if (axis3[j] >= low && Number.isFinite(y[j])) values.push(y[j]);
  }
  return values;
}
function transmissionStart(axis3, y) {
  if (axis3[0] < -50 || axis3[0] > 20 || axis3[axis3.length - 1] < 230) return void 0;
  const dark = spectralWindow(axis3, y, 12, 51);
  const early = spectralWindow(axis3, y, 85, 116);
  const late = spectralWindow(axis3, y, 120, 154);
  if (dark.length < 6 || early.length < 6 || late.length < 6) return void 0;
  const floor = quantile(dark, 0.5);
  const rise = quantile(early, 0.5) - floor;
  const spread = quantile(dark, 0.9) - quantile(dark, 0.1);
  const earlySpread = quantile(early, 0.9) - quantile(early, 0.1);
  if (!(rise > 6 * spread && rise > 1.7 * earlySpread && rise > Math.abs(floor) * 0.045) || quantile(late, 0.2) < floor + 0.72 * rise) return void 0;
  const target = floor + 0.84 * rise;
  for (let i = 0; i < axis3.length - 4 && axis3[i] <= 112; i++) {
    if (axis3[i] < 52 || y[i] < target) continue;
    let above = 0;
    for (let j = i; j < i + 5; j++) if (y[j] >= target) above++;
    if (above >= 4 && axis3[i + 4] - axis3[i] <= 17) return axis3[i];
  }
  return void 0;
}
function displayRange(axis3, sample) {
  const starts = sample.flatMap((y) => {
    const cutoff = transmissionStart(axis3, y);
    return cutoff === void 0 ? [] : [cutoff];
  });
  if (starts.length === 0 || starts.length < sample.length * 0.7) return void 0;
  const low = quantile(starts, 0.2), high = quantile(starts, 0.8);
  return high - low <= 16 ? [low, axis3[axis3.length - 1]] : void 0;
}
function differenceNoise(axis3, y, minimum) {
  const stride = Math.max(1, Math.floor(y.length / 96));
  const differences = [];
  for (let j = 1; j < y.length; j += stride) {
    if (Math.min(axis3[j], axis3[j - 1]) < minimum) continue;
    const diff = y[j] - y[j - 1];
    if (Number.isFinite(diff)) differences.push(Math.abs(diff));
  }
  return differences.length >= 7 ? quantile(differences, 0.5) / 0.67449 : Infinity;
}
function spikes(axis3, y, minimum) {
  if (y.length < 11) return [];
  const sigma = differenceNoise(axis3, y, minimum);
  const found = [];
  for (let i = 3; i < y.length - 4; i++) {
    if (axis3[i] < minimum || Math.abs(axis3[i]) < 12) continue;
    const rise = y[i] - y[i - 1];
    const threshold = Math.max(14 * sigma, 32 * Number.EPSILON * Math.abs(y[i]));
    if (!(rise > threshold)) continue;
    const end = y[i + 1] > y[i - 1] + rise * 0.55 ? i + 1 : i;
    const fall = y[end] - y[end + 1];
    const base = (y[i - 1] + y[end + 1]) / 2;
    const height = Math.min(rise, fall);
    if (!(fall > threshold) || Math.abs(y[i - 1] - y[end + 1]) > height * 0.22) continue;
    let shoulders = 0;
    for (const j of [i - 3, i - 2, i - 1, end + 1, end + 2, end + 3]) {
      shoulders = Math.max(shoulders, Math.abs(y[j] - base));
    }
    if (!Number.isFinite(shoulders) || shoulders > height * 0.12) continue;
    found.push({ first: i, last: end, height });
    i = end + 1;
  }
  return found;
}
function replaceSpike(axis3, original, output, spike, offset = 0) {
  const before = spike.first - 1, after = spike.last + 1;
  for (let j = spike.first; j <= spike.last; j++) {
    const fraction = (axis3[j] - axis3[before]) / (axis3[after] - axis3[before]);
    output[offset + j] = original[before] + fraction * (original[after] - original[before]);
  }
}
function prepareRamanSpectrum(axis3, y) {
  const descending = axis3[0] > axis3[axis3.length - 1];
  const range = descending ? displayRange([...axis3].reverse(), [y.slice().reverse()]) : displayRange(axis3, [y]);
  const detected = spikes(axis3, y, range?.[0] ?? -Infinity);
  const values = detected.length ? y.slice() : y;
  for (const spike of detected) replaceSpike(axis3, y, values, spike);
  return { values, range, repaired: detected.reduce((sum, span) => sum + span.last - span.first + 1, 0) };
}

// src/modules/raman/ramanPeakAnnotations.ts
function automaticRamanAnnotations(x, y) {
  if (x.length !== y.length || x.length < 3) return [];
  let low = Infinity, high = -Infinity;
  for (const v of y) if (Number.isFinite(v)) {
    low = Math.min(low, v);
    high = Math.max(high, v);
  }
  if (!(high > low)) return [];
  const differences = [];
  let turns = 0, pairs = 0, previous = 0;
  const stride = Math.max(1, Math.floor(y.length / 8192));
  for (let i = 1; i < y.length; i++) {
    if (!Number.isFinite(y[i]) || !Number.isFinite(y[i - 1])) {
      previous = 0;
      continue;
    }
    const d = y[i] - y[i - 1];
    if (d && previous) {
      pairs++;
      if (d * previous < 0) turns++;
    }
    if (d) previous = d;
    if (i % stride === 0) differences.push(Math.abs(d));
  }
  differences.sort((a, b) => a - b);
  const noise = y.length >= 64 && pairs >= 32 && turns / pairs > 0.2 ? (differences[Math.floor(differences.length / 2)] ?? 0) * 1.4826 / Math.SQRT2 : 0;
  const threshold = Math.max((high - low) * 0.04, 6 * noise), distance = Math.max((x.at(-1) - x[0]) / 60, 4), candidates = [];
  for (let begin = 0; begin < y.length; ) {
    while (begin < y.length && !Number.isFinite(y[begin])) begin++;
    let end = begin;
    while (end < y.length && Number.isFinite(y[end])) end++;
    const n = end - begin;
    if (n < 3) {
      begin = end + 1;
      continue;
    }
    let size = 1;
    while (size < n) size *= 2;
    const tree = new Float64Array(size * 2);
    tree.fill(Infinity);
    for (let i = 0; i < n; i++) tree[size + i] = y[begin + i];
    for (let i = size - 1; i; i--) tree[i] = Math.min(tree[i * 2], tree[i * 2 + 1]);
    const minimum = (a, b) => {
      let result = Infinity;
      for (a += size, b += size + 1; a < b; a >>= 1, b >>= 1) {
        if (a & 1) result = Math.min(result, tree[a++]);
        if (b & 1) result = Math.min(result, tree[--b]);
      }
      return result;
    };
    const left = new Int32Array(n), right = new Int32Array(n), stack = [];
    for (let i = 0; i < n; i++) {
      while (stack.length && y[begin + stack.at(-1)] <= y[begin + i]) stack.pop();
      left[i] = stack.at(-1) ?? 0;
      stack.push(i);
    }
    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
      while (stack.length && y[begin + stack.at(-1)] <= y[begin + i]) stack.pop();
      right[i] = stack.at(-1) ?? n - 1;
      stack.push(i);
    }
    for (let i = 1; i < n - 1; i++) {
      if (y[begin + i] <= y[begin + i - 1]) continue;
      let last = i;
      while (last + 1 < n && y[begin + last + 1] === y[begin + i]) last++;
      if (last + 1 < n && y[begin + last] > y[begin + last + 1]) {
        const at2 = i + last >> 1, prominence = y[begin + at2] - Math.max(minimum(left[at2], at2), minimum(at2, right[at2]));
        if (prominence >= threshold) candidates.push({ x: x[begin + at2], y: y[begin + at2], label: String(Math.round(x[begin + at2])), manual: false, prominence });
      }
      i = last;
    }
    begin = end + 1;
  }
  const chosen = [];
  for (const p of candidates.sort((a, b) => b.prominence - a.prominence)) {
    if (chosen.every((q) => Math.abs(p.x - q.x) >= distance)) chosen.push(p);
    if (chosen.length === 6) break;
  }
  return chosen.sort((a, b) => a.x - b.x);
}

// src/utils/ramanPreprocess.ts
function clampWindow(size) {
  const safe = Math.max(1, Math.floor(size));
  return safe % 2 === 0 ? safe + 1 : safe;
}
function defaultRamanBaselineSettings(length) {
  const window2 = clampWindow(Math.max(11, Math.floor(length * 0.08)));
  return { window: window2, smoothing: clampWindow(Math.max(5, Math.floor(window2 / 2))), iterations: 3 };
}
function estimateBaseline(values, settings) {
  if (values.length === 0) {
    return [];
  }
  const chosen = settings ?? defaultRamanBaselineSettings(values.length);
  if (![chosen.window, chosen.smoothing, chosen.iterations].every(Number.isFinite) || chosen.window < 1 || chosen.smoothing < 1 || chosen.iterations < 0 || chosen.iterations > 20 || ![chosen.window, chosen.smoothing, chosen.iterations].every(Number.isInteger) || chosen.window > Math.max(11, values.length * 2 + 1) || chosen.smoothing > Math.max(11, values.length * 2 + 1)) {
    throw new RangeError("\u57FA\u7EBF\u7A97\u53E3\u548C\u5E73\u6ED1\u7A97\u53E3\u987B\u4E3A\u6709\u6548\u6B63\u6574\u6570\uFF0C\u8FED\u4EE3\u6B21\u6570\u4E3A 0\u201320\u3002");
  }
  const coarseWindow = clampWindow(chosen.window);
  const smoothWindow = clampWindow(chosen.smoothing);
  const minimumFiltered = movingMinimum(values, coarseWindow);
  let baseline2 = minimumFiltered;
  for (let index = 0; index < chosen.iterations; index += 1) {
    baseline2 = movingAverage(movingMinimum(baseline2, coarseWindow), smoothWindow);
  }
  return baseline2.map((value, index) => Math.min(value, values[index]));
}
function movingAverage(values, windowSize) {
  const radius = Math.floor(windowSize / 2);
  const prefix = new Array(values.length + 1).fill(0);
  for (let index = 0; index < values.length; index += 1) {
    prefix[index + 1] = prefix[index] + values[index];
  }
  return values.map((_, index) => {
    const start = Math.max(0, index - radius);
    const end = Math.min(values.length - 1, index + radius);
    return (prefix[end + 1] - prefix[start]) / Math.max(end - start + 1, 1);
  });
}
function movingMinimum(values, windowSize) {
  const radius = Math.floor(windowSize / 2);
  return values.map((_, index) => {
    let best = Number.POSITIVE_INFINITY;
    for (let cursor = Math.max(0, index - radius); cursor <= Math.min(values.length - 1, index + radius); cursor += 1) {
      best = Math.min(best, values[cursor]);
    }
    return best;
  });
}

// src/agentSkills/spectraflow/raman.ts
var RAMAN_WORKSPACE_URL = "https://www.spectraflow.cn/?module=raman";
var MAX_RAMAN_BYTES = maxRamanVendorFileBytes;
var MAX_RAMAN_FILES = 64;
function normalizeRange(range) {
  if (!range) return null;
  const [left, right] = range;
  if (!Number.isFinite(left) || !Number.isFinite(right) || left >= right) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\u3002");
  }
  return [left, right];
}
function assertRamanRange(x, range, bounds) {
  if (!range) return;
  const low = bounds ? bounds[0] : Math.min(...x);
  const high = bounds ? bounds[1] : Math.max(...x);
  if (!Number.isFinite(range[0]) || !Number.isFinite(range[1]) || range[0] >= range[1]) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\u3002");
  }
  const epsilon = Math.max(1e-9, Math.abs(high - low) * 1e-9);
  if (range[0] < low - epsilon || range[1] > high + epsilon) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08cm\u207B\xB9\uFF09\u3002");
  }
}
function ramanPreviewPeakPositions(preview) {
  if (preview.rawAxis) return [];
  const netY = preview.x.map((_, index) => preview.processedY[index] - (preview.baseline?.[index] ?? 0));
  return automaticRamanAnnotations(preview.x, netY).map((mark) => Math.round(mark.x * 100) / 100);
}
function ramanRawAxisNotice(rawAxis) {
  return rawAxis.needsLaser ? "\u6A2A\u5750\u6807\u5355\u4F4D\u6216\u6FC0\u5149\u6CE2\u957F\u5F85\u786E\u8BA4\uFF0C\u6309\u539F\u5750\u6807\u9884\u89C8\u3002" : "\u6A2A\u5750\u6807\u5355\u4F4D\u5F85\u786E\u8BA4\uFF0C\u6309\u539F\u5750\u6807\u9884\u89C8\u3002";
}
function buildRamanRawAxisPreview(spectrumData, rawAxis, name, sourceFile, format, notes, range) {
  let x = spectrumData.xAxis.slice();
  let y = spectrumData.yAxis.slice();
  const orderingNotes = [];
  if (x.length > 1 && x[0] > x[x.length - 1]) {
    x.reverse();
    y.reverse();
    orderingNotes.push("\u5DF2\u6309\u6A2A\u5750\u6807\u5347\u5E8F\u6392\u5217\uFF1B\u539F\u59CB\u884C\u672A\u6539\u52A8\u3002");
  }
  const xLabel = rawAxis.label;
  const yLabel = spectrumData.yLabel || "Intensity";
  const previewNotes = [
    ramanRawAxisNotice(rawAxis),
    ...range ? ["\u539F\u5750\u6807\u9884\u89C8\u6682\u672A\u5E94\u7528\u663E\u793A\u8303\u56F4\u3002"] : [],
    ...orderingNotes,
    ...notes
  ];
  const count = x.length;
  const initialRange = [x[0], x[x.length - 1]];
  const preview = {
    kind: "raman",
    name,
    sourceFile,
    rawAxis: true,
    x,
    rawY: y,
    processedY: y.slice(),
    repaired: 0,
    baseline: new Array(count).fill(0),
    baselineSettings: defaultRamanBaselineSettings(count),
    initialRange,
    xLabel,
    yLabel,
    format,
    notes: previewNotes
  };
  const summary = {
    kind: "raman",
    points: count,
    xLabel,
    signalLabel: yLabel,
    viewRange: initialRange,
    repairedSamples: 0,
    baselineCorrected: false,
    peakCount: 0,
    peakPositions: [],
    format,
    warnings: previewNotes
  };
  return { preview, summary };
}
var RAMAN_MIXED_AXIS_NOTE = "\u540C\u4E00\u6279\u4E2D\u6DF7\u6709\u539F\u5750\u6807\u8C31\u4E0E\u5DF2\u6362\u7B97\u62C9\u66FC\u4F4D\u79FB\u8C31\uFF0C\u6A2A\u5750\u6807\u5355\u4F4D\u53EF\u80FD\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u5206\u522B\u6838\u5BF9\u540E\u4F7F\u7528\u3002";
function buildRamanPreview(xInput, yInput, name, sourceFile, xLabel, yLabel, range, format, notes) {
  let x = xInput.slice();
  let y = yInput.slice();
  const warnings = [];
  if (x[0] > x[x.length - 1]) {
    x.reverse();
    y.reverse();
    warnings.push("\u5DF2\u6309\u62C9\u66FC\u4F4D\u79FB\u5347\u5E8F\u6392\u5217\uFF1B\u539F\u59CB\u884C\u672A\u6539\u52A8\u3002");
  }
  const prepared = prepareRamanSpectrum(x, y);
  const processedY = prepared.values.slice();
  const baselineSettings = defaultRamanBaselineSettings(processedY.length);
  const baseline2 = estimateBaseline(processedY, baselineSettings);
  const fullBounds = [x[0], x[x.length - 1]];
  const defaultRange = prepared.range ? [prepared.range[0], prepared.range[1]] : null;
  const explicit = normalizeRange(range);
  assertRamanRange(x, explicit, defaultRange ?? fullBounds);
  const initialRange = explicit ?? defaultRange ?? fullBounds;
  const preview = {
    kind: "raman",
    name,
    sourceFile,
    x,
    rawY: y,
    processedY,
    repaired: prepared.repaired,
    baseline: baseline2,
    baselineSettings,
    initialRange,
    xLabel,
    yLabel,
    format,
    notes: [...notes]
  };
  const peakPositions = ramanPreviewPeakPositions(preview);
  const summary = {
    kind: "raman",
    points: x.length,
    xLabel,
    signalLabel: yLabel,
    viewRange: initialRange,
    repairedSamples: prepared.repaired,
    baselineCorrected: true,
    peakCount: peakPositions.length,
    peakPositions,
    format,
    warnings: [...notes, ...warnings]
  };
  return { preview, summary };
}
async function readRamanText(file) {
  try {
    return await file.text();
  } catch {
    throw new Error(`${file.name}\uFF1A\u65E0\u6CD5\u8BFB\u53D6\u4E3A\u6587\u672C\u5149\u8C31\u2014\u2014\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236\u6216\u975E UTF-8 \u7F16\u7801\uFF0C\u4E14\u672A\u8BC6\u522B\u51FA\u5DF2\u77E5\u539F\u751F\u683C\u5F0F\u3002\u8BF7\u5BFC\u51FA\u4E3A CSV/TSV/TXT \u4E24\u5217\u5149\u8C31\uFF0C\u6216\u5728\u672C\u5730\u628A\u8BE5\u683C\u5F0F\u89E3\u7801\u4E3A\u6570\u503C\u8868\u540E\u91CD\u8BD5\u3002`);
  }
}
async function prepareRamanFile(file, options = {}) {
  if (file.size > MAX_RAMAN_BYTES) throw new Error("\u5F53\u524D\u62C9\u66FC\u6587\u4EF6\u8BFB\u53D6\u4E0A\u9650\u4E3A 128MB\u3002");
  const index = options.spectrumIndex ?? 0;
  if (!Number.isInteger(index) || index < 0) throw new Error("\u5149\u8C31\u5E8F\u53F7\u9700\u4E3A\u975E\u8D1F\u6574\u6570\u3002");
  const readOptions = {
    previewUnconvertedAxis: true,
    ...options.axisUnit ? { axisUnit: options.axisUnit } : {},
    ...options.laserNm !== void 0 ? { laserNm: options.laserNm } : {}
  };
  const vendor = await readRamanVendorFile(file, readOptions);
  if (vendor) {
    if (index >= vendor.spectra.length) throw new Error(`\u5149\u8C31\u5E8F\u53F7\u8D85\u51FA\u8303\u56F4\uFF08\u5171 ${vendor.spectra.length} \u6761\uFF09\u3002`);
    const spectrum = vendor.spectra[index];
    const { spectrumData, rawAxis } = spectrum;
    const multiple = vendor.spectra.length > 1;
    const displayName = multiple ? `${file.name} \xB7 ${spectrum.caption}` : file.name;
    const notes = [...vendor.notes ?? []];
    if (multiple) notes.push(`\u6587\u4EF6\u5305\u542B ${vendor.spectra.length} \u6761\u5149\u8C31\uFF0C\u5F53\u524D\u9884\u89C8\u7B2C ${index + 1} \u6761\uFF08${spectrum.caption}\uFF09\u3002`);
    if (vendor.unsupportedGraphCount) notes.push(`\u6587\u4EF6\u4E2D\u6709 ${vendor.unsupportedGraphCount} \u4E2A\u672A\u652F\u6301\u7684\u56FE\u5F62\u5DF2\u8DF3\u8FC7\u3002`);
    if (rawAxis) {
      const warnings = [
        ramanRawAxisNotice(rawAxis),
        ...options.range ? ["\u539F\u5750\u6807\u9884\u89C8\u6682\u672A\u5E94\u7528\u663E\u793A\u8303\u56F4\u3002"] : [],
        ...notes
      ];
      const preview = {
        kind: "raw",
        technique: "raman",
        name: displayName,
        xLabel: rawAxis.label,
        yLabel: spectrumData.yLabel,
        x: spectrumData.xAxis.slice(),
        y: spectrumData.yAxis.slice()
      };
      const summary = {
        kind: "raw",
        points: spectrumData.xAxis.length,
        xLabel: rawAxis.label,
        signalLabel: spectrumData.yLabel,
        viewRange: null,
        format: vendor.format,
        warnings
      };
      return { preview, summary };
    }
    return buildRamanPreview(
      spectrumData.xAxis,
      spectrumData.yAxis,
      displayName,
      spectrumData.fileName || file.name,
      spectrumData.xLabel || "Raman Shift (cm\u207B\xB9)",
      "Intensity",
      options.range ?? null,
      vendor.format,
      notes
    );
  }
  if (index !== 0) throw new Error("\u5149\u8C31\u5E8F\u53F7\u8D85\u51FA\u8303\u56F4\uFF08\u5171 1 \u6761\uFF09\u3002");
  const text2 = await readRamanText(file);
  const parsed2 = parseSpectrum1DContent(text2, file.name, { expectedType: "raman" });
  return buildRamanPreview(
    parsed2.xAxis,
    parsed2.yAxis,
    file.name,
    parsed2.fileName || file.name,
    parsed2.xLabel || "Raman Shift (cm\u207B\xB9)",
    "Intensity",
    options.range ?? null,
    null,
    []
  );
}
async function prepareRamanFileAll(file, options = {}) {
  if (file.size > MAX_RAMAN_BYTES) throw new Error("\u5F53\u524D\u62C9\u66FC\u6587\u4EF6\u8BFB\u53D6\u4E0A\u9650\u4E3A 128MB\u3002");
  const readOptions = {
    previewUnconvertedAxis: true,
    ...options.axisUnit ? { axisUnit: options.axisUnit } : {},
    ...options.laserNm !== void 0 ? { laserNm: options.laserNm } : {}
  };
  const vendor = await readRamanVendorFile(file, readOptions);
  const warnings = [];
  if (!vendor) {
    const text2 = await readRamanText(file);
    const parsed2 = parseSpectrum1DContent(text2, file.name, { expectedType: "raman" });
    const { preview, summary } = buildRamanPreview(
      parsed2.xAxis,
      parsed2.yAxis,
      file.name,
      parsed2.fileName || file.name,
      parsed2.xLabel || "Raman Shift (cm\u207B\xB9)",
      "Intensity",
      options.range ?? null,
      null,
      []
    );
    return { previews: [preview], warnings: summary.warnings };
  }
  const previews = [];
  for (let index = 0; index < vendor.spectra.length; index += 1) {
    const spectrum = vendor.spectra[index];
    const { spectrumData, rawAxis } = spectrum;
    const multiple = vendor.spectra.length > 1;
    const displayName = multiple ? `${file.name} \xB7 ${spectrum.caption}` : file.name;
    const notes = [...vendor.notes ?? []];
    if (multiple) notes.push(`\u6587\u4EF6\u5305\u542B ${vendor.spectra.length} \u6761\u5149\u8C31\uFF0C\u5DF2\u5168\u90E8\u8F7D\u5165\u3002`);
    if (vendor.unsupportedGraphCount) notes.push(`\u6587\u4EF6\u4E2D\u6709 ${vendor.unsupportedGraphCount} \u4E2A\u672A\u652F\u6301\u7684\u56FE\u5F62\u5DF2\u8DF3\u8FC7\u3002`);
    const { preview } = rawAxis ? buildRamanRawAxisPreview(
      spectrumData,
      rawAxis,
      displayName,
      spectrumData.fileName || file.name,
      vendor.format,
      notes,
      options.range ?? null
    ) : buildRamanPreview(
      spectrumData.xAxis,
      spectrumData.yAxis,
      displayName,
      spectrumData.fileName || file.name,
      spectrumData.xLabel || "Raman Shift (cm\u207B\xB9)",
      "Intensity",
      options.range ?? null,
      vendor.format,
      notes
    );
    previews.push(preview);
    warnings.push(...preview.notes);
  }
  const hasRawAxis = previews.some((preview) => preview.rawAxis);
  const hasConvertedAxis = previews.some((preview) => !preview.rawAxis);
  if (hasRawAxis && hasConvertedAxis) {
    for (const preview of previews) {
      if (!preview.notes.includes(RAMAN_MIXED_AXIS_NOTE)) preview.notes.push(RAMAN_MIXED_AXIS_NOTE);
    }
    warnings.push(RAMAN_MIXED_AXIS_NOTE);
  }
  return { previews, warnings };
}

// src/agentSkills/spectraflow/ramanMapping.ts
import { gzipSync } from "node:zlib";

// src/modules/raman/mappingCore.ts
function readPixel(map, pixel, values = map.values) {
  const n = map.shift.length;
  const spectrum = values.subarray(pixel * n, (pixel + 1) * n);
  const repairs = values === map.values ? map.repairs : void 0;
  if (!repairs) return spectrum;
  const start = repairs.pixelOffsets[pixel], end = repairs.pixelOffsets[pixel + 1];
  if (start === end) return spectrum;
  const corrected = new Float64Array(spectrum);
  for (let i = start; i < end; i++) corrected[repairs.channels[i]] = repairs.intensities[i];
  return corrected;
}

// src/modules/raman/mappingProcessing.ts
var DEFAULT_COSMIC = { size: 4, dynamicFactor: 6 };
var median3 = (a, b, c) => Math.max(Math.min(a, b), Math.min(Math.max(a, b), c));
function medianInPlace(a, count) {
  const select = (target) => {
    let left = 0, right = count - 1;
    while (left < right) {
      const pivot = median3(a[left], a[left + right >> 1], a[right]);
      let low = left, index = left, high = right;
      while (index <= high) {
        if (a[index] < pivot) {
          const v = a[low];
          a[low++] = a[index];
          a[index++] = v;
        } else if (a[index] > pivot) {
          const v = a[high];
          a[high--] = a[index];
          a[index] = v;
        } else index++;
      }
      if (target < low) right = low - 1;
      else if (target > high) left = high + 1;
      else return a[target];
    }
    return a[left];
  };
  const middle = count >> 1, upper = select(middle);
  if (count % 2) return upper;
  let lower = -Infinity;
  for (let i = 0; i < middle; i++) lower = Math.max(lower, a[i]);
  return (lower + upper) / 2;
}
function detectCosmic(map, options = DEFAULT_COSMIC, progress) {
  const axis3 = map.shift, n = axis3.length, width = map.x.length, height = map.y.length, pixels = width * height;
  const { size, dynamicFactor: factor } = options;
  if (!Number.isInteger(size) || size < 2 || size > 8) throw Error("Filter Size \u987B\u4E3A 2\u20138 \u7684\u6574\u6570");
  if (!Number.isFinite(factor) || factor <= 0) throw Error("Dynamic Factor \u987B\u4E3A\u6B63\u6570");
  const offsets = new Uint32Array(pixels + 1), channels = [], intensities = [];
  const step = Math.max(1, Math.floor(n / 256)), sampleCapacity = Math.max(0, Math.ceil((n - 1) / step));
  const differences = new Float64Array(sampleCapacity), deviations = new Float64Array(sampleCapacity);
  let affected = 0;
  for (let p = 0; p < pixels; p++) {
    if (p % 512 === 0) progress?.(p / pixels);
    const y = readPixel(map, p);
    let count = 0;
    for (let i = 1; i < n; i += step) {
      const d = y[i] - y[i - 1];
      if (Number.isFinite(d)) differences[count++] = d;
    }
    if (count < 8) {
      offsets[p + 1] = channels.length;
      continue;
    }
    const central = medianInPlace(differences, count);
    for (let i = 0; i < count; i++) deviations[i] = Math.abs(differences[i] - central);
    const sigma = Math.max(1e-9, 1.4826 * medianInPlace(deviations, count) / Math.SQRT2);
    let flags;
    for (let i = size + 2; i < n - size - 2; i++) {
      if (!Number.isFinite(y[i]) || y[i] < y[i - 1] || y[i] <= y[i + 1]) continue;
      const radius = size + 1;
      const left = median3(y[i - radius - 1], y[i - radius], y[i - radius + 1]);
      const right = median3(y[i + radius - 1], y[i + radius], y[i + radius + 1]);
      if (!Number.isFinite(left) || !Number.isFinite(right)) continue;
      const slope = (right - left) / (2 * radius), base = (left + right) / 2, prominence = y[i] - base;
      const threshold = Math.max(factor * sigma, 32 * Number.EPSILON * Math.max(1, Math.abs(y[i])));
      if (prominence < threshold || Math.abs(right - left) > prominence * 0.65) continue;
      const excess = (j) => y[j] - left - slope * (j - i + radius);
      let lo = i, hi = i;
      const half = prominence / 2;
      while (lo > i - size && excess(lo - 1) > half) lo--;
      while (hi < i + size && excess(hi + 1) > half) hi++;
      if (!Number.isFinite(excess(lo - 1)) || !Number.isFinite(excess(hi + 1)) || excess(lo - 1) > half || excess(hi + 1) > half) continue;
      const fwhm = hi - lo + (excess(lo) - half) / (excess(lo) - excess(lo - 1)) + (excess(hi) - half) / (excess(hi) - excess(hi + 1));
      if (fwhm > Math.min(5, size + 0.25)) continue;
      const tail = Math.max(2.5 * sigma, prominence * 0.025);
      while (lo > i - size && excess(lo - 1) > tail) lo--;
      while (hi < i + size && excess(hi + 1) > tail) hi++;
      if (excess(lo - 1) > tail || excess(hi + 1) > tail) continue;
      const cx = p % width, cy = Math.floor(p / width);
      let support = 0, neighbours = 0;
      for (let yy = Math.max(0, cy - 2); yy <= Math.min(height - 1, cy + 2); yy++) for (let xx = Math.max(0, cx - 2); xx <= Math.min(width - 1, cx + 2); xx++) {
        const q = yy * width + xx;
        if (q === p) continue;
        neighbours++;
        const other = readPixel(map, q);
        const shoulder = (other[lo - 1] + other[hi + 1]) / 2;
        let peak = -Infinity;
        for (let c = lo; c <= hi; c++) peak = Math.max(peak, other[c]);
        if (Number.isFinite(shoulder) && peak - shoulder >= prominence * 0.25) support++;
      }
      if (support >= Math.max(3, Math.ceil(neighbours * 0.4))) continue;
      const a = lo - 1, b = hi + 1;
      if (!Number.isFinite(y[a]) || !Number.isFinite(y[b])) continue;
      flags ??= /* @__PURE__ */ new Map();
      for (let c = lo; c <= hi; c++) if (Number.isFinite(y[c])) flags.set(c, y[a] + (y[b] - y[a]) * (axis3[c] - axis3[a]) / (axis3[b] - axis3[a]));
      i = hi;
    }
    if (flags?.size) {
      affected++;
      for (const [c, v] of [...flags].sort((a, b) => a[0] - b[0])) {
        channels.push(c);
        intensities.push(v);
      }
    }
    offsets[p + 1] = channels.length;
  }
  progress?.(1);
  return { repaired: channels.length, pixels: affected, repairs: channels.length ? { pixelOffsets: offsets, channels: Uint16Array.from(channels), intensities: Float64Array.from(intensities) } : void 0 };
}
var quantile2 = (values, fraction) => {
  values.sort((a, b) => a - b);
  return values[Math.floor((values.length - 1) * fraction)];
};
var windowValues = (axis3, y, low, high) => axis3.flatMap((x, i) => x >= low && x <= high && Number.isFinite(y[i]) ? [y[i]] : []);
function transmissionStart2(axis3, y) {
  if (axis3[0] < -50 || axis3[0] > 20 || axis3.at(-1) < 230) return;
  const dark = windowValues(axis3, y, 12, 51), early = windowValues(axis3, y, 85, 116), late = windowValues(axis3, y, 120, 154);
  if (dark.length < 6 || early.length < 6 || late.length < 6) return;
  const floor = quantile2(dark, 0.5), rise = quantile2(early, 0.5) - floor, spread = quantile2(dark, 0.9) - quantile2(dark, 0.1), earlySpread = quantile2(early, 0.9) - quantile2(early, 0.1);
  if (!(rise > 6 * spread && rise > 1.7 * earlySpread && rise > Math.abs(floor) * 0.045) || quantile2(late, 0.2) < floor + 0.72 * rise) return;
  const target = floor + 0.84 * rise;
  for (let i = 0; i < axis3.length - 4 && axis3[i] <= 112; i++) {
    if (axis3[i] < 52 || !Number.isFinite(y[i]) || y[i] < target) continue;
    let above = 0;
    for (let j = i; j < i + 5; j++) if (y[j] >= target) above++;
    if (above >= 4 && axis3[i + 4] - axis3[i] <= 17) return axis3[i];
  }
}
function detectWorkingBand(map) {
  const count = Math.min(96, map.x.length * map.y.length), starts = [];
  for (let i = 0; i < count; i++) {
    const p = Math.floor(i * (map.x.length * map.y.length - 1) / Math.max(1, count - 1));
    const start = transmissionStart2(map.shift, readPixel(map, p));
    if (start !== void 0) starts.push(start);
  }
  if (!starts.length || starts.length < count * 0.7) return;
  const low = quantile2(starts, 0.2), high = quantile2(starts, 0.8);
  return high - low <= 16 ? [low, map.shift.at(-1)] : void 0;
}

// src/agentSkills/spectraflow/ramanMapping.ts
var MAX_FILE_BYTES = 512 * 1024 * 1024;
var MAX_VALUES2 = 32e6;
var MAX_AXIS_POINTS = 1024;
var L6M_FORMAT = "HORIBA LabSpec 6 \u9762\u626B\uFF08L6M\uFF09";
function isLabSpecMappingBinary(bytes) {
  return isLabSpecMapBinary(bytes);
}
async function prepareRamanMappingBinaryFile(file, options = {}) {
  const map = await loadLabSpecMapBinary(file);
  const notes = map.transformedAxes ? ["\u8BE5\u6587\u4EF6\u7684\u7A7A\u95F4\u8F74\u5728 LabSpec \u4E2D\u7ECF\u8FC7\u53D8\u6362\uFF0C\u5750\u6807\u6309\u6587\u4EF6\u8BB0\u5F55\u503C\u4F7F\u7528\u3002"] : [];
  const parsed2 = {
    fileName: file.name,
    x: map.x,
    y: map.y,
    shift: map.shift,
    values: map.values,
    format: L6M_FORMAT,
    notes
  };
  return prepareRamanMappingMap(parsed2, {
    name: file.name,
    sourceFile: file.name,
    format: L6M_FORMAT,
    notes,
    encode: "float32"
  }, options);
}
function decodeBytes(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return new TextDecoder("windows-1252").decode(bytes);
  }
}
function axisMetadata(text2) {
  const axes = /* @__PURE__ */ new Map();
  for (const line of text2.split(/\r?\n/)) {
    if (!line.startsWith("#") && line.trim()) break;
    const match = line.match(/^#\s*Axis(Type|Unit)\[(\d+)\]\s*=\s*(.*?)\s*$/i);
    if (match) axes.set(match[1].toLowerCase() + match[2], match[3]);
  }
  return axes;
}
function isLabSpecMappingText(bytes) {
  const header = decodeBytes(bytes.subarray(0, 16 * 1024));
  const axes = axisMetadata(header);
  return axes.get("type0") === "Intens" && axes.get("type1") === "Spectr" && axes.get("type2") === "X" && axes.get("type3") === "Y";
}
function parseNumberField(cell) {
  return cell.trim() ? Number(cell) : NaN;
}
function* eachLine(text2) {
  const length = text2.length;
  let cursor = 0;
  while (cursor <= length) {
    const newline = text2.indexOf("\n", cursor);
    const end = newline < 0 ? length : newline;
    const lineEnd = end > cursor && text2.charCodeAt(end - 1) === 13 ? end - 1 : end;
    yield text2.slice(cursor, lineEnd);
    if (newline < 0) break;
    cursor = newline + 1;
  }
}
function parseLabSpecMapText(file) {
  if (file.size > MAX_FILE_BYTES) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u6587\u4EF6\u8D85\u8FC7 512 MiB\u3002");
  const text2 = decodeBytes(file.bytes);
  const axes = axisMetadata(text2);
  const micrometres = /^[µμu]m$/i;
  if (!(axes.get("unit0") === "Cnt" && axes.get("unit1") === "1/cm" && micrometres.test(axes.get("unit2") ?? "") && micrometres.test(axes.get("unit3") ?? ""))) {
    throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u8BF7\u6838\u5BF9\u5F3A\u5EA6\u3001\u62C9\u66FC\u4F4D\u79FB\u4E0E X\u3001Y \u5750\u6807\u7684\u5355\u4F4D\uFF08\u9700\u8981 Cnt\u30011/cm\u3001\xB5m\uFF09\u3002");
  }
  let shift;
  let direction = 0;
  const xs = /* @__PURE__ */ new Set();
  const ys = /* @__PURE__ */ new Set();
  let count = 0;
  let headerDone = false;
  for (const line of eachLine(text2)) {
    if (!line.trim()) continue;
    if (!headerDone) {
      if (line.startsWith("#")) continue;
      headerDone = true;
      const fields3 = line.split("	");
      if (!(!fields3[0]?.trim() && !fields3[1]?.trim() && fields3.length >= 22 && fields3.length <= 16386)) {
        throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5149\u8C31\u8868\u5934\u5E94\u542B\u4E24\u4E2A\u7A7A\u5750\u6807\u5217\u4E0E\u5B8C\u6574\u6CE2\u6570\u8F74\u3002");
      }
      const spectralAxis = fields3.slice(2).map(parseNumberField);
      direction = Math.sign(spectralAxis[1] - spectralAxis[0]);
      if (!(direction !== 0 && spectralAxis.every((value, index) => Number.isFinite(value) && (!index || Math.sign(value - spectralAxis[index - 1]) === direction)))) {
        throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u6CE2\u6570\u8F74\u5E94\u4E3A\u4E25\u683C\u5355\u8C03\u7684\u6709\u9650\u6570\u503C\u3002");
      }
      shift = spectralAxis;
      continue;
    }
    const a = line.indexOf("	");
    const b = line.indexOf("	", a + 1);
    if (!(a > 0 && b > a + 1)) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u6570\u636E\u884C\u7F3A\u5C11 Y\u3001X \u5750\u6807\u3002");
    const y2 = parseNumberField(line.slice(0, a));
    const x2 = parseNumberField(line.slice(a + 1, b));
    if (!(Number.isFinite(x2) && Number.isFinite(y2))) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u7A7A\u95F4\u5750\u6807\u4E0D\u662F\u6709\u9650\u6570\u503C\u3002");
    xs.add(x2);
    ys.add(y2);
    count += 1;
    if (xs.size > MAX_AXIS_POINTS || ys.size > MAX_AXIS_POINTS) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5355\u6761\u7A7A\u95F4\u8F74\u8D85\u8FC7 1,024 \u4E2A\u91C7\u6837\u70B9\u3002");
    if (count * (shift?.length ?? 0) > MAX_VALUES2) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5F3A\u5EA6\u503C\u8D85\u8FC7 3,200 \u4E07\u4E2A\u3002");
  }
  if (!shift || xs.size < 2 || ys.size < 2 || count !== xs.size * ys.size) {
    throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u4E8C\u7EF4\u91C7\u6837\u7F51\u683C\u4E0D\u5B8C\u6574\u3002");
  }
  const x = [...xs].sort((a, b) => a - b);
  const y = [...ys].sort((a, b) => a - b);
  const colOf = new Map(x.map((value, index) => [value, index]));
  const rowOf = new Map(y.map((value, index) => [value, index]));
  const channels = shift.length;
  const values = new Float64Array(count * channels);
  const seen = new Uint8Array(count);
  const reverse = direction < 0;
  if (reverse) shift.reverse();
  let passedHeader = false;
  let filled = 0;
  for (const line of eachLine(text2)) {
    if (!line.trim()) continue;
    if (!passedHeader) {
      if (!line.startsWith("#")) passedHeader = true;
      continue;
    }
    const a = line.indexOf("	");
    const b = line.indexOf("	", a + 1);
    const yCoord = parseNumberField(line.slice(0, a));
    const xCoord = parseNumberField(line.slice(a + 1, b));
    const col = colOf.get(xCoord);
    const iy = rowOf.get(yCoord);
    if (col === void 0 || iy === void 0) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u7A7A\u95F4\u5750\u6807\u4E0E\u91C7\u6837\u7F51\u683C\u4E0D\u4E00\u81F4\u3002");
    const pixel = iy * x.length + col;
    if (seen[pixel]) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5B58\u5728\u91CD\u590D\u7684 X\u3001Y \u5750\u6807\u3002");
    seen[pixel] = 1;
    const cells = line.slice(b + 1).split("	");
    if (cells.length !== channels) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5149\u5F3A\u6570\u91CF\u4E0E\u6CE2\u6570\u8F74\u957F\u5EA6\u4E0D\u4E00\u81F4\u3002");
    for (let channel = 0; channel < channels; channel += 1) {
      const value = parseNumberField(cells[reverse ? channels - 1 - channel : channel]);
      if (!Number.isFinite(value)) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u5149\u5F3A\u5305\u542B\u7A7A\u503C\u6216\u975E\u6709\u9650\u6570\u503C\u3002");
      values[pixel * channels + channel] = value;
    }
    filled += 1;
  }
  if (filled !== count) throw new Error("\u65E0\u6CD5\u8BFB\u53D6 LabSpec \u9762\u626B TXT\uFF1A\u4E8C\u7EF4\u91C7\u6837\u7F51\u683C\u4E0D\u5B8C\u6574\u3002");
  return {
    fileName: file.name,
    x,
    y,
    shift,
    values,
    format: "HORIBA LabSpec 6 mapping TXT",
    notes: ["\u9762\u626B\u5F3A\u5EA6\u6309\u50CF\u7D20\u91CD\u5EFA\u4E3A\u89C4\u5219\u4E8C\u7EF4\u7F51\u683C\uFF1B\u5F3A\u5EA6\u4E3A\u539F\u59CB Cnt \u8BA1\u6570\u3002"]
  };
}
function quantile3(values, fraction) {
  if (!values.length) return NaN;
  const sorted = values.slice().sort((a, b) => a - b);
  return sorted[Math.floor((sorted.length - 1) * fraction)];
}
function medianStep(axis3) {
  const steps = [];
  for (let i = 1; i < axis3.length; i += 1) steps.push(Math.abs(axis3[i] - axis3[i - 1]));
  steps.sort((a, b) => a - b);
  return steps[Math.floor(steps.length / 2)] || 1;
}
function detectProminentPeaks(shift, y, minCenter = 100) {
  const span = Math.max(...y) - Math.min(...y);
  const noiseWindow = [];
  const stride = Math.max(1, Math.floor(y.length / 256));
  for (let i = 1; i < y.length; i += stride) noiseWindow.push(Math.abs(y[i] - y[i - 1]));
  const noise = quantile3(noiseWindow, 0.5) / 0.67449;
  const threshold = Math.max(span * 0.012, noise * 6, 1e-6);
  const candidates = [];
  for (let i = 1; i < y.length - 1; i += 1) {
    if (!(y[i] >= y[i - 1] && y[i] > y[i + 1])) continue;
    let leftMin = y[i];
    for (let j = i - 1; j >= 0 && y[j] <= y[i]; j -= 1) leftMin = Math.min(leftMin, y[j]);
    let rightMin = y[i];
    for (let j = i + 1; j < y.length && y[j] <= y[i]; j += 1) rightMin = Math.min(rightMin, y[j]);
    const prominence = y[i] - Math.max(leftMin, rightMin);
    if (prominence >= threshold && shift[i] >= minCenter) candidates.push({ x: shift[i], y: y[i], prominence });
  }
  const minDistance = Math.max(medianStep(shift) * 4, 8);
  const chosen = [];
  for (const candidate of candidates.sort((a, b) => b.prominence - a.prominence)) {
    if (chosen.every((item) => Math.abs(item.x - candidate.x) >= minDistance)) chosen.push(candidate);
  }
  return chosen.slice(0, 6);
}
function bandIndices(shift, center, half, gap) {
  const centerIdx = [];
  const leftIdx = [];
  const rightIdx = [];
  for (let i = 0; i < shift.length; i += 1) {
    const d = shift[i] - center;
    if (Math.abs(d) <= half) centerIdx.push(i);
    else if (d < 0 && d >= -(half + gap)) leftIdx.push(i);
    else if (d > 0 && d <= half + gap) rightIdx.push(i);
  }
  return { centerIdx, leftIdx, rightIdx };
}
function meanAt(arr, offset, indices) {
  if (!indices.length) return NaN;
  let sum = 0;
  for (const index of indices) sum += arr[offset + index];
  return sum / indices.length;
}
var MAX_PIXEL_SURVEY = 2e3;
var MAX_SURVEY_CLASSES = 5;
var COMMON_PEAK_FRACTION = 0.85;
var MIN_PEAK_FRACTION = 0.15;
var MIN_CLASS_SHARE = 0.05;
function smoothSpectrum(values, window2) {
  const n = values.length;
  if (window2 <= 1 || n < 3) return Float64Array.from(values);
  const half = Math.floor(window2 / 2);
  const out = new Float64Array(n);
  let sum = 0, lo = 0, hi = -1;
  for (let i = 0; i < n; i += 1) {
    const wantLo = Math.max(0, i - half);
    const wantHi = Math.min(n - 1, i + half);
    while (hi < wantHi) {
      hi += 1;
      sum += values[hi];
    }
    while (lo < wantLo) {
      sum -= values[lo];
      lo += 1;
    }
    out[i] = sum / (hi - lo + 1);
  }
  return out;
}
function surveyPixelPeakClasses(map) {
  const nx = map.x.length, ny = map.y.length, total = nx * ny, channels = map.shift.length;
  const stride = Math.max(1, Math.ceil(Math.sqrt(total / MAX_PIXEL_SURVEY)));
  const sampledPixels = [];
  for (let iy = 0; iy < ny; iy += stride) {
    for (let ix = 0; ix < nx; ix += stride) sampledPixels.push(iy * nx + ix);
  }
  const surveyed = sampledPixels.length;
  const window2 = channels >= 40 ? 5 : 3;
  const peakSets = sampledPixels.map((pixel) => {
    const y = smoothSpectrum(readPixel(map, pixel), window2);
    return automaticRamanAnnotations(map.shift, y).filter((mark) => mark.x >= 100).map((mark) => mark.x);
  });
  const allPeaks = peakSets.flat().sort((a, b) => a - b);
  const gap = Math.max(8, medianStep(map.shift) * 4);
  const bins = [];
  for (const x of allPeaks) {
    const last = bins[bins.length - 1];
    if (last && x - last.max <= gap) last.max = x;
    else bins.push({ min: x, max: x, center: x });
  }
  for (const bin of bins) bin.center = Math.round((bin.min + bin.max) / 2 * 10) / 10;
  const findBin = (x) => {
    let lo = 0, hi = bins.length - 1;
    while (lo <= hi) {
      const mid = lo + hi >> 1;
      const bin = bins[mid];
      if (x < bin.min) hi = mid - 1;
      else if (x > bin.max) lo = mid + 1;
      else return mid;
    }
    return -1;
  };
  const pixelBins = peakSets.map((peaks) => new Set(peaks.map(findBin).filter((index) => index >= 0)));
  const binCounts = bins.map((_, index) => pixelBins.reduce((sum, set) => sum + (set.has(index) ? 1 : 0), 0));
  const minBinCount = Math.max(1, Math.round(surveyed * MIN_PEAK_FRACTION));
  const commonBins = [], variableBins = [];
  binCounts.forEach((count, index) => {
    if (count >= Math.ceil(surveyed * COMMON_PEAK_FRACTION)) commonBins.push(index);
    else if (count >= minBinCount) variableBins.push(index);
  });
  if (!commonBins.length && !variableBins.length && bins.length) {
    binCounts.forEach((count, index) => {
      if (count > 0) variableBins.push(index);
    });
  }
  const groupMap = /* @__PURE__ */ new Map();
  pixelBins.forEach((set, index) => {
    const present = variableBins.filter((bin) => set.has(bin));
    const key = present.join(",");
    const members = groupMap.get(key) ?? [];
    members.push(index);
    groupMap.set(key, members);
  });
  const round1 = (value) => Math.round(value * 10) / 10;
  const allClasses = [...groupMap.entries()].map(([key, members], order) => {
    const present = key ? key.split(",").map(Number) : [];
    const peaks = [...commonBins, ...present].sort((a, b) => a - b).map((index) => bins[index].center);
    const distinctivePeaks = present.map((index) => bins[index].center).sort((a, b) => a - b);
    let sumX = 0, sumY = 0, xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    for (const member of members) {
      const pixel = sampledPixels[member], ix = pixel % nx, iy = Math.floor(pixel / nx);
      const xUm = map.x[ix], yUm = map.y[iy];
      sumX += xUm;
      sumY += yUm;
      if (xUm < xMin) xMin = xUm;
      if (xUm > xMax) xMax = xUm;
      if (yUm < yMin) yMin = yUm;
      if (yUm > yMax) yMax = yUm;
    }
    const centroid = [sumX / members.length, sumY / members.length];
    let representativePixel = sampledPixels[members[0]];
    let bestDistance = Infinity;
    for (const member of members) {
      const pixel = sampledPixels[member], ix = pixel % nx, iy = Math.floor(pixel / nx);
      const distance = (map.x[ix] - centroid[0]) ** 2 + (map.y[iy] - centroid[1]) ** 2;
      if (distance < bestDistance) {
        bestDistance = distance;
        representativePixel = pixel;
      }
    }
    const rIx = representativePixel % nx, rIy = Math.floor(representativePixel / nx);
    return {
      id: `class-${order + 1}`,
      pixelCount: members.length,
      sharePercent: Math.round(members.length / surveyed * 1e3) / 10,
      peaks,
      distinctivePeaks,
      centroidUm: [round1(centroid[0]), round1(centroid[1])],
      extentUm: [round1(xMin), round1(xMax), round1(yMin), round1(yMax)],
      representative: { ix: rIx, iy: rIy, xUm: round1(map.x[rIx]), yUm: round1(map.y[rIy]) }
    };
  });
  const sorted = allClasses.slice().sort((left, right) => right.pixelCount - left.pixelCount || left.peaks.join(",").localeCompare(right.peaks.join(",")));
  sorted.forEach((item, index) => {
    item.id = `class-${index + 1}`;
  });
  const shown = sorted.filter((item) => item.pixelCount / surveyed >= MIN_CLASS_SHARE - 1e-9).slice(0, MAX_SURVEY_CLASSES);
  const shownPixels = shown.reduce((sum, item) => sum + item.pixelCount, 0);
  const commonPeaks = commonBins.map((index) => bins[index].center).sort((a, b) => a - b);
  const homogeneous = groupMap.size <= 1;
  const variablePeaks = variableBins.map((index) => {
    let sumX = 0, sumY = 0, count = 0, xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
    pixelBins.forEach((set, order) => {
      if (!set.has(index)) return;
      const pixel = sampledPixels[order], ix = pixel % nx, iy = Math.floor(pixel / nx);
      const xUm = map.x[ix], yUm = map.y[iy];
      sumX += xUm;
      sumY += yUm;
      count += 1;
      if (xUm < xMin) xMin = xUm;
      if (xUm > xMax) xMax = xUm;
      if (yUm < yMin) yMin = yUm;
      if (yUm > yMax) yMax = yUm;
    });
    return {
      centerCm: bins[index].center,
      presentPercent: Math.round(count / surveyed * 1e3) / 10,
      centroidUm: [Math.round(sumX / Math.max(1, count) * 10) / 10, Math.round(sumY / Math.max(1, count) * 10) / 10],
      extentUm: [round1(xMin), round1(xMax), round1(yMin), round1(yMax)]
    };
  }).sort((left, right) => right.presentPercent - left.presentPercent || left.centerCm - right.centerCm).slice(0, 10);
  return {
    surveyedPixels: surveyed,
    totalPixels: total,
    sampled: surveyed < total,
    homogeneous,
    patternCount: groupMap.size,
    fragmented: !homogeneous && shownPixels / surveyed < 0.6,
    commonPeaks: commonPeaks.length ? commonPeaks : homogeneous ? sorted[0]?.peaks ?? [] : [],
    variablePeaks,
    classes: shown,
    otherPixels: surveyed - shownPixels
  };
}
function prepareRamanMappingFile(file, options = {}) {
  const map = parseLabSpecMapText(file);
  return prepareRamanMappingMap(map, {
    name: file.name,
    sourceFile: file.name,
    format: map.format,
    notes: map.notes,
    encode: "float32"
  }, options);
}
function prepareRamanMappingMap(map, meta, options = {}) {
  const nx = map.x.length;
  const ny = map.y.length;
  const pixels = nx * ny;
  const channels = map.shift.length;
  const values = map.values;
  let min = Infinity;
  let max = -Infinity;
  for (let i = 0; i < values.length; i += 1) {
    if (values[i] < min) min = values[i];
    if (values[i] > max) max = values[i];
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) throw new Error("\u9762\u626B\u5F3A\u5EA6\u4E0D\u5305\u542B\u6709\u9650\u6570\u503C\u3002");
  const coreMap = { fileName: meta.name, x: map.x, y: map.y, shift: map.shift, values };
  const workingBand = detectWorkingBand(coreMap) ?? null;
  const cosmic = detectCosmic(coreMap);
  const processedMap = cosmic.repairs ? { ...coreMap, repairs: cosmic.repairs } : coreMap;
  const averageSpectrum = new Array(channels).fill(0);
  for (let pixel = 0; pixel < pixels; pixel += 1) {
    const spectrum = readPixel(processedMap, pixel);
    for (let k = 0; k < channels; k += 1) averageSpectrum[k] += spectrum[k];
  }
  for (let k = 0; k < channels; k += 1) averageSpectrum[k] /= pixels;
  const peaks = detectProminentPeaks(map.shift, averageSpectrum);
  const step = medianStep(map.shift);
  const half = Math.max(8, step * 3);
  const gap = Math.max(8, step * 3);
  const bands = [];
  for (let index = 0; index < peaks.length; index += 1) {
    const peak = peaks[index];
    const { centerIdx, leftIdx, rightIdx } = bandIndices(map.shift, peak.x, half, gap);
    const bandValues = new Array(pixels);
    let bandMin = Infinity, bandMax = -Infinity, sum = 0;
    let hotIndex = 0, coldIndex = 0;
    for (let pixel = 0; pixel < pixels; pixel += 1) {
      const spectrum = readPixel(processedMap, pixel);
      const centerMean = meanAt(spectrum, 0, centerIdx);
      const leftMean = meanAt(spectrum, 0, leftIdx);
      const rightMean = meanAt(spectrum, 0, rightIdx);
      const baseline2 = Number.isFinite(leftMean) && Number.isFinite(rightMean) ? (leftMean + rightMean) / 2 : Number.isFinite(leftMean) ? leftMean : Number.isFinite(rightMean) ? rightMean : 0;
      const strength = Math.round((centerMean - baseline2) * 1e3) / 1e3;
      bandValues[pixel] = strength;
      if (strength < bandMin) {
        bandMin = strength;
        coldIndex = pixel;
      }
      if (strength > bandMax) {
        bandMax = strength;
        hotIndex = pixel;
      }
      sum += strength;
    }
    const mean2 = sum / pixels;
    const center = Math.round(peak.x * 10) / 10;
    const lowKm = Math.round((peak.x - half) * 10) / 10;
    const highKm = Math.round((peak.x + half) * 10) / 10;
    const hotspot = (pixel) => ({
      ix: pixel % nx,
      iy: Math.floor(pixel / nx),
      xUm: map.x[pixel % nx],
      yUm: map.y[Math.floor(pixel / nx)],
      value: bandValues[pixel]
    });
    bands.push({
      id: `band-${index + 1}`,
      label: `${Math.round(center)} cm\u207B\xB9 \u5E26`,
      centerCm: center,
      rangeCm: [Math.max(map.shift[0], lowKm), Math.min(map.shift[channels - 1], highKm)],
      baselineSubtracted: true,
      values: bandValues,
      min: bandMin,
      max: bandMax,
      mean: Math.round(mean2 * 1e3) / 1e3,
      hot: hotspot(hotIndex),
      cold: hotspot(coldIndex)
    });
  }
  const spectralSurvey = surveyPixelPeakClasses(processedMap);
  let payloadValues;
  if (meta.encode === "uint16-gzip") {
    if (!(values instanceof Uint16Array)) throw new Error("\u9762\u626B\u5F3A\u5EA6\u6570\u636E\u7C7B\u578B\u4E0E\u539F\u5B58\u50A8\u4E0D\u4E00\u81F4\u3002");
    const raw = Buffer.from(values.buffer, values.byteOffset, values.byteLength);
    const compressed = gzipSync(raw, { level: 6 });
    payloadValues = {
      dtype: "uint16",
      encoding: "gzip-base64",
      shape: [ny, nx, channels],
      min,
      max,
      base64: compressed.toString("base64"),
      byteLength: raw.byteLength
    };
  } else {
    const float = new Float32Array(values.length);
    for (let i = 0; i < values.length; i += 1) float[i] = values[i];
    payloadValues = {
      dtype: "float32",
      encoding: "base64",
      shape: [ny, nx, channels],
      min,
      max,
      base64: Buffer.from(float.buffer, float.byteOffset, float.byteLength).toString("base64")
    };
  }
  const fullRange = [map.shift[0], map.shift[channels - 1]];
  let initialRange = fullRange;
  const explicit = options.range;
  if (explicit) {
    if (!(Number.isFinite(explicit[0]) && Number.isFinite(explicit[1]) && explicit[0] < explicit[1])) {
      throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\u3002");
    }
    const epsilon = Math.max(1e-9, Math.abs(fullRange[1] - fullRange[0]) * 1e-9);
    if (explicit[0] < fullRange[0] - epsilon || explicit[1] > fullRange[1] + epsilon) {
      throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u9762\u626B\u6CE2\u6570\u8303\u56F4\u5185\uFF08cm\u207B\xB9\uFF09\u3002");
    }
    initialRange = [explicit[0], explicit[1]];
  }
  const warnings = [...meta.notes];
  const preview = {
    kind: "raman-mapping",
    technique: "raman",
    name: meta.name,
    sourceFile: meta.sourceFile,
    format: meta.format,
    width: nx,
    height: ny,
    pixelCount: pixels,
    x: map.x,
    y: map.y,
    shift: map.shift,
    shiftRange: fullRange,
    intensityRange: [min, max],
    averageSpectrum: averageSpectrum.map((value) => Math.round(value * 1e3) / 1e3),
    peakAnnotations: peaks.slice().sort((a, b) => a.x - b.x).map((peak) => ({ x: peak.x, y: peak.y, label: String(Math.round(peak.x)) })),
    bands,
    selectedBandId: bands[0]?.id ?? "",
    initialRange,
    values: payloadValues,
    processing: {
      cosmic: { repaired: cosmic.repaired, pixels: cosmic.pixels },
      ...cosmic.repairs ? { repairs: {
        pixelOffsets: Array.from(cosmic.repairs.pixelOffsets),
        channels: Array.from(cosmic.repairs.channels),
        intensities: Array.from(cosmic.repairs.intensities)
      } } : {},
      workingBand
    },
    notes: [...meta.notes, meta.encode === "uint16-gzip" ? `\u9ED8\u8BA4\u53BB\u5B87\u5B99\u5C04\u7EBF\u4FEE\u590D ${cosmic.repaired} \u70B9\uFF08${cosmic.pixels} \u4E2A\u50CF\u7D20\uFF09\uFF1B\u5F3A\u5EA6\u6309\u539F\u5B58\u50A8\u7CBE\u5EA6 Uint16\uFF08gzip \u538B\u7F29\uFF09\u5185\u5D4C\u7528\u4E8E\u79BB\u7EBF Filter Viewer / \u81EA\u52A8\u627E\u7EC4\u5206\uFF0C\u5206\u6790\u6458\u8981\u57FA\u4E8E\u540C\u4E00\u7EC4\u53BB\u5C04\u7EBF\u540E\u6570\u503C\u3002` : `\u9ED8\u8BA4\u53BB\u5B87\u5B99\u5C04\u7EBF\u4FEE\u590D ${cosmic.repaired} \u70B9\uFF08${cosmic.pixels} \u4E2A\u50CF\u7D20\uFF09\uFF1B\u5F3A\u5EA6\u4EE5 Float32 \u5185\u5D4C\u7528\u4E8E\u79BB\u7EBF Filter Viewer / \u81EA\u52A8\u627E\u7EC4\u5206\uFF0C\u5206\u6790\u6458\u8981\u57FA\u4E8E\u539F\u59CB\u6D6E\u70B9\u6570\u503C\u5E76\u5DF2\u5E94\u7528\u9ED8\u8BA4\u53BB\u5C04\u7EBF\u4FEE\u590D\u3002`]
  };
  const formatPeaks = (list) => list.length ? list.map((value) => value.toFixed(1)).join("\u3001") : "\u672A\u68C0\u51FA";
  const surveyScope = spectralSurvey.sampled ? `\u62BD\u6837 ${spectralSurvey.surveyedPixels}/${spectralSurvey.totalPixels} \u4E2A\u50CF\u7D20` : `\u5168\u90E8 ${spectralSurvey.totalPixels} \u4E2A\u50CF\u7D20`;
  const keyPoints = [
    `\u9762\u626B\u89C4\u5219\u7F51\u683C ${nx} \xD7 ${ny} = ${pixels} \u4E2A\u50CF\u7D20\uFF0C\u6BCF\u4E2A\u50CF\u7D20 ${channels} \u4E2A\u6CE2\u6570\u70B9\uFF0C\u6CE2\u6570\u8303\u56F4 ${fullRange[0].toFixed(1)}\u2013${fullRange[1].toFixed(1)} cm\u207B\xB9\u3002`,
    `\u9ED8\u8BA4\u5904\u7406\uFF1A\u53BB\u5B87\u5B99\u5C04\u7EBF\u4FEE\u590D ${cosmic.repaired} \u70B9\uFF08${cosmic.pixels} \u4E2A\u50CF\u7D20\uFF09${workingBand ? `\uFF1B\u81EA\u52A8\u5DE5\u4F5C\u6CE2\u6BB5 ${workingBand[0].toFixed(1)}\u2013${workingBand[1].toFixed(1)} cm\u207B\xB9` : ""}\u3002`,
    `\u626B\u63CF\u5F3A\u5EA6\uFF08Cnt\uFF09\u8303\u56F4 ${min.toFixed(3)}\u2013${max.toFixed(3)}\u3002`
  ];
  if (spectralSurvey.homogeneous) {
    keyPoints.push(`\u9010\u50CF\u7D20\u5CF0\u68C0\uFF08${surveyScope}\uFF09\uFF1A\u6240\u6709\u50CF\u7D20\u7684\u5CF0\u4F4D\u4E00\u81F4\uFF08${formatPeaks(spectralSurvey.commonPeaks)} cm\u207B\xB9\uFF09\uFF0C\u5E73\u5747\u8C31\u53EF\u4EE3\u8868\u6574\u7247\u3002`);
  } else if (spectralSurvey.fragmented) {
    const topShare = spectralSurvey.classes[0]?.sharePercent ?? 0;
    keyPoints.push(`\u9010\u50CF\u7D20\u5CF0\u68C0\uFF08${surveyScope}\uFF09\uFF1A\u9762\u5185\u5CF0\u578B\u5206\u6563\uFF08${spectralSurvey.patternCount} \u79CD\u5CF0\u578B\u7EC4\u5408\uFF0C\u6700\u9AD8\u5355\u7C7B\u4EC5 ${topShare}%\uFF0C\u672A\u5F62\u6210\u5C11\u6570\u5360\u4E3B\u5BFC\u7684\u79BB\u6563\u8C31\u578B\uFF1B\u5E73\u5747\u8C31\u53EA\u662F\u5168\u90E8\u50CF\u7D20\u7684\u6DF7\u5408\u7ED3\u679C\uFF09\u3002`);
    keyPoints.push(`\u5171\u6709\u5CF0\uFF1A${formatPeaks(spectralSurvey.commonPeaks)} cm\u207B\xB9\u3002`);
    keyPoints.push(`\u4E3B\u8981\u53D8\u5316\u5CF0\uFF08\u51FA\u73B0\u7387\uFF0C\u8D28\u5FC3\u4F4D\u7F6E\uFF09\uFF1A${spectralSurvey.variablePeaks.map((item) => `${item.centerCm.toFixed(1)} cm\u207B\xB9\uFF08${item.presentPercent}%\uFF0CX=${item.centroidUm[0].toFixed(1)} \xB5m\u3001Y=${item.centroidUm[1].toFixed(1)} \xB5m\uFF09`).join("\uFF1B") || "\u65E0"}\u3002\u8BF7\u6309\u8FD9\u4E9B\u53D8\u5316\u5CF0\u7684\u51FA\u73B0\u533A\u57DF\u63CF\u8FF0\u9762\u5185\u5DEE\u5F02\uFF0C\u4E0D\u8981\u628A\u6BCF\u4E2A\u50CF\u7D20\u5F3A\u884C\u5F52\u4E3A\u67D0\u79CD\u7EAF\u7269\u8D28\u3002`);
    if (spectralSurvey.classes.length) {
      keyPoints.push(`\u5360\u6BD4\u8F83\u9AD8\u7684\u5CF0\u578B\u7EC4\u5408\uFF08\u4EC5\u4F9B\u53C2\u8003\uFF09\uFF1A${spectralSurvey.classes.map((item) => `${item.sharePercent}%\uFF08\u5CF0\u4F4D ${formatPeaks(item.peaks)} cm\u207B\xB9\uFF09`).join("\uFF1B")}\u3002`);
    }
  } else {
    keyPoints.push(`\u9010\u50CF\u7D20\u5CF0\u68C0\uFF08${surveyScope}\uFF09\u53D1\u73B0 ${spectralSurvey.patternCount} \u79CD\u5CF0\u578B\u7EC4\u5408\uFF0C\u9762\u5185\u4E0D\u5747\u5300\uFF08\u5E73\u5747\u8C31\u53EA\u662F\u5168\u90E8\u50CF\u7D20\u7684\u6DF7\u5408\u7ED3\u679C\uFF0C\u4E0D\u80FD\u4EE3\u8868\u5404\u533A\u57DF\uFF09\uFF1B\u5360\u6BD4\u8F83\u9AD8\u7684\u8C31\u578B\uFF1A`);
    for (const spectralClass of spectralSurvey.classes) {
      const extent = spectralClass.extentUm;
      const rep = spectralClass.representative;
      keyPoints.push(`${spectralClass.id}\uFF1A${spectralClass.pixelCount} \u4E2A\u50CF\u7D20\uFF08${spectralClass.sharePercent}%\uFF09\uFF0C\u5CF0\u4F4D ${formatPeaks(spectralClass.peaks)} cm\u207B\xB9${spectralClass.distinctivePeaks.length ? `\uFF08\u8BE5\u7C7B\u7279\u5F81\u5CF0 ${formatPeaks(spectralClass.distinctivePeaks)}\uFF09` : "\uFF08\u4EC5\u5171\u6709\u5CF0\uFF09"}\uFF1B\u5206\u5E03\u8303\u56F4 X ${extent[0].toFixed(1)}\u2013${extent[1].toFixed(1)} \xB5m\u3001Y ${extent[2].toFixed(1)}\u2013${extent[3].toFixed(1)} \xB5m\uFF0C\u8D28\u5FC3 X=${spectralClass.centroidUm[0].toFixed(1)} \xB5m\u3001Y=${spectralClass.centroidUm[1].toFixed(1)} \xB5m\uFF08\u4EE3\u8868\u50CF\u7D20 X=${rep.xUm.toFixed(1)} \xB5m, Y=${rep.yUm.toFixed(1)} \xB5m\uFF09\u3002`);
    }
    if (spectralSurvey.otherPixels > 0) keyPoints.push(`\u53E6\u6709 ${spectralSurvey.otherPixels} \u4E2A\u50CF\u7D20\uFF08${Math.round(spectralSurvey.otherPixels / spectralSurvey.surveyedPixels * 1e3) / 10}%\uFF09\u5C5E\u4E8E\u5C11\u91CF/\u8FC7\u6E21\u5CF0\u578B\u7EC4\u5408\uFF0C\u672A\u5355\u5217\u3002`);
  }
  const summary = {
    kind: "raman-mapping",
    technique: "raman",
    workspaceUrl: "https://www.spectraflow.cn/?module=raman",
    format: meta.format,
    grid: { width: nx, height: ny, points: pixels },
    shiftPoints: channels,
    shiftRange: fullRange,
    intensityRange: [min, max],
    averagePeakCount: peaks.length,
    averagePeakPositions: peaks.map((peak) => Math.round(peak.x * 100) / 100),
    bands: bands.map((band) => ({
      band: band.label,
      centerCm: band.centerCm,
      rangeCm: band.rangeCm,
      min: band.min,
      max: band.max,
      mean: band.mean,
      hotspotUm: [band.hot.xUm, band.hot.yUm]
    })),
    spectralSurvey,
    keyPoints,
    processing: { cosmicRepaired: cosmic.repaired, cosmicPixels: cosmic.pixels, workingBand },
    warnings
  };
  return { preview, summary };
}

// src/modules/raman/witecMapping.ts
var mapChunkBytes2 = 4 * 1024 * 1024;
var maxMapAxisPoints2 = 1024;
var maxMapChannels2 = 16384;
var maxMapValues2 = 64e6;
var decoder2 = new TextDecoder("windows-1252");
var littleEndian = new Uint8Array(Uint16Array.of(1).buffer)[0] === 1;
var maxObjects = 1e4;
var maxMetadataBytes = 4096;
function invalid(reason) {
  throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 WITec \u539F\u59CB\u9762\u626B\uFF1A${reason}\u3002`);
}
async function readSlice2(file, start, end) {
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < 0 || end < start || end > file.size) {
    invalid("\u8BB0\u5F55\u8FB9\u754C\u8D85\u51FA\u6587\u4EF6");
  }
  const slice = await file.slice(start, end).arrayBuffer();
  if (slice.byteLength !== end - start) invalid("\u6587\u4EF6\u8BFB\u53D6\u4E0D\u5B8C\u6574");
  return slice;
}
async function readHeader(file, offset, boundary) {
  if (offset + 24 > boundary) invalid("\u6807\u7B7E\u5934\u88AB\u622A\u65AD");
  const nameLength = new DataView(await readSlice2(file, offset, offset + 4)).getUint32(0, true);
  const headerEnd = offset + nameLength + 24;
  if (nameLength > maxMetadataBytes || headerEnd > boundary) invalid("\u6807\u7B7E\u540D\u79F0\u957F\u5EA6\u65E0\u6548");
  const bytes = await readSlice2(file, offset + 4, headerEnd);
  const view = new DataView(bytes);
  const kind = view.getUint32(nameLength, true);
  const start = Number(view.getBigUint64(nameLength + 4, true));
  const end = Number(view.getBigUint64(nameLength + 12, true));
  if (!Number.isSafeInteger(start) || !Number.isSafeInteger(end) || start < headerEnd || end < start || end > boundary) {
    invalid("\u6807\u7B7E\u6570\u636E\u8FB9\u754C\u65E0\u6548");
  }
  return { name: decoder2.decode(new Uint8Array(bytes, 0, nameLength)), tag: { fileOffset: offset, kind, start, end } };
}
async function children(file, container, limit = 128) {
  if (container?.kind !== 0) invalid("\u7F3A\u5C11\u7ED3\u6784\u5316\u6807\u7B7E");
  const result = /* @__PURE__ */ new Map();
  for (let offset = container.start; offset < container.end; ) {
    if (result.size >= limit) invalid("\u6807\u7B7E\u6570\u91CF\u8D85\u51FA\u652F\u6301\u8303\u56F4");
    const { name, tag } = await readHeader(file, offset, container.end);
    if (result.has(name)) invalid("\u53D1\u73B0\u91CD\u590D\u6807\u7B7E");
    result.set(name, tag);
    offset = tag.end;
  }
  return result;
}
async function integer(file, tag, name) {
  if (tag?.kind !== 5 || tag.end - tag.start !== 4) invalid(`${name} \u8BB0\u5F55\u65E0\u6548`);
  return new DataView(await readSlice2(file, tag.start, tag.end)).getInt32(0, true);
}
async function readString(file, tag) {
  if (tag?.kind !== 9 || tag.end - tag.start < 4 || tag.end - tag.start > maxMetadataBytes) invalid("\u540D\u79F0\u8BB0\u5F55\u65E0\u6548");
  const bytes = await readSlice2(file, tag.start, tag.end);
  if (new DataView(bytes).getUint32(0, true) !== bytes.byteLength - 4) invalid("\u540D\u79F0\u8BB0\u5F55\u957F\u5EA6\u65E0\u6548");
  return decoder2.decode(new Uint8Array(bytes, 4));
}
async function calibrate(file, graph, entries, channels) {
  async function reference(name, className) {
    const id = await integer(file, graph.get(name), name);
    const entry = entries.get(id);
    if (!entry || entry.className !== className || entry.data.kind !== 0 || entry.data.end - entry.data.fileOffset > maxMetadataBytes) invalid(`${name} \u7F3A\u5C11\u53EF\u7528\u7684\u6807\u5B9A\u8BB0\u5F55`);
    return { bytes: await readSlice2(file, entry.data.fileOffset, entry.data.end), fileOffset: entry.data.fileOffset };
  }
  const [transform, interpretation] = await Promise.all([
    reference("XTransformationID", "TDSpectralTransformation"),
    reference("XInterpretationID", "TDSpectralInterpretation")
  ]);
  const shift = readWitecRamanCalibration(transform, interpretation, channels);
  const reverseSpectrum = shift[0] > shift[shift.length - 1];
  if (reverseSpectrum) shift.reverse();
  if (shift.some((value, i) => !Number.isFinite(value) || i > 0 && !(value > shift[i - 1]))) {
    invalid("\u62C9\u66FC\u4F4D\u79FB\u8F74\u65E0\u6548\u6216\u975E\u5355\u8C03");
  }
  return { shift, reverseSpectrum };
}
async function inspectGraph(file, entry, entries) {
  const graph = await children(file, entry.data);
  const number6 = (key) => integer(file, graph.get(key), key);
  const [width, height] = await Promise.all([number6("SizeX"), number6("SizeY")]);
  if (width < 1 || height < 1) invalid("\u91C7\u6837\u7F51\u683C\u65E0\u6548");
  if (width === 1 || height === 1) return null;
  const [caption, channels, graphVersion] = await Promise.all([
    readString(file, entry.tags.get("Caption")),
    number6("SizeGraph"),
    number6("Version")
  ]);
  const count = width * height * channels;
  if (width > maxMapAxisPoints2 || height > maxMapAxisPoints2 || channels > maxMapChannels2 || count > maxMapValues2) {
    invalid(`\u300C${caption}\u300D\u8D85\u8FC7\u5355\u5F20\u9762\u626B\u7684\u5904\u7406\u5BB9\u91CF`);
  }
  if (graphVersion !== 1 || channels < 20) invalid(`\u300C${caption}\u300D\u8BB0\u5F55\u7ED3\u6784\u672A\u9A8C\u8BC1`);
  const inversion = graph.get("DataFieldInverted");
  if (inversion?.kind !== 8 || inversion.end - inversion.start !== 1 || new Uint8Array(await readSlice2(file, inversion.start, inversion.end))[0] !== 1) {
    invalid(`\u300C${caption}\u300D\u7684\u539F\u59CB\u91C7\u6837\u6392\u5217\u672A\u9A8C\u8BC1`);
  }
  const valid2 = graph.get("LineValid");
  if (valid2?.kind !== 8 || valid2.end - valid2.start !== height || new Uint8Array(await readSlice2(file, valid2.start, valid2.end)).some((line) => line !== 1)) {
    invalid(`\u300C${caption}\u300D\u5305\u542B\u672A\u5B8C\u6574\u91C7\u96C6\u6216\u72B6\u6001\u4E0D\u660E\u7684\u626B\u63CF\u884C`);
  }
  const storage = await children(file, graph.get("GraphData"));
  const data = storage.get("Data");
  if (data?.kind !== 7 || data.end - data.start !== count * 2 || await integer(file, storage.get("Dimension"), "Dimension") !== 2 || await integer(file, storage.get("DataType"), "DataType") !== 6) {
    invalid(`\u300C${caption}\u300D\u7684\u5F3A\u5EA6\u957F\u5EA6\u6216\u7C7B\u578B\u65E0\u6548`);
  }
  const ranges = storage.get("Ranges");
  if (ranges?.kind !== 5 || ranges.end - ranges.start !== 8) invalid("\u7F3A\u5C11\u5F3A\u5EA6\u77E9\u9635\u7EF4\u5EA6\u8BB0\u5F55");
  const shape = new DataView(await readSlice2(file, ranges.start, ranges.end));
  if (shape.getInt32(0, true) !== height || shape.getInt32(4, true) !== width * channels) invalid("\u5F3A\u5EA6\u77E9\u9635\u7EF4\u5EA6\u4E0E\u626B\u63CF\u7F51\u683C\u4E0D\u7B26");
  const { shift, reverseSpectrum } = await calibrate(file, graph, entries, channels);
  return { id: entry.id, caption, width, height, shift, reverseSpectrum, dataStart: data.start, dataEnd: data.end };
}
async function indexWitecMaps(file) {
  if (file.size < 8 || decoder2.decode(await readSlice2(file, 0, 8)) !== "WIT_PR06") return [];
  const root = await readHeader(file, 8, file.size);
  if (root.name !== "WITec Project" || root.tag.end !== file.size) invalid("\u5DE5\u7A0B\u6839\u8BB0\u5F55\u4E0D\u5B8C\u6574");
  const rootTags = await children(file, root.tag);
  if (await integer(file, rootTags.get("Version"), "Version") !== 7) return [];
  const table = await children(file, rootTags.get("Data"), 2 * maxObjects + 8);
  const count = await integer(file, table.get("NumberOfData"), "NumberOfData");
  if (count < 0 || count > maxObjects) invalid("\u5DE5\u7A0B\u5BF9\u8C61\u6570\u8D85\u51FA\u652F\u6301\u8303\u56F4");
  const entries = /* @__PURE__ */ new Map();
  for (let i = 0; i < count; i++) {
    const className = await readString(file, table.get(`DataClassName ${i}`));
    if (className !== "TDGraph" && className !== "TDSpectralTransformation" && className !== "TDSpectralInterpretation") continue;
    const fields3 = await children(file, table.get(`Data ${i}`));
    const data = fields3.get(className);
    if (!data) invalid("\u5DE5\u7A0B\u5BF9\u8C61\u7F3A\u5C11\u5185\u5BB9\u7ED3\u6784");
    const tags = await children(file, fields3.get("TData"));
    const id = await integer(file, tags.get("ID"), "ID");
    if (entries.has(id)) invalid("\u5DE5\u7A0B\u5BF9\u8C61 ID \u91CD\u590D");
    entries.set(id, { className, tags, data, id });
  }
  const scans = [];
  for (const entry of entries.values()) {
    if (entry.className !== "TDGraph") continue;
    const scan = await inspectGraph(file, entry, entries);
    if (scan) scans.push(scan);
  }
  return scans;
}
async function loadWitecMap(file, scan) {
  const { width, height, shift, reverseSpectrum, dataStart, dataEnd } = scan;
  const pixels = width * height, channels = shift.length;
  const count = pixels * channels;
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 2 || height < 2 || width > maxMapAxisPoints2 || height > maxMapAxisPoints2 || channels < 20 || channels > maxMapChannels2 || count > maxMapValues2 || dataEnd - dataStart !== 2 * count || dataStart < 0 || dataEnd > file.size) {
    invalid("\u6240\u9009\u9762\u626B\u8BB0\u5F55\u5DF2\u5931\u6548");
  }
  const values = new Uint16Array(count);
  const pixelBytes = channels * 2;
  const pixelsPerChunk = Math.floor(mapChunkBytes2 / pixelBytes);
  for (let first = 0; first < pixels; first += pixelsPerChunk) {
    const last = Math.min(pixels, first + pixelsPerChunk);
    const bytes = await readSlice2(file, dataStart + first * pixelBytes, dataStart + last * pixelBytes);
    if (!reverseSpectrum && littleEndian) {
      values.set(new Uint16Array(bytes), first * channels);
    } else {
      const view = new DataView(bytes);
      for (let pixel = first; pixel < last; pixel++) {
        for (let i = 0; i < channels; i++) {
          const channel = reverseSpectrum ? channels - 1 - i : i;
          values[pixel * channels + i] = view.getUint16((pixel - first) * pixelBytes + channel * 2, true);
        }
      }
    }
  }
  return {
    fileName: `${file.name} \xB7 ${scan.caption}`,
    x: Array.from({ length: width }, (_, i) => i),
    y: Array.from({ length: height }, (_, i) => i),
    shift,
    values,
    transformedAxes: false,
    spatialUnit: "pixel"
  };
}

// src/agentSkills/spectraflow/witecMappingPreview.ts
var WIP_MAGIC = "WIT_PR06";
function isWitecProjectPrefix(bytes) {
  if (bytes.length < 8) return false;
  for (let i = 0; i < 8; i += 1) if (bytes[i] !== WIP_MAGIC.charCodeAt(i)) return false;
  return true;
}
async function prepareWitecMappingPreviews(file, options = {}) {
  const scans = (await indexWitecMaps(file)).filter((scan) => scan.width > 1 && scan.height > 1);
  if (!scans.length) return null;
  const previews = [];
  const summaries = [];
  const warnings = [];
  for (const scan of scans) {
    const map = await loadWitecMap(file, scan);
    const built = prepareRamanMappingMap(map, {
      name: map.fileName,
      sourceFile: file.name,
      format: "WITec WIP",
      encode: "uint16-gzip",
      notes: [`WITec WIP \u4E8C\u7EF4\u9762\u626B\u300C${scan.caption}\u300D\uFF1A\u6309\u4E3B\u7AD9\u5DF2\u9A8C\u8BC1\u7684 WITec \u9879\u76EE TDGraph v1 uint16 \u8BB0\u5F55\u8BFB\u53D6\uFF08${scan.width} \xD7 ${scan.height} \u50CF\u7D20\uFF0C${scan.shift.length} \u4E2A\u901A\u9053\uFF09\u3002`]
    }, options);
    previews.push(built.preview);
    summaries.push({ caption: scan.caption, ...built.summary });
    warnings.push(...built.preview.notes);
    warnings.push(...built.summary.warnings);
  }
  return { previews, summaries, warnings };
}

// src/agentSkills/spectraflow/generic1d.ts
function cleanLabel(value, fallback) {
  const text2 = value.replace(/^["']|["']$/g, "").replace(/\s+/g, " ").trim().slice(0, 40);
  return text2 && new RegExp("\\p{L}|[\\u4e00-\\u9fa5]", "u").test(text2) ? text2 : fallback;
}
function peakLabel(x) {
  return Number(x.toFixed(Math.abs(x) >= 100 ? 1 : 2)).toString();
}
function detectGenericExtrema(x, y, maxEach = 8) {
  const n = Math.min(x.length, y.length);
  if (n < 5) return { peaks: [], troughs: [] };
  const smooth = y.map((_, i) => {
    const a = Number.isFinite(y[i - 1]) ? y[i - 1] : y[i];
    const b = Number.isFinite(y[i]) ? y[i] : 0;
    const c = Number.isFinite(y[i + 1]) ? y[i + 1] : y[i];
    return (a + b + c) / 3;
  });
  let min = Infinity, max = -Infinity;
  for (let i = 0; i < n; i += 1) if (Number.isFinite(y[i])) {
    min = Math.min(min, y[i]);
    max = Math.max(max, y[i]);
  }
  const span = max - min;
  if (!(span > 0)) return { peaks: [], troughs: [] };
  const w = Math.max(2, Math.min(20, Math.floor(n / 50)));
  const reach = Math.max(w * 2, Math.floor(n * 0.02));
  const scan = (polarity) => {
    const candidates = [];
    for (let i = w; i < n - w; i += 1) {
      const value = smooth[i];
      if (!Number.isFinite(value)) continue;
      let isLocal = true;
      for (let k = 1; k <= w; k += 1) {
        const left = smooth[i - k], right = smooth[i + k];
        const ok = polarity === 1 ? value >= left && value > right || value > left && value >= right : value <= left && value < right || value < left && value <= right;
        if (!ok) {
          isLocal = false;
          break;
        }
      }
      if (!isLocal) continue;
      let leftBound = value, rightBound = value;
      for (let k = 1; k <= reach; k += 1) {
        if (i - k >= 0) {
          if (polarity === 1) leftBound = Math.min(leftBound, y[i - k]);
          else leftBound = Math.max(leftBound, y[i - k]);
        }
        if (i + k < n) {
          if (polarity === 1) rightBound = Math.min(rightBound, y[i + k]);
          else rightBound = Math.max(rightBound, y[i + k]);
        }
      }
      const prominence = polarity === 1 ? y[i] - Math.max(leftBound, rightBound) : Math.min(leftBound, rightBound) - y[i];
      if (prominence < span * 0.05) continue;
      candidates.push({ index: i, prominence });
    }
    const kept = [];
    for (const candidate of candidates.sort((a, b) => b.prominence - a.prominence)) {
      if (kept.some((entry) => Math.abs(entry.index - candidate.index) <= reach)) continue;
      kept.push(candidate);
      if (kept.length >= maxEach) break;
    }
    return kept.sort((a, b) => a.index - b.index).map(({ index, prominence }) => ({ position: x[index], value: y[index], prominence, label: peakLabel(x[index]) }));
  };
  return { peaks: scan(1), troughs: scan(-1) };
}
function splitRow(line) {
  const trimmed = line.trim();
  if (trimmed.includes(",")) return trimmed.split(",").map((cell) => cell.trim());
  if (trimmed.includes("	")) return trimmed.split("	").map((cell) => cell.trim());
  return trimmed.split(/\s+/).map((cell) => cell.trim()).filter(Boolean);
}
function genericNumber(cell) {
  if (cell === void 0) return null;
  const normalized = cell.replace(/^["']|["']$/g, "").replace(/\u2212/g, "-").trim();
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
function prepareGeneric1D(name, content) {
  const rawLines = content.replace(/^\uFEFF/, "").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const lines = rawLines.filter((line) => !/^(#|\/\/|!)/.test(line));
  let headerLabels = null;
  const x = [];
  const y = [];
  const seen = /* @__PURE__ */ new Set();
  for (const line of lines) {
    const cells = splitRow(line);
    const values = cells.map(genericNumber).filter((value) => value !== null);
    const letters = cells.some((cell) => new RegExp("\\p{L}", "u").test(cell));
    if (values.length < 2) {
      if (letters && !headerLabels && x.length === 0) headerLabels = { x: cleanLabel(cells[0] ?? "", "X"), y: cleanLabel(cells[1] ?? "", "Y") };
      continue;
    }
    const [px, py] = values;
    if (seen.has(px)) continue;
    seen.add(px);
    x.push(px);
    y.push(py);
  }
  if (x.length < 5) throw new Error(`${name}\uFF1A\u65E0\u6CD5\u4F5C\u4E3A\u6570\u503C\u4E00\u7EF4\u8C31\u8BFB\u53D6\uFF08\u6709\u6548\u6570\u503C\u70B9\u4E0D\u8DB3 5 \u4E2A\uFF09\u3002`);
  const labels = headerLabels ?? { x: "X", y: "Y" };
  let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
  for (let i = 0; i < x.length; i += 1) {
    xMin = Math.min(xMin, x[i]);
    xMax = Math.max(xMax, x[i]);
    yMin = Math.min(yMin, y[i]);
    yMax = Math.max(yMax, y[i]);
  }
  const { peaks, troughs } = detectGenericExtrema(x, y);
  const preview = {
    kind: "generic",
    name,
    sourceFile: name,
    xLabel: labels.x,
    yLabel: labels.y,
    x,
    y,
    notes: ["\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\uFF1A\u76F4\u63A5\u7531\u539F\u59CB\u6570\u503C\u7ED8\u5236\uFF0C\u672A\u5957\u7528\u4EFB\u4F55 SpectraFlow \u6A21\u5757\u7684\u9ED8\u8BA4\u5904\u7406\u3001\u5CF0\u6807\u89C4\u5219\u6216\u7ED3\u8BBA\u3002"]
  };
  const summary = {
    points: x.length,
    xLabel: labels.x,
    yLabel: labels.y,
    xRange: [xMin, xMax],
    yRange: [yMin, yMax],
    peakCount: peaks.length,
    peaks,
    troughCount: troughs.length,
    troughs
  };
  return { preview, summary };
}

// src/utils/csvParser.ts
var MAX_INTERPOLATED_MISSING_FRACTION = 0.05;
var splitCsvLine = (line) => line.replace(/^\uFEFF/, "").split(",").map((cell) => cell.trim());
function normalizeCells(line) {
  const cells = splitCsvLine(line);
  while (cells.length > 0 && cells[cells.length - 1] === "") {
    cells.pop();
  }
  return cells;
}
function parseNumericRow(line) {
  return normalizeCells(line).map((cell) => {
    if (cell.length === 0) {
      return null;
    }
    const value = Number(cell);
    return Number.isFinite(value) ? value : null;
  });
}
function findTemporalInterpolatedValue(timeAxis, row, columnIndex) {
  let leftIndex = columnIndex - 1;
  while (leftIndex >= 0 && row[leftIndex] === null) {
    leftIndex -= 1;
  }
  let rightIndex = columnIndex + 1;
  while (rightIndex < row.length && row[rightIndex] === null) {
    rightIndex += 1;
  }
  if (leftIndex < 0 || rightIndex >= row.length) {
    return null;
  }
  const leftValue = row[leftIndex];
  const rightValue = row[rightIndex];
  const leftTime = timeAxis[leftIndex];
  const rightTime = timeAxis[rightIndex];
  const targetTime = timeAxis[columnIndex];
  if (leftValue === null || rightValue === null || !Number.isFinite(leftTime) || !Number.isFinite(rightTime) || leftTime === rightTime) {
    return null;
  }
  const ratio = (targetTime - leftTime) / (rightTime - leftTime);
  return leftValue + (rightValue - leftValue) * ratio;
}
function findWavelengthInterpolatedValue(wavelengthAxis, matrix, rowIndex, columnIndex) {
  let upperIndex = rowIndex - 1;
  while (upperIndex >= 0 && matrix[upperIndex][columnIndex] === null) {
    upperIndex -= 1;
  }
  let lowerIndex = rowIndex + 1;
  while (lowerIndex < matrix.length && matrix[lowerIndex][columnIndex] === null) {
    lowerIndex += 1;
  }
  if (upperIndex < 0 || lowerIndex >= matrix.length) {
    return null;
  }
  const upperValue = matrix[upperIndex][columnIndex];
  const lowerValue = matrix[lowerIndex][columnIndex];
  const upperWavelength = wavelengthAxis[upperIndex];
  const lowerWavelength = wavelengthAxis[lowerIndex];
  const targetWavelength = wavelengthAxis[rowIndex];
  if (upperValue === null || lowerValue === null || !Number.isFinite(upperWavelength) || !Number.isFinite(lowerWavelength) || upperWavelength === lowerWavelength) {
    return null;
  }
  const ratio = (targetWavelength - upperWavelength) / (lowerWavelength - upperWavelength);
  return upperValue + (lowerValue - upperValue) * ratio;
}
function findNearestFiniteValue(matrix, rowIndex, columnIndex) {
  for (let distance = 1; distance < Math.max(matrix.length, matrix[rowIndex].length); distance += 1) {
    const left = matrix[rowIndex][columnIndex - distance];
    if (left !== void 0 && left !== null) {
      return left;
    }
    const right = matrix[rowIndex][columnIndex + distance];
    if (right !== void 0 && right !== null) {
      return right;
    }
    const upper = matrix[rowIndex - distance]?.[columnIndex];
    if (upper !== void 0 && upper !== null) {
      return upper;
    }
    const lower = matrix[rowIndex + distance]?.[columnIndex];
    if (lower !== void 0 && lower !== null) {
      return lower;
    }
  }
  return null;
}
function cleanTASMatrixRows(rows2, timeAxis, fileName) {
  const columnCount = timeAxis.length;
  const droppedAllMissingRows = rows2.filter((row) => row.missingCount === columnCount).length;
  const keptRows = rows2.filter(
    (row) => row.missingCount === 0 || row.missingCount / columnCount < MAX_INTERPOLATED_MISSING_FRACTION
  );
  const droppedSparseRows = rows2.length - keptRows.length - droppedAllMissingRows;
  const missingCells = rows2.reduce((sum, row) => sum + row.missingCount, 0);
  const matrixWithTemporalFill = keptRows.map(
    (row) => row.values.map(
      (value, columnIndex) => value ?? findTemporalInterpolatedValue(timeAxis, row.values, columnIndex)
    )
  );
  const wavelengthAxis = keptRows.map((row) => row.wavelength);
  const interpolatedCells = keptRows.reduce((sum, row) => sum + row.missingCount, 0);
  const cleanedMatrix = matrixWithTemporalFill.map(
    (row, rowIndex) => row.map((value, columnIndex) => {
      if (value !== null && Number.isFinite(value)) {
        return value;
      }
      const spatialValue = findWavelengthInterpolatedValue(wavelengthAxis, matrixWithTemporalFill, rowIndex, columnIndex);
      const fallbackValue = spatialValue ?? findNearestFiniteValue(matrixWithTemporalFill, rowIndex, columnIndex);
      if (fallbackValue === null || !Number.isFinite(fallbackValue)) {
        throw new Error(`TAS \u6E05\u6D17\u5931\u8D25\uFF1A\u6CE2\u957F ${wavelengthAxis[rowIndex]} nm\u3001\u65F6\u95F4 ${timeAxis[columnIndex]} ps \u7684\u7F3A\u5931\u503C\u65E0\u6CD5\u63D2\u503C\u3002`);
      }
      return fallbackValue;
    })
  );
  if (cleanedMatrix.some((row) => row.some((value) => !Number.isFinite(value)))) {
    throw new Error("TAS \u6E05\u6D17\u5931\u8D25\uFF1A\u77E9\u9635\u4E2D\u4ECD\u5B58\u5728\u975E\u6709\u9650\u6570\u503C\u3002");
  }
  if (wavelengthAxis.length <= 10) {
    throw new Error("\u6CE2\u957F\u70B9\u6570\u91CF\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u8BC6\u522B\u4E3A\u6709\u6548 TAS \u6570\u636E\u3002");
  }
  const droppedRows = rows2.length - keptRows.length;
  const retainedWavelengthMin = Math.min(...wavelengthAxis);
  const retainedWavelengthMax = Math.max(...wavelengthAxis);
  return {
    timeAxis,
    wavelengthAxis,
    matrix: cleanedMatrix,
    fileName,
    parsedAt: /* @__PURE__ */ new Date(),
    importDiagnostics: {
      originalRows: rows2.length,
      keptRows: keptRows.length,
      droppedRows,
      droppedAllMissingRows,
      droppedSparseRows,
      originalCells: rows2.length * columnCount,
      missingCells,
      interpolatedCells,
      retainedWavelengthMin,
      retainedWavelengthMax
    }
  };
}
function parseTASFileContent(content, fileName) {
  const lines = content.split(/\r?\n/).map((line) => line.trim()).filter((line) => line.length > 0);
  if (lines.length <= 10) {
    throw new Error("CSV \u884C\u6570\u8FC7\u5C11\uFF0C\u65E0\u6CD5\u8BC6\u522B\u4E3A TAS \u6570\u636E\u3002");
  }
  const header = parseNumericRow(lines[0]);
  if (header.length <= 10) {
    throw new Error("CSV \u5217\u6570\u8FC7\u5C11\uFF0C\u65E0\u6CD5\u8BC6\u522B\u4E3A TAS \u6570\u636E\u3002");
  }
  if (header[0] === null || Math.abs(header[0]) > 1e-3) {
    throw new Error("CSV \u7B2C\u4E00\u884C\u9996\u503C\u4E0D\u662F\u63A5\u8FD1 0 \u7684\u6807\u5FD7\u4F4D\uFF0C\u683C\u5F0F\u4E0D\u7B26\u5408\u89C4\u683C\u3002");
  }
  const timeAxis = header.slice(1).filter((value) => value !== null);
  const expectedColumnCount = timeAxis.length + 1;
  const rows2 = [];
  for (const line of lines.slice(1)) {
    const row = parseNumericRow(line);
    const rawCells = normalizeCells(line);
    if (rawCells.length === 0) {
      continue;
    }
    if (rawCells.length !== expectedColumnCount) {
      const firstCell = rawCells[0] ?? "";
      if (!Number.isFinite(Number(firstCell))) {
        continue;
      }
      throw new Error(`CSV \u7B2C ${rows2.length + 2} \u884C\u5217\u6570\u5F02\u5E38\uFF08\u671F\u671B ${expectedColumnCount} \u5217\uFF0C\u5B9E\u9645 ${rawCells.length} \u5217\uFF09\u3002`);
    }
    const wavelength = row[0];
    const values = row.slice(1);
    if (wavelength === null) {
      continue;
    }
    rows2.push({
      wavelength,
      values,
      missingCount: values.filter((value) => value === null).length
    });
  }
  return cleanTASMatrixRows(rows2, timeAxis, fileName);
}

// src/utils/tasMatrixStats.ts
function getMatrixMaxAbs(matrices, fallback = 1e-6) {
  let maxAbs = fallback;
  for (const matrix of matrices) {
    if (!matrix) {
      continue;
    }
    for (const row of matrix) {
      for (const value of row) {
        if (Number.isFinite(value)) {
          maxAbs = Math.max(maxAbs, Math.abs(value));
        }
      }
    }
  }
  return maxAbs;
}
function buildSymmetricMatrixRange(matrices, fallback = 1e-6) {
  const maxAbs = getMatrixMaxAbs(matrices, fallback);
  return [-maxAbs, maxAbs];
}

// src/agentSkills/spectraflow/tasAnalysis.ts
var NEGATIVE_ASSIGNMENT = "\u7591\u4F3C\u57FA\u6001\u6F02\u767D\uFF08GSB\uFF09/\u53D7\u6FC0\u53D1\u5C04\uFF08SE\uFF09";
var POSITIVE_ASSIGNMENT = "\u7591\u4F3C\u6FC0\u53D1\u6001\u5438\u6536\uFF08ESA\uFF09/\u5149\u8BF1\u5BFC\u5438\u6536\uFF08PIA\uFF09";
var KINETICS_METHOD = "\u8868\u89C2\u52A8\u529B\u5B66\u521D\u7B5B\uFF1A\u6BCF\u4E2A\u52A8\u6001\u6CE2\u6BB5\u53D6\u5CF0\u4F4D\u9644\u8FD1\u7A84\u5E26\u5E73\u5747\u52A8\u529B\u5B66\u66F2\u7EBF\uFF0C\u4ECE\u5CF0\u503C\u65F6\u523B\u8D77\u5728 t \u2265 0 \u62DF\u5408 y(t)=c+\u03A3A_i\xB7exp(-(t-t_peak)/\u03C4_i)\uFF081\u20132 \u4E2A\u5E76\u884C\u6307\u6570\uFF0C\u6309 BIC \u9009\u62E9\uFF09\uFF1B\u672A\u505A\u65F6\u95F4\u96F6\u70B9\u6821\u6B63\u3001\u5541\u557E\u6821\u6B63\u3001IRF \u53BB\u5377\u79EF\u6216\u5168\u5C40\u5206\u6790\uFF0C\u03C4 \u4E3A\u8868\u89C2\u65F6\u95F4\u5E38\u6570\u3002";
var INTERPRETATION_LIMITS = "\u4EE5\u4E0A\u662F\u57FA\u4E8E\u5DEE\u8C31\u7B26\u53F7\u3001\u6CE2\u6BB5\u4F4D\u7F6E\u4E0E\u5E26\u5185\u52A8\u529B\u5B66\u7684\u542F\u53D1\u5F0F\u521D\u7B5B\uFF0C\u4E0D\u662F\u5168\u5C40/\u76EE\u6807\u5206\u6790\u7ED3\u8BBA\uFF1A\u6CE2\u6BB5\u7531\u76F8\u90BB\u6CE2\u957F\u3001\u540C\u4E00\u65F6\u523B\u3001\u540C\u65B9\u5411\u7684\u5E26\u5185\u652F\u6491\u9608\u503C\u5708\u5B9A\uFF0C\u5355\u50CF\u7D20\u5C16\u523A\u548C\u5168\u7A0B\u6052\u5B9A\u7684\u5E26\u90FD\u4E0D\u4F1A\u88AB\u5F53\u4F5C\u77AC\u6001\u3002R\xB2 \u53EA\u8861\u91CF\u6307\u6570\u6A21\u578B\u5BF9\u5F53\u524D\u66F2\u7EBF\u7684\u62DF\u5408\u4F18\u5EA6\uFF0C\u4FE1\u53F7\u6B63\u8D1F\u3001R\xB2 \u4E0E\u76F8\u5BF9\u57FA\u7EBF\u7684 \u0394OD \u5E45\u5EA6\uFF08\u7EDD\u5BF9\u503C\uFF09\u90FD\u4E0D\u80FD\u4F5C\u4E3A\u7269\u79CD\u8BC1\u636E\u6216\u673A\u7406\u8BC1\u636E\uFF1A\u8D1F\u4FE1\u53F7\u53EF\u80FD\u540C\u65F6\u5305\u542B GSB \u4E0E SE\uFF0C\u4EC5\u51ED\u7B26\u53F7\u65E0\u6CD5\u533A\u5206\uFF1B\u6B63\u4FE1\u53F7\u53EF\u80FD\u4E3A\u6FC0\u53D1\u6001\u5438\u6536/\u5149\u8BF1\u5BFC\u5438\u6536\u6216\u5176\u4ED6\u77AC\u6001\u4EA7\u7269\uFF0C\u6307\u8BA4\u9700\u7A33\u6001\u5438\u6536/\u8367\u5149\u3001\u7535\u5316\u5B66\u6216\u7406\u8BBA\u8BA1\u7B97\u7B49\u72EC\u7ACB\u8BC1\u636E\uFF1B\u8868\u89C2\u65F6\u95F4\u5E38\u6570\u4E0D\u7B49\u4E8E\u7269\u79CD\u672C\u5F81\u5BFF\u547D\u3002\u6807\u51C6\u6D41\u7A0B\u8FD8\u5305\u62EC\u65F6\u95F4\u96F6\u70B9\u6807\u5B9A\u3001\u5541\u557E\u6821\u6B63\u3001\u6563\u5C04\u5254\u9664\u3001IRF \u6D4B\u5B9A\u3001SVD \u7EC4\u5206\u6570\u5224\u5B9A\u3001\u5168\u5C40\u5206\u6790\uFF08DAS/EAS\uFF09\u6216\u76EE\u6807\u5206\u6790\uFF08SAS\uFF09\u4EE5\u53CA\u6CF5\u6D66\u529F\u7387\u7EBF\u6027\u9A8C\u8BC1\u3002";
function round(value, digits = 4) {
  return Number(value.toFixed(digits));
}
function roundTau(value) {
  if (!Number.isFinite(value)) return 0;
  if (value >= 1e3) return round(value, 0);
  if (value >= 100) return round(value, 1);
  if (value >= 10) return round(value, 2);
  return round(value, 3);
}
function sortedQuantile(sorted, fraction) {
  if (!sorted.length) return 0;
  const index = Math.min(sorted.length - 1, Math.max(0, Math.ceil(fraction * sorted.length) - 1));
  return sorted[index];
}
function median(values) {
  if (!values.length) return 0;
  const sorted = values.slice().sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
}
function groupRanges(mask) {
  const groups = [];
  let start = -1;
  for (let index = 0; index <= mask.length; index += 1) {
    const active = index < mask.length && mask[index];
    if (active && start < 0) start = index;
    if (!active && start >= 0) {
      groups.push([start, index - 1]);
      start = -1;
    }
  }
  return groups;
}
function solveLinearSystem(rows2, y) {
  const size = rows2[0]?.length ?? 0;
  if (!size || rows2.length !== y.length) return null;
  const matrix = Array.from({ length: size }, () => new Array(size).fill(0));
  const rhs = new Array(size).fill(0);
  for (let rowIndex = 0; rowIndex < rows2.length; rowIndex += 1) {
    const row = rows2[rowIndex];
    const target = y[rowIndex];
    for (let i = 0; i < size; i += 1) {
      rhs[i] += row[i] * target;
      for (let j = i; j < size; j += 1) matrix[i][j] += row[i] * row[j];
    }
  }
  for (let i = 0; i < size; i += 1) for (let j = 0; j < i; j += 1) matrix[i][j] = matrix[j][i];
  for (let column = 0; column < size; column += 1) {
    let pivot = column;
    for (let row = column + 1; row < size; row += 1) {
      if (Math.abs(matrix[row][column]) > Math.abs(matrix[pivot][column])) pivot = row;
    }
    if (Math.abs(matrix[pivot][column]) < 1e-12) return null;
    if (pivot !== column) {
      [matrix[column], matrix[pivot]] = [matrix[pivot], matrix[column]];
      [rhs[column], rhs[pivot]] = [rhs[pivot], rhs[column]];
    }
    for (let row = column + 1; row < size; row += 1) {
      const factor = matrix[row][column] / matrix[column][column];
      for (let col = column; col < size; col += 1) matrix[row][col] -= factor * matrix[column][col];
      rhs[row] -= factor * rhs[column];
    }
  }
  const solution = new Array(size).fill(0);
  for (let row = size - 1; row >= 0; row -= 1) {
    let sum = rhs[row];
    for (let col = row + 1; col < size; col += 1) sum -= matrix[row][col] * solution[col];
    solution[row] = sum / matrix[row][row];
  }
  return solution.every(Number.isFinite) ? solution : null;
}
function evaluateExponentialModel(t, y, taus) {
  const design = t.map((time) => [1, ...taus.map((tau) => Math.exp(-time / tau))]);
  const coef = solveLinearSystem(design, y);
  if (!coef) return null;
  const mean2 = y.reduce((sum, value) => sum + value, 0) / (y.length || 1);
  let sse = 0;
  let sst = 0;
  for (let index = 0; index < t.length; index += 1) {
    let prediction = 0;
    for (let column = 0; column < design[index].length; column += 1) prediction += coef[column] * design[index][column];
    const residual = y[index] - prediction;
    sse += residual * residual;
    sst += (y[index] - mean2) ** 2;
  }
  const rSquared = sst > 1e-12 ? 1 - sse / sst : 0;
  return { taus, sse, coef, rSquared };
}
function refineExponentialFit(t, y, initialTaus, minTau, maxTau) {
  let bestTaus = initialTaus.slice();
  let best = evaluateExponentialModel(t, y, bestTaus);
  if (!best) return null;
  let step = 0.35;
  for (let iteration = 0; iteration < 80; iteration += 1) {
    let improved = false;
    for (let index = 0; index < bestTaus.length; index += 1) {
      for (const direction of [-1, 1]) {
        const candidate = bestTaus.slice();
        candidate[index] = Math.min(maxTau, Math.max(minTau, candidate[index] * Math.exp(direction * step)));
        const evaluation = evaluateExponentialModel(t, y, candidate);
        if (evaluation && evaluation.sse < best.sse) {
          best = evaluation;
          bestTaus = candidate;
          improved = true;
        }
      }
    }
    if (!improved) {
      step *= 0.5;
      if (step < 4e-3) break;
    }
  }
  const order = bestTaus.map((_, index) => index).sort((left, right) => bestTaus[left] - bestTaus[right]);
  const sortedTaus = order.map((index) => bestTaus[index]);
  return evaluateExponentialModel(t, y, sortedTaus);
}
function unfittedKinetics(note, peakTimePs, peakDeviationMiliOD, sampleCount, fitWindowPs) {
  return {
    model: "not-fitted",
    reliable: false,
    quality: "unfitted",
    dominantTauPs: null,
    components: [],
    constantOffsetMiliOD: null,
    rSquared: null,
    rmseMiliOD: null,
    amplitudeIdentifiable: false,
    sampleCount,
    peakTimePs: round(peakTimePs, 3),
    peakDeviationMiliOD: round(peakDeviationMiliOD, 4),
    fitWindowPs,
    resolutionLimitPs: null,
    note
  };
}
function fitBandKinetics(timeAxis, wavelengthAxis, matrix, startIndex, endIndex, peakIndex) {
  const peakWavelength = wavelengthAxis[peakIndex];
  const bandWidth = Math.abs(wavelengthAxis[endIndex] - wavelengthAxis[startIndex]);
  const windowNm = Math.max(2.5, bandWidth * 0.08);
  const rows2 = [];
  for (let index = startIndex; index <= endIndex; index += 1) {
    if (Number.isFinite(wavelengthAxis[index]) && Math.abs(wavelengthAxis[index] - peakWavelength) <= windowNm + 1e-9) rows2.push(index);
  }
  if (!rows2.length) rows2.push(peakIndex);
  const points = [];
  for (let column = 0; column < timeAxis.length; column += 1) {
    const time = timeAxis[column];
    if (!Number.isFinite(time)) continue;
    let sum = 0;
    let count = 0;
    for (const row of rows2) {
      const value = matrix[row]?.[column];
      if (!Number.isFinite(value)) continue;
      sum += value * 1e3;
      count += 1;
    }
    if (count > 0) points.push({ time, value: sum / count });
  }
  points.sort((left, right) => left.time - right.time);
  const post = points.filter((point) => point.time >= 0);
  if (post.length < 5) return null;
  const preValues = points.filter((point) => point.time < 0).map((point) => point.value);
  const baseline2 = preValues.length ? median(preValues) : 0;
  let peak = post[0];
  let peakDeviation = Math.abs(peak.value - baseline2);
  for (const point of post) {
    const deviation = Math.abs(point.value - baseline2);
    if (deviation > peakDeviation) {
      peak = point;
      peakDeviation = deviation;
    }
  }
  const after = post.filter((point) => point.time >= peak.time - 1e-12);
  const remaining = after.length;
  if (remaining < 4) {
    const atWindowEnd = after.length <= 1;
    return unfittedKinetics(
      atWindowEnd ? "\u4FE1\u53F7\u5728\u89C2\u6D4B\u65F6\u95F4\u7A97\u672B\u7AEF\u624D\u8FBE\u5230\u6700\u5927\uFF0C\u672A\u89C2\u5BDF\u5230\u8870\u51CF\uFF0C\u65E0\u6CD5\u4F30\u8BA1\u8868\u89C2\u5BFF\u547D\u3002" : "\u5CF0\u503C\u9760\u8FD1\u89C2\u6D4B\u65F6\u95F4\u7A97\u672B\u7AEF\uFF0C\u5CF0\u503C\u540E\u6709\u6548\u91C7\u6837\u70B9\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u4F30\u8BA1\u8868\u89C2\u5BFF\u547D\u3002",
      peak.time,
      peak.value - baseline2,
      remaining,
      null
    );
  }
  const t = after.map((point) => point.time - peak.time);
  const y = after.map((point) => point.value);
  const span = t[t.length - 1];
  const diffs = t.slice(1).map((value, index) => value - t[index]).filter((value) => value > 0);
  const minStep = diffs.length ? Math.min(...diffs) : 0.1;
  const minTau = Math.max(0.1, minStep * 1.5);
  const maxTau = Math.max(span * 2, minTau * 10);
  const resolutionLimitPs = round(minTau, 3);
  const grid2 = [];
  const gridSize = 24;
  for (let index = 0; index < gridSize; index += 1) {
    grid2.push(minTau * Math.pow(maxTau / minTau, index / (gridSize - 1)));
  }
  let bestSingle = null;
  for (const tau of grid2) {
    const evaluation = evaluateExponentialModel(t, y, [tau]);
    if (evaluation && (!bestSingle || evaluation.sse < bestSingle.sse)) bestSingle = evaluation;
  }
  if (!bestSingle) {
    return unfittedKinetics("\u52A8\u529B\u5B66\u66F2\u7EBF\u65E0\u6CD5\u5B8C\u6210\u7EBF\u6027\u6C42\u89E3\uFF0C\u672A\u5F97\u5230\u8868\u89C2\u5BFF\u547D\u3002", peak.time, peak.value - baseline2, remaining, [peak.time, post[post.length - 1].time]);
  }
  const monoFit = refineExponentialFit(t, y, [bestSingle.taus[0]], minTau, maxTau);
  if (!monoFit) {
    return unfittedKinetics("\u52A8\u529B\u5B66\u66F2\u7EBF\u65E0\u6CD5\u5B8C\u6210\u6307\u6570\u62DF\u5408\uFF0C\u672A\u5F97\u5230\u8868\u89C2\u5BFF\u547D\u3002", peak.time, peak.value - baseline2, remaining, [peak.time, post[post.length - 1].time]);
  }
  const sampleCount = t.length;
  const bic1 = sampleCount * Math.log(Math.max(monoFit.sse, 1e-30) / sampleCount) + 3 * Math.log(sampleCount);
  let bestPair = null;
  for (let left = 0; left < grid2.length; left += 1) {
    for (let right = left + 1; right < grid2.length; right += 1) {
      if (grid2[right] / grid2[left] < 2) continue;
      const evaluation = evaluateExponentialModel(t, y, [grid2[left], grid2[right]]);
      if (evaluation && (!bestPair || evaluation.sse < bestPair.sse)) bestPair = evaluation;
    }
  }
  let biFit = null;
  if (bestPair) {
    const refined = refineExponentialFit(t, y, bestPair.taus, minTau, maxTau);
    if (refined && refined.taus[1] / refined.taus[0] >= 2.2) biFit = refined;
  }
  const bic2 = biFit ? sampleCount * Math.log(Math.max(biFit.sse, 1e-30) / sampleCount) + 5 * Math.log(sampleCount) : Infinity;
  const useBi = biFit !== null && sampleCount >= 12 && bic2 < bic1 - 6;
  const chosen = useBi ? biFit : monoFit;
  const model = useBi ? "bi-exponential" : "mono-exponential";
  const peakSignedDeviation = peak.value - baseline2;
  const amplitudes = chosen.coef.slice(1);
  const rawTotalAbsAmplitude = amplitudes.reduce((sum, value) => sum + Math.abs(value), 0);
  const amplitudeIdentifiable = rawTotalAbsAmplitude >= Math.max(0.02, 0.05 * Math.abs(peakSignedDeviation));
  const totalAbsAmplitude = rawTotalAbsAmplitude || 1;
  const components = chosen.taus.map((tau, index) => {
    const amplitude = amplitudes[index] ?? 0;
    const sameSign = peakSignedDeviation === 0 ? amplitude >= 0 : Math.sign(amplitude) === Math.sign(peakSignedDeviation);
    return {
      tauPs: roundTau(tau),
      amplitudeMiliOD: round(amplitude, 4),
      role: sameSign ? "decay" : "rise",
      sharePercent: round(Math.abs(amplitude) / totalAbsAmplitude * 100, 1),
      atResolutionLimit: tau <= minTau * 1.05,
      beyondObservedWindow: tau >= maxTau * 0.95
    };
  });
  const dominantIndex = amplitudes.reduce((bestIndex, amplitude, index, list) => Math.abs(amplitude) > Math.abs(list[bestIndex]) ? index : bestIndex, 0);
  const dominant = components[dominantIndex] ?? null;
  const rSquared = round(Math.min(1, Math.max(0, chosen.rSquared)), 4);
  const rmseMiliOD = round(Math.sqrt(chosen.sse / sampleCount), 4);
  const reliable = dominant !== null && amplitudeIdentifiable && sampleCount >= 10 && rSquared >= 0.6 && !dominant.atResolutionLimit && !dominant.beyondObservedWindow;
  const quality = reliable ? rSquared >= 0.85 ? "good" : "fair" : "poor";
  let note;
  if (!reliable) {
    if (!amplitudeIdentifiable) {
      note = "\u8BE5\u6CE2\u6BB5\u5728\u89C2\u6D4B\u65F6\u95F4\u7A97\u5185\u6570\u503C\u5168\u7A0B\u6052\u5B9A\uFF0C\u6307\u6570\u5E45\u503C\u4E0D\u53EF\u8FA8\u8BC6\uFF08\u62DF\u5408\u53EA\u5269\u5E38\u6570\u504F\u79FB\uFF09\uFF0C\u56E0\u6B64\u4E0D\u7ED9\u51FA\u53EF\u9760\u8868\u89C2\u5BFF\u547D\u3002";
    } else if (sampleCount < 10) {
      note = `\u5CF0\u503C\u540E\u6709\u6548\u91C7\u6837\u70B9\u4E0D\u8DB3\uFF08${sampleCount} \u70B9\uFF09\uFF0C\u672A\u505A\u53EF\u9760\u5BFF\u547D\u4F30\u8BA1\u3002`;
    } else if (rSquared < 0.6) {
      note = `\u5CF0\u503C\u540E\u66F2\u7EBF\u6CE2\u52A8\u8F83\u5927\uFF08R\xB2=${rSquared.toFixed(2)}\uFF09\uFF0C\u672A\u5F97\u5230\u53EF\u9760\u8868\u89C2\u5BFF\u547D\u3002`;
    } else if (dominant?.atResolutionLimit) {
      note = `\u5CF0\u503C\u540E\u53D8\u5316\u63A5\u8FD1\u91C7\u6837\u95F4\u9694\uFF0C\u8868\u89C2\u5BFF\u547D\u4F4E\u4E8E\u8BE5\u65F6\u95F4\u5206\u8FA8\u7387\uFF08\u7EA6 ${resolutionLimitPs} ps\uFF09\uFF0C\u672A\u5F97\u5230\u53EF\u9760\u8868\u89C2\u5BFF\u547D\u3002`;
    } else if (dominant?.beyondObservedWindow) {
      note = `\u4FE1\u53F7\u5728\u89C2\u6D4B\u7A97\u53E3\u5185\u672A\u5B8C\u6210\u8870\u51CF\uFF08\u8868\u89C2\u5BFF\u547D\u8D85\u51FA\u62DF\u5408\u7A97\uFF09\uFF0C\u672A\u5F97\u5230\u53EF\u9760\u8868\u89C2\u5BFF\u547D\u3002`;
    } else {
      note = `\u5CF0\u503C\u540E\u66F2\u7EBF\u62DF\u5408\u4E0D\u7A33\u5B9A\uFF08R\xB2=${rSquared.toFixed(2)}\uFF09\uFF0C\u672A\u5F97\u5230\u53EF\u9760\u8868\u89C2\u5BFF\u547D\u3002`;
    }
  } else {
    note = `\u4ECE\u5CF0\u503C\u65F6\u523B ${peak.time.toFixed(2)} ps \u8D77\u62DF\u5408${useBi ? "\u53CC" : "\u5355"}\u6307\u6570\u8870\u51CF\uFF08R\xB2=${rSquared.toFixed(2)}\uFF09\uFF1B\u672A\u505A\u65F6\u95F4\u96F6\u70B9/\u5541\u557E\u6821\u6B63\u4E0E IRF \u53BB\u5377\u79EF\uFF0C\u03C4 \u4E3A\u8868\u89C2\u65F6\u95F4\u5E38\u6570\uFF0C\u9700\u7528\u5168\u5C40\u6216\u76EE\u6807\u5206\u6790\u786E\u8BA4\u3002`;
  }
  return {
    model,
    reliable,
    quality,
    dominantTauPs: reliable && dominant ? dominant.tauPs : null,
    components,
    constantOffsetMiliOD: round(chosen.coef[0], 4),
    rSquared,
    rmseMiliOD,
    amplitudeIdentifiable,
    sampleCount,
    peakTimePs: round(peak.time, 3),
    peakDeviationMiliOD: round(peakSignedDeviation, 4),
    fitWindowPs: [round(peak.time, 3), round(post[post.length - 1].time, 3)],
    resolutionLimitPs,
    note
  };
}
function computeTasAnalysis(timeAxis, wavelengthAxis, matrix) {
  const rowCount = wavelengthAxis.length;
  const columnCount = timeAxis.length;
  const wavelengthsAscending = wavelengthAxis.length < 2 || wavelengthAxis[0] <= wavelengthAxis[wavelengthAxis.length - 1];
  const wavelengthRange = (start, end) => {
    const first = wavelengthAxis[start];
    const last = wavelengthAxis[end];
    return wavelengthsAscending ? [round(first, 3), round(last, 3)] : [round(last, 3), round(first, 3)];
  };
  const absValues = [];
  let minValue = { value: Infinity, wavelengthNm: NaN, timePs: NaN };
  let maxValue = { value: -Infinity, wavelengthNm: NaN, timePs: NaN };
  let fullAbsMiliOD = 0;
  for (let i = 0; i < rowCount; i += 1) {
    const row = matrix[i] ?? [];
    for (let j = 0; j < columnCount; j += 1) {
      const value = row[j];
      if (!Number.isFinite(value)) continue;
      const miliOD = value * 1e3;
      absValues.push(Math.abs(miliOD));
      fullAbsMiliOD = Math.max(fullAbsMiliOD, Math.abs(miliOD));
      if (miliOD < minValue.value) minValue = { value: miliOD, wavelengthNm: wavelengthAxis[i], timePs: timeAxis[j] };
      if (miliOD > maxValue.value) maxValue = { value: miliOD, wavelengthNm: wavelengthAxis[i], timePs: timeAxis[j] };
    }
  }
  const sortedAbs = absValues.slice().sort((a, b) => a - b);
  const count = sortedAbs.length || 1;
  const medianAbs = sortedAbs.length ? sortedQuantile(sortedAbs, 0.5) : 0;
  const p95Abs = sortedAbs.length ? sortedQuantile(sortedAbs, 0.95) : 0;
  const p99Abs = sortedAbs.length ? sortedQuantile(sortedAbs, 0.99) : 0;
  const autoLimit = p95Abs > 0 && fullAbsMiliOD > 0 ? Math.min(p95Abs, fullAbsMiliOD) : fullAbsMiliOD;
  const clipped = sortedAbs.filter((value) => value > autoLimit).length;
  let globalContrast = 0;
  for (let i = 0; i < rowCount; i += 1) {
    let lo = Infinity;
    let hi = -Infinity;
    for (let j = 0; j < columnCount; j += 1) {
      const value = matrix[i]?.[j];
      if (!Number.isFinite(value)) continue;
      const miliOD = value * 1e3;
      if (miliOD < lo) lo = miliOD;
      if (miliOD > hi) hi = miliOD;
    }
    if (Number.isFinite(lo) && Number.isFinite(hi)) globalContrast = Math.max(globalContrast, hi - lo);
  }
  const noSignal = globalContrast <= 1e-6;
  const preColumns = timeAxis.map((time, index) => ({ time, index })).filter(({ time }) => time < 0).map(({ index }) => index);
  const postColumns = timeAxis.map((time, index) => ({ time, index })).filter(({ time }) => time >= 0).map(({ index }) => index);
  const hasPostPumpSampling = postColumns.length > 0;
  const detectionColumns = postColumns.length ? postColumns : timeAxis.map((_, index) => index);
  const baselinesMiliOD = wavelengthAxis.map((_, index) => {
    const values = preColumns.map((column) => (matrix[index]?.[column] ?? NaN) * 1e3).filter(Number.isFinite);
    return values.length ? median(values) : 0;
  });
  const baselineOffsetMiliOD = baselinesMiliOD.length ? median(baselinesMiliOD) : 0;
  const residualAbsValues = [];
  for (let i = 0; i < rowCount; i += 1) {
    for (const column of detectionColumns) {
      const value = matrix[i]?.[column];
      if (!Number.isFinite(value)) continue;
      residualAbsValues.push(Math.abs(value * 1e3 - baselinesMiliOD[i]));
    }
  }
  const sortedResidualAbs = residualAbsValues.slice().sort((a, b) => a - b);
  const residualMedianAbs = sortedResidualAbs.length ? sortedQuantile(sortedResidualAbs, 0.5) : 0;
  const negativeIndices = preColumns;
  const positiveIndices = timeAxis.map((time, index) => ({ time, index })).filter(({ time }) => time > 0).map(({ index }) => index);
  const maskedForDynamic = new Array(rowCount).fill(false);
  const persistentBands = [];
  if (negativeIndices.length >= 1 && positiveIndices.length >= 1 && rowCount > 0) {
    const preMedians = wavelengthAxis.map((_, index) => median(negativeIndices.map((column) => (matrix[index]?.[column] ?? NaN) * 1e3).filter(Number.isFinite)));
    const postMedians = wavelengthAxis.map((_, index) => median(positiveIndices.map((column) => (matrix[index]?.[column] ?? NaN) * 1e3).filter(Number.isFinite)));
    const baseline2 = median(preMedians.map(Math.abs));
    const threshold = Math.max(5 * baseline2, 0.05 * fullAbsMiliOD, 0.02);
    const flagged = wavelengthAxis.map((_, index) => {
      const pre = preMedians[index];
      const post = postMedians[index];
      return Number.isFinite(pre) && Number.isFinite(post) && Math.abs(pre) >= threshold && Math.sign(pre) === Math.sign(post) && Math.abs(post) >= 0.5 * Math.abs(pre);
    });
    for (const [start, end] of groupRanges(flagged)) {
      let peakIndex = start;
      for (let index = start; index <= end; index += 1) {
        if (Math.abs(preMedians[index]) > Math.abs(preMedians[peakIndex])) peakIndex = index;
      }
      const row = matrix[peakIndex] ?? [];
      const values = row.map((value) => value * 1e3).filter(Number.isFinite);
      const atWavelengthEdge = start <= 2 || end >= rowCount - 3;
      const assessment2 = atWavelengthEdge ? "\u96F6\u65F6\u523B\u524D\u5DF2\u5B58\u5728\u4E14\u8D2F\u7A7F\u5168\u90E8\u65F6\u95F4\u7684\u6CE2\u957F\u8FB9\u7F18\u6301\u7EED\u5E26\uFF0C\u7591\u4F3C\u8FB9\u7F18\u6563\u5C04\u3001\u6742\u6563\u5149\u6216\u56FA\u5B9A\u80CC\u666F\uFF0C\u4E0D\u5E94\u76F4\u63A5\u5F53\u4F5C\u77AC\u6001\u5438\u6536\u7279\u5F81\u3002" : "\u96F6\u65F6\u523B\u524D\u5DF2\u5B58\u5728\u4E14\u8D2F\u7A7F\u5168\u90E8\u65F6\u95F4\u7684\u7A84\u5E26\uFF0C\u7591\u4F3C\u6FC0\u5149\u6563\u5C04\u3001\u6742\u6563\u5149\u6216\u56FA\u5B9A\u80CC\u666F\u5E26\uFF0C\u4E0D\u5E94\u76F4\u63A5\u5F53\u4F5C\u77AC\u6001\u5438\u6536\u7279\u5F81\u3002";
      persistentBands.push({
        rangeNm: wavelengthRange(start, end),
        peakWavelengthNm: round(wavelengthAxis[peakIndex], 3),
        preZeroMedianMiliOD: round(preMedians[peakIndex]),
        postZeroMedianMiliOD: round(postMedians[peakIndex]),
        peakRangeMiliOD: [round(Math.min(...values)), round(Math.max(...values))],
        atWavelengthEdge,
        assessment: assessment2
      });
      for (let index = start; index <= end; index += 1) maskedForDynamic[index] = true;
    }
    persistentBands.sort((left, right) => Math.abs(right.preZeroMedianMiliOD) - Math.abs(left.preZeroMedianMiliOD));
    persistentBands.splice(5);
  }
  const dynamicBands = [];
  if (hasPostPumpSampling) {
    const peakAbs = new Array(rowCount).fill(0);
    const peakSigned = new Array(rowCount).fill(0);
    const peakTime = new Array(rowCount).fill(NaN);
    const coherentPeakAbs = new Array(rowCount).fill(0);
    const coherentContrast = new Array(rowCount).fill(0);
    for (let i = 0; i < rowCount; i += 1) {
      if (maskedForDynamic[i]) continue;
      const row = matrix[i] ?? [];
      let bestAbs = 0;
      let bestSigned = 0;
      let bestTime = NaN;
      for (const column of postColumns) {
        const value = row[column];
        if (!Number.isFinite(value)) continue;
        const differenceMiliOD = value * 1e3 - baselinesMiliOD[i];
        if (Math.abs(differenceMiliOD) > bestAbs) {
          bestAbs = Math.abs(differenceMiliOD);
          bestSigned = differenceMiliOD;
          bestTime = timeAxis[column];
        }
      }
      peakAbs[i] = bestAbs;
      peakSigned[i] = bestSigned;
      peakTime[i] = bestTime;
      let coherentMax = -Infinity;
      let coherentMin = Infinity;
      let coherentValid = false;
      for (const column of postColumns) {
        let sum = 0;
        let neighbors = 0;
        for (let offset = -1; offset <= 1; offset += 1) {
          const neighbor = i + offset;
          if (neighbor < 0 || neighbor >= rowCount || maskedForDynamic[neighbor]) continue;
          const value = matrix[neighbor]?.[column];
          if (!Number.isFinite(value)) continue;
          sum += value * 1e3 - baselinesMiliOD[neighbor];
          neighbors += 1;
        }
        if (neighbors >= 2) {
          const coherent = sum / neighbors;
          coherentValid = true;
          coherentPeakAbs[i] = Math.max(coherentPeakAbs[i], Math.abs(coherent));
          if (coherent > coherentMax) coherentMax = coherent;
          if (coherent < coherentMin) coherentMin = coherent;
        }
      }
      if (coherentValid) coherentContrast[i] = coherentMax - coherentMin;
    }
    const dynamicThreshold = Math.max(6 * residualMedianAbs, 0.02);
    const timeSteps = postColumns.slice(1).map((column, index) => timeAxis[column] - timeAxis[postColumns[index]]).filter((step) => step > 0);
    const minTimeStep = timeSteps.length ? Math.min(...timeSteps) : 0.1;
    const detectionSpan = postColumns.length > 1 ? Math.abs(timeAxis[postColumns[postColumns.length - 1]] - timeAxis[postColumns[0]]) : 0;
    const timeTolerance = Math.max(2 * minTimeStep, 0.05 * detectionSpan, 0.02);
    const dynamicMask = coherentPeakAbs.map((value, index) => {
      if (value < dynamicThreshold || coherentContrast[index] < dynamicThreshold) return false;
      let support = 0;
      for (const offset of [-1, 1]) {
        const neighbor = index + offset;
        if (neighbor < 0 || neighbor >= rowCount || maskedForDynamic[neighbor]) continue;
        if (peakAbs[neighbor] < 0.5 * peakAbs[index]) continue;
        if (Math.sign(peakSigned[neighbor]) !== Math.sign(peakSigned[index])) continue;
        if (!Number.isFinite(peakTime[neighbor]) || Math.abs(peakTime[neighbor] - peakTime[index]) > timeTolerance) continue;
        support += 1;
      }
      return support >= 1;
    });
    const polarityGroups = [];
    const polarityAt = (index) => peakSigned[index] >= 0 ? 1 : -1;
    for (const [runStart, runEnd] of groupRanges(dynamicMask)) {
      let segmentStart = runStart;
      for (let index = runStart + 1; index <= runEnd + 1; index += 1) {
        if (index <= runEnd && polarityAt(index) === polarityAt(segmentStart)) continue;
        const segmentEnd = index - 1;
        if (segmentEnd - segmentStart + 1 >= 3) polarityGroups.push({ start: segmentStart, end: segmentEnd });
        segmentStart = index;
      }
    }
    for (const { start, end } of polarityGroups) {
      let peakIndex = start;
      for (let index = start; index <= end; index += 1) {
        if (peakAbs[index] > peakAbs[peakIndex]) peakIndex = index;
      }
      const peakSignedValue = peakSigned[peakIndex];
      const signalType = peakSignedValue >= 0 ? "positive" : "negative";
      dynamicBands.push({
        rangeNm: wavelengthRange(start, end),
        peakWavelengthNm: round(wavelengthAxis[peakIndex], 3),
        peakSignedMiliOD: round(peakSignedValue),
        baselineMiliOD: round(baselinesMiliOD[peakIndex]),
        peakTimePs: round(peakTime[peakIndex], 3),
        signalType,
        assignment: signalType === "negative" ? NEGATIVE_ASSIGNMENT : POSITIVE_ASSIGNMENT,
        atWavelengthEdge: start <= 2 || end >= rowCount - 3,
        kinetics: fitBandKinetics(timeAxis, wavelengthAxis, matrix, start, end, peakIndex)
      });
    }
    dynamicBands.sort((left, right) => Math.abs(right.peakSignedMiliOD) - Math.abs(left.peakSignedMiliOD));
    dynamicBands.splice(8);
  }
  const rawRatio = autoLimit > 0 ? fullAbsMiliOD / autoLimit : 1;
  const weakSignal = p95Abs > 0 && p95Abs < 1;
  const outlierDominated = rawRatio >= 5;
  const p95Text = p95Abs.toFixed(3);
  const baselineText = medianAbs.toFixed(3);
  const ratioText = rawRatio.toFixed(1);
  const baselineCaveat = preColumns.length === 0 ? " \u8BE5\u6587\u4EF6\u6CA1\u6709\u8D1F\u5EF6\u65F6\u6837\u672C\uFF0C\u96F6\u65F6\u523B\u524D\u57FA\u7EBF\u53EA\u80FD\u6309 0 \u5047\u5B9A\uFF08\u672A\u505A\u771F\u5B9E\u96F6\u524D\u57FA\u7EBF\u6263\u9664\uFF09\uFF0C\u4EE5\u4E0B\u53D8\u5316\u91CF\u5747\u76F8\u5BF9\u8BE5\u5047\u5B9A\u57FA\u7EBF\u3002" : "";
  const qualityAssessment = weakSignal ? outlierDominated ? `\u6574\u4F53\u4FE1\u53F7\u8F83\u5F31\uFF0895% |\u0394OD| \u2264 ${p95Text} mOD\uFF0C\u4E2D\u4F4D |\u0394OD| ${baselineText} mOD\uFF09\uFF0C\u5168\u5E45/\u81EA\u52A8\u8272\u9636 = ${ratioText} \u500D\uFF0C\u52A8\u6001\u8303\u56F4\u4E3B\u8981\u88AB\u5C11\u6570\u5F3A\u5E26\u62C9\u5927\uFF1B\u5EFA\u8BAE\u7528\u81EA\u52A8\u8272\u9636\u67E5\u770B\u5F31\u7ED3\u6784\uFF0C\u5FC5\u8981\u65F6\u901A\u8FC7\u70ED\u56FE\u8272\u9636\u7AEF\u70B9\u8F93\u5165\u67E5\u770B\u5F3A\u5E26\u3002` : `\u6574\u4F53\u4FE1\u53F7\u8F83\u5F31\uFF0895% |\u0394OD| \u2264 ${p95Text} mOD\uFF0C\u4E2D\u4F4D |\u0394OD| ${baselineText} mOD\uFF09\uFF0C\u5168\u5E45/\u81EA\u52A8\u8272\u9636 = ${ratioText} \u500D\uFF0C\u672A\u89C1\u6781\u5C11\u6570\u79BB\u7FA4\u70B9\u4E3B\u5BFC\uFF1B\u5F31\u7ED3\u6784\u9700\u8C28\u614E\u89E3\u8BFB\u3002` : outlierDominated ? `\u4FE1\u53F7\u5F3A\u5EA6\u53EF\u7528\uFF0895% |\u0394OD| \u2264 ${p95Text} mOD\uFF0C\u4E2D\u4F4D |\u0394OD| ${baselineText} mOD\uFF09\uFF0C\u4F46\u5168\u5E45/\u81EA\u52A8\u8272\u9636 = ${ratioText} \u500D\uFF0C\u52A8\u6001\u8303\u56F4\u88AB\u5C11\u6570\u5F3A\u5E26\u62C9\u5927\uFF1B\u5EFA\u8BAE\u7528\u81EA\u52A8\u8272\u9636\u67E5\u770B\u5F31\u7ED3\u6784\uFF0C\u5FC5\u8981\u65F6\u901A\u8FC7\u70ED\u56FE\u8272\u9636\u7AEF\u70B9\u8F93\u5165\u67E5\u770B\u5F3A\u5E26\u3002` : `\u4FE1\u53F7\u5F3A\u5EA6\u53EF\u7528\uFF0895% |\u0394OD| \u2264 ${p95Text} mOD\uFF0C\u4E2D\u4F4D |\u0394OD| ${baselineText} mOD\uFF09\uFF0C\u5168\u5E45/\u81EA\u52A8\u8272\u9636 = ${ratioText} \u500D\uFF0C\u672A\u89C1\u7531\u4E2A\u522B\u79BB\u7FA4\u70B9\u4E3B\u5BFC\u3002`;
  const noPostPumpLimitation = "\u65E0\u6CF5\u540E\uFF08t \u2265 0\uFF09\u91C7\u6837\uFF1A\u8BE5\u6587\u4EF6\u53EA\u6709\u8D1F\u5EF6\u65F6\u6570\u636E\uFF0C\u53EA\u80FD\u9884\u89C8\u539F\u59CB\u77E9\u9635\uFF0C\u4E0D\u80FD\u5224\u65AD\u6CF5\u6D66\u540E\u53D8\u5316\u3001\u6CE2\u6BB5\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\uFF1B\u8BF7\u8865\u5145 t \u2265 0 \u91C7\u6837\u540E\u91CD\u65B0\u5206\u6790\u3002";
  const pixelOnlyAssessment = p95Abs > 0 ? `\u68C0\u6D4B\u5230\u5C40\u90E8\u50CF\u7D20\u53D8\u5316\uFF0895% |\u0394OD| \u2264 ${p95Text} mOD\uFF0C\u4E2D\u4F4D |\u0394OD| ${baselineText} mOD\uFF09\uFF0C\u4F46\u672A\u8BC6\u522B\u51FA\u8DE8\u76F8\u90BB\u6CE2\u957F\u3001\u540C\u4E00\u65F6\u523B\u3001\u540C\u65B9\u5411\u4E14\u968F\u65F6\u95F4\u53D8\u5316\u7684\u53EF\u4FE1\u52A8\u6001\u6CE2\u6BB5\uFF1B\u56E0\u6B64\u6CA1\u6709\u53EF\u4FE1\u52A8\u6001\u4FE1\u53F7\uFF0C\u4E0D\u7ED9\u51FA\u4FE1\u53F7\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\u3002` : "\u68C0\u6D4B\u5230\u5C40\u90E8\u50CF\u7D20\u53D8\u5316\uFF08\u53D8\u5316\u96C6\u4E2D\u5728\u6781\u5C11\u6570\u50CF\u7D20\uFF09\uFF0C\u4F46\u672A\u8BC6\u522B\u51FA\u8DE8\u76F8\u90BB\u6CE2\u957F\u3001\u540C\u4E00\u65F6\u523B\u3001\u540C\u65B9\u5411\u4E14\u968F\u65F6\u95F4\u53D8\u5316\u7684\u53EF\u4FE1\u52A8\u6001\u6CE2\u6BB5\uFF1B\u56E0\u6B64\u6CA1\u6709\u53EF\u4FE1\u52A8\u6001\u4FE1\u53F7\uFF0C\u4E0D\u7ED9\u51FA\u4FE1\u53F7\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\u3002";
  const assessment = !hasPostPumpSampling ? noPostPumpLimitation : noSignal ? "\u672A\u68C0\u6D4B\u5230\u6709\u6548\u4FE1\u53F7\uFF1A\u5168\u77E9\u9635 \u0394OD \u4E3A 0 \u6216\u5728\u65F6\u95F4\u4E0A\u5B8C\u5168\u6052\u5B9A\uFF0C\u65E0\u6CD5\u8BC4\u4F30\u4FE1\u53F7\u8D28\u91CF\uFF0C\u4E5F\u4E0D\u5E94\u7ED9\u51FA\u77AC\u6001\u4FE1\u53F7\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\u3002" : dynamicBands.length === 0 ? pixelOnlyAssessment : qualityAssessment + baselineCaveat;
  return {
    signalRangeMiliOD: [round(minValue.value), round(maxValue.value)],
    medianAbsMiliOD: round(medianAbs),
    p95AbsMiliOD: round(p95Abs),
    p99AbsMiliOD: round(p99Abs),
    autoColorRangeMiliOD: [round(-autoLimit), round(autoLimit)],
    autoColorClipFraction: round(clipped / count, 4),
    fullColorRangeMiliOD: [round(-fullAbsMiliOD), round(fullAbsMiliOD)],
    extrema: {
      min: { valueMiliOD: round(minValue.value), wavelengthNm: round(minValue.wavelengthNm, 3), timePs: round(minValue.timePs, 3) },
      max: { valueMiliOD: round(maxValue.value), wavelengthNm: round(maxValue.wavelengthNm, 3), timePs: round(maxValue.timePs, 3) }
    },
    persistentPreZeroBands: persistentBands,
    dynamicBands,
    hasPreZeroBaseline: preColumns.length > 0,
    hasPostPumpSampling,
    kineticsMethod: KINETICS_METHOD,
    interpretationLimits: INTERPRETATION_LIMITS,
    signalQuality: {
      noSignal,
      pixelVariationDetected: !noSignal,
      credibleDynamicSignalDetected: dynamicBands.length > 0,
      baselineOffsetMiliOD: round(baselineOffsetMiliOD),
      residualNoiseFloorMiliOD: round(residualMedianAbs),
      noiseFloorMiliOD: round(medianAbs),
      p95AbsMiliOD: round(p95Abs),
      dynamicRangeRatio: round(rawRatio, 2),
      weakSignal,
      outlierDominated,
      assessment
    }
  };
}

// src/agentSkills/spectraflow/tas.ts
var TAS_WORKSPACE_URL = "https://www.spectraflow.cn/?module=tas";
var MAX_TAS_BYTES = 32 * 1024 * 1024;
function tasDefaultCursors(wavelengthAxis, timeAxis) {
  return {
    wavelength: wavelengthAxis.length ? wavelengthAxis[Math.floor(wavelengthAxis.length / 2)] : NaN,
    time: timeAxis.length ? timeAxis.find((value) => value > 0) ?? timeAxis[0] : NaN
  };
}
function nearestAxisValue(axis3, target) {
  const finite = axis3.filter(Number.isFinite);
  if (!finite.length) return NaN;
  if (!Number.isFinite(target)) return finite[Math.floor(finite.length / 2)];
  let best = finite[0];
  for (const value of finite) {
    if (Math.abs(value - target) < Math.abs(best - target)) best = value;
  }
  return best;
}
function tasSignalFocus(analysis, wavelengthAxis, timeAxis) {
  if (!analysis.hasPostPumpSampling) return null;
  const candidates = analysis.dynamicBands.filter((band2) => band2.kinetics?.reliable === true);
  const pool = candidates.length ? candidates : analysis.dynamicBands.slice();
  if (!pool.length) return null;
  pool.sort((left, right) => {
    const leftEdge = left.atWavelengthEdge ? 0 : 1;
    const rightEdge = right.atWavelengthEdge ? 0 : 1;
    if (leftEdge !== rightEdge) return rightEdge - leftEdge;
    const leftReliable = left.kinetics?.reliable ? 1 : 0;
    const rightReliable = right.kinetics?.reliable ? 1 : 0;
    if (leftReliable !== rightReliable) return rightReliable - leftReliable;
    return Math.abs(right.peakSignedMiliOD) - Math.abs(left.peakSignedMiliOD);
  });
  const band = pool[0];
  const bounds = [Math.min(...wavelengthAxis), Math.max(...wavelengthAxis)];
  const [bandLo, bandHi] = band.rangeNm;
  const width = Math.max(0, bandHi - bandLo);
  const pad = Math.max(2, width * 0.15);
  let lo = Math.max(bounds[0], bandLo - pad);
  let hi = Math.min(bounds[1], bandHi + pad);
  for (const persistent of analysis.persistentPreZeroBands) {
    const [pLo, pHi] = persistent.rangeNm;
    if (hi <= pLo || lo >= pHi) continue;
    if (pLo >= bandHi - 1e-9) hi = Math.min(hi, pLo - 0.01);
    else if (pHi <= bandLo + 1e-9) lo = Math.max(lo, pHi + 0.01);
  }
  const displayRangeNm = [Number(lo.toFixed(3)), Number(hi.toFixed(3))];
  const sampleWavelengthNm = nearestAxisValue(wavelengthAxis, band.peakWavelengthNm);
  const positiveTimes = timeAxis.filter((value) => Number.isFinite(value) && value >= 0);
  const fallbackTime = nearestAxisValue(positiveTimes, band.peakTimePs);
  const sampleTimePs = Number.isFinite(nearestAxisValue(timeAxis, band.peakTimePs)) && band.peakTimePs >= 0 ? nearestAxisValue(timeAxis, band.peakTimePs) : fallbackTime;
  return { band, displayRangeNm, sampleWavelengthNm, sampleTimePs };
}
function collectNotes(content) {
  return content.split(/\r?\n/).map((line) => line.trim()).filter((line) => /^(Start|End|Step|No\.\s*of\s*Points|Time Zero)\s*:/i.test(line)).slice(0, 8);
}
function prepareTasText(content, name) {
  let data;
  try {
    data = parseTASFileContent(content, name);
  } catch (error) {
    const detail = error instanceof Error ? error.message : "\u89E3\u6790\u5931\u8D25";
    throw new Error(`\u6570\u636E\u5F02\u5E38\uFF1A\u8BE5\u6587\u4EF6\u4E0D\u7B26\u5408 TAS \u4E8C\u7EF4\u6CE2\u957F-\u65F6\u95F4\u77E9\u9635\u683C\u5F0F\uFF08${detail}\uFF09`);
  }
  const warnings = [];
  const diagnostics = data.importDiagnostics ? {
    originalRows: data.importDiagnostics.originalRows,
    keptRows: data.importDiagnostics.keptRows,
    droppedRows: data.importDiagnostics.droppedRows,
    missingCells: data.importDiagnostics.missingCells,
    interpolatedCells: data.importDiagnostics.interpolatedCells
  } : null;
  if (data.importDiagnostics) {
    if (data.importDiagnostics.missingCells > 0) {
      warnings.push(`\u77E9\u9635\u6709 ${data.importDiagnostics.missingCells} \u4E2A\u7F3A\u5931\u5355\u5143\uFF0C\u5DF2\u6309\u4E3B\u7AD9\u89C4\u5219\u63D2\u8865 ${data.importDiagnostics.interpolatedCells} \u4E2A\u3002`);
    }
    if (data.importDiagnostics.droppedRows > 0) {
      warnings.push(`\u5DF2\u6309\u4E3B\u7AD9\u6E05\u6D17\u89C4\u5219\u4E22\u5F03 ${data.importDiagnostics.droppedRows} \u884C\u7A00\u758F\u6CE2\u957F\u884C\u3002`);
    }
  }
  const fallbackCursors = tasDefaultCursors(data.wavelengthAxis, data.timeAxis);
  const colorRange = buildSymmetricMatrixRange([data.matrix], 1e-6);
  const analysis = computeTasAnalysis(data.timeAxis, data.wavelengthAxis, data.matrix);
  if (!analysis.hasPreZeroBaseline) {
    warnings.push("\u672A\u63D0\u4F9B\u8D1F\u5EF6\u65F6\u6837\u672C\uFF1A\u96F6\u65F6\u523B\u524D\u57FA\u7EBF\u6309 0 \u5047\u5B9A\uFF0C\u672A\u505A\u771F\u5B9E\u96F6\u524D\u57FA\u7EBF\u6263\u9664\uFF1B\u4EE5\u4E0B\u53D8\u5316\u91CF\u5747\u76F8\u5BF9\u8BE5\u5047\u5B9A\u57FA\u7EBF\u3002");
  }
  if (!analysis.hasPostPumpSampling) {
    warnings.push("\u65E0\u6CF5\u540E\uFF08t \u2265 0\uFF09\u91C7\u6837\uFF1A\u8BE5\u6587\u4EF6\u53EA\u6709\u8D1F\u5EF6\u65F6\u6570\u636E\uFF0C\u53EA\u80FD\u9884\u89C8\uFF0C\u4E0D\u80FD\u5224\u65AD\u6CF5\u6D66\u540E\u53D8\u5316\u3001\u6CE2\u6BB5\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\uFF1B\u8BF7\u8865\u5145 t \u2265 0 \u91C7\u6837\u540E\u91CD\u65B0\u5206\u6790\u3002");
  } else if (analysis.signalQuality.noSignal) {
    warnings.push("\u5168\u77E9\u9635 \u0394OD \u4E3A 0 \u6216\u5728\u65F6\u95F4\u4E0A\u5B8C\u5168\u6052\u5B9A\uFF0C\u672A\u68C0\u51FA\u6709\u6548\u968F\u65F6\u95F4\u53D8\u5316\u7684\u4FE1\u53F7\uFF0C\u4E0D\u7ED9\u51FA\u4FE1\u53F7\u5F52\u5C5E\u6216\u8868\u89C2\u5BFF\u547D\u3002");
  }
  const focus = tasSignalFocus(analysis, data.wavelengthAxis, data.timeAxis);
  const cursors = {
    wavelength: focus ? focus.sampleWavelengthNm : fallbackCursors.wavelength,
    time: focus ? focus.sampleTimePs : fallbackCursors.time
  };
  const autoColorRange = [analysis.autoColorRangeMiliOD[0] / 1e3, analysis.autoColorRangeMiliOD[1] / 1e3];
  let signalMin = Infinity;
  let signalMax = -Infinity;
  for (const row of data.matrix) {
    for (const value of row) {
      if (!Number.isFinite(value)) continue;
      signalMin = Math.min(signalMin, value);
      signalMax = Math.max(signalMax, value);
    }
  }
  const preview = {
    kind: "tas",
    name,
    sourceFile: name,
    timeAxis: data.timeAxis.slice(),
    wavelengthAxis: data.wavelengthAxis.slice(),
    matrix: data.matrix.map((row) => row.slice()),
    initialWavelength: cursors.wavelength,
    initialTime: cursors.time,
    ...focus ? { focusRangeNm: focus.displayRangeNm } : {},
    colorRange,
    autoColorRange,
    diagnostics,
    notes: collectNotes(content)
  };
  const summary = {
    kind: "tas",
    wavelengthPoints: data.wavelengthAxis.length,
    timePoints: data.timeAxis.length,
    wavelengthRange: [Math.min(...data.wavelengthAxis), Math.max(...data.wavelengthAxis)],
    timeRange: [Math.min(...data.timeAxis), Math.max(...data.timeAxis)],
    signalRange: [signalMin * 1e3, signalMax * 1e3],
    initialWavelength: cursors.wavelength,
    initialTime: cursors.time,
    warnings
  };
  return { preview, summary, analysis };
}

// src/utils/jcampDx.ts
var NUMBER = /[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?/g;
function headerMap(content) {
  const lines = content.split(/\r\n|\n|\r/);
  const headers = {};
  let xydataIndex = -1;
  let xydataValue = "";
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!line.startsWith("##")) continue;
    const match = line.match(/^##\s*([^=]+?)\s*=\s*(.*)$/);
    if (!match) continue;
    const key = match[1].trim().toUpperCase().replace(/\s+/g, " ");
    const value = match[2].trim();
    if (key === "XYDATA" || key === "XYPOINTS") {
      xydataIndex = index;
      xydataValue = value;
      break;
    }
    headers[key] = value;
  }
  return { headers, xydataIndex, xydataValue };
}
function isJcampDxSpectrum(content) {
  const head = content.slice(0, 32 * 1024);
  const { headers, xydataIndex } = headerMap(head);
  return xydataIndex >= 0 && Boolean(headers["TITLE"] || headers["JCAMP-DX"] || headers["DATA TYPE"]);
}
function signalModeFromJcamp(headers) {
  const yUnits = (headers["YUNITS"] ?? "").toLowerCase();
  const dataType = (headers["DATA TYPE"] ?? "").toLowerCase();
  if (/absorb/.test(yUnits)) return { mode: "absorbance" };
  if (/trans|%t\b/.test(yUnits)) return { mode: "transmittance" };
  if (/base\s*10|decadic/i.test(yUnits) && /infrared|ir\b/.test(dataType)) {
    return { mode: "absorbance", note: `JCAMP-DX \u7684 ##YUNITS=${headers["YUNITS"]} \u4E3A\u5438\u5149\u5EA6\u7C7B\u4FE1\u53F7\uFF08base 10\uFF09\u3002` };
  }
  return { mode: "unknown" };
}
function parseJcampDxFtir(content) {
  const lines = content.split(/\r\n|\n|\r/);
  const { headers, xydataIndex, xydataValue } = headerMap(content);
  if (xydataIndex < 0) throw new Error("JCAMP-DX \u6587\u4EF6\u7F3A\u5C11 ##XYDATA \u6570\u636E\u8868\u3002");
  const form = xydataValue.trim();
  const xUnits = (headers["XUNITS"] ?? "").trim().toLowerCase();
  const xFactor = Number(headers["XFACTOR"]);
  const yFactor = Number(headers["YFACTOR"]);
  const xf = Number.isFinite(xFactor) && xFactor !== 0 ? xFactor : 1;
  const yf = Number.isFinite(yFactor) && yFactor !== 0 ? yFactor : 1;
  const dataLines = [];
  for (let index = xydataIndex + 1; index < lines.length; index += 1) {
    const raw = lines[index];
    if (raw.trim().startsWith("##")) break;
    const line = raw.split("$$")[0].trim();
    if (line) dataLines.push(line);
  }
  if (!dataLines.length) throw new Error("JCAMP-DX \u6587\u4EF6\u6CA1\u6709\u6570\u636E\u884C\u3002");
  const warnings = [];
  let xs = [];
  let ys = [];
  const pairForm = /XY\s*\.\.\s*XY/i.test(form) || /\(\s*XY/i.test(form);
  if (pairForm) {
    for (const line of dataLines) {
      const tokens = line.match(NUMBER) ?? [];
      for (let index = 0; index + 1 < tokens.length; index += 2) {
        const x = Number(tokens[index]);
        const y = Number(tokens[index + 1]);
        if (Number.isFinite(x) && Number.isFinite(y)) {
          xs.push(x * xf);
          ys.push(y * yf);
        }
      }
    }
  } else if (/X\s*\+/i.test(form) || form === "") {
    const anchorsEnd = [];
    const counts = [];
    for (const line of dataLines) {
      const tokens = line.match(NUMBER) ?? [];
      if (tokens.length < 2) continue;
      const anchor = Number(tokens[0]);
      const values = tokens.slice(1).map(Number).filter(Number.isFinite);
      if (!Number.isFinite(anchor) || !values.length) continue;
      anchorsEnd.push(anchor);
      counts.push(values.length);
      for (const value of values) ys.push(value * yf);
    }
    const npoints = Number(headers["NPOINTS"]);
    const firstX = Number(headers["FIRSTX"]);
    const lastX = Number(headers["LASTX"]);
    const deltaX = Number(headers["DELTAX"]);
    const uniform = Number.isFinite(npoints) && npoints >= 2 && npoints === ys.length && Number.isFinite(firstX) && Number.isFinite(lastX) && firstX !== lastX;
    if (uniform && anchorsEnd.length) {
      const step = (lastX - firstX) / (npoints - 1);
      const tolerance = Math.max(Math.abs(step) * 1.5, 1e-6);
      let cursor = 0;
      let anchorsMatch = true;
      for (let index = 0; index < anchorsEnd.length; index += 1) {
        const expected = firstX + cursor * step;
        if (Math.abs(expected - anchorsEnd[index]) > tolerance) {
          anchorsMatch = false;
          break;
        }
        cursor += counts[index];
      }
      if (anchorsMatch) {
        xs = Array.from({ length: npoints }, (_, index) => (firstX + index * step) * xf);
      }
    }
    if (!xs.length) {
      const delta = Number.isFinite(deltaX) && deltaX !== 0 ? deltaX : null;
      for (let index = 0; index < anchorsEnd.length; index += 1) {
        const count = counts[index];
        let step = delta;
        if (step === null) {
          if (index + 1 < anchorsEnd.length) step = (anchorsEnd[index + 1] - anchorsEnd[index]) / count;
          else step = 1;
        }
        for (let offset = 0; offset < count; offset += 1) xs.push((anchorsEnd[index] + offset * step) * xf);
      }
      warnings.push("JCAMP-DX \u6570\u636E\u8868\u672A\u7ED9\u51FA\u53EF\u7528\u7684 FIRSTX/LASTX/NPOINTS \u5747\u5300\u7F51\u683C\uFF0C\u6A2A\u5750\u6807\u7531\u6BCF\u884C\u951A\u70B9\u4E0E DELTAX \u91CD\u5EFA\u3002");
    }
  } else {
    throw new Error(`JCAMP-DX \u7684 ##XYDATA \u5F62\u5F0F ${form || "\u672A\u77E5"} \u6682\u4E0D\u652F\u6301\uFF1B\u8BF7\u5BFC\u51FA\u4E3A CSV/TSV \u4E24\u5217\u5149\u8C31\u540E\u91CD\u8BD5\u3002`);
  }
  if (ys.length < 20) throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A FTIR \u6570\u636E\uFF0C\u6570\u503C\u70B9\u4E0D\u8DB3\u3002");
  const { mode, note } = signalModeFromJcamp(headers);
  if (note) warnings.push(note);
  return {
    xAxis: xs,
    yAxis: ys,
    signalMode: mode,
    headers,
    form: form || "(X++(Y..Y))",
    warnings
  };
}

// src/utils/ftirParser.ts
function splitFlexible2(line) {
  const trimmed = line.trim();
  if (!trimmed) {
    return [];
  }
  if (trimmed.includes(",")) {
    return trimmed.split(",").map((cell) => cell.trim());
  }
  if (trimmed.includes("	")) {
    return trimmed.split("	").map((cell) => cell.trim());
  }
  return trimmed.split(/\s+/).map((cell) => cell.trim());
}
function inferSignalMode(headerLine, values) {
  const header = headerLine.toLowerCase();
  if (header.includes("abs") || header.includes("absorb")) {
    return "absorbance";
  }
  if (header.includes("trans") || header.includes("%t") || header.includes("percent")) {
    return "transmittance";
  }
  return "unknown";
}
function normalizeHeader(value) {
  return value.toLowerCase().replace(/[\s_()[\]{}%-]+/g, "");
}
function isWavenumberHeader(value) {
  const header = normalizeHeader(value);
  return header.includes("wavenumber") || header.includes("waveno") || header === "wn" || header.includes("cm1") || header.includes("cm-1") || header.includes("cm\u207B\xB9");
}
function isSignalHeader(value) {
  const header = normalizeHeader(value);
  return header.includes("abs") || header.includes("trans") || header.includes("intensity") || header.includes("signal");
}
function averageDuplicateX(rows2) {
  const buckets = /* @__PURE__ */ new Map();
  for (const row of rows2) {
    const key = Number(row.x.toPrecision(12));
    const bucket = buckets.get(key) ?? { sum: 0, count: 0 };
    bucket.sum += row.y;
    bucket.count += 1;
    buckets.set(key, bucket);
  }
  return [...buckets.entries()].map(([x, bucket]) => ({ x, y: bucket.sum / bucket.count }));
}
function chooseColumns(headers, width) {
  const xIndex = headers.findIndex(isWavenumberHeader);
  const yIndex = headers.findIndex((header, index) => index !== xIndex && isSignalHeader(header));
  return {
    xIndex: xIndex >= 0 ? xIndex : 0,
    yIndex: yIndex >= 0 ? yIndex : xIndex === 0 ? 1 : 0
  };
}
function parseFTIRContent(content, fileName, confirmedSignalMode) {
  if (isJcampDxSpectrum(content)) {
    const jcamp = parseJcampDxFtir(content);
    const signalMode2 = confirmedSignalMode ?? jcamp.signalMode;
    const yLabel2 = signalMode2 === "transmittance" ? "%T" : signalMode2 === "absorbance" ? "Absorbance (A)" : "Signal (unit unknown)";
    return {
      spectrumData: {
        xAxis: jcamp.xAxis,
        yAxis: jcamp.yAxis,
        xLabel: "Wavenumber (cm\u207B\xB9)",
        yLabel: yLabel2,
        fileName,
        parsedAt: /* @__PURE__ */ new Date(),
        inferredType: "ftir"
      },
      signalMode: signalMode2,
      warnings: jcamp.warnings
    };
  }
  const rawLines = content.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
  const firstCells = splitFlexible2(rawLines[0] ?? "");
  const hasHeader = firstCells.some((cell) => !Number.isFinite(Number(cell)));
  const headers = hasHeader ? firstCells : firstCells.map((_, index) => index === 0 ? "wavenumber" : "signal");
  const dataLines = hasHeader ? rawLines.slice(1) : rawLines;
  const maxWidth = Math.max(headers.length, ...dataLines.map((line) => splitFlexible2(line).length));
  const columns = chooseColumns(headers, maxWidth);
  const numericRows = averageDuplicateX(
    dataLines.map((line) => splitFlexible2(line)).filter((cells) => cells.length >= 2).map((cells) => ({ x: Number(cells[columns.xIndex]), y: Number(cells[columns.yIndex]) })).filter((row) => Number.isFinite(row.x) && Number.isFinite(row.y))
  );
  if (numericRows.length < 20) {
    throw new Error("\u65E0\u6CD5\u8BC6\u522B\u4E3A FTIR \u6570\u636E\uFF0C\u6570\u503C\u70B9\u4E0D\u8DB3\u3002");
  }
  const descendingPairs = numericRows.filter((row, index) => index > 0 && row.x < numericRows[index - 1].x).length;
  const ascendingPairs = numericRows.filter((row, index) => index > 0 && row.x > numericRows[index - 1].x).length;
  const sortedRows = [...numericRows].sort((left, right) => descendingPairs > ascendingPairs ? right.x - left.x : left.x - right.x);
  const xAxis = sortedRows.map((item) => item.x);
  const yAxis = sortedRows.map((item) => item.y);
  const signalMode = confirmedSignalMode ?? inferSignalMode(headers.join(","), yAxis);
  const invalidTransmission = signalMode === "transmittance" && yAxis.some((value) => value < 0 || value > 100);
  if (invalidTransmission) {
    throw new Error("\u900F\u8FC7\u7387\u6570\u636E\u5305\u542B\u5C0F\u4E8E 0 \u6216\u5927\u4E8E 100 \u7684\u503C\uFF0C\u8BF7\u786E\u8BA4\u5355\u4F4D\u662F %T \u8FD8\u662F 0\u20131\u3002");
  }
  const yLabel = signalMode === "transmittance" ? "%T" : signalMode === "absorbance" ? "Absorbance (A)" : "Signal (unit unknown)";
  return {
    spectrumData: {
      xAxis,
      yAxis,
      xLabel: "Wavenumber (cm\u207B\xB9)",
      yLabel,
      fileName,
      parsedAt: /* @__PURE__ */ new Date(),
      inferredType: "ftir"
    },
    signalMode
  };
}

// src/utils/spaParser.ts
function parseSPA(buffer, fileName) {
  const view = new DataView(buffer);
  const fail3 = (reason) => {
    throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 SPA\uFF1A${reason}`);
  };
  if (view.byteLength < 304 || new TextDecoder().decode(buffer.slice(0, 18)) !== "Spectral Data File") {
    fail3("\u6587\u4EF6\u6807\u8BC6\u65E0\u6548\u6216\u6587\u4EF6\u4E0D\u5B8C\u6574\u3002");
  }
  const count = view.getUint16(294, true);
  const tableEnd = 304 + count * 16;
  if (!count || tableEnd > view.byteLength) fail3("\u6570\u636E\u76EE\u5F55\u4E0D\u5B8C\u6574\u3002");
  const blocks = /* @__PURE__ */ new Map();
  for (let i = 0; i < count; i++) {
    const record = 304 + i * 16;
    const key = view.getUint8(record);
    if (key !== 2 && key !== 3) continue;
    const offset = view.getUint32(record + 2, true);
    const length = view.getUint32(record + 6, true);
    if (offset < tableEnd || !length || offset + length > view.byteLength) fail3("\u5149\u8C31\u6570\u636E\u5757\u8D8A\u754C\u6216\u4E0D\u5B8C\u6574\u3002");
    if (blocks.has(key)) fail3("\u5305\u542B\u591A\u4E2A\u4E3B\u5149\u8C31\uFF0C\u6682\u4E0D\u652F\u6301\u6B64\u5E03\u5C40\u3002");
    blocks.set(key, { offset, length });
  }
  const header = blocks.get(2);
  const payload = blocks.get(3);
  if (!header || !payload || header.length < 24) fail3("\u7F3A\u5C11\u4E3B\u5149\u8C31\u6216\u5149\u8C31\u5934\u3002");
  const h = header;
  const p = payload;
  const n = view.getUint32(h.offset + 4, true);
  if (n < 20 || p.length !== n * 4) fail3("\u5149\u8C31\u70B9\u6570\u4E0E\u6570\u636E\u5757\u957F\u5EA6\u4E0D\u4E00\u81F4\u3002");
  if (view.getUint8(h.offset + 8) !== 1) fail3("\u5F53\u524D FTIR \u6A21\u5757\u4EC5\u652F\u6301\u6CE2\u6570\u8F74\uFF08cm\u207B\xB9\uFF09\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u52A0\u8F7D\u4E86\u5E72\u6D89\u56FE\u6216\u5176\u4ED6\u5B9E\u9A8C\u6570\u636E\u3002");
  const unit = view.getUint8(h.offset + 12);
  if (unit !== 16 && unit !== 17) fail3("\u5F53\u524D\u4EC5\u652F\u6301\u5438\u5149\u5EA6\u6216\u767E\u5206\u6BD4\u900F\u8FC7\u7387\u5149\u8C31\uFF0C\u8BF7\u5148\u5728\u4EEA\u5668\u8F6F\u4EF6\u4E2D\u8F6C\u6362\u3002");
  const signalMode = unit === 16 ? "transmittance" : "absorbance";
  const first = view.getFloat32(h.offset + 16, true);
  const last = view.getFloat32(h.offset + 20, true);
  if (!Number.isFinite(first) || !Number.isFinite(last) || first <= 0 || last <= 0 || first === last) fail3("\u6CE2\u6570\u8303\u56F4\u65E0\u6548\u3002");
  const xAxis = [];
  const yAxis = [];
  for (let i = 0; i < n; i++) {
    const j = first > last ? n - 1 - i : i;
    const y = view.getFloat32(p.offset + j * 4, true);
    if (!Number.isFinite(y)) fail3("\u5149\u8C31\u5305\u542B\u65E0\u6548\u4FE1\u53F7\u503C\u3002");
    xAxis.push(first + (last - first) * j / (n - 1));
    yAxis.push(y);
  }
  return { signalMode, spectrumData: { xAxis, yAxis, xLabel: "Wavenumber (cm\u207B\xB9)", yLabel: signalMode === "transmittance" ? "%T" : "Absorbance (A)", fileName, parsedAt: /* @__PURE__ */ new Date(), inferredType: "ftir" } };
}

// src/utils/ftirFunctionalGroups.ts
var FTIR_FUNCTIONAL_GROUPS = [
  { label: "O-H / N-H", range: [3200, 3600], description: "\u7F9F\u57FA\u6216\u80FA\u57FA\u4F38\u7F29\u632F\u52A8\u5E38\u89C1\u533A\u95F4" },
  { label: "C-H Stretch", range: [2800, 3100], description: "\u8102\u80AA\u65CF\u6216\u82B3\u9999\u65CF C-H \u4F38\u7F29\u632F\u52A8" },
  { label: "C=O", range: [1650, 1800], description: "\u7FB0\u57FA\u4F38\u7F29\u632F\u52A8\u5E38\u89C1\u533A\u95F4" },
  { label: "C=C / Amide", range: [1500, 1680], description: "\u70EF\u70C3\u3001\u82B3\u73AF\u9AA8\u67B6\u6216\u9170\u80FA\u76F8\u5173\u533A\u6BB5" },
  { label: "C-O / C-N", range: [1e3, 1300], description: "\u919A\u3001\u9187\u3001\u916F\u6216\u80FA\u7684 C-O / C-N \u4F38\u7F29\u632F\u52A8" },
  { label: "Fingerprint", range: [600, 1500], description: "\u6307\u7EB9\u533A\uFF0C\u9002\u5408\u89C2\u5BDF\u7279\u5F81\u5438\u6536\u5CF0\u7EC4\u5408" }
];
function getFTIRAnnotationsInRange(xRange) {
  if (!xRange) {
    return FTIR_FUNCTIONAL_GROUPS;
  }
  const min = Math.min(...xRange);
  const max = Math.max(...xRange);
  return FTIR_FUNCTIONAL_GROUPS.filter(
    (item) => item.range[1] >= min && item.range[0] <= max
  );
}

// src/utils/ftirProcessing.ts
function clampWindow2(size) {
  const safe = Math.max(1, Math.floor(size || 1));
  return safe % 2 === 0 ? safe + 1 : safe;
}
function movingAverage2(values, windowSize) {
  const radius = Math.floor(windowSize / 2);
  const prefix = new Array(values.length + 1).fill(0);
  for (let index = 0; index < values.length; index += 1) {
    prefix[index + 1] = prefix[index] + values[index];
  }
  return values.map((_, index) => {
    const start = Math.max(0, index - radius);
    const end = Math.min(values.length - 1, index + radius);
    return (prefix[end + 1] - prefix[start]) / Math.max(end - start + 1, 1);
  });
}
function movingMinimum2(values, windowSize) {
  const radius = Math.floor(windowSize / 2);
  return values.map((_, index) => {
    let best = Number.POSITIVE_INFINITY;
    for (let cursor = Math.max(0, index - radius); cursor <= Math.min(values.length - 1, index + radius); cursor += 1) {
      best = Math.min(best, values[cursor]);
    }
    return best;
  });
}
function cropSeries(x, y, xRange) {
  if (!xRange) {
    return { x, y };
  }
  const min = Math.min(...xRange);
  const max = Math.max(...xRange);
  const indices = x.map((value, index) => ({ value, index })).filter((item) => item.value >= min && item.value <= max).map((item) => item.index);
  return {
    x: indices.map((index) => x[index]),
    y: indices.map((index) => y[index])
  };
}
function cropValues(values, x, xRange) {
  if (!xRange) return values;
  const min = Math.min(...xRange);
  const max = Math.max(...xRange);
  return values.filter((_, index) => x[index] >= min && x[index] <= max);
}
function toAbsorbance(values, signalMode) {
  if (signalMode !== "transmittance") {
    return values;
  }
  const maxValue = Math.max(...values);
  const scale = maxValue <= 1.000001 ? 1 : 100;
  return values.map((value) => {
    const normalized = value > 0 && Number.isFinite(value) ? value / scale : Number.NaN;
    if (!Number.isFinite(normalized)) return Number.NaN;
    return -Math.log10(normalized);
  });
}
function toTransmittance(values, signalMode) {
  if (signalMode !== "absorbance") {
    return values;
  }
  return values.map((value) => Math.max(0, Math.min(100, 10 ** -value * 100)));
}
function convertSignal(values, signalMode, displayMode) {
  if (displayMode === "absorbance") {
    return toAbsorbance(values, signalMode);
  }
  return toTransmittance(values, signalMode);
}
function estimateBaseline2(values) {
  const coarseWindow = clampWindow2(Math.max(11, Math.floor(values.length * 0.08)));
  const smoothWindow = clampWindow2(Math.max(5, Math.floor(coarseWindow / 2)));
  let baseline2 = movingMinimum2(values, coarseWindow);
  for (let index = 0; index < 3; index += 1) {
    baseline2 = movingAverage2(movingMinimum2(baseline2, coarseWindow), smoothWindow);
  }
  return baseline2.map((value, index) => Math.min(value, values[index]));
}
function subtractBaseline(values, baseline2) {
  return values.map((value, index) => value - baseline2[index]);
}
function derivative(x, y, order) {
  if (order === 0) {
    return y;
  }
  const first = y.map((value, index) => {
    const left = Math.max(0, index - 1);
    const right = Math.min(y.length - 1, index + 1);
    const deltaX = x[right] - x[left] || 1;
    return (y[right] - y[left]) / deltaX;
  });
  if (order === 1) {
    return first;
  }
  return first.map((value, index) => {
    const left = Math.max(0, index - 1);
    const right = Math.min(first.length - 1, index + 1);
    const deltaX = x[right] - x[left] || 1;
    return (first[right] - first[left]) / deltaX;
  });
}
function normalize(values, mode) {
  if (mode === "none") {
    return values;
  }
  const denominator = Math.max(...values.map((value) => Math.abs(value)), 1e-9);
  return values.map((value) => value / denominator);
}
function trapz(x, y) {
  let area2 = 0;
  for (let index = 1; index < x.length; index += 1) {
    area2 += (x[index] - x[index - 1]) * (y[index] + y[index - 1]) * 0.5;
  }
  return area2;
}
function localMin(values, start, end) {
  let best = Number.POSITIVE_INFINITY;
  for (let index = start; index <= end; index += 1) {
    best = Math.min(best, values[index]);
  }
  return Number.isFinite(best) ? best : 0;
}
function detectFTIRPeaks(x, y, displayMode) {
  if (x.length < 5) {
    return [];
  }
  const workingY = displayMode === "transmittance" ? y.map((value) => -value) : y;
  const finiteValues2 = workingY.filter(Number.isFinite);
  if (finiteValues2.length < 5) return [];
  const minValue = Math.min(...finiteValues2);
  const maxValue = Math.max(...finiteValues2);
  const amplitudeScale = Math.max(maxValue - minValue, 1e-6);
  const minProminence = amplitudeScale * 0.03;
  const minDistance = Math.max((Math.max(...x) - Math.min(...x)) / 90, 6);
  const prominenceWindow = Math.max(4, Math.floor(workingY.length * 0.02));
  const raw = [];
  for (let index = 1; index < workingY.length - 1; index += 1) {
    if (!(workingY[index] >= workingY[index - 1] && workingY[index] > workingY[index + 1])) {
      continue;
    }
    const leftMin = localMin(workingY, Math.max(0, index - prominenceWindow), Math.max(0, index - 1));
    const rightMin = localMin(workingY, Math.min(workingY.length - 1, index + 1), Math.min(workingY.length - 1, index + prominenceWindow));
    const prominence = workingY[index] - Math.max(leftMin, rightMin);
    if (prominence < minProminence) {
      continue;
    }
    raw.push({ index, prominence });
  }
  if (!raw.length) return [];
  const selected = raw;
  return selected.sort((left, right) => right.prominence - left.prominence).reduce((result, item) => {
    if (result.some((entry) => Math.abs(x[entry.index] - x[item.index]) < minDistance)) {
      return result;
    }
    result.push(item);
    return result;
  }, []).slice(0, 24).sort((left, right) => x[left.index] - x[right.index]).map((item) => {
    const position = x[item.index];
    const hint = getFTIRAnnotationsInRange([position, position])[0];
    return {
      position,
      intensity: y[item.index],
      prominence: item.prominence,
      functionalGroupHint: hint ? `${hint.label}: ${hint.description}` : void 0,
      index: item.index
    };
  });
}
function buildIntegralRegions(x, y, regions) {
  return regions.map((region) => {
    const min = Math.min(...region.range);
    const max = Math.max(...region.range);
    const indices = x.map((value, index) => ({ value, index })).filter((item) => item.value >= min && item.value <= max).map((item) => item.index);
    const slicedX = indices.map((index) => x[index]);
    const slicedY = indices.map((index) => y[index]);
    return {
      id: region.id,
      range: [min, max],
      area: slicedX.length >= 2 ? trapz(slicedX, slicedY) : 0
    };
  });
}
function getDefaultFTIRSettings(displayMode = "absorbance") {
  return {
    xRange: null,
    displayMode,
    baselineCorrection: false,
    smoothingWindow: 1,
    derivativeOrder: 0,
    normalization: "none",
    // 用户要求：数据加载后默认标出主要吸收峰。
    peakDetectionEnabled: true,
    differenceEnabled: false,
    annotationsEnabled: true,
    integralRegions: []
  };
}
function analyzeFTIRSpectrum(xAxis, yAxis, signalMode, settings) {
  const originalDisplayFull = convertSignal(yAxis, signalMode, settings.displayMode);
  const baselineFull = settings.baselineCorrection ? estimateBaseline2(originalDisplayFull) : null;
  const baselineCorrected = baselineFull ? subtractBaseline(originalDisplayFull, baselineFull) : originalDisplayFull;
  const smoothed = settings.smoothingWindow > 1 ? movingAverage2(baselineCorrected, clampWindow2(settings.smoothingWindow)) : baselineCorrected;
  const differentiated = derivative(xAxis, smoothed, settings.derivativeOrder);
  const normalizedFull = normalize(differentiated, settings.normalization);
  const cropped = cropSeries(xAxis, yAxis, settings.xRange);
  const x = cropped.x;
  const originalDisplayY = cropValues(originalDisplayFull, xAxis, settings.xRange);
  const baseline2 = baselineFull ? cropValues(baselineFull, xAxis, settings.xRange) : null;
  const normalized = cropValues(normalizedFull, xAxis, settings.xRange);
  const peaks = settings.peakDetectionEnabled ? detectFTIRPeaks(x, normalized, settings.displayMode) : [];
  const integrals = buildIntegralRegions(x, normalized, settings.integralRegions);
  const differenceY = settings.differenceEnabled ? normalized.map((value, index) => value - originalDisplayY[index]) : null;
  const yLabelParts = [
    settings.displayMode === "absorbance" ? "Absorbance" : "Transmittance",
    settings.baselineCorrection ? "baseline corrected" : null,
    settings.smoothingWindow > 1 ? `smoothed(${clampWindow2(settings.smoothingWindow)})` : null,
    settings.derivativeOrder === 1 ? "1st derivative" : settings.derivativeOrder === 2 ? "2nd derivative" : null,
    settings.normalization === "max" ? "normalized" : null
  ].filter(Boolean);
  return {
    x,
    y: normalized,
    rawY: cropped.y,
    originalDisplayY,
    baseline: baseline2,
    differenceY,
    yLabel: yLabelParts.join(" | "),
    signalMode,
    displayMode: settings.displayMode,
    peaks,
    integrals,
    annotations: settings.annotationsEnabled ? getFTIRAnnotationsInRange(settings.xRange) : []
  };
}

// src/agentSkills/spectraflow/ftir.ts
var FTIR_WORKSPACE_URL = "https://www.spectraflow.cn/?module=ftir";
var MAX_FTIR_FILES = 64;
var MAX_FTIR_BYTES = 32 * 1024 * 1024;
var SPA_MAGIC = "Spectral Data File";
function isSPABytes(bytes) {
  return bytes.byteLength >= SPA_MAGIC.length && new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(0, SPA_MAGIC.length)) === SPA_MAGIC;
}
function parseFtirInput(input) {
  if (input.bytes.byteLength > MAX_FTIR_BYTES) throw new Error("\u6587\u4EF6\u8D85\u8FC732MB\u3002");
  const spa = /\.spa$/i.test(input.name) || isSPABytes(input.bytes);
  if (spa) {
    const arrayBuffer = input.bytes.buffer.slice(input.bytes.byteOffset, input.bytes.byteOffset + input.bytes.byteLength);
    const parsed3 = parseSPA(arrayBuffer, input.name);
    return { ...parsed3, format: "spa", warnings: [] };
  }
  const text2 = new TextDecoder("utf-8").decode(input.bytes);
  const parsed2 = parseFTIRContent(text2, input.name);
  return { ...parsed2, format: "text", warnings: parsed2.warnings ?? [] };
}
function validateInitialRange(range, bounds) {
  if (!range) return null;
  const [low, high] = range;
  if (!Number.isFinite(low) || !Number.isFinite(high) || low >= high) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08cm\u207B\xB9\uFF09\u3002");
  }
  const epsilon = Math.max(1e-9, Math.abs(bounds[1] - bounds[0]) * 1e-9);
  if (low < bounds[0] - epsilon || high > bounds[1] + epsilon) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08cm\u207B\xB9\uFF09\u3002");
  }
  return [low, high];
}
function summarizeFtirSpectrum(spectrum) {
  const analysis = analyzeFTIRSpectrum(spectrum.x, spectrum.y, spectrum.signalMode, { ...spectrum.settings, xRange: null });
  return {
    id: spectrum.id,
    name: spectrum.name,
    sourceFile: spectrum.sourceFile,
    format: spectrum.format,
    points: spectrum.x.length,
    range: [
      Math.min(spectrum.x[0], spectrum.x[spectrum.x.length - 1]),
      Math.max(spectrum.x[0], spectrum.x[spectrum.x.length - 1])
    ],
    signalMode: spectrum.signalMode,
    yLabel: spectrum.yLabel,
    displayMode: spectrum.settings.displayMode,
    processedLabel: analysis.yLabel,
    settings: { ...spectrum.settings },
    peakCount: analysis.peaks.length,
    peakPositions: analysis.peaks.map((peak) => peak.position),
    peaks: analysis.peaks.map((peak) => ({
      position: peak.position,
      intensity: peak.intensity,
      prominence: peak.prominence,
      ...peak.functionalGroupHint ? { functionalGroupHint: peak.functionalGroupHint } : {}
    }))
  };
}
function prepareFtirPreviews(inputs, options = {}) {
  if (inputs.length < 1) throw new Error("FTIR \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u3002");
  if (inputs.length > MAX_FTIR_FILES) throw new Error(`FTIR \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_FTIR_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${inputs.length} \u4E2A\uFF09\u3002`);
  const spectra = [];
  const failures = [];
  const parseNotes = [];
  for (const input of inputs) {
    try {
      const parsed2 = parseFtirInput(input);
      parseNotes.push(...(parsed2.warnings ?? []).map((note) => `${input.name}\uFF1A${note}`));
      const signalMode = parsed2.signalMode;
      spectra.push({
        id: `ftir-${spectra.length + 1}`,
        name: parsed2.spectrumData.fileName,
        sourceFile: input.name,
        format: parsed2.format,
        signalMode,
        yLabel: parsed2.spectrumData.yLabel,
        x: parsed2.spectrumData.xAxis,
        y: parsed2.spectrumData.yAxis,
        settings: getDefaultFTIRSettings(signalMode === "transmittance" ? "transmittance" : "absorbance")
      });
    } catch (error) {
      failures.push({ name: input.name, reason: error instanceof Error ? error.message : String(error) });
    }
  }
  if (!spectra.length) {
    throw new Error(failures.map((failure) => `${failure.name}\uFF1A${failure.reason}`).join("\uFF1B") || "\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684 FTIR \u6570\u636E\u3002");
  }
  const fullRange = [
    Math.min(...spectra.map((spectrum) => Math.min(spectrum.x[0], spectrum.x[spectrum.x.length - 1]))),
    Math.max(...spectra.map((spectrum) => Math.max(spectrum.x[0], spectrum.x[spectrum.x.length - 1])))
  ];
  const initialRange = validateInitialRange(options.range ?? null, fullRange);
  const notes = [...parseNotes, ...failures.map((failure) => `${failure.name}\uFF1A${failure.reason}`)];
  const preview = {
    kind: "ftir",
    technique: "ftir",
    spectra,
    initialRange,
    notes
  };
  const summaries = spectra.map(summarizeFtirSpectrum);
  const summary = {
    kind: "ftir",
    technique: "ftir",
    workspaceUrl: FTIR_WORKSPACE_URL,
    spectrumCount: spectra.length,
    xAxisUnit: "cm-1",
    xAxisLabel: "Wavenumber (cm\u207B\xB9)",
    fullRange,
    initialRange,
    activeName: spectra[0].name,
    settings: { ...spectra[0].settings },
    spectra: summaries,
    warnings: [...notes]
  };
  return { preview, summary, failures };
}

// src/modules/pl/types.ts
var PL_LIMITS = { bytes: 32 * 1024 * 1024, points: 1e5, samples: 32 };

// src/utils/instrumentBinary.ts
var InstrumentBinary2 = class {
  view;
  bytes;
  format;
  constructor(buffer, format) {
    this.format = format;
    this.view = new DataView(buffer);
    this.bytes = new Uint8Array(buffer);
    if (buffer.byteLength > 32 * 1024 * 1024) this.fail("\u6587\u4EF6\u8D85\u8FC7 32MB");
  }
  fail(message) {
    throw new Error(`${this.format}\uFF1A${message}\u3002\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u3001\u7248\u672C\u662F\u5426\u53D7\u652F\u6301\u53CA\u5F53\u524D\u6A21\u5757\u662F\u5426\u5339\u914D\u3002`);
  }
  span(offset, size, end = this.bytes.length) {
    if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(size) || offset < 0 || size < 0 || offset + size > end || end > this.bytes.length) this.fail("\u8BB0\u5F55\u6216\u6570\u636E\u6307\u9488\u8D8A\u754C");
  }
  u16(offset) {
    this.span(offset, 2);
    return this.view.getUint16(offset, true);
  }
  u32(offset) {
    this.span(offset, 4);
    return this.view.getUint32(offset, true);
  }
  f32(offset) {
    this.span(offset, 4);
    return this.view.getFloat32(offset, true);
  }
  f64(offset) {
    this.span(offset, 8);
    return this.view.getFloat64(offset, true);
  }
  text(offset, size) {
    this.span(offset, size);
    return new TextDecoder("windows-1252").decode(this.bytes.subarray(offset, offset + size)).replace(/\0.*$/s, "").trim();
  }
};
function instrumentSignature2(buffer) {
  const bytes = new Uint8Array(buffer);
  const ascii = new TextDecoder().decode(bytes.subarray(0, 18));
  if (ascii.startsWith("IIHIDTAG")) return "fds";
  if (bytes[0] === 17 && ascii.slice(1) === "Varian UV-VIS-NIR") return "dsw";
  return null;
}

// src/modules/pl/hitachiFds.ts
function inspectHitachiFds(buffer, fileName) {
  const b = new InstrumentBinary2(buffer, "Hitachi FDS");
  if (instrumentSignature2(buffer) !== "fds") b.fail("\u4E0D\u662F\u53EF\u8BC6\u522B\u7684 FL Solutions FDS \u6587\u4EF6");
  b.span(0, 16);
  const directorySpans = [];
  const directory = (offset) => {
    if (offset < 16) b.fail("\u76EE\u5F55\u6307\u9488\u65E0\u6548");
    const count = b.u16(offset);
    if (!count || count > 1024) b.fail("\u76EE\u5F55\u9879\u6570\u91CF\u65E0\u6548");
    const size = 2 + count * 12;
    b.span(offset, size);
    if (directorySpans.some(([lo, hi]) => offset < hi && offset + size > lo)) b.fail("\u76EE\u5F55\u91CD\u590D\u6216\u91CD\u53E0");
    directorySpans.push([offset, offset + size]);
    const entries = /* @__PURE__ */ new Map();
    for (let i = 0; i < count; i++) {
      const p2 = offset + 2 + i * 12, tag = b.u16(p2);
      if (entries.has(tag)) b.fail("\u76EE\u5F55\u6807\u7B7E\u91CD\u590D");
      entries.set(tag, { type: b.u16(p2 + 2), count: b.u32(p2 + 4), field: p2 + 8, value: b.u32(p2 + 8) });
    }
    return entries;
  };
  const required2 = (entries, tag, type, count) => {
    const e = entries.get(tag);
    if (!e || e.type !== type || !e.count || count !== void 0 && e.count !== count) return b.fail(`\u5FC5\u8981\u6807\u7B7E 0x${tag.toString(16)} \u7F3A\u5931\u6216\u7C7B\u578B\u4E0D\u652F\u6301`);
    return e;
  };
  const pointedSpans = [];
  const pointer = (e, elementSize) => {
    const size = e.count * elementSize;
    if (size <= 4) return e.field;
    if (e.value < 16) b.fail("\u6570\u636E\u6307\u9488\u65E0\u6548");
    b.span(e.value, size);
    pointedSpans.push([e.value, e.value + size]);
    return e.value;
  };
  const string = (entries, tag, optional = false) => {
    if (optional && !entries.has(tag)) return "";
    const e = required2(entries, tag, 1);
    if (e.count > 2e3) b.fail("\u5143\u4FE1\u606F\u5B57\u7B26\u4E32\u8FC7\u957F");
    const p2 = pointer(e, 1);
    if (b.bytes[p2 + e.count - 1] !== 0) b.fail("\u5143\u4FE1\u606F\u5B57\u7B26\u4E32\u672A\u7ED3\u675F");
    return b.text(p2, e.count);
  };
  const double = (entries, tag) => {
    const value = b.f64(pointer(required2(entries, tag, 8, 1), 8));
    if (!Number.isFinite(value)) b.fail("\u626B\u63CF\u8BBE\u7F6E\u4E0D\u662F\u6709\u9650\u6570\u5B57");
    return value;
  };
  const rootOffset = b.u32(12), root = directory(rootOffset);
  if (directorySpans[0][1] !== b.bytes.length) b.fail("\u6839\u76EE\u5F55\u957F\u5EA6\u4E0D\u5339\u914D");
  if (string(root, 1) !== "FL Wavelength Scan" || string(root, 2) !== "Raw Data" || string(root, 3) !== "FL Solutions" || string(root, 4) !== "2.1") b.fail("\u4EC5\u652F\u6301 FL Solutions 2.1 \u539F\u59CB\u6CE2\u957F\u626B\u63CF");
  const list = required2(root, 5, 6);
  if (list.count > PL_LIMITS.samples) b.fail("\u5355\u6587\u4EF6\u626B\u63CF\u6570\u8D85\u8FC7 32");
  const p = pointer(list, 4);
  const scans = Array.from({ length: list.count }, (_, i) => directory(b.u32(p + i * 4)));
  let total = 0;
  const signalSpans = [];
  const tables = scans.map((scan, index) => {
    if (string(scan, 206) !== "nm") b.fail("\u626B\u63CF\u6A2A\u8F74\u4E0D\u662F nm \u6CE2\u957F");
    const count = required2(scan, 249, 6, 1).value;
    if (count < 3 || count > PL_LIMITS.points || (total += count) > PL_LIMITS.points) b.fail("\u6587\u4EF6\u70B9\u6570\u8D85\u8FC7 100000 \u6216\u4E0D\u8DB3 3 \u70B9");
    const signal = required2(scan, 213, 8, count), signalOffset = pointer(signal, 8);
    const signalEnd = signalOffset + count * 8;
    if (signalSpans.some(([a, z]) => signalOffset < z && signalEnd > a)) b.fail("\u4E0D\u540C\u626B\u63CF\u7684\u6570\u636E\u91CD\u53E0");
    signalSpans.push([signalOffset, signalEnd]);
    const start = double(scan, 214), step = double(scan, 209);
    if (start <= 0 || step <= 0 || Math.abs(step - double(scan, 250)) > 1e-9) b.fail("\u6CE2\u957F\u6B65\u957F\u65E0\u6548\u6216\u4E0D\u4E00\u81F4");
    const stop = start + (count - 1) * step;
    const matches = (lo, hi) => Math.abs(start - lo) < 1e-7 && Math.abs(stop - hi) < 1e-7;
    const emRange = [double(scan, 236), double(scan, 237)];
    const exRange = [double(scan, 234), double(scan, 235)];
    const allowedKinds = ["emission", "excitation"].filter((kind) => matches(...kind === "emission" ? emRange : exRange));
    if (allowedKinds.length !== 1) b.fail("\u626B\u63CF\u8303\u56F4\u4E0E EX/EM \u8BBE\u7F6E\u65E0\u6CD5\u552F\u4E00\u5BF9\u5E94");
    const fixedByKind = { emission: double(scan, 238), excitation: double(scan, 239) };
    if (Object.values(fixedByKind).some((v) => v <= 0)) b.fail("\u56FA\u5B9A\u6CE2\u957F\u8BBE\u7F6E\u65E0\u6548");
    const title = string(scan, 101) || "\u626B\u63CF";
    const model = string(scan, 106), time = string(scan, 104, true);
    return {
      name: `${fileName.slice(0, 120)} \xB7 ${title.slice(0, 55)} [${index + 1}]`,
      headers: ["Wavelength (nm)", "Signal"],
      rows: Array.from({ length: count }, (_, j) => [String(Number((start + j * step).toPrecision(15))), String(b.f64(signalOffset + j * 8))]),
      native: { fixedByKind, allowedKinds, description: [
        `\u539F\u751F Hitachi FDS / FL Solutions 2.1\uFF1B\u6587\u4EF6 ${fileName}\uFF1B\u626B\u63CF ${index + 1}/${list.count}\uFF1B\u539F\u6807\u7B7E ${title}\u3002`,
        `\u4EEA\u5668\u8BB0\u5F55 ${model || "\u672A\u6CE8\u660E"}${time ? `\uFF1B\u91C7\u96C6\u65F6\u95F4 ${time}` : ""}\u3002`,
        `EX \u8BBE\u7F6E ${exRange.join("\u2013")} nm\uFF1BEM \u8BBE\u7F6E ${emRange.join("\u2013")} nm\uFF1B\u56FA\u5B9A EX ${fixedByKind.emission} nm / EM ${fixedByKind.excitation} nm\u3002`,
        "\u5F3A\u5EA6\u6765\u81EA\u539F\u751F float64 \u6570\u636E\uFF0C\u4FDD\u7559\u539F\u751F\u7CBE\u5EA6\u3002"
      ] }
    };
  });
  if (pointedSpans.some(([lo, hi]) => directorySpans.some(([a, z]) => lo < z && hi > a))) b.fail("\u6570\u636E\u4E0E\u76EE\u5F55\u91CD\u53E0");
  return tables;
}

// src/modules/pl/parser.ts
var numeric2 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
var nm = /\bnm\b|纳米/i;
var um = /[μµ]m|\bum\b|微米/i;
var wrongAxis = /\btime\b|时间|\b[unpmµμ]?s\b|\bwavenumber\b|raman|(?:cm\s*[−⁻^-]?\s*[1¹]|1\s*\/\s*cm)|波数|位移|2\s*theta|2\s*θ|binding energy|chemical shift|ppm/i;
var wrongSignal = /\babsorbance\b|\btransmittance\b|吸光度|透射率/i;
var wavelengthHeader = /wavelength|波长|\blambda\b|λ/i;
var signalHeader = /\b(?:signal|intensity|fluorescence|luminescence|counts|cps|emission|excitation)\b|强度|荧光|发光|计数|发射谱|激发谱|\ba\.?\s*u\.?\b/i;
var auxiliaryHeader = /\b(?:index|point|time|error|uncertainty|std|stdev|standard deviation)\b|序号|时间|误差/i;
function inspectPL(text2, name) {
  if (new TextEncoder().encode(text2).length > PL_LIMITS.bytes) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32MB\u3002");
  const lines = text2.replace(/^\uFEFF/, "").split(/\r?\n|\r/).filter((l) => l.trim() && !/^\s*(#|!|\/\/)/.test(l));
  if (!lines.length) throw new Error("\u6587\u4EF6\u6CA1\u6709\u6570\u636E\u3002");
  const firstData = lines.findIndex((line) => numeric2.test(line.trim().split(/[\t,;\s]+/)[0].replace(/^"|"$/g, "")));
  if (firstData < 0) throw new Error("\u6587\u4EF6\u6CA1\u6709\u53EF\u8BC6\u522B\u7684\u5149\u8C31\u6570\u636E\u3002");
  const dataLine = lines[firstData];
  const delimiter = dataLine.includes("	") ? "	" : dataLine.includes(",") ? "," : dataLine.includes(";") ? ";" : null;
  const split = (line) => {
    if (!delimiter) {
      const cells = line.trim().split(/\s+/);
      const grouped = [];
      for (const cell2 of cells) {
        if (grouped.length && (/^[([]/.test(cell2) || /^(?:wavelength|波长)$/i.test(cell2) && /^(?:emission|excitation)$/i.test(grouped[grouped.length - 1]))) {
          grouped[grouped.length - 1] += " " + cell2;
        } else {
          grouped.push(cell2);
        }
      }
      return grouped;
    }
    const result = [];
    let cell = "", quoted = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"') {
        if (quoted && line[i + 1] === '"') {
          cell += '"';
          i++;
        } else quoted = !quoted;
      } else if (c === delimiter && !quoted) {
        result.push(cell.trim());
        cell = "";
      } else cell += c;
    }
    if (quoted) throw new Error("\u6587\u4EF6\u542B\u672A\u95ED\u5408\u5F15\u53F7\u3002");
    result.push(cell.trim());
    return result;
  };
  const columns = split(dataLine).length;
  const headerCandidates = lines.slice(0, firstData).reverse().filter((line) => {
    if (!delimiter && line.includes(":")) return false;
    if (delimiter && !line.includes(delimiter)) return false;
    const cells = split(line);
    if (!cells.some((cell) => /[\p{L}]/u.test(cell)) || cells.some((cell) => /^(?:nan|[-+]?inf(?:inity)?)$/i.test(cell) || numeric2.test(cell))) return false;
    return cells.length === columns;
  });
  const headerLine = headerCandidates.find((line) => wavelengthHeader.test(line) || nm.test(line) || um.test(line) || wrongAxis.test(line) && !signalHeader.test(line.split(delimiter ?? /\s+/, 1)[0])) ?? headerCandidates[0];
  const start = headerLine === void 0 ? firstData : lines.lastIndexOf(headerLine, firstData - 1) + 1;
  const rows2 = lines.slice(start).map(split);
  const headers = headerLine === void 0 ? [] : split(headerLine);
  if (!rows2.length || rows2.length > PL_LIMITS.points || rows2.some((r) => r.length < 2 || r.length > 128)) throw new Error("\u9700\u8981\u4E24\u5217\u4EE5\u4E0A\u6570\u636E\uFF0C\u5355\u6587\u4EF6\u6700\u591A 100000 \u70B9\u3001128 \u5217\u3002");
  return { name, headers, rows: rows2 };
}
function inspectPLLabSpec(buffer, name) {
  if (buffer.byteLength > PL_LIMITS.bytes) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32MB\u3002");
  const spectrum = parseLabSpec6Spectrum(buffer);
  if (spectrum.unit !== "nm") throw new Error("\u8BE5 LabSpec \u6587\u4EF6\u4FDD\u5B58\u7684\u662F\u6CE2\u6570 / Raman \u4F4D\u79FB\u8F74\u3002PL \u9700\u8981\u539F\u59CB\u6CE2\u957F\u8F74\uFF0C\u8BF7\u5728 LabSpec \u4E2D\u5BFC\u51FA nm \u5149\u8C31\u540E\u52A0\u8F7D\u3002");
  if (spectrum.xAxis.length > PL_LIMITS.points) throw new Error("\u5355\u6587\u4EF6\u6700\u591A 100000 \u70B9\u3002");
  return { name, headers: ["Wavelength (nm)", "Intensity (counts)"], rows: spectrum.xAxis.map((x, i) => [String(x), String(spectrum.yAxis[i])]) };
}
function suggestColumns(table, x, y) {
  const xHeader = table.headers[x] ?? "";
  const yHeader = table.headers[y] ?? "";
  const kindHeader = [xHeader, yHeader].map((header) => {
    const excitation = /\bexcitation\b|激发(?:谱|波长)/i.test(header);
    const emission = /\bemission\b|发射(?:谱|波长)/i.test(header);
    return excitation === emission ? void 0 : excitation ? "excitation" : "emission";
  });
  const kind = table.native?.allowedKinds[0] ?? (kindHeader[0] && kindHeader[1] && kindHeader[0] !== kindHeader[1] ? void 0 : kindHeader[0] ?? kindHeader[1]);
  const unit = /\bcounts?\s*(?:\/\s*s\b|s\s*[−⁻-]1)|\bcps\b/i.test(yHeader) ? "counts/s" : /\bcounts?\b|计数/i.test(yHeader) ? "counts" : /\ba\.?\s*u\.?\b/i.test(yHeader) ? "a.u." : void 0;
  const wavelength = nm.test(xHeader) === um.test(xHeader) ? void 0 : nm.test(xHeader) ? "nm" : "um";
  return { x, y, kind, unit, wavelength, fixedNm: null };
}
function autoPLImports(table) {
  const columns = table.rows[0].length;
  if (table.rows.some((row) => row.length !== columns)) throw new Error("\u6570\u636E\u5217\u6570\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u3002");
  const axisHeaders = table.headers.map((header) => auxiliaryHeader.test(header) || wrongAxis.test(header) ? "" : header);
  const namedAxes = axisHeaders.flatMap((header, i) => wavelengthHeader.test(header) ? [i] : []);
  const axes = namedAxes.length ? namedAxes : axisHeaders.flatMap((header, i) => !signalHeader.test(header) && (nm.test(header) || um.test(header)) ? [i] : []);
  if (axes.length > 1 || columns > 2 && axes.length !== 1) {
    throw new Error("\u65E0\u6CD5\u552F\u4E00\u8BC6\u522B\u6CE2\u957F\u5217\u3002\u8BF7\u5BFC\u51FA\u4E24\u5217\u5149\u8C31\uFF0C\u6216\u4F7F\u7528\u4E00\u5217\u5E26\u6CE2\u957F\u8868\u5934\u7684\u5171\u7528\u6A2A\u8F74\u3002");
  }
  const x = axes[0] ?? 0;
  if (table.headers.some((header) => wrongAxis.test(header) && !signalHeader.test(header) || wrongSignal.test(header))) {
    throw new Error("\u6570\u636E\u542B\u65F6\u95F4\u3001\u6CE2\u6570\u6216\u5176\u4ED6\u5B9E\u9A8C\u7C7B\u578B\u7684\u5750\u6807\u6216\u4FE1\u53F7\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E0E\u5F53\u524D\u7A33\u6001 PL \u6A21\u5757\u5339\u914D\u3002");
  }
  const signals = Array.from({ length: columns }, (_, i) => i).filter((i) => i !== x && (columns === 2 || !!table.headers[i] && !auxiliaryHeader.test(table.headers[i])));
  if (!signals.length || signals.length > PL_LIMITS.samples || signals.length * table.rows.length > PL_LIMITS.points) {
    throw new Error("\u672A\u8BC6\u522B\u5230\u4FE1\u53F7\u5217\uFF0C\u6216\u5355\u6587\u4EF6\u8D85\u8FC7 32 \u6761\u8C31\u3001100000 \u70B9\u3002");
  }
  return signals.map((y) => {
    const suggested = suggestColumns(table, x, y);
    return {
      table: signals.length === 1 ? table : { ...table, name: `${table.name.slice(0, 220)} \xB7 ${table.headers[y].slice(0, 200)}` },
      options: { x, y, wavelength: suggested.wavelength ?? "unknown", kind: suggested.kind ?? "unknown", unit: suggested.unit ?? "unknown", fixedNm: null }
    };
  });
}
function inspectPLFile(buffer, name) {
  if (buffer.byteLength > PL_LIMITS.bytes) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32MB\u3002");
  const extension = name.toLowerCase();
  const signature = instrumentSignature2(buffer);
  if (signature === "dsw" || extension.endsWith(".dsw")) {
    throw new Error("\u8BE5\u6587\u4EF6\u662F UV-Vis \u539F\u751F\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E0E\u5F53\u524D PL \u6A21\u5757\u5339\u914D\u3002");
  }
  if (signature === "fds" || extension.endsWith(".fds")) return inspectHitachiFds(buffer, name);
  const labSpec6 = buffer.byteLength >= 8 && new TextDecoder("latin1").decode(new Uint8Array(buffer, 0, 8)) === "LabSpec6";
  if (labSpec6) {
    const bytes = new Uint8Array(buffer);
    if (isLabSpecMapBinary(bytes)) throw new Error("\u8BE5 LabSpec 6 \u6587\u4EF6\u662F\u4E8C\u7EF4\u9762\u626B\uFF08L6M\uFF09\uFF0C\u4E0D\u662F\u7A33\u6001 PL \u5355\u8C31\u3002");
    const measureType = labSpecMeasurementType(bytes);
    if (measureType && measureType !== "Intens") {
      throw new Error(`\u8BE5 LabSpec 6 \u6587\u4EF6\u7684\u6D4B\u91CF\u7C7B\u578B\u662F typm=${measureType}\uFF0C\u4E0D\u662F\u5355\u8C31\uFF1BPL \u53EA\u80FD\u8BFB\u53D6\u4FDD\u5B58 nm \u6CE2\u957F\u8F74\u7684 LabSpec 6 \u5355\u8C31\uFF08L6S\uFF09\u3002`);
    }
  }
  if (extension.endsWith(".l6s") || labSpec6) return [inspectPLLabSpec(buffer, name)];
  return [inspectPL(new TextDecoder().decode(buffer), name)];
}
function importPL(table, options, id, color, source = "user") {
  if (!["nm", "um", "unknown"].includes(options.wavelength) || !["counts", "counts/s", "a.u.", "unknown"].includes(options.unit) || !["emission", "excitation", "unknown"].includes(options.kind)) throw new Error("\u6CE2\u957F\u5355\u4F4D\u3001\u5F3A\u5EA6\u5355\u4F4D\u6216\u8C31\u7C7B\u578B\u65E0\u6548\u3002");
  if (![options.x, options.y].every((v) => Number.isInteger(v) && v >= 0) || options.x === options.y) throw new Error("\u8BF7\u9009\u62E9\u4E0D\u540C\u7684\u6CE2\u957F\u5217\u548C\u4FE1\u53F7\u5217\u3002");
  const xheader = table.headers[options.x] ?? "";
  if (wrongAxis.test(xheader)) throw new Error("\u6A2A\u8F74\u4E0D\u662F\u6CE2\u957F\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5C5E\u4E8E\u7A33\u6001 PL\uFF1B\u65F6\u95F4\u8870\u51CF\u8BF7\u4F7F\u7528 TRPL\u3002");
  if (options.fixedNm !== null && (!Number.isFinite(options.fixedNm) || options.fixedNm <= 0)) throw new Error("\u56FA\u5B9A\u6CE2\u957F\u987B\u4E3A\u6B63\u6570\uFF0C\u672A\u77E5\u65F6\u7559\u7A7A\u3002");
  if (table.native && (options.kind === "unknown" || !table.native.allowedKinds.includes(options.kind))) throw new Error("\u8C31\u7C7B\u578B\u4E0E FDS \u4E2D\u7684 EX/EM \u626B\u63CF\u8303\u56F4\u4E0D\u5339\u914D\u3002");
  let invalid3 = 0;
  const points = table.rows.map((r, i) => {
    const xv = r[options.x]?.trim();
    const yv = r[options.y]?.trim();
    if (!xv || !numeric2.test(xv) || !Number.isFinite(Number(xv)) || Number(xv) <= 0) throw new Error(`\u7B2C ${i + 1} \u4E2A\u6570\u636E\u884C\u6CE2\u957F\u65E0\u6548\u3002\u8BF7\u68C0\u67E5\u6240\u9009\u5217\u3002`);
    const x = Number(xv) * (options.wavelength === "um" ? 1e3 : 1);
    if (!Number.isFinite(x)) throw new Error("\u6CE2\u957F\u8D85\u51FA\u6570\u503C\u8303\u56F4\u3002");
    const y = yv && numeric2.test(yv) && Number.isFinite(Number(yv)) ? Number(yv) : null;
    if (y === null) invalid3++;
    return { x, y };
  });
  const sorted = points.some((p, i) => i > 0 && p.x < points[i - 1].x);
  points.sort((a, b) => a.x - b.x);
  if (points.some((p, i) => i > 0 && p.x === points[i - 1].x)) throw new Error("\u5B58\u5728\u91CD\u590D\u6CE2\u957F\uFF0C\u8BF7\u9009\u62E9\u5355\u72EC\u626B\u63CF\u7684\u6570\u636E\u5217\u6216\u5148\u6574\u7406\u91CD\u590D\u70B9\u3002");
  if (points.length - invalid3 < 3) throw new Error("\u81F3\u5C11\u9700\u8981 3 \u4E2A\u6709\u6548\u4FE1\u53F7\u70B9\u3002");
  if (table.native && (options.x !== 0 || options.y !== 1 || options.wavelength !== "nm")) throw new Error("FDS \u539F\u751F\u6CE2\u957F\u4E3A nm\uFF0C\u4E0D\u80FD\u66F4\u6362\u6570\u636E\u5217\u6216\u6CE2\u957F\u5355\u4F4D\u3002");
  const unconfirmed = options.wavelength === "unknown";
  const fixedNm = options.kind === "unknown" ? options.fixedNm : table.native?.fixedByKind[options.kind] ?? options.fixedNm;
  return { id, name: table.name, kind: options.kind, unit: options.unit, fixedNm, ...unconfirmed ? { wavelengthUnconfirmed: true } : {}, raw: points, points, visible: true, color, normalized: false, range: null, revision: 0, operations: [], peaks: null, peakEdits: { manual: [], excluded: [] }, peakLabels: { enabled: true }, integral: null, fit: null, source, report: [...table.native?.description ?? [], `\u6A2A\u8F74\u5355\u4F4D ${unconfirmed ? "\u672A\u6CE8\u660E" : options.wavelength}\uFF1B\u6A2A\u8F74\u5217 ${options.x + 1}\u3001\u4FE1\u53F7\u5217 ${options.y + 1}\u3002`, ...options.unit === "unknown" ? ["\u5F3A\u5EA6\u5355\u4F4D\u672A\u6CE8\u660E\u3002"] : [], ...options.kind === "unknown" ? ["\u53D1\u5C04\uFF0F\u6FC0\u53D1\u7C7B\u578B\u672A\u6CE8\u660E\u3002"] : [], ...sorted ? ["\u6A2A\u5750\u6807\u5DF2\u6309\u5347\u5E8F\u6392\u5217\u3002"] : [], ...invalid3 ? [`${invalid3} \u4E2A\u65E0\u6548\u4FE1\u53F7\u4FDD\u7559\u4E3A\u7F3A\u53E3\u3002`] : []] };
}

// src/modules/pl/processing.ts
function segments(points) {
  const result = [];
  let run2 = [];
  for (const p of points) {
    if (p.y === null) {
      if (run2.length) result.push(run2);
      run2 = [];
    } else run2.push(p);
  }
  if (run2.length) result.push(run2);
  return result;
}
function peaksPL(points, baseline2 = 0, limit = 30) {
  if (!Number.isFinite(baseline2)) throw new Error("\u57FA\u7EBF\u987B\u4E3A\u6709\u9650\u6570\u3002");
  const peaks = [];
  for (const run2 of segments(points)) {
    for (let i = 1; i < run2.length - 1; i++) {
      const p = run2[i];
      if (p.y <= baseline2 || p.y <= run2[i - 1].y || p.y <= run2[i + 1].y) continue;
      const half = baseline2 + (p.y - baseline2) / 2;
      let l = i, r = i;
      while (l > 0 && run2[l].y > half) l--;
      while (r < run2.length - 1 && run2[r].y > half) r++;
      const crossing = (a, b) => a.x + (half - a.y) * (b.x - a.x) / (b.y - a.y);
      const width = run2[l].y <= half && run2[r].y <= half ? crossing(run2[r - 1], run2[r]) - crossing(run2[l], run2[l + 1]) : null;
      peaks.push({ baseline: baseline2, position: p.x, height: p.y - baseline2, fwhm: width });
    }
  }
  return peaks.sort((a, b) => b.height - a.height).slice(0, limit).sort((a, b) => a.position - b.position);
}

// src/modules/pl/peaks.ts
var PL_PEAK_LABEL_LIMIT = 64;
var PL_PEAK_PROMINENCE_RATIO = 5e-3;
var emptyPeakEdits = () => ({ manual: [], excluded: [] });
function plPeakCandidates(points) {
  const index = new Map(points.map((point, i) => [point.x, i]));
  return peaksPL(points, 0, Infinity).flatMap((peak) => {
    const at2 = index.get(peak.position);
    return at2 === void 0 ? [] : [{ ...peak, index: at2 }];
  }).sort((a, b) => a.index - b.index);
}
function plProminence(points, index) {
  const run2 = segments(points).find((segment) => segment.some((point) => point.x === points[index].x));
  if (!run2) return 0;
  const at2 = run2.findIndex((point) => point.x === points[index].x);
  if (at2 < 0) return 0;
  const height = run2[at2].y;
  let left = at2, leftMin = height;
  while (left > 0 && run2[left - 1].y <= height) {
    left--;
    leftMin = Math.min(leftMin, run2[left].y);
  }
  let right = at2, rightMin = height;
  while (right < run2.length - 1 && run2[right + 1].y <= height) {
    right++;
    rightMin = Math.min(rightMin, run2[right].y);
  }
  return height - Math.max(leftMin, rightMin);
}
function intensitySpan(points) {
  let low = Infinity, high = -Infinity;
  for (const point of points) if (point.y !== null && Number.isFinite(point.y)) {
    low = Math.min(low, point.y);
    high = Math.max(high, point.y);
  }
  return Number.isFinite(low) && high > low ? high - low : 0;
}
var autoSelectionCache = /* @__PURE__ */ new WeakMap();
function selectAutoPeakIndices(points, candidates) {
  const cached = autoSelectionCache.get(points);
  if (cached?.candidates === candidates) return cached.selected;
  const span = intensitySpan(points);
  if (!span || !candidates.length) return [];
  const scored = candidates.map((candidate) => ({ index: candidate.index, prominence: plProminence(points, candidate.index) }));
  const differences = segments(points).flatMap((run2) => run2.slice(1).map((point, i) => point.y - run2[i].y));
  const median8 = (v) => {
    v.sort((a, b) => a - b);
    const m = Math.floor(v.length / 2);
    return v.length ? v.length % 2 ? v[m] : (v[m - 1] + v[m]) / 2 : 0;
  };
  const center = median8(differences.slice());
  const flips = differences.slice(1).filter((v, i) => v * differences[i] < 0).length;
  const sigma = differences.length >= 16 && flips > differences.length / 4 ? median8(differences.map((d) => Math.abs(d - center))) / (0.6744897501960817 * Math.SQRT2) : 0;
  const floor = Math.max(span * PL_PEAK_PROMINENCE_RATIO, 6 * sigma);
  const kept = scored.filter((entry) => entry.prominence >= floor);
  const chosen = kept;
  const selected = chosen.sort((a, b) => b.prominence - a.prominence || a.index - b.index).slice(0, PL_PEAK_LABEL_LIMIT).map((entry) => entry.index).sort((a, b) => a - b);
  autoSelectionCache.set(points, { candidates, selected });
  return selected;
}
function withAutoPeaks(sample) {
  if (sample.peaks && sample.peaks.revision === sample.revision) return sample;
  const candidates = plPeakCandidates(sample.points);
  return { ...sample, peaks: { revision: sample.revision, candidates, selected: selectAutoPeakIndices(sample.points, candidates) } };
}
function plPeakMarks(sample) {
  const record = (sample.peaks && sample.peaks.revision === sample.revision ? sample : withAutoPeaks(sample)).peaks;
  const excluded = new Set(sample.peakEdits.excluded);
  const manual = new Set(sample.peakEdits.manual);
  const byIndex = new Map(record.candidates.map((candidate) => [candidate.index, candidate]));
  const indices = [.../* @__PURE__ */ new Set([...selectAutoPeakIndices(sample.points, record.candidates), ...sample.peakEdits.manual])].filter((index) => !excluded.has(index));
  return indices.flatMap((index) => {
    const point = sample.points[index];
    if (!point || point.y === null || !Number.isFinite(point.y)) return [];
    const candidate = byIndex.get(index);
    const manualMark = manual.has(index);
    return [{
      index,
      position: point.x,
      height: candidate?.height ?? point.y,
      fwhm: candidate?.fwhm ?? null,
      baseline: candidate?.baseline ?? 0,
      source: manualMark ? "manual" : "auto"
    }];
  }).sort((a, b) => a.index - b.index);
}

// src/modules/pl/state.ts
var initialPLState = { samples: [], activeId: null };
var fresh = (sample) => withAutoPeaks(sample);
function plReducer(state, action) {
  if (action.type === "add") {
    const samples = [...state.samples, ...action.samples].map(fresh);
    if (samples.length > PL_LIMITS.samples || samples.reduce((n, s) => n + s.raw.length, 0) > PL_LIMITS.points) throw new Error("\u6700\u591A 32 \u4E2A\u6837\u54C1\uFF0C\u603B\u8BA1 100000 \u70B9\u3002");
    if (new Set(samples.map((s) => s.id)).size !== samples.length) throw new Error("\u6837\u54C1 ID \u91CD\u590D\u3002");
    return { samples, activeId: state.activeId ?? action.samples[0]?.id ?? null };
  }
  const index = state.samples.findIndex((s) => s.id === action.id);
  if (index < 0) return state;
  const sample = state.samples[index];
  if (action.type === "select") return { ...state, activeId: action.id };
  if (action.type === "delete") {
    const samples = state.samples.filter((s) => s.id !== action.id);
    const fallback = samples[index]?.id ?? samples[index - 1]?.id ?? null;
    return { samples, activeId: state.activeId === action.id ? fallback : state.activeId };
  }
  const update = action.type === "patch" ? action.patch : {};
  const next = fresh(action.type === "reset" ? { ...sample, points: sample.raw, normalized: false, range: null, revision: sample.revision + 1, operations: [], peaks: null, peakEdits: emptyPeakEdits(), peakLabels: { enabled: true }, integral: null, fit: null } : { ...sample, ...update });
  return { ...state, samples: state.samples.map((s) => s.id === action.id ? next : s) };
}

// src/modules/pl/export.ts
function canOverlayPL(reference, sample) {
  return reference.kind === sample.kind && reference.wavelengthUnconfirmed === sample.wavelengthUnconfirmed && (sample.normalized || sample.unit === reference.unit);
}
function plSeries(state, mode = "comparison") {
  const selected = state.samples.find((s) => s.id === state.activeId);
  if (!selected) throw new Error("\u8BF7\u5148\u52A0\u8F7D\u6570\u636E\u3002");
  if (mode === "sample") return { active: selected, visible: [selected], mixed: false, omitted: 0 };
  const checked = state.samples.filter((s) => s.visible);
  if (!checked.length) throw new Error("\u8BF7\u52FE\u9009\u8981\u663E\u793A\u7684\u6570\u636E\u3002");
  const active = selected.visible || checked.some((s) => canOverlayPL(selected, s)) ? selected : checked[0];
  const visible = checked.filter((s) => canOverlayPL(active, s));
  const mixed = visible.some((s) => s.normalized) && visible.some((s) => !s.normalized);
  return { active, visible, mixed, omitted: checked.length - visible.length };
}

// src/agentSkills/spectraflow/pl.ts
var PL_WORKSPACE_URL = "https://www.spectraflow.cn/?module=pl";
var MAX_PL_FILES = PL_LIMITS.samples;
var MAX_PL_BYTES = PL_LIMITS.bytes;
var PL_COLORS = ["#38bdf8", "#fb923c", "#a78bfa", "#34d399", "#f472b6", "#facc15"];
function toArrayBuffer3(bytes) {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
}
function needsConfirmation(sample) {
  return [
    sample.wavelengthUnconfirmed && "\u6A2A\u8F74\u6CE2\u957F\u5355\u4F4D",
    sample.kind === "unknown" && "\u8C31\u7C7B\u578B\uFF08\u6FC0\u53D1/\u53D1\u5C04\uFF09",
    sample.unit === "unknown" && "\u5F3A\u5EA6\u5355\u4F4D"
  ].filter(Boolean);
}
function validateInitialRange2(range, bounds) {
  if (!range) return null;
  const [low, high] = range;
  if (!Number.isFinite(low) || !Number.isFinite(high) || low >= high) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08nm \u6216\u5F53\u524D\u6A2A\u5750\u6807\uFF09\u3002");
  }
  const epsilon = Math.max(1e-9, Math.abs(bounds[1] - bounds[0]) * 1e-9);
  if (low < bounds[0] - epsilon || high > bounds[1] + epsilon) {
    throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08nm \u6216\u5F53\u524D\u6A2A\u5750\u6807\uFF09\u3002");
  }
  return [low, high];
}
function preparePLPreviews(inputs, options = {}) {
  if (inputs.length < 1) throw new Error("PL \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u3002");
  if (inputs.length > MAX_PL_FILES) {
    throw new Error(`PL \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_PL_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${inputs.length} \u4E2A\uFF09\u3002`);
  }
  const samples = [];
  for (const input of inputs) {
    try {
      if (input.bytes.byteLength > PL_LIMITS.bytes) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32MB\u3002");
      const tables = inspectPLFile(toArrayBuffer3(input.bytes), input.name);
      const baseIndex = samples.length;
      let added = 0;
      for (const table of tables) {
        for (const { table: importTable, options: importOptions } of autoPLImports(table)) {
          const index = baseIndex + added;
          samples.push(importPL(
            importTable,
            importOptions,
            `pl-${index + 1}`,
            PL_COLORS[index % PL_COLORS.length],
            "user"
          ));
          added += 1;
        }
      }
      if (!added) throw new Error("\u6CA1\u6709\u53EF\u5BFC\u5165\u7684 PL \u6570\u636E\u3002");
    } catch (error) {
      throw new Error(`${input.name}\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  }
  let state;
  try {
    state = plReducer(initialPLState, { type: "add", samples });
  } catch (error) {
    throw new Error(error instanceof Error ? error.message : String(error));
  }
  const fullRange = [
    Math.min(...state.samples.map((sample) => sample.points[0].x)),
    Math.max(...state.samples.map((sample) => sample.points[sample.points.length - 1].x))
  ];
  const initialRange = validateInitialRange2(options.range ?? null, fullRange);
  const confirmationWarnings = [];
  const persistentNotes = [];
  const spectra = state.samples.map((sample) => {
    const required2 = needsConfirmation(sample);
    if (required2.length) {
      confirmationWarnings.push(`${sample.name}\uFF1A${required2.join("\u3001")}\u672A\u6CE8\u660E\uFF0C\u8BF7\u6838\u5BF9\u5E76\u5728\u9884\u89C8\u4E2D\u786E\u8BA4\uFF1B\u786E\u8BA4\u524D\u6309\u5F53\u524D\u6E90\u5750\u6807/\u672A\u786E\u8BA4\u72B6\u6001\u663E\u793A\uFF0C\u4E0D\u6267\u884C\u62DF\u5408\u3002`);
    }
    for (const report of sample.report) {
      if (report === "\u6A2A\u5750\u6807\u5DF2\u6309\u5347\u5E8F\u6392\u5217\u3002" || /个无效信号保留为缺口/.test(report)) {
        persistentNotes.push(`${sample.name}\uFF1A${report}`);
      }
    }
    const marks = plPeakMarks(sample);
    return {
      id: sample.id,
      name: sample.name,
      source: sample.source,
      points: sample.points.length,
      xRange: [sample.points[0].x, sample.points[sample.points.length - 1].x],
      kind: sample.kind,
      unit: sample.unit,
      fixedNm: sample.fixedNm,
      wavelengthUnconfirmed: Boolean(sample.wavelengthUnconfirmed),
      needsConfirmation: required2,
      operations: [...sample.operations],
      normalized: sample.normalized,
      visible: sample.visible,
      peakCount: marks.length,
      peakPositions: marks.map((mark) => mark.position),
      peaks: marks.map((mark) => ({
        index: mark.index,
        position: mark.position,
        fwhm: mark.fwhm,
        height: mark.height,
        baseline: mark.baseline,
        source: mark.source
      })),
      report: [...sample.report]
    };
  });
  const comparisonWarnings = [];
  let comparison;
  if (state.samples.length > 1) {
    const series = plSeries(state, "comparison");
    if (series.omitted > 0) {
      comparisonWarnings.push(`\u53E6\u6709 ${series.omitted} \u6761\u52FE\u9009\u5149\u8C31\u7684\u8C31\u7C7B\u578B\u6216\u5355\u4F4D\u4E0D\u540C\uFF0C\u672A\u53C2\u4E0E\u5BF9\u6BD4\u3002`);
    }
    comparison = {
      mode: "comparison",
      visibleNames: series.visible.map((sample) => sample.name),
      omitted: series.omitted,
      mixed: series.mixed
    };
  }
  const warnings = [...confirmationWarnings, ...persistentNotes, ...comparisonWarnings];
  const unconfirmedCount = state.samples.filter((sample) => sample.wavelengthUnconfirmed).length;
  const wavelengthAxis = unconfirmedCount === 0 ? "nm" : unconfirmedCount === state.samples.length ? "unconfirmed" : "mixed";
  const preview = {
    kind: "pl",
    technique: "pl",
    samples: state.samples,
    activeId: state.activeId ?? state.samples[0].id,
    initialRange,
    notes: [...persistentNotes]
  };
  const summary = {
    kind: "pl",
    technique: "pl",
    workspaceUrl: PL_WORKSPACE_URL,
    spectrumCount: state.samples.length,
    activeName: state.samples.find((sample) => sample.id === state.activeId)?.name ?? state.samples[0].name,
    viewMode: state.samples.length > 1 ? "comparison" : "sample",
    wavelengthAxis,
    fullRange,
    initialRange,
    spectra,
    ...comparison ? { comparison } : {},
    warnings
  };
  return { preview, summary };
}

// src/modules/xrd/jadeFormats.ts
var JADE_FORMATS = [
  { id: 30021, label: "MDI Ascii Pattern Files", mask: "*.mdi", reader: "635b8c" },
  { id: 30022, label: "JADE Ascii Pattern Files", mask: "*.dif", reader: "635b8c" },
  { id: 30023, label: "JADE Background Curves", mask: "*.bkg", reader: "635b8c" },
  { id: 30024, label: "JADE Binary Pattern Files", mask: "*.bin", reader: "5c037c" },
  { id: 30025, label: "JADE Ascii Import Pattern Files", mask: "*.txt", reader: "6aa8b0" },
  { id: 30026, label: "MDI Databox Dump Pattern Files", mask: "*.dbx", reader: "6690cc" },
  { id: 30027, label: "MDI SHADOW Ascii Pattern Files", mask: "*.xda", reader: "5ecf54" },
  { id: 30028, label: "Micro-POWD Binary Pattern Files", mask: "*.cmb", reader: "609794" },
  { id: 30031, label: "RINT-2000 Binary Pattern Files", mask: "*.raw", reader: "647d2c" },
  { id: 30032, label: "RINT Ascii Export Pattern Files", mask: "*.asc", reader: "6724e4" },
  { id: 30033, label: "RINT Binary Raw Pattern Files", mask: "*.raw", reader: "61ef68" },
  { id: 30034, label: "Rigaku PC Binary Pattern Files", mask: "*.raw", reader: "626d50" },
  { id: 30035, label: "Rigaku VAX Binary Pattern Files", mask: "*.raw", reader: "626d50" },
  { id: 30041, label: "Bruker Diffrac-Plus Pattern Files", mask: "*.raw", reader: "66e0c4" },
  { id: 30042, label: "Siemens VAX Binary Pattern Files", mask: "*.raw", reader: "66caf4" },
  { id: 30043, label: "Siemens Diffrac-AT V2 Pattern Files", mask: "*.raw", reader: "618144" },
  { id: 30044, label: "Siemens Diffrac-AT V3 Pattern Files", mask: "*.raw", reader: "640f2c" },
  { id: 30051, label: "Philips PC-APD (V3) Pattern Files", mask: "*.rd", reader: "63aa48" },
  { id: 30052, label: "Philips PC-APD (V3) Pattern Files", mask: "*.sd", reader: "63aa48" },
  { id: 30053, label: "Philips PC-APD Ascii Pattern Files", mask: "*.rd", reader: "64c6ac" },
  { id: 30054, label: "Philips PC-APD (2D) Pattern Files", mask: "*.rd", reader: "60d2ac" },
  { id: 30055, label: "Philips 1710 Ascii Pattern Files", mask: "*.raw", reader: "64ba4c" },
  { id: 30056, label: "Philips 1700 Ascii Pattern Files", mask: "*.rd", reader: "67d014" },
  { id: 30061, label: "Scintag NT Binary Pattern Files", mask: "*.raw", reader: "67feac" },
  { id: 30062, label: "Scintag PC Binary Pattern Files", mask: "*.rd", reader: "61f854" },
  { id: 30063, label: "Scintag VAX Binary Pattern Files", mask: "*.rd", reader: "61f854" },
  { id: 30064, label: "Scintag Ascii Pattern Files", mask: "*.rd", reader: "602f58" },
  { id: 30070, label: "PDF3 (ICDD) Ascii Pattern Files", mask: "*.pd3", reader: "640788" },
  { id: 30071, label: "IUCr CIF Powder Pattern Files", mask: "*.cif", reader: "682e8c" },
  { id: 30072, label: "Newmod Clay Simulation Files", mask: "*.tru", reader: "5f00a0" },
  { id: 30073, label: "JCAMP-DX Ascii Pattern Files", mask: "*.jdx", reader: "628d00" }
];

// src/modules/xrd/jadeImportCommon.ts
var MAX_JADE_POINTS = 5e5;
function requireJade(ok, message) {
  if (!ok) throw new Error(message);
}
function jadeNumber(s) {
  const v = s.trim().replace(/\([0-9]+\)(?=([eEdD][+-]?\d+)?$)/, "").replace(/[dD]/, "e");
  requireJade(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(v), `\u6587\u4EF6\u542B\u65E0\u6548\u6570\u5B57\uFF1A${s.slice(0, 50)}`);
  const n = Number(v);
  requireJade(Number.isFinite(n), "\u6587\u4EF6\u542B\u975E\u6709\u9650\u6570\u5B57\u3002");
  return n;
}
function jadeNumbers(s) {
  const values = [];
  for (const token of s.matchAll(/[^\s,;]+/g)) {
    requireJade(values.length < MAX_JADE_POINTS + 1024, "\u6570\u636E\u8BB0\u5F55\u8FC7\u591A\u3002");
    values.push(jadeNumber(token[0]));
  }
  return values;
}
function pointCount(n) {
  requireJade(Number.isInteger(n) && n >= 2 && n <= MAX_JADE_POINTS, "\u626B\u63CF\u70B9\u6570\u5F02\u5E38\u6216\u8D85\u8FC750\u4E07\u70B9\u3002");
  return n;
}
function gridCount(start, stop, step, inclusive = true) {
  requireJade(Number.isFinite(start) && Number.isFinite(stop) && Number.isFinite(step) && step > 0 && start !== stop, "\u626B\u63CF\u8303\u56F4\u6216\u6B65\u957F\u5F02\u5E38\u3002");
  const n = Math.floor(Math.abs(stop - start) / step + 0.1) + (inclusive ? 1 : 0);
  return pointCount(n);
}
function finishJade(scans, id, name) {
  requireJade(scans.length > 0 && scans.length <= 32, "\u626B\u63CF\u6570\u91CF\u4E3A\u7A7A\u6216\u8D85\u8FC732\u4E2A\u3002");
  requireJade(scans.reduce((n, s) => n + s.values.length, 0) <= MAX_JADE_POINTS, "\u6574\u4EFD\u6587\u4EF6\u8D85\u8FC750\u4E07\u70B9\u3002");
  const format = JADE_FORMATS.find((f2) => f2.id === id);
  return scans.map((s, index) => {
    const n = pointCount(s.values.length);
    requireJade(Number.isFinite(s.start) && Number.isFinite(s.step) && s.step !== 0, "\u89D2\u5EA6\u8D77\u70B9\u6216\u6B65\u957F\u5F02\u5E38\u3002");
    requireJade(!s.x || s.x.length === n, "\u89D2\u5EA6\u4E0E\u5F3A\u5EA6\u70B9\u6570\u4E0D\u4E00\u81F4\u3002");
    if (s.stop !== void 0) {
      const span = Math.abs(s.stop - s.start);
      requireJade(Math.abs(span - Math.abs(s.step) * (n - 1)) <= Math.max(1e-4, Math.abs(s.step) * 1.05), "\u626B\u63CF\u8303\u56F4\u3001\u6B65\u957F\u4E0E\u70B9\u6570\u4E0D\u4E00\u81F4\u3002");
    }
    let points = s.values.map((intensity, i) => ({ x: s.x?.[i] ?? s.start + i * s.step, intensity }));
    let reordered = false;
    if (points[0].x > points[n - 1].x) {
      points.reverse();
      reordered = true;
    }
    requireJade(points.every((p, i) => Number.isFinite(p.x) && p.x >= 0 && p.x <= 180 && Number.isFinite(p.intensity) && (!i || p.x > points[i - 1].x)), "\u8C31\u7EBF\u542B\u65E0\u6548\u3001\u91CD\u590D\u3001\u4E71\u5E8F\u6216\u8D85\u51FA2\u03B8\u8303\u56F4\u7684\u6570\u636E\u3002");
    const wavelength = s.wavelength ?? null;
    requireJade(wavelength === null || Number.isFinite(wavelength) && wavelength > 0 && wavelength <= 10, "\u6587\u4EF6\u6CE2\u957F\u5F02\u5E38\u3002");
    const unit = s.unit ?? "a.u.";
    return {
      fileName: scans.length === 1 ? name : `${name} [${index + 1}]`,
      points: Object.freeze(points.map((p) => Object.freeze(p))),
      metadata: {
        axis: "twoTheta",
        angleUnit: "degree",
        intensityUnit: unit,
        wavelengthAngstrom: wavelength,
        wavelengthSource: wavelength === null ? "unknown" : "file",
        sourceDescription: `${format.label}${s.title ? `\uFF1B${s.title.slice(0, 200)}` : ""}\uFF1B\u6587\u4EF6\u6570\u503C\u4FDD\u7559\u3002`,
        importFormat: `jade5:${id}`,
        ...s.countTime !== void 0 ? { sourceCountTime: s.countTime } : {}
      },
      report: {
        sourceRows: n,
        invalidLines: [],
        duplicateCount: 0,
        reordered,
        warnings: [
          ...s.warnings ?? [],
          ...unit === "a.u." ? ["\u6587\u4EF6\u5F3A\u5EA6\u5355\u4F4D\u5C1A\u672A\u660E\u786E\uFF0C\u8BF7\u786E\u8BA4\u540E\u4F7F\u7528\u3002"] : [],
          ...wavelength === null ? ["\u6CE2\u957F\u672A\u77E5\uFF1B\u6362\u7B97d/q\u524D\u8BF7\u586B\u5199\u6D4B\u91CF\u6CE2\u957F\u3002"] : []
        ]
      }
    };
  });
}
var JadeBytes = class {
  view;
  allocatedPoints = 0;
  bytes;
  constructor(bytes) {
    this.bytes = bytes;
    this.view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  }
  need(at2, size) {
    requireJade(Number.isSafeInteger(at2) && Number.isSafeInteger(size) && at2 >= 0 && size >= 0 && at2 + size <= this.bytes.length, "\u6587\u4EF6\u622A\u65AD\u6216\u8BB0\u5F55\u957F\u5EA6\u5F02\u5E38\u3002");
  }
  i16(at2) {
    this.need(at2, 2);
    return this.view.getInt16(at2, true);
  }
  u16(at2) {
    this.need(at2, 2);
    return this.view.getUint16(at2, true);
  }
  i32(at2) {
    this.need(at2, 4);
    return this.view.getInt32(at2, true);
  }
  u32(at2) {
    this.need(at2, 4);
    return this.view.getUint32(at2, true);
  }
  f32(at2) {
    this.need(at2, 4);
    const n = this.view.getFloat32(at2, true);
    requireJade(Number.isFinite(n), "\u6587\u4EF6\u542B\u975E\u6709\u9650\u6D6E\u70B9\u6570\u3002");
    return n;
  }
  f64(at2) {
    this.need(at2, 8);
    const n = this.view.getFloat64(at2, true);
    requireJade(Number.isFinite(n), "\u6587\u4EF6\u542B\u975E\u6709\u9650\u6D6E\u70B9\u6570\u3002");
    return n;
  }
  text(at2, length) {
    this.need(at2, length);
    return new TextDecoder("windows-1252").decode(this.bytes.subarray(at2, at2 + length)).replace(/\0/g, "").trim();
  }
  array(at2, count, read, stride = 4) {
    pointCount(count);
    requireJade(this.allocatedPoints + count <= MAX_JADE_POINTS, "\u6574\u4EFD\u6587\u4EF6\u8D85\u8FC750\u4E07\u70B9\u3002");
    this.allocatedPoints += count;
    this.need(at2, count * stride);
    return Array.from({ length: count }, (_, i) => read(at2 + i * stride));
  }
  // DECIBM @ DLL 0x1000eecb: word swap, exponent -2. Independent bounded
  // VAX F conversion; reserved/underflow values are rejected, not reinterpreted.
  vax(at2) {
    const bits = this.u32(at2), swapped = (bits & 65535) * 65536 + (bits >>> 16) >>> 0;
    const exponent = swapped >>> 23 & 255;
    if (!exponent) {
      requireJade(swapped === 0, "VAX\u6D6E\u70B9\u4FDD\u7559\u64CD\u4F5C\u6570\u3002");
      return 0;
    }
    const sign = swapped >>> 31 ? -1 : 1;
    return sign * (1 + (swapped & 8388607) / 8388608) * 2 ** (exponent - 129);
  }
};

// src/modules/xrd/jadeTextParser.ts
function linesOf(content) {
  return content.replace(/^\uFEFF/, "").replace(/\x1a\s*$/, "").replace(/\r\n?/g, "\n").split("\n");
}
function dataValues(lines, first, count, mdiSentinel = false) {
  pointCount(count);
  const values = [];
  let next = first;
  while (values.length < count && next < lines.length) {
    const line = lines[next++].trim();
    if (!line) continue;
    const row = jadeNumbers(line);
    if (mdiSentinel && values.length + row.length > count) {
      const surplus = row.slice(count - values.length), marker = surplus.indexOf(-1);
      requireJade(marker >= 0 && surplus.length <= 16 && surplus.slice(marker + 1).every((v) => v === 0), "MDI\u58F0\u660E\u8303\u56F4\u5916\u5B58\u5728\u672A\u77E5\u6570\u636E\u3002");
      row.length = count - values.length;
    }
    requireJade(values.length + row.length <= count, "\u6570\u636E\u70B9\u591A\u4E8E\u5934\u90E8\u58F0\u660E\uFF0C\u672A\u5BFC\u5165\u3002");
    for (const value of row) values.push(value);
  }
  requireJade(values.length === count, "\u6570\u636E\u70B9\u4E0D\u8DB3\uFF0C\u6587\u4EF6\u53EF\u80FD\u88AB\u622A\u65AD\u3002");
  return { values, next };
}
function numberHeader(s) {
  const tokens = s.trim().split(/[\s,]+/);
  return tokens.filter((t) => /^[+-]?(?:\d|\.\d)/.test(t)).map(jadeNumber);
}
function consumeAll(lines, at2) {
  return jadeNumbers(lines.slice(at2).join(" "));
}
function requireEmptyTail(lines, at2) {
  requireJade(lines.slice(at2).every((s) => !s.trim()), "\u626B\u63CF\u540E\u5B58\u5728\u672A\u8BC6\u522B\u8BB0\u5F55\uFF0C\u672A\u5BFC\u5165\u534A\u4EFD\u6587\u4EF6\u3002");
}
function signedStep(start, stop, step) {
  return start > stop ? -Math.abs(step) : Math.abs(step);
}
function headerMap2(lines, end, delimiter) {
  const fields3 = /* @__PURE__ */ new Map();
  let next = 0;
  for (; next < lines.length; next++) {
    const line = lines[next].trim();
    if (end.test(line)) return { fields: fields3, next: next + 1 };
    if (!line) continue;
    const m = delimiter.exec(line);
    if (!m) continue;
    const key = m[1].trim().toUpperCase();
    requireJade(!fields3.has(key), `\u6587\u4EF6\u5934\u91CD\u590D\u5B57\u6BB5 ${key}\u3002`);
    fields3.set(key, m[2].trim());
  }
  throw new Error("\u7F3A\u5C11\u6570\u636E\u533A\u8D77\u59CB\u6807\u8BB0\u3002");
}
function need(fields3, key) {
  const v = fields3.get(key);
  requireJade(v !== void 0, `\u7F3A\u5C11 ${key}\u3002`);
  return v;
}
function fieldNumber(fields3, key) {
  return jadeNumber(need(fields3, key));
}
function mdi(content) {
  const lines = linesOf(content);
  let at2 = 0;
  const scans = [];
  while (at2 < lines.length) {
    while (at2 < lines.length && !lines[at2].trim()) at2++;
    if (at2 === lines.length) break;
    const title = lines[at2++];
    requireJade(at2 < lines.length, "MDI\u7F3A\u5C11\u626B\u63CF\u5934\u3002");
    const header = lines[at2++], v = numberHeader(header);
    requireJade(v.length >= 4, "MDI\u626B\u63CF\u5934\u9700\u8981\u8D77\u70B9\u3001\u6B65\u957F\u3001\u8BA1\u65F6\u548C\u7EC8\u70B9\u3002");
    const start = v[0], step = Math.abs(v[1]), time = v[2];
    const end = v[3] > 10 ? v[3] : v[4];
    requireJade(end !== void 0, "MDI\u7F3A\u5C11\u7EC8\u70B9\u3002");
    const wavelength = v[3] <= 10 && v[3] > 0 ? v[3] : null;
    const n = gridCount(start, end, step);
    const data = dataValues(lines, at2, n, true);
    at2 = data.next;
    if (lines[at2]?.trim() === "-1") at2++;
    scans.push({ title: title.slice(20).trim() || title.trim(), start, stop: end, step: signedStep(start, end, step), values: data.values, wavelength, countTime: time, warnings: ["MDI\u6309\u58F0\u660E\u7684\u89D2\u5EA6\u8303\u56F4\u8BFB\u53D6\uFF1B\u884C\u5C3E\u7ED3\u675F\u6807\u8BB0\u548C\u8303\u56F4\u5916\u586B\u5145\u503C\u4E0D\u4F5C\u4E3A\u8C31\u70B9\u3002"] });
    requireJade(scans.length <= 32, "\u6587\u4EF6\u626B\u63CF\u8D85\u8FC732\u4E2A\u3002");
  }
  return scans;
}
function pcAPD(content) {
  const lines = linesOf(content), { fields: f2, next } = headerMap2(lines, /^RAWSCAN$/i, /^([^,]+),(.*)$/);
  const range = jadeNumbers(need(f2, "DATAANGLERANGE"));
  requireJade(range.length === 2, "PC-APD\u89D2\u5EA6\u8303\u56F4\u5F02\u5E38\u3002");
  const step = fieldNumber(f2, "SCANSTEPSIZE"), count = gridCount(range[0], range[1], step);
  const data = dataValues(lines, next, count);
  requireEmptyTail(lines, data.next);
  return [{
    title: f2.get("SAMPLEIDENT")?.split(",")[0],
    start: range[0],
    stop: range[1],
    step: signedStep(range[0], range[1], step),
    values: data.values,
    countTime: f2.has("SCANSTEPTIME") ? fieldNumber(f2, "SCANSTEPTIME") : void 0
  }];
}
function philips1710(content) {
  const lines = linesOf(content), { fields: f2, next } = headerMap2(lines, /^DATA(?:\s|$)/, /^(\S+)\s+(.*)$/);
  let at2 = next;
  if (at2 < lines.length && !/^\s*[+-]?(?:\d|\.)/.test(lines[at2])) at2++;
  const rows2 = lines.slice(at2).filter((s) => s.trim()).map(jadeNumbers);
  requireJade(rows2.every((r) => r.length === 2), "Philips1710\u6570\u636E\u9700\u8981\u4E24\u5217\u3002");
  const x = rows2.map((r) => r[0]);
  pointCount(x.length);
  const start = fieldNumber(f2, "START"), range = fieldNumber(f2, "RANGE"), step = x[1] - x[0];
  requireJade(step > 0 && Math.abs(start - x[0]) < 1e-4 && Math.abs(x[x.length - 1] - start - range) <= Math.abs(step) * 1.05, "Philips1710\u8303\u56F4\u4E0E\u6570\u636E\u4E0D\u4E00\u81F4\u3002");
  requireJade(x.every((v, i) => Math.abs(v - (x[0] + i * step)) < 1e-4), "Philips1710\u89D2\u5EA6\u7F51\u683C\u4E0D\u4E00\u81F4\u3002");
  return [{ title: f2.get("LABEL"), start, step, x, values: rows2.map((r) => r[1]), countTime: f2.has("TIME") ? fieldNumber(f2, "TIME") : void 0 }];
}
function philips1700(content) {
  const lines = linesOf(content);
  let at2 = lines.findIndex((l) => /^\s*MAXI/i.test(l));
  requireJade(at2 >= 0, "Philips1700\u7F3A\u5C11MAXI\u6807\u8BB0\u3002");
  const head = lines.slice(0, at2).join("\n");
  const range = /^\s*FILE[^:]*:\s*(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)/im.exec(head);
  const stepLine = /^\s*STEP[^:]*:\s*([^,\r\n]+),\s*([^\r\n]+)/im.exec(head);
  requireJade(range && stepLine, "Philips1700\u7F3A\u5C11FILE\u8303\u56F4\u6216STEP\u53C2\u6570\u3002");
  const start = jadeNumber(range[1]), stop = jadeNumber(range[2]), step = jadeNumber(stepLine[1]), n = gridCount(start, stop, step);
  const scans = [];
  let blockStart = start, blockStop = stop, blockStep = step, time = jadeNumber(stepLine[2]);
  let values = [], segmented = false;
  at2++;
  function flush() {
    if (!values.length) return;
    requireJade(values.length === gridCount(blockStart, blockStop, blockStep), "Philips1700\u5206\u6BB5\u70B9\u6570\u4E0E\u8303\u56F4\u4E0D\u4E00\u81F4\u3002");
    requireJade(!segmented || time > 0, "Philips1700\u5206\u6BB5\u8BA1\u65F6\u5F02\u5E38\u3002");
    scans.push({
      start: blockStart,
      stop: blockStop,
      step: blockStep,
      values: segmented ? values.map((y) => y / time) : values,
      countTime: segmented ? 1 : time,
      unit: segmented ? "cps" : void 0,
      warnings: segmented ? ["\u5206\u6BB5\u6570\u636E\u5206\u522B\u5BFC\u5165\uFF0C\u672A\u63D2\u503C\u62FC\u63A5\u3002"] : []
    });
    requireJade(scans.length <= 32, "\u5206\u6BB5\u8D85\u8FC732\u4E2A\u3002");
    values = [];
  }
  for (; at2 < lines.length; at2++) {
    const line = lines[at2];
    if (!line.trim() || /^\s*-{6}/.test(line)) continue;
    if (/^\s*(?:SCAN A|STEP S|SAMPLE\s*:)/i.test(line)) {
      if (values.length) flush();
      segmented = true;
      const range2 = /^\s*SCAN A[^:]*:\s*([\d.]+)\s*-\s*([\d.]+)/i.exec(line);
      const steps = /^\s*(?:STEP S|SAMPLE)[^:]*:\s*([^,]+),\s*(.*)/i.exec(line);
      if (range2) {
        blockStart = jadeNumber(range2[1]);
        blockStop = jadeNumber(range2[2]);
      } else {
        requireJade(steps, "Philips1700\u5206\u6BB5\u5934\u5F02\u5E38\u3002");
        blockStep = jadeNumber(steps[1]);
        time = jadeNumber(steps[2]);
      }
      continue;
    }
    requireJade(/^\s*[+-]?(?:\d|\.)/.test(line), "Philips1700\u5305\u542B\u672A\u77E5\u6570\u636E\u8BB0\u5F55\u3002");
    const angle = jadeNumber(line.slice(0, 8)), row = [];
    const required2 = gridCount(blockStart, blockStop, blockStep);
    for (let k = 0; k < 5 && values.length + row.length < required2; k++) {
      const cell = line.slice(9 + k * 13, 21 + k * 13).trim();
      if (cell) row.push(jadeNumber(cell));
    }
    requireJade(row.length > 0 && Math.abs(angle - (blockStart + values.length * blockStep)) < Math.max(1e-4, blockStep * 0.05), "Philips1700\u884C\u5750\u6807\u5F02\u5E38\u3002");
    for (const value of row) values.push(value);
  }
  flush();
  requireJade(scans.length > 0 && (segmented || scans[0].values.length === n), "Philips1700\u6570\u636E\u4E0D\u5B8C\u6574\u3002");
  return scans;
}
function rintASCII(content) {
  const lines = linesOf(content), scans = [];
  let title = "", at2 = 0;
  while (at2 < lines.length) {
    const f2 = /* @__PURE__ */ new Map();
    let begin = false, count = false;
    for (; at2 < lines.length; at2++) {
      const s = lines[at2].trim();
      if (!s) continue;
      if (/^\*EOF/.test(s)) {
        requireEmptyTail(lines, at2 + 1);
        return scans;
      }
      const m = /^(\*[^=]+)=(.*)$/.exec(s);
      if (/^\*BEGIN/.test(s)) {
        requireJade(!begin, "RINT\u626B\u63CF\u5D4C\u5957\u3002");
        begin = true;
        continue;
      }
      if (/^\*COUNT/.test(s)) {
        requireJade(begin, "RINT\u7F3A\u5C11BEGIN\u3002");
        count = true;
        at2++;
        break;
      }
      requireJade(m, "RINT\u6587\u4EF6\u5934\u5F02\u5E38\u3002");
      const key = m[1].trim();
      if (key === "*SAMPLE") title = m[2].trim();
      else {
        requireJade(!f2.has(key), `RINT\u91CD\u590D\u5B57\u6BB5 ${key}\u3002`);
        f2.set(key, m[2].trim());
      }
    }
    requireJade(count, "RINT\u7F3A\u5C11COUNT\u6570\u636E\u533A\u3002");
    const start = fieldNumber(f2, "*START"), stop = fieldNumber(f2, "*STOP"), step = fieldNumber(f2, "*STEP");
    const n = gridCount(start, stop, step), data = dataValues(lines, at2, n);
    at2 = data.next;
    scans.push({ title, start, stop, step: signedStep(start, stop, step), values: data.values });
    requireJade(scans.length <= 32, "\u626B\u63CF\u8D85\u8FC732\u4E2A\u3002");
  }
  return scans;
}
function taggedXY(content, pdf3) {
  const lines = linesOf(content), prefix = pdf3 ? "&" : "##";
  const result = [];
  let at2 = 0;
  while (at2 < lines.length) {
    if (lines.slice(at2).every((l) => !l.trim())) break;
    const f2 = /* @__PURE__ */ new Map();
    let found = false;
    for (; at2 < lines.length; at2++) {
      const line = lines[at2].trim();
      if (!line) continue;
      const m = /^(?:##|&)([^=]+)=(.*)$/.exec(line);
      requireJade(m && line.startsWith(prefix), "\u5149\u8C31\u6807\u7B7E\u5934\u635F\u574F\u6216\u683C\u5F0F\u9009\u62E9\u4E0D\u5339\u914D\u3002");
      const key = m[1].trim().toUpperCase();
      requireJade(!f2.has(key), `\u91CD\u590D\u6807\u7B7E ${key}\u3002`);
      f2.set(key, m[2].trim());
      if (key === "XYDATA") {
        requireJade(!m[2].trim() || /^\(X\+\+\(Y\.\.Y\)\)$/i.test(m[2].trim()), "\u4EC5\u652F\u6301\u672A\u538B\u7F29X++(Y..Y)\u6570\u636E\u3002");
        at2++;
        found = true;
        break;
      }
    }
    requireJade(found, "\u7F3A\u5C11XYDATA\u3002");
    const n = pointCount(fieldNumber(f2, "NPOINTS")), start = fieldNumber(f2, "FIRSTX");
    const step = fieldNumber(f2, pdf3 ? "STEP SIZE" : "DELTAX"), stop = fieldNumber(f2, "LASTX");
    const factor = f2.has("YFACTOR") ? fieldNumber(f2, "YFACTOR") : 1, values = [];
    while (at2 < lines.length && values.length < n) {
      const line = lines[at2++].trim();
      if (!line) continue;
      const row = jadeNumbers(line);
      requireJade(row.length >= 2 && values.length + row.length - 1 <= n, "XYDATA\u70B9\u6570\u6216\u884C\u7ED3\u6784\u5F02\u5E38\u3002");
      requireJade(Math.abs(row[0] - (start + values.length * step)) <= Math.max(1e-4, Math.abs(step) * 0.05), "XYDATA\u884C\u9996\u89D2\u5EA6\u4E0E\u6B65\u957F\u4E0D\u4E00\u81F4\u3002");
      for (let i = 1; i < row.length; i++) values.push(row[i] * factor);
    }
    requireJade(values.length === n, "XYDATA\u88AB\u622A\u65AD\u3002");
    result.push({
      title: f2.get("TITLE") ?? f2.get("SAMPLE IDENT"),
      start,
      stop,
      step,
      values,
      wavelength: f2.has("WAVELENGTH") ? fieldNumber(f2, "WAVELENGTH") : null,
      countTime: f2.has("COUNT TIME") ? fieldNumber(f2, "COUNT TIME") : void 0,
      unit: /^(counts|cps)$/i.test(f2.get("YUNITS") ?? "") ? f2.get("YUNITS").toLowerCase() : void 0
    });
    while (at2 < lines.length && (!lines[at2].trim() || /^##END\s*=/.test(lines[at2].trim()))) at2++;
  }
  return result;
}
function simpleLegacy(content, id) {
  const lines = linesOf(content);
  requireJade(lines.length >= 3, "\u6587\u4EF6\u5934\u4E0D\u5B8C\u6574\u3002");
  const title = lines[0];
  if (id === 30027) {
    const h2 = jadeNumbers(lines[2]);
    requireJade(h2.length >= 4, "SHADOW\u626B\u63CF\u5934\u4E0D\u5B8C\u6574\u3002");
    const n2 = gridCount(h2[0], h2[1], Math.abs(h2[2])), data = dataValues(lines, 3, n2);
    requireEmptyTail(lines, data.next);
    return [{ title, start: h2[0], stop: h2[1], step: signedStep(h2[0], h2[1], h2[2]), countTime: h2[3], values: data.values }];
  }
  if (id === 30064) {
    const h2 = jadeNumbers(lines[1]);
    requireJade(h2.length >= 6, "Scintag\u626B\u63CF\u5934\u4E0D\u5B8C\u6574\u3002");
    const n2 = gridCount(h2[0], h2[1], h2[2]), rows2 = lines.slice(7).filter((s) => s.trim());
    requireJade(rows2.length === n2, "Scintag\u6570\u636E\u884C\u6570\u4E0D\u4E00\u81F4\u3002");
    const values = rows2.map((s) => jadeNumber(s.slice(10, 19)));
    return [{ title, start: h2[0], stop: h2[1], step: h2[2], countTime: h2[3], values }];
  }
  const h = consumeAll(lines, 3);
  requireJade(h.length >= 9, "Newmod\u6570\u503C\u5934\u4E0D\u5B8C\u6574\u3002");
  const start = h[4], stop = h[5], step = h[6], n = gridCount(start, stop, step);
  requireJade(h.length === 7 + n, "Newmod\u70B9\u6570\u4E0D\u4E00\u81F4\u3002");
  return [{ title, start, stop, step, values: h.slice(7), warnings: ["\u8BE5\u6587\u4EF6\u662FNewmod\u6559\u5B66/\u6A21\u62DF\u7ED3\u679C\uFF0C\u4E0D\u4F5C\u4E3A\u5B9E\u6D4B\u6570\u636E\u6765\u6E90\u3002"] }];
}
function databox(content) {
  const lines = linesOf(content);
  const first = lines.findIndex((s) => s.trim() && !/^Dump/.test(s));
  requireJade(first >= 0, "Databox\u4E3A\u7A7A\u3002");
  const title = lines[first].slice(2), blocks = /* @__PURE__ */ new Map();
  let seq = 1, at2 = first + 1;
  for (; at2 < lines.length; at2++) {
    const line = lines[at2].toUpperCase();
    const sn = /SEQUENCE #\s*(\d+)/.exec(line);
    if (sn) {
      seq = Number(sn[1]);
      requireJade(seq >= 1 && seq <= 32, "Databox\u5E8F\u5217\u53F7\u5F02\u5E38\u3002");
      continue;
    }
    if (/^DATA/.test(line)) {
      at2++;
      break;
    }
    const key = line.slice(0, 4);
    if (!["INIT", "FINA", "STEP", "COUN"].includes(key) || line.includes("UNDEFINDED")) continue;
    const f2 = blocks.get(seq) ?? /* @__PURE__ */ new Map();
    requireJade(!f2.has(key), "Databox\u53C2\u6570\u91CD\u590D\u3002");
    f2.set(key, jadeNumber(line.slice(15)));
    blocks.set(seq, f2);
  }
  requireJade(blocks.size > 0, "Databox\u7F3A\u5C11\u5E8F\u5217\u53C2\u6570\u3002");
  const pairs = /* @__PURE__ */ new Map();
  for (; at2 < lines.length; at2++) {
    const line = lines[at2];
    if (!line.trim()) continue;
    if (line.includes("(U")) {
      requireEmptyTail(lines, at2 + 1);
      break;
    }
    const x = jadeNumber(line.slice(5, 14)), y = jadeNumber(line.slice(17));
    requireJade(!pairs.has(x), "Databox\u91CD\u590D\u89D2\u5EA6\u3002");
    pairs.set(x, y);
  }
  const angles = [...pairs.keys()].sort((a, b) => a - b);
  function findAngle(x) {
    let lo = 0, hi = angles.length;
    while (lo < hi) {
      const mid = lo + hi >>> 1;
      if (angles[mid] < x) lo = mid + 1;
      else hi = mid;
    }
    return [angles[lo], angles[lo - 1]].find((k) => k !== void 0 && Math.abs(k - x) <= 1e-4);
  }
  return [...blocks.values()].map((f2) => {
    const start = fieldNumber(fAsString(f2), "INIT"), stop = fieldNumber(fAsString(f2), "FINA"), step = fieldNumber(fAsString(f2), "STEP");
    const n = gridCount(start, stop, step), values = Array.from({ length: n }, (_, i) => {
      const x = start + i * step, key = findAngle(x);
      requireJade(key !== void 0, "Databox\u5E8F\u5217\u5B58\u5728\u7F3A\u5931\u70B9\u3002");
      return pairs.get(key);
    });
    return { title, start, stop, step, values, countTime: f2.get("COUN") };
  });
}
function fAsString(f2) {
  return new Map([...f2].map(([k, v]) => [k, String(v)]));
}
function cifTokens(content) {
  const tokens = [];
  const re = /(?:^|\n);[^\n]*\n[\s\S]*?\n;[^\n]*|#[^\n]*|'[^'\n]*'|"[^"\n]*"|[^\s]+/g;
  for (const m of content.matchAll(re)) {
    const t = m[0].trim();
    if (!t || t.startsWith("#")) continue;
    tokens.push(t.startsWith(";") ? t.slice(1, t.lastIndexOf(";")).trim() : /^['"]/.test(t) ? t.slice(1, -1) : t);
    requireJade(tokens.length <= 2e6, "CIF\u8BB0\u5F55\u8FC7\u591A\u3002");
  }
  return tokens;
}
function cif(content) {
  const tokens = cifTokens(content), scans = [];
  let fields3 = /* @__PURE__ */ new Map(), loops = [];
  function flush() {
    for (const loop of loops) {
      const yi = loop.names.findIndex((k) => /^_pd_(?:meas_counts_total|meas_intensity_total|proc_intensity_total|proc_intensity_net)$/.test(k));
      if (yi < 0) continue;
      const xi = loop.names.findIndex((k) => /^_pd_(?:meas_2theta_scan|proc_2theta_corrected)$/.test(k));
      const values = loop.rows.map((row) => jadeNumber(row[yi])), n = pointCount(values.length);
      const get = (...keys) => {
        for (const key of keys) if (fields3.has(key)) return jadeNumber(fields3.get(key));
        return void 0;
      };
      const x = xi >= 0 ? loop.rows.map((row) => jadeNumber(row[xi])) : void 0;
      const start = x?.[0] ?? get("_pd_meas_2theta_range_min", "_pd_proc_2theta_range_min");
      const step = x ? x[1] - x[0] : get("_pd_meas_2theta_range_inc", "_pd_proc_2theta_range_inc");
      requireJade(start !== void 0 && step !== void 0, "CIF\u7F3A\u5C112\u03B8\u5750\u6807\u6216\u8303\u56F4/\u6B65\u957F\u3002");
      const declared = get("_pd_meas_number_of_points", "_pd_proc_number_of_points");
      requireJade(declared === void 0 || declared === n, "CIF\u58F0\u660E\u70B9\u6570\u4E0D\u4E00\u81F4\u3002");
      scans.push({
        title: fields3.get("_chemical_name_common") ?? fields3.get("_pd_block_id"),
        start,
        step,
        x,
        values,
        wavelength: get("_diffrn_radiation_wavelength", "_pd_proc_wavelength"),
        unit: loop.names[yi].includes("counts") ? "counts" : void 0
      });
    }
    fields3 = /* @__PURE__ */ new Map();
    loops = [];
  }
  for (let i = 0; i < tokens.length; ) {
    const key = tokens[i].toLowerCase();
    if (key.startsWith("data_")) {
      flush();
      i++;
      continue;
    }
    if (key === "loop_") {
      i++;
      const names = [];
      while (i < tokens.length && tokens[i].startsWith("_")) names.push(tokens[i++].toLowerCase());
      requireJade(names.length > 0 && names.length <= 256, "CIF loop\u5217\u540D\u5F02\u5E38\u3002");
      const flat = [];
      while (i < tokens.length && !/^(?:_|loop_$|data_|save_|stop_$)/i.test(tokens[i])) flat.push(tokens[i++]);
      requireJade(flat.length % names.length === 0, "CIF loop\u88AB\u622A\u65AD\u3002");
      const rows2 = [];
      for (let j = 0; j < flat.length; j += names.length) rows2.push(flat.slice(j, j + names.length));
      loops.push({ names, rows: rows2 });
      continue;
    }
    if (key.startsWith("_")) {
      requireJade(i + 1 < tokens.length && !tokens[i + 1].startsWith("_"), "CIF\u5B57\u6BB5\u7F3A\u5C11\u503C\u3002");
      requireJade(!fields3.has(key), "CIF\u5B57\u6BB5\u91CD\u590D\u3002");
      fields3.set(key, tokens[i + 1]);
      i += 2;
      continue;
    }
    i++;
  }
  flush();
  requireJade(scans.length > 0, "CIF\u4E2D\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u7C89\u672B\u884D\u5C04\u5F3A\u5EA6\u8C31\u3002");
  return scans;
}
function parseJadeText(content, id) {
  requireJade(!content.includes("\0"), "\u6587\u672C\u5305\u542B\u4E8C\u8FDB\u5236\u7A7A\u5B57\u7B26\u3002");
  switch (id) {
    case 30021:
    case 30022:
    case 30023:
      return mdi(content);
    case 30053:
      return pcAPD(content);
    case 30055:
      return philips1710(content);
    case 30056:
      return philips1700(content);
    case 30032:
      return rintASCII(content);
    case 30070:
      return taggedXY(content, true);
    case 30073:
      return taggedXY(content, false);
    case 30027:
    case 30064:
    case 30072:
      return simpleLegacy(content, id);
    case 30026:
      return databox(content);
    case 30071:
      return cif(content);
    default:
      throw new Error("\u6240\u9009\u683C\u5F0F\u4E0D\u662F\u53EF\u8BFB\u53D6\u7684\u6587\u672C\u5E03\u5C40\u3002");
  }
}

// src/modules/xrd/jadeBinaryParser.ts
var f = Math.fround;
function scanCount(n) {
  requireJade(Number.isInteger(n) && n >= 1 && n <= 32, "\u6587\u4EF6\u626B\u63CF\u6570\u5F02\u5E38\u6216\u8D85\u8FC732\u4E2A\u3002");
  return n;
}
function endOfFile(b, end) {
  requireJade(end === b.bytes.length, "\u6570\u636E\u533A\u540E\u6709\u672A\u8BC6\u522B\u8BB0\u5F55\uFF0C\u672A\u5BFC\u5165\u534A\u4EFD\u6587\u4EF6\u3002");
}
function makeScan(b, start, stop, step, time, at2, n, title, read = (p) => b.f32(p), stride = 4) {
  pointCount(n);
  requireJade(step > 0 && Number.isFinite(time), "\u626B\u63CF\u6B65\u957F\u6216\u8BA1\u65F6\u5F02\u5E38\u3002");
  return { start, stop, step: start > stop ? -step : step, countTime: time, values: b.array(at2, n, read, stride), title };
}
function rigakuPC(b, vax) {
  b.need(0, 200);
  const dec = vax || b.text(196, 4) === "DECB";
  const real = (p) => dec ? b.vax(p) : b.f32(p);
  const stop = real(80), start = real(136), step = real(140), n = pointCount(b.i16(144)), time = real(148);
  requireJade(Math.abs(gridCount(start, stop, step) - n) <= 1, "Rigaku PC/VAX\u8303\u56F4\u4E0E\u70B9\u6570\u4E0D\u4E00\u81F4\u3002");
  endOfFile(b, 200 + n * 4);
  return [makeScan(b, start, stop, step, time, 200, n, b.text(24, 40), real)];
}
function philipsAPD(b, sd) {
  b.need(0, 250);
  const stepCode = b.i16(128);
  let step, start, stop;
  if (stepCode > 0) {
    step = stepCode * 5e-3;
    start = b.i16(130) * 5e-3;
    stop = b.i16(132) * 5e-3;
  } else {
    step = f(b.f64(214));
    start = f(b.f64(222));
    stop = f(b.f64(230));
  }
  const n = gridCount(start, stop, step, false), at2 = sd ? 810 : 250;
  endOfFile(b, at2 + n * 2);
  const scan = makeScan(b, start, stop, step, b.i16(134) * 0.05, at2, n, b.text(146, 20), (p) => (b.i16(p) / 10) ** 2, 2);
  return [scan];
}
function philips2D(b) {
  b.need(0, 524);
  const start = b.i16(52) * 5e-3, stop = b.i16(54) * 5e-3, step = b.i16(58) * 5e-3;
  const n = gridCount(start, stop, step);
  let at2 = 524;
  const values = [];
  for (let i = 0; i < n; i++) {
    values.push((b.i16(at2) / 10) ** 2);
    at2 += 2;
    if ((i + 1) % 250 === 0) {
      b.need(at2, 12);
      at2 += 12;
    }
  }
  endOfFile(b, at2);
  return [{ start, stop, step, values, title: b.text(332, 100) }];
}
function siemensV2(b) {
  b.need(0, 156);
  const count = scanCount(b.i16(152)), scans = [];
  let base = 4;
  for (let i = 0; i < count; i++) {
    const n = pointCount(b.i16(base)), time = b.f32(base + 4), step = b.f32(base + 8), start = b.f32(base + 20);
    const at2 = base + 152;
    const s = makeScan(b, start, start + (n - 1) * step, step, time, at2, n, b.text(base + 36, 32));
    scans.push(s);
    base = at2 + n * 4;
  }
  endOfFile(b, base);
  return scans;
}
function siemensV3(b) {
  b.need(0, 256);
  const count = scanCount(b.i16(4)), title = b.text(8, 32), scans = [];
  let base = 256;
  for (let i = 0; i < count; i++) {
    const length = b.i16(base), n = pointCount(b.i16(base + 2));
    requireJade(length >= 60, "Siemens\u626B\u63CF\u5934\u957F\u5EA6\u5F02\u5E38\u3002");
    b.need(base, length);
    const time = b.f32(base + 8), step = b.f32(base + 12);
    let start;
    for (let axis3 = 1; axis3 <= 6; axis3++) {
      const x = b.f32(base + 12 + axis3 * 4);
      if (x > 0 && start === void 0) start = x;
    }
    requireJade(start !== void 0, "Siemens\u626B\u63CF\u8F74\u8D77\u70B9\u4E0D\u660E\u786E\u3002");
    scans.push(makeScan(b, start, start + (n - 1) * step, step, time, base + length, n, title));
    base += length + n * 4;
  }
  endOfFile(b, base);
  return scans;
}
function diffracPlus(b) {
  b.need(0, 712);
  const count = scanCount(b.i16(12)), scans = [];
  let base = 712;
  const title = b.text(326, 60);
  for (let i = 0; i < count; i++) {
    const header = b.i32(base), n = pointCount(b.i32(base + 4)), stride = b.i32(base + 252), extra = b.i32(base + 256);
    requireJade(header >= 260 && header <= 1024 * 1024 && stride >= 4 && stride <= 20 && extra >= 0, "Diffrac-Plus\u5757\u7ED3\u6784\u5F02\u5E38\u3002");
    const start = f(b.f64(base + 16)), step = f(b.f64(base + 176)), time = f(b.f64(base + 192));
    const at2 = base + header + extra;
    b.need(base, header + extra + n * stride);
    scans.push(makeScan(b, start, start + (n - 1) * step, step, time, at2, n, title, (p) => b.f32(p), stride));
    base = at2 + n * stride;
  }
  endOfFile(b, base);
  return scans;
}
function rintRaw(b) {
  const scans = [];
  let base = 2434;
  const anode = b.text(1010, 2);
  requireJade(/^[A-Za-z ]{0,2}$/.test(anode), "RINT\u9776\u6750\u5B57\u6BB5\u5F02\u5E38\u3002");
  while (base < b.bytes.length) {
    requireJade(scans.length < 32, "\u626B\u63CF\u8D85\u8FC732\u4E2A\u3002");
    b.need(base, 624);
    const start = b.f32(base + 570), stop = b.f32(base + 574), step = b.f32(base + 578), time = b.f32(base + 582);
    const n = gridCount(start, stop, step);
    scans.push(makeScan(b, start, stop, step, time, base + 624, n, b.text(base + 30, 40)));
    base += 624 + n * 4;
    if (base < b.bytes.length) {
      b.need(base, 80);
      base += 80;
    }
  }
  endOfFile(b, base);
  return scans;
}
function rint2000(b) {
  const count = scanCount(b.i16(78)), scans = [];
  let base = count > 1 ? 2196 : 2136;
  const title = b.text(104, 20);
  for (let i = 0; i < count; i++) {
    b.need(base, 1021);
    const start = b.f32(base + 826), stop = b.f32(base + 830), step = b.f32(base + 834), time = b.f32(base + 838);
    const n = gridCount(start, stop, step);
    const at2 = base + 1022;
    scans.push(makeScan(b, start, stop, step, time, at2, n, `${title} ${b.text(base + 38, 20)}`.trim()));
    base = at2 + n * 4;
  }
  endOfFile(b, base);
  return scans;
}
function scintagPC(b, vax) {
  b.need(0, 204);
  const scale = b.i16(104);
  requireJade(scale >= 500 && scale <= 3200, "Scintag\u89D2\u5EA6\u6BD4\u4F8B\u5B57\u6BB5\u5F02\u5E38\u3002");
  const start = b.i32(80) / scale, stop = b.i32(84) / scale, step = b.i32(88) / scale;
  const n = gridCount(start, stop, step);
  endOfFile(b, 204 + n * 8);
  const speed = vax ? b.vax(92) : b.f32(92);
  requireJade(speed > 0, "Scintag\u626B\u63CF\u901F\u5EA6\u5F02\u5E38\u3002");
  return [makeScan(b, start, stop, step, speed, 204, n, b.text(0, 80), (p) => b.i32(p), 8)];
}
function microPowd(b) {
  b.need(0, 338);
  const start = b.f32(326), stop = b.f32(330), n = 8001, step = (stop - start) / 8e3;
  endOfFile(b, 338 + n * 2);
  const s = makeScan(b, start, stop, step, 1, 338, n, b.text(2, 80), (p) => b.i16(p), 2);
  requireJade(s.values.every((y) => y >= 0 && y < 1e4), "Micro-POWD\u8BA1\u6570\u8D85\u51FA\u6B64\u5E03\u5C40\u8303\u56F4\u3002");
  return [s];
}
function jadeBin(b) {
  requireJade(b.text(0, 2) === "J4", "\u4E0D\u652F\u6301\u6B64JADE\u4E8C\u8FDB\u5236\u7248\u672C\u3002");
  b.need(0, 110);
  const start = b.f32(84), stop = b.f32(88), step = b.f32(92), time = b.f32(96), n = pointCount(b.i16(100));
  const direction = b.i32(106);
  requireJade(direction === 0 || direction === -1, "JADE\u4E8C\u8FDB\u5236\u65B9\u5411\u6807\u8BB0\u5F02\u5E38\u3002");
  endOfFile(b, 110 + n * 4);
  const result = makeScan(b, start, stop, step, time, 110, n, b.text(2, 80), (p) => b.i32(p));
  if (direction === -1) result.values.reverse();
  return [result];
}
function siemensVAX(b) {
  requireJade(b.i16(2) === 1, "Siemens VAX\u7248\u672C\u5B57\u6BB5\u4E0D\u652F\u6301\u3002");
  const blockType = b.i16(48), highTemp = b.text(176, 4) === "HTMP";
  const parameterBase = highTemp || blockType === 8 ? b.i16(224) : b.i16(660);
  const count = scanCount(parameterBase);
  requireJade(parameterBase > 0, "Siemens VAX\u53C2\u6570\u533A\u5F02\u5E38\u3002");
  const title = b.text(highTemp || blockType === 8 ? 252 : 684, 60), scans = [];
  let at2 = 4 * (216 + parameterBase * 24);
  for (let i = 0; i < count; i++) {
    const p = (216 + i * 24) * 4;
    const start = b.vax(p), stop = b.vax(p + 4), step = b.vax(p + 8), n = gridCount(start, stop, step), time = b.vax(p + 36);
    scans.push(makeScan(b, start, stop, step, time, at2, n, title, (pos) => b.vax(pos)));
    at2 += n * 4;
  }
  endOfFile(b, at2);
  return scans;
}
function scintagNT(b) {
  const version = Math.round(b.f64(28));
  requireJade(version >= 1 && version <= 12, "Scintag NT\u7248\u672C\u4E0D\u652F\u6301\u3002");
  let pos = 0, start = 999, stop = -999, time = 1;
  function i32() {
    const n2 = b.i32(pos);
    pos += 4;
    return n2;
  }
  function f64() {
    const n2 = b.f64(pos);
    pos += 8;
    return n2;
  }
  function skip(n2) {
    b.need(pos, n2);
    pos += n2;
  }
  function string(max) {
    const n2 = i32();
    requireJade(n2 >= 1 && n2 <= max, "Scintag\u5B57\u7B26\u4E32\u957F\u5EA6\u5F02\u5E38\u3002");
    const v = b.text(pos, n2);
    pos += n2;
    return v;
  }
  if (version >= 9) {
    pos = 784;
    const axes = scanCount(i32());
    i32();
    f64();
    for (let i = 0; i < axes; i++) {
      if (i) skip(12);
      start = Math.min(start, f64());
      stop = Math.max(stop, f64());
      const flag = i32();
      if (!flag) i32();
      time = f64();
    }
    skip(28);
    f64();
    skip(144);
  } else {
    pos = 632;
    start = f64();
    stop = f64();
    const flag = i32();
    if (flag !== 1) i32();
    skip(36);
    f64();
    skip(version > 1 ? 144 : 160);
  }
  const title = string(version >= 9 ? 512 : 10240);
  string(version >= 9 ? 512 : 10240);
  const record = pos + 20, step = b.f64(record);
  let at2;
  if (version === 3) at2 = record + 96;
  else if (version === 9) at2 = record + 229;
  else if (version === 11 || version === 12) {
    pos = record + 229;
    for (let i = 0; i < 4; i++) {
      const n2 = i32();
      requireJade(n2 >= 0, "Scintag\u8BB0\u5F55\u504F\u79FB\u5F02\u5E38\u3002");
      skip(n2);
    }
    const last = i32();
    requireJade(last >= 1 && last <= 9, "Scintag\u8BB0\u5F55\u5C3E\u957F\u5EA6\u5F02\u5E38\u3002");
    at2 = pos + last + 52 + (version === 12 ? 4 : 0);
  } else at2 = record + 60;
  const n = pointCount(b.i32(at2)), expected = gridCount(start, stop, step);
  at2 += 4;
  requireJade(Math.abs(n - expected) <= 1, "Scintag NT\u70B9\u6570\u4E0E\u89D2\u5EA6\u8303\u56F4\u4E0D\u4E00\u81F4\u3002");
  endOfFile(b, at2 + n * 8);
  return [makeScan(b, start, stop, step, time, at2, n, title, (p) => b.i32(p), 8)];
}
function parseJadeBinary(bytes, id) {
  const b = new JadeBytes(bytes);
  switch (id) {
    case 30024:
      return jadeBin(b);
    case 30028:
      return microPowd(b);
    case 30031:
      return rint2000(b);
    case 30033:
      return rintRaw(b);
    case 30034:
      return rigakuPC(b, false);
    case 30035:
      return rigakuPC(b, true);
    case 30041:
      return diffracPlus(b);
    case 30042:
      return siemensVAX(b);
    case 30043:
      return siemensV2(b);
    case 30044:
      return siemensV3(b);
    case 30051:
      return philipsAPD(b, false);
    case 30052:
      return philipsAPD(b, true);
    case 30054:
      return philips2D(b);
    case 30061:
      return scintagNT(b);
    case 30062:
      return scintagPC(b, false);
    case 30063:
      return scintagPC(b, true);
    default:
      throw new Error("\u6240\u9009\u683C\u5F0F\u4E0D\u662F\u4E8C\u8FDB\u5236\u5E03\u5C40\u3002");
  }
}
var JADE_BINARY_IDS = [30024, 30028, 30031, 30033, 30034, 30035, 30041, 30042, 30043, 30044, 30051, 30052, 30054, 30061, 30062, 30063];

// src/modules/xrd/rasxArchive.ts
var LIMIT = 20 * 1024 * 1024;
function check(ok) {
  if (!ok) throw new Error("RASX \u6570\u636E\u5305\u635F\u574F\u3001\u8D85\u9650\u6216\u4F7F\u7528\u4E86\u4E0D\u652F\u6301\u7684 ZIP \u683C\u5F0F\u3002");
}
function decodeRigakuText(bytes) {
  const encoding = bytes[0] === 255 && bytes[1] === 254 ? "utf-16le" : bytes[0] === 254 && bytes[1] === 255 ? "utf-16be" : "utf-8";
  return new TextDecoder(encoding, { fatal: true }).decode(bytes).replace(/^\uFEFF/, "");
}
function crc32(bytes) {
  let crc = 4294967295;
  for (const byte of bytes) {
    crc ^= byte;
    for (let i = 0; i < 8; i++) crc = crc >>> 1 ^ (crc & 1 ? 3988292384 : 0);
  }
  return (crc ^ 4294967295) >>> 0;
}
async function readRASXArchive(bytes) {
  check(bytes.length >= 22 && bytes.length <= LIMIT);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let end = bytes.length - 22;
  for (; end >= Math.max(0, bytes.length - 65557); end--) {
    if (view.getUint32(end, true) === 101010256 && end + 22 + view.getUint16(end + 20, true) === bytes.length) break;
  }
  check(end >= Math.max(0, bytes.length - 65557));
  const count = view.getUint16(end + 10, true), size = view.getUint32(end + 12, true), offset = view.getUint32(end + 16, true);
  check(view.getUint16(end + 4, true) === 0 && view.getUint16(end + 6, true) === 0 && view.getUint16(end + 8, true) === count && count >= 1 && count <= 128 && offset + size === end);
  const entries = [];
  const names = /* @__PURE__ */ new Set();
  let cursor = offset, total = 0;
  for (let i = 0; i < count; i++) {
    check(cursor + 46 <= end && view.getUint32(cursor, true) === 33639248);
    const flags = view.getUint16(cursor + 8, true), method = view.getUint16(cursor + 10, true);
    const compressed = view.getUint32(cursor + 20, true), length = view.getUint32(cursor + 24, true);
    const nameLength = view.getUint16(cursor + 28, true), extra = view.getUint16(cursor + 30, true), comment = view.getUint16(cursor + 32, true);
    check(cursor + 46 + nameLength + extra + comment <= end && view.getUint16(cursor + 34, true) === 0);
    const name = decodeRigakuText(bytes.subarray(cursor + 46, cursor + 46 + nameLength));
    total += length;
    check(!(flags & ~2056) && [0, 8].includes(method) && total <= LIMIT && compressed <= LIMIT && !names.has(name) && !name.startsWith("/") && !name.includes("\\") && !name.split("/").includes(".."));
    names.add(name);
    entries.push({ name, flags, method, compressed, length, crc: view.getUint32(cursor + 16, true), local: view.getUint32(cursor + 42, true) });
    cursor += 46 + nameLength + extra + comment;
  }
  check(cursor === end);
  const result = /* @__PURE__ */ new Map();
  const spans = [];
  for (const entry of entries) {
    const at2 = entry.local;
    check(at2 + 30 <= offset && view.getUint32(at2, true) === 67324752 && view.getUint16(at2 + 6, true) === entry.flags && view.getUint16(at2 + 8, true) === entry.method);
    const nameLength = view.getUint16(at2 + 26, true), extra = view.getUint16(at2 + 28, true), start = at2 + 30 + nameLength + extra;
    check(start + entry.compressed <= offset && decodeRigakuText(bytes.subarray(at2 + 30, at2 + 30 + nameLength)) === entry.name);
    check(!spans.some(([lo, hi]) => at2 < hi && start + entry.compressed > lo));
    spans.push([at2, start + entry.compressed]);
    if (!(entry.flags & 8)) check(view.getUint32(at2 + 14, true) === entry.crc && view.getUint32(at2 + 18, true) === entry.compressed && view.getUint32(at2 + 22, true) === entry.length);
    if (!["root.xml", "Data0/Profile0.txt", "Data0/MesurementConditions0.xml"].includes(entry.name)) continue;
    const compressed = bytes.slice(start, start + entry.compressed);
    let decoded = compressed;
    if (entry.method === 8) {
      if (typeof DecompressionStream === "undefined") throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 RASX \u89E3\u538B\uFF0C\u8BF7\u66F4\u65B0\u6D4F\u89C8\u5668\u6216\u52A0\u8F7D\u4EEA\u5668\u5BFC\u51FA\u7684 TXT\u3002");
      const reader = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate-raw")).getReader();
      const chunks = [];
      let length = 0;
      try {
        while (true) {
          const chunk = await reader.read();
          if (chunk.done) break;
          length += chunk.value.length;
          check(length <= entry.length && length <= LIMIT);
          chunks.push(chunk.value);
        }
      } catch (error) {
        await reader.cancel().catch(() => {
        });
        throw error;
      }
      decoded = new Uint8Array(length);
      let pos = 0;
      for (const chunk of chunks) {
        decoded.set(chunk, pos);
        pos += chunk.length;
      }
    }
    check(decoded.length === entry.length && crc32(decoded) === entry.crc);
    result.set(entry.name, decodeRigakuText(decoded));
  }
  if ([...names].some((name) => /^Data\d+\/Profile\d+\.txt$/.test(name) && name !== "Data0/Profile0.txt")) {
    throw new Error("RASX \u5305\u542B\u591A\u4E2A\u626B\u63CF\uFF0C\u5F53\u524D\u8BF7\u5728\u4EEA\u5668\u8F6F\u4EF6\u4E2D\u5206\u522B\u5BFC\u51FA\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u53EA\u53D6\u7B2C\u4E00\u4E2A\u626B\u63CF\u3002");
  }
  check(result.size === 3);
  return result;
}

// src/modules/xrd/jadeParser.ts
var binary = new Set(JADE_BINARY_IDS);
function parse(bytes, name, id) {
  return finishJade(binary.has(id) ? parseJadeBinary(bytes, id) : parseJadeText(decodeRigakuText(bytes), id), id, name);
}
function readJadeFile(bytes, name, choice = "auto") {
  if (choice !== "auto") {
    requireJade(JADE_FORMATS.some((f2) => f2.id === choice), "\u672A\u8BC6\u522B\u7684XRD\u683C\u5F0F\u3002");
    if (choice === 30025) return null;
    return parse(bytes, name, choice);
  }
  const sig = new TextDecoder("windows-1252").decode(bytes.subarray(0, 8));
  if (sig.startsWith("J4")) return parse(bytes, name, 30024);
  if (sig.startsWith("RAW1.01")) return parse(bytes, name, 30041);
  if (sig.startsWith("RAW2")) return parse(bytes, name, 30044);
  if (sig.startsWith("RAW ")) return parse(bytes, name, 30043);
  requireJade(!sig.startsWith("RAW4"), "RAW4\u4E0D\u5C5E\u4E8E\u6B64JADE5\u8BFB\u53D6\u5E03\u5C40\uFF0C\u8BF7\u5BFC\u51FA\u6587\u672C\u6570\u636E\u3002");
  const ext = name.split(".").pop()?.toLowerCase();
  let content;
  try {
    content = decodeRigakuText(bytes);
  } catch {
  }
  if (content !== void 0 && !content.includes("\0")) {
    let id;
    if (/^\s*RAWSCAN\s*$/im.test(content)) id = 30053;
    else if (/^\s*##(?:TITLE|XYDATA)\s*=/im.test(content)) id = 30073;
    else if (/^\s*&(?:TITLE|SAMPLE IDENT|XYDATA)\s*=/im.test(content)) id = 30070;
    else if (/^\s*data_/im.test(content) && /_pd_(?:meas|proc)_/i.test(content)) id = 30071;
    else if (/^\s*\*BEGIN/m.test(content)) id = 30032;
    else if (/^\s*LABEL\s+/m.test(content) && /^\s*RAD\s+/m.test(content)) id = 30055;
    else if (/^\s*MAXI/i.test(content) || /^\s*MAXI/im.test(content)) id = 30056;
    else if (/^Dump/m.test(content) && /^INIT/m.test(content)) id = 30026;
    else if (["mdi", "dif", "bkg"].includes(ext ?? "")) id = ext === "mdi" ? 30021 : ext === "dif" ? 30022 : 30023;
    else if (ext === "xda") id = 30027;
    else if (ext === "tru") id = 30072;
    if (id !== void 0) return parse(bytes, name, id);
  }
  const candidates = JADE_FORMATS.filter((f2) => f2.mask === `*.${ext}` && f2.id !== 30025);
  if (!candidates.length) return null;
  const matches = [];
  for (const candidate of candidates) {
    try {
      matches.push({ id: candidate.id, data: parse(bytes, name, candidate.id) });
    } catch {
    }
  }
  requireJade(matches.length !== 0, "\u6587\u4EF6\u4E0D\u7B26\u5408\u5DF2\u652F\u6301\u7684 XRD \u5E03\u5C40\uFF0C\u8BF7\u5BFC\u51FA\u4E3A TXT/CSV \u540E\u5BFC\u5165\u3002");
  if (matches.length === 1) return matches[0].data;
  const labels = matches.map((match) => JADE_FORMATS.find((format) => format.id === match.id).label);
  const note = `\u6587\u4EF6\u540C\u65F6\u7B26\u5408 ${matches.length} \u79CD\u65E7\u5E03\u5C40\uFF08${labels.join("\u3001")}\uFF09\uFF0C\u5DF2\u6309\u300C${labels[0]}\u300D\u5BFC\u5165\uFF1B\u82E5\u5CF0\u4F4D\u6216\u89D2\u5EA6\u5F02\u5E38\uFF0C\u8BF7\u5BFC\u51FA TXT/CSV \u540E\u91CD\u65B0\u5BFC\u5165\u3002`;
  return matches[0].data.map((scan) => ({ ...scan, report: { ...scan.report, warnings: [note, ...scan.report.warnings] } }));
  return matches[0].data;
}

// src/modules/xrd/parser.ts
var numeric3 = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
function number(value) {
  return value !== void 0 && numeric3.test(value.trim()) ? Number(value) : Number.NaN;
}
function inspectXRDText(content) {
  const rows2 = [];
  let header = null;
  let delimiter = null;
  let started = false;
  content.replace(/^\uFEFF/, "").split(/\r?\n/).forEach((raw, index) => {
    const text2 = raw.trim();
    if (!text2 || /^(#|\/\/|!)/.test(text2)) return;
    const current = text2.includes(";") ? "semicolon" : text2.includes("	") ? "tab" : text2.includes(",") ? "comma" : "space";
    const columns = (current === "semicolon" ? text2.split(";") : current === "tab" ? text2.split("	") : current === "comma" ? text2.split(",") : text2.split(/\s+/)).map((item) => item.trim());
    if (current === "semicolon" && columns.some((item) => /^[-+]?\d+,\d+$/.test(item))) {
      throw new Error(`\u7B2C ${index + 1} \u884C\u5305\u542B\u5C0F\u6570\u9017\u53F7\uFF0C\u8BF7\u5148\u8F6C\u6362\u4E3A\u5C0F\u6570\u70B9\u683C\u5F0F\u3002`);
    }
    if (!started && columns.every((item) => !Number.isFinite(number(item)))) {
      header = columns;
      return;
    }
    started = true;
    if (delimiter !== null && delimiter !== current) throw new Error(`\u7B2C ${index + 1} \u884C\u5206\u9694\u7B26\u4E0D\u4E00\u81F4\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u3002`);
    delimiter = current;
    rows2.push({ line: index + 1, columns });
  });
  if (!rows2.length) throw new Error("\u672A\u627E\u5230 XRD \u6570\u503C\u6570\u636E\u3002");
  return { rows: rows2, header, columnCount: rows2.reduce((max, row) => Math.max(max, row.columns.length), 0) };
}
function suggestXRDTextColumns(table) {
  const headers = table.header ?? [];
  const explicitAxes = headers.flatMap((header, i) => /2\s*(?:theta|θ)|two.?theta|衍射角/i.test(header) ? [i] : []);
  const wrongAxis2 = /^(?:d|q)\b|tof|time|d.spacing|wavelength|wavenumber|raman|frequency|energy|摇摆|omega|\bnm\b|cm[⁻^-]?1/i;
  if (!explicitAxes.length && wrongAxis2.test(headers[0] ?? "")) throw new Error("\u6587\u4EF6\u6A2A\u5750\u6807\u4E0E XRD 2\u03B8 \u6A21\u5757\u4E0D\u5339\u914D\u3002");
  const regular = Array.from({ length: table.columnCount }, (_, i) => i).filter((i) => {
    const values = table.rows.map((row) => number(row.columns[i]));
    return spectrumAxisShape(values).regular && values.every((x) => x >= 0 && x <= 180) && !/index|序号|point/i.test(headers[i] ?? "");
  });
  const xColumn = explicitAxes[0] ?? (regular.length === 1 ? regular[0] : 0);
  const signals = headers.flatMap((header, i) => i !== xColumn && /\b(?:intensity|counts?|cps)\b|强度|计数/i.test(header) && !/error|sigma|σ|uncertainty|误差/i.test(header) ? [i] : []);
  const intensityColumn = table.columnCount === 1 ? 0 : signals[0] ?? (xColumn === 0 ? 1 : 0);
  const xHeader = headers[xColumn] ?? "";
  if (wrongAxis2.test(xHeader)) throw new Error("\u6587\u4EF6\u6A2A\u5750\u6807\u4E0E XRD 2\u03B8 \u6A21\u5757\u4E0D\u5339\u914D\u3002");
  const angleUnit = /\brad(?:ians?)?\b|弧度/i.test(xHeader) ? "radian" : "degree";
  const signalHeader2 = headers[intensityColumn] ?? "";
  const intensityUnit = /\bcps\b|\bcounts?\s*\/\s*s\b/i.test(signalHeader2) ? "cps" : /\bcounts?\b|计数/i.test(signalHeader2) ? "counts" : void 0;
  const declared = explicitAxes.length === 1 || /\b(?:angle|degree|deg)\b|角度/i.test(xHeader) && !wrongAxis2.test(xHeader);
  const auto = table.columnCount === 2 ? declared || !table.header : table.columnCount > 2 && declared && signals.length === 1 && explicitAxes.length <= 1;
  return { auto, options: { xColumn, intensityColumn, angleUnit, ...intensityUnit ? { intensityUnit } : {} } };
}
function parseXRDText(content, fileName, options = {}) {
  const table = inspectXRDText(content);
  const single = table.columnCount === 1;
  const xColumn = options.xColumn ?? 0;
  const intensityColumn = options.intensityColumn ?? (single ? 0 : 1);
  for (const column of [xColumn, intensityColumn, options.uncertaintyColumn].filter((value) => value !== void 0)) {
    if (!Number.isInteger(column) || column < 0 || column >= table.columnCount) throw new Error("\u6240\u9009\u6570\u636E\u5217\u65E0\u6548\u3002");
  }
  if (!single && xColumn === intensityColumn) throw new Error("\u89D2\u5EA6\u5217\u548C\u5F3A\u5EA6\u5217\u4E0D\u80FD\u76F8\u540C\u3002");
  if (options.uncertaintyColumn !== void 0 && [xColumn, intensityColumn].includes(options.uncertaintyColumn)) throw new Error("\u4E0D\u786E\u5B9A\u5EA6\u5217\u5FC5\u987B\u72EC\u7ACB\u3002");
  if (options.uncertaintyColumn !== void 0 && options.uncertaintyKind !== "standardDeviation") throw new Error("\u8BF7\u786E\u8BA4\u4E0D\u786E\u5B9A\u5EA6\u5217\u4E3A\u5F3A\u5EA6\u7684\u6807\u51C6\u4E0D\u786E\u5B9A\u5EA6 \u03C3\uFF1B\u65B9\u5DEE\u6216\u6743\u91CD\u4E0D\u80FD\u76F4\u63A5\u4F5C\u4E3A \u03C3 \u5BFC\u5165\u3002");
  if (table.columnCount > 2 && options.intensityColumn === void 0) throw new Error("\u591A\u5217\u6587\u4EF6\u9700\u8981\u663E\u5F0F\u9009\u62E9\u89D2\u5EA6\u5217\u4E0E\u5F3A\u5EA6\u5217\uFF1B\u7B2C\u4E09\u5217\u4E0D\u4F1A\u81EA\u52A8\u89E3\u91CA\u4E3A\u4E0D\u786E\u5B9A\u5EA6\u3002");
  if (single && (!Number.isFinite(options.startAngle) || !Number.isFinite(options.angleStep) || options.angleStep <= 0)) throw new Error("\u5355\u5217\u5F3A\u5EA6\u9700\u8981\u586B\u5199\u8D77\u59CB\u89D2\u4E0E\u6B63\u7684\u89D2\u5EA6\u6B65\u957F\u3002");
  if (options.wavelengthAngstrom !== void 0 && (!Number.isFinite(options.wavelengthAngstrom) || options.wavelengthAngstrom <= 0)) throw new Error("\u6CE2\u957F\u5FC5\u987B\u4E3A\u6B63\u6570\uFF08\xC5\uFF09\u3002");
  if (table.header && /\b(q|d|tof)\b|d.spacing|time.of.flight/i.test(table.header[xColumn] ?? "")) throw new Error("\u6A2A\u5750\u6807\u4E0D\u662F\u9996\u7248\u652F\u6301\u7684 2\u03B8\uFF0C\u8BF7\u68C0\u67E5\u626B\u63CF\u7C7B\u578B\u3002");
  if (table.header && /wavelength|wavenumber|raman|frequency|energy|time|cm[⁻^-]?1|\bnm\b/i.test(table.header[xColumn] ?? "")) throw new Error("\u6A2A\u5750\u6807\u4E0E XRD 2\u03B8 \u6A21\u5757\u4E0D\u5339\u914D\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u3002");
  if (table.header && /rad|弧度/i.test(table.header[xColumn] ?? "") && options.angleUnit !== "radian") throw new Error("\u6587\u4EF6\u89D2\u5EA6\u6807\u4E3A\u5F27\u5EA6\uFF0C\u8BF7\u663E\u5F0F\u9009\u62E9 rad\u3002");
  const factor = options.angleUnit === "radian" ? 180 / Math.PI : 1;
  const invalidLines = [];
  const points = [];
  table.rows.forEach((row, index) => {
    const x = (single ? options.startAngle + index * options.angleStep : number(row.columns[xColumn])) * factor;
    const intensity = number(row.columns[intensityColumn]);
    const uncertainty = options.uncertaintyColumn === void 0 ? void 0 : number(row.columns[options.uncertaintyColumn]);
    if (!Number.isFinite(x) || x < 0 || x > 180 || !Number.isFinite(intensity) || uncertainty !== void 0 && (!Number.isFinite(uncertainty) || uncertainty < 0)) {
      invalidLines.push(row.line);
      return;
    }
    points.push(Object.freeze({ x, intensity, ...uncertainty === void 0 ? {} : { uncertainty } }));
  });
  if (invalidLines.length && options.invalidPolicy !== "skip") throw new Error(`\u65E0\u6548\u6570\u636E\u884C\uFF1A${invalidLines.join("\u3001")}\u3002\u8BF7\u4FEE\u6B63\u6216\u663E\u5F0F\u9009\u62E9\u8DF3\u8FC7\u3002`);
  if (points.length < 2) throw new Error("\u6709\u6548 XRD \u6570\u636E\u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u70B9\u3002");
  const reordered = points.some((point, index) => index > 0 && point.x < points[index - 1].x);
  if (reordered && options.orderPolicy !== "sort") throw new Error("\u89D2\u5EA6\u672A\u6309\u5347\u5E8F\u6392\u5217\uFF0C\u8BF7\u663E\u5F0F\u9009\u62E9\u6392\u5E8F\u3002");
  const sorted = [...points].sort((a, b) => a.x - b.x);
  const duplicateCount = sorted.length - new Set(sorted.map((point) => point.x)).size;
  if (duplicateCount && options.duplicatePolicy !== "mean") throw new Error(`\u53D1\u73B0 ${duplicateCount} \u4E2A\u91CD\u590D\u89D2\u5EA6\u70B9\uFF0C\u8BF7\u663E\u5F0F\u9009\u62E9\u5E73\u5747\u5408\u5E76\u3002`);
  if (duplicateCount && options.uncertaintyColumn !== void 0) throw new Error("\u542B\u4E0D\u786E\u5B9A\u5EA6\u7684\u91CD\u590D\u70B9\u4E0D\u80FD\u81EA\u52A8\u5E73\u5747\uFF0C\u8BF7\u5148\u9009\u62E9\u5408\u5E76\u65B9\u6CD5\u6216\u4FEE\u6B63\u6587\u4EF6\u3002");
  const buckets = /* @__PURE__ */ new Map();
  for (const point of sorted) {
    const bucket = buckets.get(point.x) ?? { sum: 0, count: 0, point };
    bucket.count++;
    bucket.sum += point.intensity / bucket.count - bucket.sum / bucket.count;
    buckets.set(point.x, bucket);
  }
  const result = Array.from(buckets.values(), (item) => Object.freeze({ ...item.point, intensity: item.sum }));
  if (result.some((point) => !Number.isFinite(point.intensity))) throw new Error("\u91CD\u590D\u70B9\u5408\u5E76\u53D1\u751F\u6570\u503C\u6EA2\u51FA\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u3002");
  if (result.length < 2) throw new Error("\u5408\u5E76\u540E\u4E0D\u540C\u89D2\u5EA6\u70B9\u4E0D\u8DB3\u3002");
  return {
    fileName,
    points: Object.freeze(result),
    metadata: { axis: "twoTheta", angleUnit: "degree", intensityUnit: options.intensityUnit?.trim() || "a.u.", wavelengthAngstrom: options.wavelengthAngstrom ?? null, wavelengthSource: options.wavelengthAngstrom === void 0 ? "unknown" : "user" },
    report: { sourceRows: table.rows.length, invalidLines, reordered, duplicateCount, warnings: [
      ...invalidLines.length ? [`\u663E\u5F0F\u8DF3\u8FC7 ${invalidLines.length} \u884C\u65E0\u6548\u6570\u636E\u3002`] : [],
      ...reordered ? ["\u5DF2\u6309\u7528\u6237\u9009\u62E9\u5BF9\u89D2\u5EA6\u6392\u5E8F\u3002"] : [],
      ...duplicateCount ? [`\u5DF2\u6309\u7528\u6237\u9009\u62E9\u5E73\u5747\u5408\u5E76 ${duplicateCount} \u4E2A\u91CD\u590D\u70B9\u3002`] : [],
      ...options.wavelengthAngstrom === void 0 ? ["\u6CE2\u957F\u672A\u77E5\uFF1B\u4EC5\u652F\u6301 2\u03B8 \u6D4F\u89C8\uFF0C\u4E0D\u80FD\u6362\u7B97 d/q\u3002"] : []
    ] }
  };
}

// src/modules/xrd/nativeParser.ts
var LIMIT2 = 20 * 1024 * 1024;
function check2(ok, message) {
  if (!ok) throw new Error(message);
}
function numeric4(value) {
  check2(/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(value.trim()), "\u4EEA\u5668\u5143\u6570\u636E\u5305\u542B\u65E0\u6548\u6570\u5B57\u3002");
  const result = Number(value);
  check2(Number.isFinite(result), "\u4EEA\u5668\u5143\u6570\u636E\u5305\u542B\u975E\u6709\u9650\u6570\u5B57\u3002");
  return result;
}
function axis(value, unit) {
  check2(["TwoTheta", "TwoThetaTheta", "TwoThetaOmega"].includes(value) && unit === "deg", "\u626B\u63CF\u8F74\u4E0D\u662F\u652F\u6301\u7684 2\u03B8\uFF08deg\uFF09\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E3A\u6447\u6446\u66F2\u7EBF\u3001TOF \u6216\u4E8C\u7EF4\u6570\u636E\u3002");
}
function grid(points, count, start, stop, step) {
  check2(Number.isInteger(count) && count >= 2 && count <= 5e5 && points.length === count, "\u4EEA\u5668\u58F0\u660E\u70B9\u6570\u4E0E\u5B9E\u9645\u6570\u636E\u4E0D\u4E00\u81F4\u3002");
  check2(start >= 0 && stop <= 180 && start < stop && step > 0 && Math.abs(start + (count - 1) * step - stop) <= 1e-4, "\u4EEA\u5668\u626B\u63CF\u8303\u56F4\u3001\u70B9\u6570\u6216\u6B65\u957F\u4E0D\u4E00\u81F4\u3002");
  check2(points.every((p, i) => Math.abs(p.x - (start + i * step)) <= 1e-4), "\u8C31\u7EBF\u89D2\u5EA6\u4E0E\u4EEA\u5668\u626B\u63CF\u53C2\u6570\u4E0D\u4E00\u81F4\u3002");
}
function parsed(points, fileName, intensityUnit, sourceDescription, wavelength = null, warnings = []) {
  check2(points.length >= 2 && points.every((p, i) => Number.isFinite(p.x) && p.x >= 0 && p.x <= 180 && Number.isFinite(p.intensity) && (i === 0 || p.x > points[i - 1].x)), "\u4EEA\u5668\u8C31\u7EBF\u5305\u542B\u65E0\u6548\u3001\u91CD\u590D\u6216\u4E71\u5E8F\u6570\u636E\uFF1B\u672A\u5BFC\u5165\u3002");
  return {
    fileName,
    points: Object.freeze(points.map((p) => Object.freeze({ ...p }))),
    metadata: {
      axis: "twoTheta",
      angleUnit: "degree",
      intensityUnit,
      wavelengthAngstrom: wavelength,
      wavelengthSource: wavelength === null ? "unknown" : "file",
      sourceDescription
    },
    report: {
      sourceRows: points.length,
      invalidLines: [],
      duplicateCount: 0,
      reordered: false,
      warnings: [...warnings, ...wavelength === null ? ["\u6CE2\u957F\u672A\u77E5\uFF1B\u8BF7\u63D0\u4F9B\u6D4B\u91CF\u6CE2\u957F\u540E\u518D\u6362\u7B97 d/q\u3002"] : []]
    }
  };
}
var radiationWarning = "\u6587\u4EF6\u63D0\u4F9B K\u03B11 \u6CE2\u957F\uFF1BK\u03B1 \u53CC\u7EBF\u672A\u81EA\u52A8\u5265\u79BB\uFF0Cd/q \u6362\u7B97\u4F7F\u7528 K\u03B11 \u8FD1\u4F3C\u3002";
function isRigakuText(content) {
  return /^\s*\*(?:FILE_TYPE|RAS_DATA_START|RAS_HEADER_START|FILE_COMMENT)\b/m.test(content.replace(/^\uFEFF/, ""));
}
function parseRigakuText(content, fileName) {
  const headers = /* @__PURE__ */ new Map();
  const rows2 = [];
  let started = false, ended = false;
  for (const raw of content.replace(/^\uFEFF/, "").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      check2(!started, "\u6570\u636E\u533A\u4E2D\u51FA\u73B0\u5F02\u5E38\u6CE8\u91CA\uFF1B\u672A\u5BFC\u5165\u3002");
      if (line.startsWith("#Intensity_unit=")) check2(line.slice(16) === headers.get("MEAS_SCAN_UNIT_Y"), "\u4EEA\u5668\u5F3A\u5EA6\u5355\u4F4D\u58F0\u660E\u51B2\u7A81\u3002");
      if (line.startsWith("#Attenuator_coefficient=")) check2(numeric4(line.slice(24)) === 1, "\u975E\u5355\u4F4D\u8870\u51CF\u7CFB\u6570\u5C1A\u672A\u652F\u6301\uFF0C\u8BF7\u5BFC\u51FA\u6821\u6B63\u540E\u7684\u4E24\u5217\u6570\u636E\u3002");
      continue;
    }
    if (line.startsWith("*")) {
      if (/^\*RAS_(?:DATA|HEADER)_START$/.test(line)) {
        check2(!started, "\u6587\u4EF6\u5305\u542B\u591A\u4E2A\u626B\u63CF\uFF0C\u5F53\u524D\u8BF7\u5206\u522B\u5BFC\u51FA\u3002");
        continue;
      }
      if (line === "*RAS_INT_START") {
        check2(!started, "\u6587\u4EF6\u5305\u542B\u591A\u4E2A\u626B\u63CF\uFF0C\u5F53\u524D\u8BF7\u5206\u522B\u5BFC\u51FA\u3002");
        continue;
      }
      if (["*RAS_INT_END", "*RAS_DATA_END"].includes(line)) {
        ended = true;
        continue;
      }
      if (line === "*RAS_HEADER_END") {
        check2(!started, "\u4EEA\u5668\u5934\u4F4D\u7F6E\u5F02\u5E38\u3002");
        continue;
      }
      check2(!started, "\u6570\u636E\u533A\u4E2D\u51FA\u73B0\u4EEA\u5668\u5934\u6216\u591A\u4E2A\u626B\u63CF\uFF1B\u672A\u5BFC\u5165\u3002");
      const match = /^\*(\S+)\s+"([^"]*)"$/.exec(line);
      check2(match && !headers.has(match[1]), "\u4EEA\u5668\u5934\u635F\u574F\u6216\u91CD\u590D\uFF1B\u672A\u5BFC\u5165\u3002");
      headers.set(match[1], match[2]);
    } else {
      check2(!ended, "\u626B\u63CF\u7ED3\u675F\u540E\u4ECD\u6709\u6570\u636E\uFF1B\u672A\u5BFC\u5165\u3002");
      started = true;
      rows2.push(line);
    }
  }
  const get = (key) => {
    const value = headers.get(key);
    check2(value !== void 0, `\u4EEA\u5668\u5934\u7F3A\u5C11 ${key}\u3002`);
    return value;
  };
  check2(get("FILE_TYPE") === "RAS_RAW" && get("FILE_VERSION") === "1", "\u4E0D\u652F\u6301\u6B64 Rigaku \u6587\u672C\u7248\u672C\u3002");
  axis(get("MEAS_SCAN_AXIS_X_INTERNAL"), get("MEAS_SCAN_UNIT_X"));
  check2(get("MEAS_SCAN_UNEQUALY_SPACED") === "False", "\u5F53\u524D\u4EEA\u5668\u5BFC\u5165\u4EC5\u652F\u6301\u7B49\u6B65\u957F\u626B\u63CF\u3002");
  const unit = get("MEAS_SCAN_UNIT_Y");
  check2(["counts", "cps"].includes(unit), "\u4EEA\u5668\u5F3A\u5EA6\u5355\u4F4D\u4E0D\u652F\u6301\u3002");
  const data = parseXRDText(rows2.join("\n"), fileName, { intensityColumn: 1, intensityUnit: unit });
  check2(rows2.every((row) => {
    const values = row.split(/\s+/);
    return values.length === 2 || values.length === 3 && numeric4(values[2]) === 1;
  }), "\u975E\u5355\u4F4D\u8870\u51CF\u7CFB\u6570\u5C1A\u672A\u652F\u6301\uFF0C\u8BF7\u5728\u4EEA\u5668\u8F6F\u4EF6\u4E2D\u5BFC\u51FA\u6821\u6B63\u540E\u7684\u4E24\u5217\u6570\u636E\u3002");
  grid(data.points, numeric4(get("MEAS_DATA_COUNT")), numeric4(get("MEAS_SCAN_START")), numeric4(get("MEAS_SCAN_STOP")), numeric4(get("MEAS_SCAN_STEP")));
  let wavelength = null;
  if (headers.has("HW_XG_WAVE_LENGTH_ALPHA1")) {
    check2(get("HW_XG_WAVE_LENGTH_UNIT") === "Angstrom" && get("MEAS_COND_XG_WAVE_TYPE") === "Ka", "\u4E0D\u652F\u6301\u6B64\u8F90\u5C04\u7C7B\u578B\u6216\u6CE2\u957F\u5355\u4F4D\u3002");
    wavelength = numeric4(get("HW_XG_WAVE_LENGTH_ALPHA1"));
    check2(wavelength > 0 && wavelength <= 10, "\u4EEA\u5668\u6CE2\u957F\u5F02\u5E38\u3002");
  }
  return parsed(data.points, fileName, unit, "Rigaku RAS_RAW v1 \u4EEA\u5668\u6587\u672C\uFF1B\u539F\u59CB\u5355\u4F4D\u4E0E\u6570\u503C\u4FDD\u7559\u3002", wavelength, wavelength === null ? [] : [radiationWarning]);
}
function xmlField(xml2, name) {
  const matches = [...xml2.matchAll(new RegExp(`<${name}>([^<>]*)</${name}>`, "g"))];
  check2(matches.length === 1, `RASX \u7F3A\u5C11\u6216\u91CD\u590D ${name}\u3002`);
  return matches[0][1].trim();
}
function xmlSection(xml2, name) {
  const matches = [...xml2.matchAll(new RegExp(`<${name}>([\\s\\S]*?)</${name}>`, "g"))];
  check2(matches.length === 1, `RASX \u7F3A\u5C11\u6216\u91CD\u590D ${name}\u3002`);
  return matches[0][1];
}
function validateXML(xml2) {
  check2(!/<!DOCTYPE|<!ENTITY|<!\[CDATA\[/i.test(xml2), "RASX \u4E0D\u652F\u6301 XML \u5916\u90E8\u5B9E\u4F53\u6216 CDATA\u3002");
  const stack = [];
  let cursor = 0, roots = 0;
  for (const match of xml2.matchAll(/<!--[\s\S]*?-->|<\?xml\s[^?]*\?>|<[^<>]*>/g)) {
    const between = xml2.slice(cursor, match.index);
    check2(!between.includes("<") && (!stack.length ? !between.trim() : true), "RASX XML \u7ED3\u6784\u635F\u574F\u3002");
    const token = match[0];
    cursor = match.index + token.length;
    if (token.startsWith("<!--") || token.startsWith("<?xml")) continue;
    const closing = /^<\/([\w:.-]+)\s*>$/.exec(token);
    if (closing) {
      check2(stack.pop() === closing[1], "RASX XML \u6807\u7B7E\u4E0D\u5339\u914D\u3002");
      continue;
    }
    const opening = /^<([\w:.-]+)(?:\s+[\w:.-]+\s*=\s*(?:"[^"<>]*"|'[^'<>]*'))*\s*\/?\s*>$/.exec(token);
    check2(opening, "RASX XML \u6807\u7B7E\u6216\u5C5E\u6027\u635F\u574F\u3002");
    if (!stack.length) roots++;
    if (!/\/\s*>$/.test(token)) stack.push(opening[1]);
  }
  check2(!stack.length && roots === 1 && !xml2.slice(cursor).trim(), "RASX XML \u4E0D\u5B8C\u6574\u3002");
}
async function parseRASX(bytes, fileName) {
  const files = await readRASXArchive(bytes);
  const root = files.get("root.xml"), xml2 = files.get("Data0/MesurementConditions0.xml");
  validateXML(root);
  validateXML(xml2);
  const dataNodes = root.match(/<Data\d+\b[^>]*>/g) ?? [];
  check2(/<Root\s+Version="1\.1\.0\.0">/.test(root) && dataNodes.length === 1 && dataNodes[0] === '<Data0 Type="Profile">', "\u4E0D\u652F\u6301\u6B64 RASX \u7248\u672C\u3001\u626B\u63CF\u7C7B\u578B\u6216\u591A\u626B\u63CF\u6570\u636E\u5305\u3002");
  check2(root.includes('Name="Profile0.txt"') && root.includes('Name="MesurementConditions0.xml"'), "RASX \u626B\u63CF\u6E05\u5355\u4E0D\u5B8C\u6574\u3002");
  const info = xmlSection(xml2, "GeneralInformation"), scan = xmlSection(xml2, "ScanInformation"), generator = xmlSection(xml2, "XrayGenerator");
  check2(xmlField(info, "Type") === "RAS_RAW" && xmlField(info, "Version") === "1", "\u4E0D\u652F\u6301\u6B64 RASX \u6D4B\u91CF\u7248\u672C\u3002");
  axis(xmlField(scan, "AxisName"), xmlField(scan, "PositionUnit"));
  check2(xmlField(scan, "UnequalySpaced") === "false" && xmlField(scan, "AttenuatorAutoMode") === "false", "\u5F53\u524D RASX \u5BFC\u5165\u4EC5\u652F\u6301\u7B49\u6B65\u957F\u3001\u975E\u81EA\u52A8\u8870\u51CF\u626B\u63CF\u3002");
  const unit = xmlField(scan, "IntensityUnit");
  check2(["counts", "cps"].includes(unit), "RASX \u5F3A\u5EA6\u5355\u4F4D\u4E0D\u652F\u6301\u3002");
  const profile = files.get("Data0/Profile0.txt");
  const rows2 = profile.trim().split(/\r?\n/);
  check2(rows2.every((row) => {
    const cells = row.trim().split(/\s+/);
    return cells.length === 3 && numeric4(cells[2]) === 1;
  }), "RASX \u8870\u51CF\u7CFB\u6570\u4E0D\u662F 1 \u6216\u8C31\u7EBF\u5217\u6570\u5F02\u5E38\uFF0C\u8BF7\u5BFC\u51FA\u6821\u6B63\u540E\u7684 TXT\u3002");
  const data = parseXRDText(profile, fileName, { xColumn: 0, intensityColumn: 1, intensityUnit: unit });
  grid(data.points, numeric4(xmlField(scan, "DataCount")), numeric4(xmlField(scan, "Start")), numeric4(xmlField(scan, "Stop")), numeric4(xmlField(scan, "Step")));
  check2(xmlField(generator, "WaveType") === "Ka", "\u4E0D\u652F\u6301\u6B64 RASX \u8F90\u5C04\u7C7B\u578B\u3002");
  const wavelength = numeric4(xmlField(generator, "WavelengthKalpha1"));
  check2(wavelength > 0 && wavelength <= 10, "RASX \u6CE2\u957F\u5F02\u5E38\u3002");
  return parsed(
    data.points,
    fileName,
    unit,
    "Rigaku RASX 1.1 / RAS_RAW v1\uFF1B\u539F\u59CB\u8C31\u7EBF\u4E0E\u5355\u4F4D\u4FDD\u7559\u3002",
    wavelength,
    [radiationWarning, ...unit === "counts" ? ["\u539F\u59CB\u5F3A\u5EA6\u4E3A counts\uFF1B\u4EEA\u5668\u5BFC\u51FA\u7684 cps \u4E0E\u5176\u4E0D\u540C\uFF0C\u672A\u81EA\u52A8\u6362\u7B97\u6216\u5F52\u4E00\u5316\u3002"] : []]
  );
}
function parseRigakuRAW(bytes, fileName) {
  check2(bytes.length >= 3158 && bytes.length <= LIMIT2, "RAW \u6587\u4EF6\u4E0D\u5B8C\u6574\u6216\u8D85\u9650\u3002");
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const marker = (offset, text2) => bytes[offset] === text2.charCodeAt(0) && bytes[offset + 1] === text2.charCodeAt(1) && view.getUint16(offset + 2, true) === 0;
  check2(marker(0, "FI") && view.getUint32(4, true) === 216 && view.getUint32(8, true) === 12 && view.getUint32(12, true) === 67536 && marker(24, "BU") && marker(3138, "DA") && view.getUint16(2954, true) === 11 && view.getUint16(3150, true) === 4 && view.getUint16(3152, true) === 1, "\u4E0D\u652F\u6301\u6B64 RAW \u683C\u5F0F\uFF1A\u76EE\u524D\u4EC5\u652F\u6301\u5DF2\u9A8C\u8BC1\u7684 Rigaku FI/BU/DA \u5355\u626B\u63CF\u5E03\u5C40\uFF1B\u63A8\u8350\u52A0\u8F7D RASX\u3002");
  const count = view.getUint32(3154, true), blockLength = view.getUint32(3146, true);
  check2(count >= 2 && count <= 5e5 && bytes.length === 3158 + count * 4 && blockLength === count * 4 + 8, "RAW \u6570\u636E\u957F\u5EA6\u3001\u70B9\u6570\u6216\u6570\u636E\u5757\u4E0D\u4E00\u81F4\u3002");
  const start = view.getFloat32(2962, true), stop = view.getFloat32(2966, true), step = view.getFloat32(2970, true);
  const points = Array.from({ length: count }, (_, i) => ({ x: start + i * step, intensity: view.getFloat32(3158 + i * 4, true) }));
  grid(points, count, start, stop, step);
  return parsed(
    points,
    fileName,
    "counts",
    "Rigaku FI/BU/DA \u5B9E\u6D4B\u9A8C\u8BC1\u5E03\u5C40\uFF1Bfloat32 \u5F3A\u5EA6\u4E0E\u89D2\u5EA6\u6B65\u957F\u4FDD\u7559\u3002",
    null,
    ["RAW \u652F\u6301\u9650\u4E8E\u5DF2\u9A8C\u8BC1\u5E03\u5C40\uFF1B\u626B\u63CF\u8F74\u9700\u7528\u6237\u786E\u8BA4\uFF0C\u8F90\u5C04\u4FE1\u606F\u672A\u89E3\u7801\uFF0C\u63A8\u8350 RASX \u4EE5\u4FDD\u7559\u8F74\u4E0E\u6CE2\u957F\u3002", "\u539F\u59CB\u5F3A\u5EA6\u4E3A counts\uFF1B\u4EEA\u5668\u5BFC\u51FA\u7684 cps \u4E0E\u5176\u4E0D\u540C\uFF0C\u672A\u81EA\u52A8\u6362\u7B97\u6216\u5F52\u4E00\u5316\u3002"]
  );
}
async function readXRDFile(file, format = "auto") {
  check2(file.size <= LIMIT2, "\u6587\u4EF6\u8D85\u8FC7 20 MB\uFF0C\u8BF7\u88C1\u51CF\u540E\u5BFC\u5165\u3002");
  const bytes = new Uint8Array(await file.arrayBuffer());
  const extension = file.name.split(".").pop()?.toLowerCase();
  check2(bytes.byteLength <= LIMIT2 && bytes.byteLength === file.size, "\u6587\u4EF6\u957F\u5EA6\u5F02\u5E38\u6216\u8D85\u8FC720 MB\u3002");
  if (format !== "auto" && format !== 30025) {
    const scans = readJadeFile(bytes, file.name, format);
    return { kind: "native", data: scans[0], additionalScans: scans.slice(1), confirmAxis: true };
  }
  if (extension === "rasx") return { kind: "native", data: await parseRASX(bytes, file.name) };
  if (extension === "raw" && bytes[0] === 70 && bytes[1] === 73) {
    try {
      return { kind: "native", data: parseRigakuRAW(bytes, file.name), confirmAxis: true };
    } catch (originalError) {
      const ranges = bytes.length >= 80 ? new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength).getInt16(78, true) : 0;
      if (ranges < 2 || ranges > 32) throw originalError;
      try {
        const scans = readJadeFile(bytes, file.name, 30031);
        return { kind: "native", data: scans[0], additionalScans: scans.slice(1), confirmAxis: true };
      } catch {
        throw originalError;
      }
    }
  }
  let content;
  try {
    content = decodeRigakuText(bytes);
  } catch {
  }
  if (extension === "ras" || content !== void 0 && isRigakuText(content)) {
    check2(content !== void 0, "\u4EEA\u5668\u6587\u672C\u7F16\u7801\u5F02\u5E38\u3002");
    return { kind: "native", data: parseRigakuText(content, file.name) };
  }
  const legacy = format === 30025 ? null : readJadeFile(bytes, file.name);
  if (legacy) return { kind: "native", data: legacy[0], additionalScans: legacy.slice(1), confirmAxis: true };
  check2(content !== void 0 && !content.includes("\0"), "\u8BE5\u6587\u4EF6\u4E0D\u662F\u652F\u6301\u7684 XRD \u6587\u672C\uFF0C\u8BF7\u68C0\u67E5\u683C\u5F0F\u3002");
  return { kind: "text", content };
}

// src/modules/xrd/processing.ts
function validateXRDPoints(points) {
  if (points.length < 2) throw new Error("\u5904\u7406\u81F3\u5C11\u9700\u8981\u4E24\u4E2A\u70B9\u3002");
  points.forEach((point, index) => {
    if (!Number.isFinite(point.x) || !Number.isFinite(point.intensity) || index > 0 && point.x <= points[index - 1].x) throw new Error("\u5904\u7406\u6570\u636E\u5FC5\u987B\u4E3A\u6709\u9650\u503C\u4E14\u89D2\u5EA6\u4E25\u683C\u9012\u589E\u3002");
  });
}
function xrdCoordinates(twoThetaDegrees, wavelengthAngstrom) {
  if (wavelengthAngstrom === null || !Number.isFinite(wavelengthAngstrom) || wavelengthAngstrom <= 0) throw new Error("\u6362\u7B97 d/q \u9700\u8981\u5DF2\u77E5\u7684\u6B63\u6CE2\u957F\uFF08\xC5\uFF09\u3002");
  if (!Number.isFinite(twoThetaDegrees) || twoThetaDegrees <= 0 || twoThetaDegrees > 180) throw new Error("\u6362\u7B97\u89D2\u5EA6\u5FC5\u987B\u5728 (0, 180]\xB0\u3002");
  const theta = twoThetaDegrees * Math.PI / 360;
  const dAngstrom = wavelengthAngstrom / (2 * Math.sin(theta));
  const qInverseAngstrom = 2 * Math.PI / dAngstrom;
  if (!Number.isFinite(dAngstrom) || !Number.isFinite(qInverseAngstrom)) throw new Error("d/q \u6362\u7B97\u8D85\u51FA\u6570\u503C\u8303\u56F4\u3002");
  return { dAngstrom, dNanometre: dAngstrom / 10, qInverseAngstrom, qInverseNanometre: qInverseAngstrom * 10 };
}

// src/modules/xrd/baseline.ts
function interpolateXRD(points, values, x) {
  if (!Number.isFinite(x) || x < points[0].x || x > points[points.length - 1].x) throw new Error("\u951A\u70B9\u5FC5\u987B\u4F4D\u4E8E\u5904\u7406\u533A\u57DF\u5185\u3002");
  let low = 0, high = points.length - 1;
  while (high - low > 1) {
    const mid = low + high >> 1;
    if (points[mid].x <= x) low = mid;
    else high = mid;
  }
  const t = (x - points[low].x) / (points[high].x - points[low].x);
  return values[low] * (1 - t) + values[high] * t;
}
function correctionSpline(points, automatic, anchors) {
  if (automatic.length !== points.length || automatic.some((v) => !Number.isFinite(v))) throw new Error("\u81EA\u52A8\u80CC\u666F\u4E0D\u5B8C\u6574\u3002");
  if (anchors.length < 2 || anchors.length > 64 || anchors[0].x !== points[0].x || anchors[anchors.length - 1].x !== points[points.length - 1].x || anchors.some((a, i) => !Number.isFinite(a.intensity) || !Number.isFinite(a.x) || a.correctionSlope !== void 0 && !Number.isFinite(a.correctionSlope) || i > 0 && a.x <= anchors[i - 1].x)) throw new Error("\u9700 2\u201364 \u4E2A\u9012\u589E\u951A\u70B9\uFF0C\u7AEF\u70B9\u5FC5\u987B\u8986\u76D6\u5904\u7406\u533A\u57DF\u3002");
  const y = anchors.map((a) => a.intensity - interpolateXRD(points, automatic, a.x)), h = anchors.slice(1).map((a, i) => a.x - anchors[i].x), delta = h.map((v, i) => (y[i + 1] - y[i]) / v), m = new Array(anchors.length).fill(0);
  if (anchors.length === 2) m[0] = m[1] = delta[0];
  else {
    for (let i = 1; i < m.length - 1; i++) if (delta[i - 1] * delta[i] > 0) {
      const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1];
      m[i] = (w1 + w2) / (w1 / delta[i - 1] + w2 / delta[i]);
    }
    const edge = (a, b, ha, hb) => {
      let v = ((2 * ha + hb) * a - ha * b) / (ha + hb);
      if (v * a <= 0) v = 0;
      else if (a * b <= 0 && Math.abs(v) > 3 * Math.abs(a)) v = 3 * a;
      return v;
    };
    m[0] = edge(delta[0], delta[1], h[0], h[1]);
    const k = delta.length - 1;
    m[m.length - 1] = edge(delta[k], delta[k - 1], h[k], h[k - 1]);
  }
  anchors.forEach((a, i) => {
    if (a.correctionSlope !== void 0) m[i] = a.correctionSlope;
  });
  function at2(x, j) {
    const t = (x - anchors[j].x) / h[j];
    return { value: (2 * t ** 3 - 3 * t * t + 1) * y[j] + (t ** 3 - 2 * t * t + t) * h[j] * m[j] + (-2 * t ** 3 + 3 * t * t) * y[j + 1] + (t ** 3 - t * t) * h[j] * m[j + 1], slope: ((6 * t * t - 6 * t) * y[j] + (3 * t * t - 4 * t + 1) * h[j] * m[j] + (-6 * t * t + 6 * t) * y[j + 1] + (3 * t * t - 2 * t) * h[j] * m[j + 1]) / h[j] };
  }
  return { at: at2, m };
}
function correctedXRDBaseline(points, automatic, anchors) {
  const spline = correctionSpline(points, automatic, anchors);
  let j = 0;
  return points.map((p, i) => {
    while (j < anchors.length - 2 && p.x > anchors[j + 1].x) j++;
    const value = automatic[i] + spline.at(p.x, j).value;
    if (!Number.isFinite(value)) throw new Error("\u57FA\u7EBF\u4FEE\u6B63\u6EA2\u51FA\u3002");
    return value;
  });
}

// src/modules/xrd/processingRecipe.ts
function validateXRDRecipe(recipe, raw) {
  if (!recipe || recipe.version !== 1 || !recipe.smoothing || !recipe.baseline || !["raw", "smoothed"].includes(recipe.source) || typeof recipe.smoothing.enabled !== "boolean" || typeof recipe.baseline.enabled !== "boolean" || !Number.isFinite(recipe.smoothing.radiusDegrees) || recipe.smoothing.radiusDegrees <= 0 || recipe.smoothing.radiusDegrees > 10 || !Number.isFinite(recipe.baseline.smoothness) || recipe.baseline.smoothness < 1e-10 || recipe.baseline.smoothness > 0.01 || !Number.isFinite(recipe.baseline.asymmetry) || recipe.baseline.asymmetry < 1e-4 || recipe.baseline.asymmetry > 0.2 || !Array.isArray(recipe.baseline.anchors) || recipe.baseline.anchors.length > 64) throw new Error("\u5904\u7406\u914D\u65B9\u65E0\u6548\u3002");
  if (recipe.inputIntensities !== void 0 && (!Array.isArray(recipe.inputIntensities) || recipe.inputIntensities.length !== raw.length || !Array.from(recipe.inputIntensities).every((v) => typeof v === "number" && Number.isFinite(v)))) throw new Error("\u5F53\u524D\u6570\u636E\u8F93\u5165\u4E0D\u5B8C\u6574\u6216\u542B\u65E0\u6548\u5F3A\u5EA6\u3002");
  if (recipe.source === "smoothed" && !recipe.smoothing.enabled) throw new Error("\u4F7F\u7528\u5E73\u6ED1\u6570\u636E\u4F5C\u4E3A\u8F93\u51FA\u9700\u5148\u542F\u7528\u5E73\u6ED1\u3002");
  if (recipe.range && (!Array.isArray(recipe.range) || recipe.range.length !== 2 || !recipe.range.every(Number.isFinite) || recipe.range[0] >= recipe.range[1] || recipe.range[0] < raw[0].x || recipe.range[1] > raw[raw.length - 1].x)) throw new Error("\u5904\u7406\u8303\u56F4\u5FC5\u987B\u4F4D\u4E8E\u52A0\u8F7D\u6570\u636E\u5185\u3002");
  const selected = raw.filter((p) => !recipe.range || p.x >= recipe.range[0] && p.x <= recipe.range[1]);
  validateXRDPoints(selected);
  if (recipe.baseline.anchors.length) correctedXRDBaseline(selected, selected.map(() => 0), recipe.baseline.anchors);
}
function hasXRDSubtraction(sample) {
  return !!sample.recipe?.baseline.enabled || !!sample.legacyResult || sample.processingOperations.some((entry) => entry.operation?.type === "recipe" && entry.operation.recipe.baseline.enabled) || !!sample.recipe?.inputIntensities?.some((v, i) => v !== sample.raw.points[i].intensity);
}

// src/modules/xrd/state.ts
var initialXRDState = { samples: [], activeId: null };
var colors2 = ["#22d3ee", "#fbbf24", "#c084fc", "#34d399", "#fb7185", "#60a5fa"];
function createXRDSample(data, id) {
  data.points.forEach(Object.freeze);
  Object.freeze(data.points);
  Object.freeze(data.metadata);
  Object.freeze(data.report.invalidLines);
  Object.freeze(data.report.warnings);
  Object.freeze(data.report);
  Object.freeze(data);
  return { legacyResult: false, id, name: data.fileName, raw: data, workingPoints: data.points.map((point) => ({ ...point })), display: { visible: true, scale: "linear", range: null, color: "#22d3ee", normalization: "none", offset: 0, axis: "twoTheta" }, revision: 0, processingRange: null, fittingRange: null, processingHistory: [], processingOperations: [], processingHistoryComplete: true, candidates: [], fit: null, task: { status: "idle" } };
}
function xrdReducer(state, action) {
  if (action.type === "replaceProject") return action.state;
  if (action.type === "add") {
    if (new Set([...state.samples, ...action.samples].map((sample) => sample.id)).size !== state.samples.length + action.samples.length) throw new Error("\u6837\u54C1 ID \u91CD\u590D\u3002");
    const used = new Set(state.samples.map((sample) => sample.display.color));
    const added = action.samples.map((sample, index) => {
      const color = colors2.find((candidate) => !used.has(candidate)) ?? colors2[(state.samples.length + index) % colors2.length];
      used.add(color);
      return { ...sample, display: { ...sample.display, color } };
    });
    return added.length ? { samples: [...state.samples.map((sample) => sample.task.status === "processing" ? { ...sample, task: { status: "idle" } } : sample), ...added], activeId: added[0].id } : state;
  }
  if (!state.samples.some((sample) => sample.id === action.id)) return state;
  if (action.type === "peaks") {
    if (action.peaks.length > 400) return state;
    return { ...state, samples: state.samples.map((sample) => {
      if (sample.id !== action.id) return sample;
      const low = sample.raw.points[0].x, high = sample.raw.points[sample.raw.points.length - 1].x;
      const valid2 = action.peaks.every((peak) => [peak.position, peak.height, peak.prominence, peak.width, peak.left, peak.right].every(Number.isFinite) && peak.position >= low - 1e-9 && peak.position <= high + 1e-9 && ["detected", "manual"].includes(peak.source)) && new Set(action.peaks.map((peak) => peak.position)).size === action.peaks.length;
      return valid2 ? { ...sample, peaks: action.peaks.map((peak) => ({ ...peak })).sort((a, b) => a.position - b.position) } : sample;
    }) };
  }
  if (action.type === "select") return state.activeId === action.id ? state : { ...state, activeId: action.id, samples: state.samples.map((sample) => sample.task.status === "processing" ? { ...sample, task: { status: "idle" } } : sample) };
  if (action.type === "delete") {
    const samples = state.samples.filter((sample) => sample.id !== action.id);
    return { samples, activeId: state.activeId === action.id ? samples[0]?.id ?? null : state.activeId };
  }
  return { ...state, samples: state.samples.map((sample) => {
    if (sample.id !== action.id) return sample;
    if (action.type === "draftRecipe") {
      if (action.recipe) validateXRDRecipe(action.recipe, sample.raw.points);
      return { ...sample, draftRecipe: action.recipe ?? void 0, task: { status: "idle" }, revision: sample.revision + 1 };
    }
    if (action.type === "wavelength") {
      if (action.value !== null && (!Number.isFinite(action.value) || action.value <= 0 || action.value > 10)) throw new Error("\u6CE2\u957F\u987B\u5728 (0,10] \xC5\u3002");
      return { ...sample, uploadedMetadata: sample.uploadedMetadata ?? sample.raw.metadata, raw: Object.freeze({ ...sample.raw, metadata: Object.freeze({ ...sample.raw.metadata, wavelengthAngstrom: action.value, wavelengthSource: action.value === null ? "unknown" : "user" }) }), display: { ...sample.display, axis: action.value === null ? "twoTheta" : sample.display.axis }, revision: sample.revision + 1, task: { status: "idle" } };
    }
    if (action.type === "reset") {
      const reset = createXRDSample(sample.uploadedMetadata ? { ...sample.raw, metadata: sample.uploadedMetadata } : sample.raw, sample.id);
      return { ...reset, name: sample.name, display: { ...reset.display, color: sample.display.color }, revision: sample.revision + 1 };
    }
    if (action.type === "rename") return action.name.trim() ? { ...sample, name: action.name.trim() } : sample;
    if (action.type === "applyFit") {
      if (state.activeId !== sample.id || sample.revision !== action.revision || sample.task.status !== "processing" || sample.task.jobId !== action.jobId) return sample;
      const expected = sample.workingPoints.filter((point) => !sample.fittingRange || point.x >= sample.fittingRange[0] && point.x <= sample.fittingRange[1]);
      const result = action.result;
      if (action.x.length !== expected.length || action.x.some((x, i) => x !== expected[i].x) || result.curve.length !== expected.length || result.residuals.length !== expected.length || ![...result.curve, ...result.residuals, result.cost, result.baselineAtMidpoint, result.baselineSlope, ...result.peaks.flatMap((peak) => [peak.position, peak.height, peak.fwhm, peak.area])].every(Number.isFinite)) return { ...sample, task: { status: "error", message: "\u62DF\u5408\u7ED3\u679C\u4E0D\u5B8C\u6574\u6216\u6570\u636E\u5F02\u5E38\uFF0C\u672A\u5E94\u7528\u3002" } };
      return { ...sample, fit: { x: [...action.x], result, sourceRevision: action.revision }, task: { status: "idle" } };
    }
    if (action.type === "candidates") {
      if (state.activeId !== sample.id || sample.revision !== action.revision || action.jobId && (sample.task.status !== "processing" || sample.task.jobId !== action.jobId)) return sample;
      if (action.peaks.some((peak) => !Number.isFinite(peak.position) || peak.position < sample.raw.points[0].x || peak.position > sample.raw.points[sample.raw.points.length - 1].x || ![peak.height, peak.prominence, peak.width, peak.left, peak.right].every(Number.isFinite)) || new Set(action.peaks.map((peak) => peak.position)).size !== action.peaks.length) return { ...sample, task: { status: "error", message: "\u5019\u9009\u5CF0\u6570\u636E\u5F02\u5E38\uFF0C\u672A\u66F4\u65B0\u3002" } };
      return { ...sample, candidates: action.peaks.map((peak) => ({ ...peak })).sort((a, b) => a.position - b.position), fit: null, revision: sample.revision + 1, task: { status: "idle" } };
    }
    if (action.type === "analysisRange") {
      if (action.range && (!action.range.every(Number.isFinite) || action.range[0] >= action.range[1])) throw new Error("\u5206\u6790\u8303\u56F4\u5FC5\u987B\u4E3A\u9012\u589E\u7684\u6709\u9650\u6570\u5B57\u3002");
      return { ...sample, [action.purpose === "processing" ? "processingRange" : "fittingRange"]: action.range, candidates: action.purpose === "fitting" ? [] : sample.candidates, fit: action.purpose === "fitting" ? null : sample.fit, revision: sample.revision + 1, task: { status: "idle" } };
    }
    if (action.type === "cancelTask") return { ...sample, task: { status: "idle" } };
    if (action.type === "startTask") return state.activeId === sample.id && sample.revision === action.revision && action.jobId ? { ...sample, task: { status: "processing", jobId: action.jobId, revision: action.revision } } : sample;
    if (action.type === "taskError" || action.type === "applyProcessing") {
      if (state.activeId !== sample.id || sample.revision !== action.revision || sample.task.status !== "processing" || sample.task.jobId !== action.jobId || sample.task.revision !== action.revision) return sample;
      if (action.type === "taskError") return { ...sample, task: { status: "error", message: action.message } };
      if (action.points.length !== sample.raw.points.length || action.points.some((point, index) => point.x !== sample.raw.points[index].x || !Number.isFinite(point.intensity) || point.uncertainty !== void 0 && (!Number.isFinite(point.uncertainty) || point.uncertainty < 0))) return { ...sample, task: { status: "error", message: "\u5904\u7406\u7ED3\u679C\u4E0D\u5B8C\u6574\u6216\u5750\u6807\u4E0D\u5339\u914D\uFF0C\u672A\u5E94\u7528\u3002" } };
      return { ...sample, ...action.operation?.type === "recipe" ? { recipe: structuredClone(action.operation.recipe), draftRecipe: void 0, legacyResult: false } : { legacyResult: true }, workingPoints: action.points.map((point) => Object.freeze({ ...point })), candidates: [], peaks: void 0, fit: null, processingHistory: [...sample.processingHistory, action.description].slice(-100), processingOperations: [...sample.processingOperations, { operation: action.operation ? structuredClone(action.operation) : null, range: action.range ? [...action.range] : null }].slice(-100), processingHistoryComplete: sample.processingHistoryComplete && !!action.operation && sample.processingHistory.length < 100, revision: sample.revision + 1, task: { status: "idle" } };
    }
    if (action.type !== "display") return sample;
    if (action.patch.range && (!action.patch.range.every(Number.isFinite) || action.patch.range[0] >= action.patch.range[1])) throw new Error("\u8303\u56F4\u5FC5\u987B\u4E3A\u9012\u589E\u7684\u6709\u9650\u6570\u5B57\u3002");
    if (action.patch.offset !== void 0 && !Number.isFinite(action.patch.offset)) throw new Error("\u663E\u793A\u504F\u79FB\u5FC5\u987B\u4E3A\u6709\u9650\u6570\u5B57\u3002");
    if (action.patch.axis && !["twoTheta", "d", "q"].includes(action.patch.axis)) throw new Error("\u663E\u793A\u5750\u6807\u65E0\u6548\u3002");
    if (action.patch.normalization && !["none", "maximum"].includes(action.patch.normalization)) throw new Error("\u663E\u793A\u5F52\u4E00\u5316\u65B9\u5F0F\u65E0\u6548\u3002");
    if (action.patch.axis && action.patch.axis !== "twoTheta" && sample.raw.metadata.wavelengthAngstrom === null) throw new Error("d/q \u663E\u793A\u9700\u8981\u5DF2\u77E5\u6CE2\u957F\u3002");
    return { ...sample, display: { ...sample.display, ...action.patch }, revision: sample.revision + 1, task: { status: "idle" } };
  }) };
}

// src/modules/xrd/peaks.ts
function detectXRDPeaks(points, options) {
  validateXRDPoints(points);
  if (!Object.values(options).every((value) => Number.isFinite(value) && value >= 0)) throw new Error("\u68C0\u5CF0\u9608\u503C\u5FC5\u987B\u4E3A\u975E\u8D1F\u6709\u9650\u6570\u3002");
  const peaks = [];
  for (let i = 1; i < points.length - 1; i++) {
    if (points[i].intensity <= points[i - 1].intensity) continue;
    let end = i;
    while (end + 1 < points.length && points[end + 1].intensity === points[i].intensity) end++;
    if (end === points.length - 1 || points[end + 1].intensity >= points[i].intensity) {
      i = end;
      continue;
    }
    const apex = Math.floor((i + end) / 2), height = points[apex].intensity;
    let low = i, high = end;
    while (low > 0 && points[low - 1].intensity <= height) low--;
    while (high < points.length - 1 && points[high + 1].intensity <= height) high++;
    let leftMin = height, rightMin = height;
    for (let j = low; j <= i; j++) leftMin = Math.min(leftMin, points[j].intensity);
    for (let j = end; j <= high; j++) rightMin = Math.min(rightMin, points[j].intensity);
    const prominence = height - Math.max(leftMin, rightMin);
    if (prominence <= 0 || prominence < options.minProminence) {
      i = end;
      continue;
    }
    const level = height - prominence / 2;
    let a = i, b = end;
    while (a > low && points[a - 1].intensity > level) a--;
    while (b < high && points[b + 1].intensity > level) b++;
    if (a === 0 || b === points.length - 1) {
      i = end;
      continue;
    }
    const crossing = (p, q) => p.x + (q.x - p.x) * (level - p.intensity) / (q.intensity - p.intensity);
    const left = crossing(points[a - 1], points[a]), right = crossing(points[b], points[b + 1]);
    const width = right - left;
    if (width >= options.minWidth) peaks.push({ position: (points[i].x + points[end].x) / 2, height, prominence, width, left, right, source: "detected" });
    i = end;
  }
  const selected = [];
  for (const peak of peaks.sort((a, b) => b.prominence - a.prominence || a.position - b.position)) if (selected.every((other) => Math.abs(other.position - peak.position) >= options.minDistance)) selected.push(peak);
  return selected.sort((a, b) => a.position - b.position);
}
function autoXRDPeaks(points) {
  if (points.length < 3) return [];
  let low = Infinity, high = -Infinity;
  for (const point of points) {
    if (!Number.isFinite(point.intensity)) continue;
    low = Math.min(low, point.intensity);
    high = Math.max(high, point.intensity);
  }
  const span = Number.isFinite(low) ? high - low : 0;
  if (!(span > 0)) return [];
  try {
    const found = detectXRDPeaks(points, { minProminence: span * 0.02, minWidth: 0.03, minDistance: 0.2 });
    return [...found].sort((a, b) => b.prominence - a.prominence).slice(0, 40).sort((a, b) => a.position - b.position);
  } catch {
    return [];
  }
}

// src/agentSkills/spectraflow/xrd.ts
var XRD_WORKSPACE_URL = "https://www.spectraflow.cn/?module=xrd";
var MAX_XRD_FILES = 64;
var MAX_XRD_BYTES = 20 * 1024 * 1024;
var MAX_XRD_SAMPLES = 32;
var MAX_XRD_POINTS = 5e5;
function toArrayBuffer4(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function peakSummary(sample, peak) {
  let dAngstrom = null;
  if (sample.raw.metadata.wavelengthAngstrom !== null && peak.position > 0 && peak.position <= 180) {
    try {
      dAngstrom = xrdCoordinates(peak.position, sample.raw.metadata.wavelengthAngstrom).dAngstrom;
    } catch {
      dAngstrom = null;
    }
  }
  return {
    position: peak.position,
    height: peak.height,
    prominence: peak.prominence,
    width: peak.width,
    left: peak.left,
    right: peak.right,
    source: peak.source,
    dAngstrom
  };
}
function summarizeSpectrum(sample, index) {
  const raw = sample.raw;
  const points = raw.points;
  const intensities = points.map((point) => point.intensity);
  const peaks = sample.peaks ?? autoXRDPeaks(sample.workingPoints);
  return {
    id: sample.id,
    name: sample.name,
    points: points.length,
    twoThetaRange: [points[0].x, points[points.length - 1].x],
    stepDeg: (points[points.length - 1].x - points[0].x) / (points.length - 1),
    intensityMin: Math.min(...intensities),
    intensityMax: Math.max(...intensities),
    intensitySum: intensities.reduce((sum, value) => sum + value, 0),
    intensityUnit: raw.metadata.intensityUnit,
    wavelengthAngstrom: raw.metadata.wavelengthAngstrom,
    wavelengthSource: raw.metadata.wavelengthSource,
    axis: raw.metadata.axis,
    angleUnit: raw.metadata.angleUnit,
    sourceDescription: raw.metadata.sourceDescription ?? "",
    reportWarnings: [...raw.report.warnings],
    baselineApplied: hasXRDSubtraction(sample),
    displayRange: sample.display.range ? [sample.display.range[0], sample.display.range[1]] : null,
    visible: sample.display.visible,
    color: sample.display.color,
    peakCount: peaks.length,
    peakPositions: peaks.map((peak) => peak.position),
    peaks: peaks.map((peak) => peakSummary(sample, peak))
  };
}
async function prepareXrdPreviews(inputs, options = {}) {
  if (inputs.length < 1) throw new Error("XRD \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u3002");
  if (inputs.length > MAX_XRD_FILES) throw new Error(`XRD \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_XRD_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${inputs.length} \u4E2A\uFF09\u3002`);
  let state = initialXRDState;
  const samples = [];
  for (const input of inputs) {
    try {
      if (input.bytes.byteLength > MAX_XRD_BYTES) throw new Error("\u6587\u4EF6\u8D85\u8FC7 20 MB\uFF0C\u8BF7\u88C1\u51CF\u540E\u5BFC\u5165\u3002");
      const source = await readXRDFile({ name: input.name, size: input.bytes.byteLength, arrayBuffer: async () => toArrayBuffer4(input.bytes) });
      const fileSamples = [];
      if (source.kind === "native") {
        if (source.confirmAxis) {
          throw new Error("\u8BE5\u539F\u751F\u5E03\u5C40\u9700\u8981\u7528\u6237\u786E\u8BA4 2\u03B8 \u626B\u63CF\u8F74\uFF1B\u5F53\u524D\u79BB\u7EBF\u9884\u89C8\u53EA\u81EA\u52A8\u5BFC\u5165 RASX \u6216\u5E26\u660E\u786E 2\u03B8 \u8868\u5934\u7684\u6587\u672C\uFF0C\u8BF7\u5148\u5728\u4EEA\u5668/\u5BFC\u51FA\u8F6F\u4EF6\u4E2D\u786E\u8BA4\u8F74\u4FE1\u606F\u6216\u63D0\u4F9B\u5E26\u8868\u5934\u7684 CSV/TXT\u3002");
        }
        const scans = [source.data, ...source.additionalScans ?? []];
        for (const data of scans) {
          const sample = createXRDSample(data, `xrd-${samples.length + fileSamples.length + 1}`);
          sample.peaks = autoXRDPeaks(sample.workingPoints);
          fileSamples.push(sample);
        }
      } else {
        const content = source.content;
        const table = inspectXRDText(content);
        const suggestion = suggestXRDTextColumns(table);
        if (!suggestion.auto) {
          throw new Error("\u6587\u672C\u5217\u672A\u660E\u786E\u4E3A 2\u03B8 \u626B\u63CF\uFF08\u9700\u8981\u786E\u8BA4\u89D2\u5EA6\u5217\u3001\u5F3A\u5EA6\u5217\u3001\u89D2\u5EA6\u5355\u4F4D\u6216\u6CE2\u957F\uFF09\uFF1B\u5F53\u524D\u79BB\u7EBF\u9884\u89C8\u4E0D\u63A5\u53D7\u672A\u786E\u8BA4\u7684\u5217\uFF0C\u8BF7\u63D0\u4F9B\u5E26\u660E\u786E 2\u03B8 \u8868\u5934\u7684 CSV/TXT\u3002");
        }
        const data = parseXRDText(content, input.name, suggestion.options);
        const sample = createXRDSample(data, `xrd-${samples.length + 1}`);
        sample.peaks = autoXRDPeaks(sample.workingPoints);
        fileSamples.push(sample);
      }
      samples.push(...fileSamples);
      const totalPoints = samples.reduce((sum, sample) => sum + sample.raw.points.length, 0);
      if (samples.length > MAX_XRD_SAMPLES || totalPoints > MAX_XRD_POINTS) {
        throw new Error("\u5DE5\u4F5C\u533A\u6700\u591A 32 \u4E2A\u6837\u54C1\u300150 \u4E07\u70B9\uFF0C\u8BF7\u51CF\u5C11\u8F93\u5165\u6587\u4EF6\u3002");
      }
      state = xrdReducer(state, { type: "add", samples: fileSamples });
    } catch (error) {
      throw new Error(`${input.name}\uFF1A${error instanceof Error ? error.message : String(error)}`);
    }
  }
  let initialRange = null;
  if (options.range) {
    const active = state.samples.find((sample) => sample.id === state.activeId) ?? state.samples[0];
    const [low, high] = options.range;
    const first = active.raw.points[0].x;
    const last = active.raw.points[active.raw.points.length - 1].x;
    if (!Number.isFinite(low) || !Number.isFinite(high) || low >= high) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF082\u03B8\uFF0C\xB0\uFF09\u3002");
    if (low < first || high > last) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF082\u03B8\uFF0C\xB0\uFF09\u3002");
    state = xrdReducer(state, { type: "display", id: active.id, patch: { range: [low, high] } });
    initialRange = [low, high];
  }
  const preview = { kind: "xrd", technique: "xrd", state, initialRange, notes: [] };
  return { preview, summary: summarizeXrdPreview(preview) };
}
function summarizeXrdPreview(preview) {
  const state = preview.state;
  const active = state.samples.find((sample) => sample.id === state.activeId) ?? state.samples[0];
  const spectra = state.samples.map(summarizeSpectrum);
  const fullRange = [
    Math.min(...state.samples.map((sample) => sample.raw.points[0].x)),
    Math.max(...state.samples.map((sample) => sample.raw.points[sample.raw.points.length - 1].x))
  ];
  const visible = state.samples.filter((sample) => sample.display.visible);
  const warnings = [];
  if (visible.length > 1) {
    if (new Set(visible.map((sample) => sample.raw.metadata.intensityUnit)).size > 1) warnings.push("\u5F3A\u5EA6\u5355\u4F4D\u4E0D\u540C\uFF0C\u53E0\u56FE\u4EC5\u4F9B\u6D4F\u89C8\uFF0C\u4E0D\u80FD\u76F4\u63A5\u6BD4\u8F83\u6570\u503C\u5927\u5C0F\u3002");
    if (new Set(visible.map((sample) => sample.raw.metadata.wavelengthAngstrom)).size > 1) warnings.push("\u6837\u54C1\u6CE2\u957F\u4E0D\u540C\u6216\u672A\u77E5\uFF0C2\u03B8 \u53E0\u56FE\u4E0D\u80FD\u76F4\u63A5\u89E3\u91CA\u4E3A\u540C\u4E00\u6676\u9762\u4F4D\u7F6E\u3002");
  }
  return {
    kind: "xrd",
    technique: "xrd",
    workspaceUrl: XRD_WORKSPACE_URL,
    sampleCount: state.samples.length,
    activeName: active.name,
    viewMode: state.samples.length > 1 ? "comparison" : "sample",
    fullRange,
    initialRange: preview.initialRange,
    wavelengthAngstrom: active.raw.metadata.wavelengthAngstrom,
    intensityUnit: active.raw.metadata.intensityUnit,
    phaseIdentification: {
      enabled: false,
      note: "\u4E3B\u7AD9 3063f0e \u7684 XRD \u7269\u76F8\u9274\u5B9A\u5173\u95ED\uFF1B\u81EA\u52A8\u5CF0\u4F4D\u4E0E\u6587\u4EF6\u540D\u4E0D\u6784\u6210\u7269\u76F8\u9274\u5B9A\u6216\u7EAF\u5EA6\u7ED3\u8BBA\u3002"
    },
    spectra,
    ...state.samples.length > 1 ? {
      comparison: {
        mode: "comparison",
        visibleNames: visible.map((sample) => sample.name),
        omitted: 0
      }
    } : {},
    warnings
  };
}

// src/agentSkills/spectraflow/nmr.ts
import { createHash } from "node:crypto";

// src/modules/nmr/acquisition.ts
function acquisitionFromParameters(parameters2) {
  const info = {};
  if (parameters2.INSTRUM) info.instrument = parameters2.INSTRUM.slice(0, 100);
  if (Number.isFinite(Number(parameters2.TE)) && Number(parameters2.TE) > 0) info.temperatureK = Number(parameters2.TE);
  if (Number.isInteger(Number(parameters2.NS)) && Number(parameters2.NS) > 0) info.scans = Number(parameters2.NS);
  if (parameters2.PULPROG) info.pulseProgram = parameters2.PULPROG.slice(0, 100);
  return Object.keys(info).length ? info : void 0;
}
function acquisitionFromExport(value) {
  if (!value || typeof value !== "object") return void 0;
  const p = value;
  return acquisitionFromParameters({ INSTRUM: typeof p.instrument === "string" ? p.instrument : "", TE: typeof p.temperatureK === "number" ? String(p.temperatureK) : "", NS: typeof p.scans === "number" ? String(p.scans) : "", PULPROG: typeof p.pulseProgram === "string" ? p.pulseProgram : "" });
}

// src/modules/nmr/csv.ts
var CSVNeedsConfirmation = class extends Error {
  ambiguity;
  constructor(ambiguity) {
    super(ambiguity.reason);
    this.name = "CSVNeedsConfirmation";
    this.ambiguity = ambiguity;
  }
};
var numeric5 = /^[+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?$/;
function fields(line) {
  const delimiter = line.includes("	") ? "	" : line.includes(",") ? "," : line.includes(";") ? ";" : /\s+/;
  return line.split(delimiter).map((s) => s.trim().replace(/^"(.*)"$/, "$1"));
}
function parseCSV(text2, name, options, maxPoints = 3e5) {
  if (options.frequencyMHz !== null && (!Number.isFinite(options.frequencyMHz) || options.frequencyMHz <= 0)) throw new Error("\u89C2\u6D4B\u9891\u7387\u5FC5\u987B\u662F\u6B63\u6570 MHz\uFF0C\u672A\u77E5\u65F6\u7559\u7A7A\u3002");
  const rows2 = [];
  let header = null, platform = false, exported = null;
  for (const [i, raw] of text2.replace(/^\uFEFF/, "").split(/\r?\n/).entries()) {
    const line = raw.trim();
    if (!line) continue;
    if (line.startsWith("#")) {
      if (!rows2.length && line.startsWith("# {")) {
        try {
          const parsed2 = JSON.parse(line.slice(2));
          if (parsed2 && typeof parsed2.metadata === "object" && parsed2.metadata) exported = parsed2.metadata;
        } catch {
        }
      }
      continue;
    }
    const parts = fields(line);
    if (!rows2.length && !header && !parts.every((v) => numeric5.test(v))) {
      if (parts.some((v) => numeric5.test(v))) throw new Error(`CSV \u7B2C ${i + 1} \u884C\u6570\u503C\u65E0\u6548\uFF0C\u4E0D\u80FD\u5C06\u635F\u574F\u7684\u6570\u636E\u884C\u5F53\u4F5C\u8868\u5934\u3002`);
      header = parts;
      platform = header.join(",") === "ppm,imported_intensity,working_intensity,applied_baseline";
      if (!platform && (header.length !== 2 || !header.some((h) => /(ppm|chemical\s*shift|δ)/i.test(h)) && header.some((h) => /(time|seconds?|\bhz\b|wavelength|\bnm\b|wavenumber|cm.?1|2theta|2θ)/i.test(h)))) throw new Error("\u5F53\u524D NMR \u6A21\u5757\u9700\u8981 ppm \u8C31\u5750\u6807\u4E0E\u5F3A\u5EA6\uFF1B\u8BE5\u8868\u5934\u53EF\u80FD\u5C5E\u4E8E\u65F6\u57DF\u6216\u5176\u4ED6\u5B9E\u9A8C\uFF0C\u8BF7\u68C0\u67E5\u6570\u636E\u3002");
      if (header.some((h) => /chemical\s*shift|δ/i.test(h)) && !header.some((h) => /ppm/i.test(h))) throw new Error("\u8868\u5934\u672A\u660E\u786E\u5316\u5B66\u4F4D\u79FB\u5355\u4F4D ppm\uFF0C\u8BF7\u68C0\u67E5\u5BFC\u51FA\u5355\u4F4D\u3002");
      continue;
    }
    if (parts.length !== (platform ? 4 : 2) || parts.some((v) => !numeric5.test(v)) || !parts.map(Number).every(Number.isFinite)) throw new Error(`CSV \u7B2C ${i + 1} \u884C\u5217\u6570\u6216\u6570\u503C\u65E0\u6548\u3002`);
    rows2.push(parts.map(Number));
    if (rows2.length > maxPoints) throw new Error("\u5355\u8C31\u8D85\u8FC7 300,000 \u70B9\u3002");
  }
  if (rows2.length < 8) throw new Error("CSV \u81F3\u5C11\u9700\u8981 8 \u4E2A\u8C31\u70B9\u3002");
  const series = [rows2.map((r) => r[0]), rows2.map((r) => r[1])];
  const summaries = series.map((values, column) => {
    let min = Infinity, max = -Infinity, up = true, down = true;
    rows2.forEach((r, i) => {
      min = Math.min(min, r[column]);
      max = Math.max(max, r[column]);
      if (i) {
        up = up && r[column] > rows2[i - 1][column];
        down = down && r[column] < rows2[i - 1][column];
      }
    });
    return { column, min, max, monotonic: up || down, regular: spectrumAxisShape(values).regular };
  });
  const declared = platform ? [0, 2] : header?.filter((h) => /ppm/i.test(h)).length === 1 ? [header.findIndex((h) => /ppm/i.test(h)), 1 - header.findIndex((h) => /ppm/i.test(h))] : null;
  const candidates = summaries.filter((s) => s.monotonic && s.min >= -1e3 && s.max <= 1e3 && s.max - s.min >= 1e-6);
  const regular = candidates.filter((column) => column.regular);
  const candidate = candidates.length === 1 ? candidates[0] : regular.length === 1 ? regular[0] : void 0;
  const inferred = candidate ? [candidate.column, 1 - candidate.column] : null;
  const columns = options.columns ?? declared ?? (options.ppmConfirmed ? [0, 1] : inferred);
  if (!columns) {
    if (!summaries.some((s) => s.monotonic)) throw new Error("\u4E24\u5217\u90FD\u4E0D\u662F\u8FDE\u7EED\u5355\u8C03\u5750\u6807\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E3A\u4E00\u7EF4 NMR \u8C31\u6570\u636E\u3002");
    throw new CSVNeedsConfirmation({ path: name, reason: "\u672A\u80FD\u552F\u4E00\u8BC6\u522B ppm \u5217\uFF0C\u53EF\u5148\u67E5\u770B\u539F\u59CB\u6570\u636E\u3002", series, monotonic: [summaries[0].monotonic, summaries[1].monotonic] });
  }
  const [xColumn, yColumn] = columns;
  if (xColumn === yColumn || ![0, 1].includes(xColumn) || !(platform ? [1, 2, 3] : [0, 1]).includes(yColumn)) throw new Error("\u6A2A\u8F74\u4E0E\u5F3A\u5EA6\u5217\u9009\u62E9\u65E0\u6548\u3002");
  const ascending = rows2[1][xColumn] > rows2[0][xColumn];
  for (let i = 1; i < rows2.length; i++) if (ascending ? rows2[i][xColumn] <= rows2[i - 1][xColumn] : rows2[i][xColumn] >= rows2[i - 1][xColumn]) throw new Error("ppm \u8F74\u5FC5\u987B\u4E25\u683C\u5355\u8C03\uFF0C\u4E0D\u5141\u8BB8\u91CD\u590D\u70B9\u6216\u6DF7\u4E71\u987A\u5E8F\u3002");
  if (!ascending) rows2.reverse();
  const unitBasis = options.columns || options.ppmConfirmed ? "user-confirmed" : declared ? "header" : "nmr-module-convention";
  const inherited = platform && exported ? exported : {};
  const nucleus = options.nucleus.trim() || (typeof inherited.nucleus === "string" ? inherited.nucleus.slice(0, 100) : "");
  const frequency = options.frequencyMHz ?? (typeof inherited.frequencyMHz === "number" && Number.isFinite(inherited.frequencyMHz) && inherited.frequencyMHz > 0 ? inherited.frequencyMHz : null);
  const solvent = options.solvent.trim() || (typeof inherited.solvent === "string" ? inherited.solvent.slice(0, 100) : "");
  return { name, series: { x: Float64Array.from(rows2, (r) => r[xColumn]), y: Float64Array.from(rows2, (r) => r[yColumn]) }, regions: [], metadata: { acquisition: acquisitionFromExport(inherited.acquisition), nucleus, frequencyMHz: frequency, solvent, title: "", kind: "spectrum-csv", sources: [name], csvAxes: { xColumn: xColumn + 1, yColumn: yColumn + 1, unitBasis }, processing: platform ? "\u5E73\u53F0\u8C31 CSV \u5DE5\u4F5C\u5F3A\u5EA6\u5217\uFF1B\u4E0D\u518D\u6B21\u6263\u57FA\u7EBF" : `\u7B2C ${xColumn + 1} \u5217\u4E3A\u6A2A\u8F74\u3001\u7B2C ${yColumn + 1} \u5217\u4E3A\u5F3A\u5EA6\uFF1B${unitBasis === "header" ? "\u8868\u5934\u660E\u786E ppm" : unitBasis === "user-confirmed" ? "\u7528\u6237\u6307\u5B9A ppm \u5217" : "\u6309\u8FDE\u7EED\u5355\u8C03\u5750\u6807\u8BC6\u522B\uFF0C\u4F9D NMR \u6A21\u5757 ppm \u7EA6\u5B9A\u5BFC\u5165"}\uFF1B\u4E0D\u518D\u6B21 FFT` } };
}

// src/modules/nmr/processing.ts
function lowerBound(x, value) {
  let lo = 0, hi = x.length;
  while (lo < hi) {
    const m = lo + hi >>> 1;
    if (x[m] < value) lo = m + 1;
    else hi = m;
  }
  return lo;
}
function interpolate(s, value) {
  if (!Number.isFinite(value)) throw new Error("\u4F4D\u7F6E\u5FC5\u987B\u4E3A\u6709\u9650\u6570\u5B57\u3002");
  if (value < s.x[0] || value > s.x[s.x.length - 1]) throw new Error("\u4F4D\u7F6E\u8D85\u51FA\u8C31\u8303\u56F4\u3002");
  const j = lowerBound(s.x, value);
  if (s.x[j] === value) return s.y[j];
  const i = j - 1;
  return s.y[i] + (s.y[j] - s.y[i]) * (value - s.x[i]) / (s.x[j] - s.x[i]);
}
function area(s, lo, hi) {
  if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo >= hi) throw new Error("\u79EF\u5206\u7AEF\u70B9\u5FC5\u987B\u6709\u9650\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\u3002");
  let previousX = lo, previousY = interpolate(s, lo), result = 0;
  for (let i = lowerBound(s.x, lo); i < s.x.length && s.x[i] < hi; i++) {
    if (s.x[i] <= lo) continue;
    result += (s.y[i] + previousY) / 2 * (s.x[i] - previousX);
    previousX = s.x[i];
    previousY = s.y[i];
  }
  result += (interpolate(s, hi) + previousY) / 2 * (hi - previousX);
  if (!Number.isFinite(result)) throw new Error("\u79EF\u5206\u533A\u6BB5\u542B\u65E0\u6548\u503C\u3002");
  return result;
}
function detectPeaks(s, snr = 8, negative = false) {
  if (!Number.isFinite(snr) || snr < 1 || snr > 1e3) throw new Error("\u566A\u58F0\u9608\u503C\u500D\u6570\u5E94\u5728 1\u20131000 \u5185\u3002");
  const differences = [];
  for (let i = 1; i < s.y.length; i++) differences.push(Math.abs(s.y[i] - s.y[i - 1]));
  differences.sort((a, b) => a - b);
  const noise = differences[Math.floor(differences.length / 2)] / 0.953872;
  let range = 0;
  for (const y of s.y) range = Math.max(range, Math.abs(y));
  const threshold = Math.max(noise * snr, range * 1e-8), candidates = [];
  for (let i = 1; i < s.y.length - 1; i++) {
    const value = s.y[i] * (negative ? -1 : 1);
    if (value <= s.y[i - 1] * (negative ? -1 : 1) || value < s.y[i + 1] * (negative ? -1 : 1)) continue;
    let left = value, right = value;
    for (let j = Math.max(0, i - 12); j < i; j++) left = Math.min(left, s.y[j] * (negative ? -1 : 1));
    for (let j = i + 1; j <= Math.min(s.y.length - 1, i + 12); j++) right = Math.min(right, s.y[j] * (negative ? -1 : 1));
    const score = value - Math.max(left, right);
    if (score >= threshold) candidates.push({ index: i, score });
  }
  candidates.sort((a, b) => b.score - a.score);
  return { peaks: candidates.slice(0, 256).map((p) => ({ index: p.index, selected: false, manual: false })).sort((a, b) => b.index - a.index), truncated: candidates.length > 256, noise };
}
function fullView(s) {
  let min = 0, max = 0;
  for (const v of s.y) {
    min = Math.min(min, v);
    max = Math.max(max, v);
  }
  const span = max - min || 1;
  return { lo: s.x[0], hi: s.x[s.x.length - 1], bottom: min - span * 0.05, top: max + span * 0.1 };
}
function integralResults(s) {
  const reference = s.reference && s.regions.find((r) => r.id === s.reference.id);
  const denominator = reference ? area(s.data, reference.lo, reference.hi) : null;
  if (denominator !== null && denominator <= 0) throw new Error("\u53C2\u8003\u533A\u6BB5\u7684\u6709\u7B26\u53F7\u9762\u79EF\u5FC5\u987B\u4E3A\u6B63\uFF0C\u8BF7\u68C0\u67E5\u57FA\u7EBF\u6216\u9009\u62E9\u5176\u4ED6\u533A\u6BB5\u3002");
  return s.regions.map((region) => {
    const a = area(s.data, region.lo, region.hi);
    return { region, area: a, value: denominator !== null ? a / denominator * s.reference.value : a, unit: denominator !== null ? s.reference.unit === "H" ? "H\uFF08\u76F8\u5BF9\u6807\u5B9A\uFF09" : "\u76F8\u5BF9\u79EF\u5206" : "a.u.\xB7ppm" };
  });
}
function previewIntegralResults(s) {
  const results = integralResults(s);
  const explicit = s.reference && s.regions.some((r) => r.id === s.reference.id) ? s.reference : null;
  const automatic = explicit ? null : results.find((r) => r.area > 0);
  const reference = explicit ?? (automatic ? { id: automatic.region.id, value: 1, unit: "relative" } : null);
  return {
    reference,
    automatic: Boolean(automatic),
    results: results.map((r) => ({ ...r, value: explicit ? r.value : automatic ? r.area / automatic.area : null, unit: explicit ? r.unit : "\u76F8\u5BF9\u79EF\u5206" }))
  };
}
var integralNumber = new Intl.NumberFormat("en-US", { useGrouping: false, minimumFractionDigits: 1, maximumFractionDigits: 1 });

// src/modules/nmr/view.ts
function signalView(sample) {
  const { data, regions } = sample, all = fullView(data), n = data.x.length;
  if (n < 16) return all;
  const count = Math.min(n - 1, 8192);
  const indices = Array.from({ length: count }, (_, i) => Math.floor(i * (n - 2) / (count - 1)));
  const sorted = indices.map((i) => data.y[i]).sort((a, b) => a - b);
  const center = sorted[Math.floor(sorted.length / 2)];
  const differences = indices.map((i) => Math.abs(data.y[i + 1] - data.y[i])).sort((a, b) => a - b);
  const noise = differences[Math.floor(differences.length / 2)] / 0.953872;
  let amplitude = 0;
  for (const y of data.y) amplitude = Math.max(amplitude, Math.abs(y - center));
  const threshold = Math.max(8 * noise, amplitude * 1e-4, Math.max(1, Math.abs(center)) * Number.EPSILON * 32);
  let first = -1, last = -1;
  for (let i = 0; i < n; i++) if (Math.abs(data.y[i] - center) > threshold) {
    if (first < 0) first = i;
    last = i;
  }
  if (first < 0) return all;
  let lo = data.x[first], hi = data.x[last];
  for (const r of regions) {
    lo = Math.min(lo, r.lo);
    hi = Math.max(hi, r.hi);
  }
  const step = (all.hi - all.lo) / (n - 1), padding = Math.max((hi - lo) * 0.05, step * 16);
  lo = Math.max(all.lo, lo - padding);
  hi = Math.min(all.hi, hi + padding);
  const quantum = 10 ** Math.floor(Math.log10((hi - lo) / 100));
  lo = Math.max(all.lo, Number((Math.floor(lo / quantum) * quantum).toPrecision(12)));
  hi = Math.min(all.hi, Number((Math.ceil(hi / quantum) * quantum).toPrecision(12)));
  let min = 0, max = 0;
  for (let i = 0; i < n; i++) if (data.x[i] >= lo && data.x[i] <= hi) {
    min = Math.min(min, data.y[i]);
    max = Math.max(max, data.y[i]);
  }
  const span = max - min || 1;
  return { lo, hi, bottom: min - span * 0.05, top: max + span * 0.1 };
}
function fitViewY(data, lo, hi) {
  let min = Infinity, max = -Infinity;
  for (let i = lowerBound(data.x, lo); i < data.x.length && data.x[i] <= hi; i++) {
    if (data.y[i] < min) min = data.y[i];
    if (data.y[i] > max) max = data.y[i];
  }
  if (!Number.isFinite(min) || !Number.isFinite(max)) return null;
  const span = max - min || 1;
  return { bottom: min - span * 0.05, top: max + span * 0.1 };
}
function regionLabel(index) {
  const digits = "\u96F6\u4E00\u4E8C\u4E09\u56DB\u4E94\u516D\u4E03\u516B\u4E5D", n = Math.max(1, Math.round(index));
  const value = n === 10 ? "\u5341" : n < 10 ? digits[n] : n < 20 ? "\u5341" + digits[n - 10] : n < 100 ? digits[Math.floor(n / 10)] + "\u5341" + (n % 10 ? digits[n % 10] : "") : String(n);
  return `\u79EF\u5206\u533A\u95F4${value}`;
}
function nucleusLabel(nucleus) {
  const match = nucleus.trim().match(/^(?:(\d+)([a-z]+)|([a-z]+)(\d+))$/i);
  if (!match) return nucleus.trim();
  const mass = match[1] || match[4], element = match[2] || match[3];
  return mass.replace(/\d/g, (d) => "\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"[Number(d)]) + element[0].toUpperCase() + element.slice(1).toLowerCase();
}

// src/modules/nmr/parser.ts
var NMR_LIMITS = { bytes: 128 * 1024 * 1024, files: 2e3, points: 3e5, samples: 32 };
function parameters(text2) {
  const result = {};
  for (const match of text2.matchAll(/^##\$([A-Za-z0-9_]+)=\s*([^\r\n]*)/gm)) result[match[1]] = match[2].trim().replace(/^<(.*)>$/, "$1");
  return result;
}
function number2(p, key) {
  if (p[key] === void 0 || p[key] === "") throw new Error(`\u7F3A\u5C11 Bruker \u53C2\u6570 ${key}\u3002\u8BF7\u540C\u65F6\u52A0\u8F7D 1r \u548C procs\u3002`);
  const n = Number(p[key]);
  if (!Number.isFinite(n)) throw new Error(`Bruker \u53C2\u6570 ${key} \u65E0\u6548\u3002`);
  return n;
}
function decode1r(buffer, procs, acqus = "", title = "", name = "Bruker 1r") {
  const p = parameters(procs), a = parameters(acqus);
  if (a.PARMODE !== void 0 && Number(a.PARMODE) !== 0 || p.PPARMOD !== void 0 && Number(p.PPARMOD) !== 0) throw new Error("\u9996\u7248\u4EC5\u652F\u6301\u4E00\u7EF4\u8C31\uFF1B\u4E8C\u7EF4\u5B9E\u9A8C\u8BF7\u5148\u5BFC\u51FA\u9700\u8981\u7684\u4E00\u7EF4\u8C31 CSV\u3002");
  const size = number2(p, "SI"), offset = number2(p, "OFFSET"), width = number2(p, "SW_p"), frequency = number2(p, "SF");
  const type = number2(p, "DTYPP"), order = number2(p, "BYTORDP"), power = number2(p, "NC_proc");
  if (![0, 2].includes(type) || ![0, 1].includes(order)) throw new Error("\u4E0D\u652F\u6301\u7684 1r \u6570\u503C\u7C7B\u578B\u6216\u5B57\u8282\u5E8F\u3002");
  if (!Number.isInteger(size) || size < 8 || size > NMR_LIMITS.points || width <= 0 || frequency <= 0 || !Number.isInteger(power) || Math.abs(power) > 100) throw new Error("1r \u70B9\u6570\u3001\u8C31\u5BBD\u3001\u9891\u7387\u6216\u5F3A\u5EA6\u5C3A\u5EA6\u5F02\u5E38\u3002");
  const start = p.STSR === void 0 ? 0 : number2(p, "STSR");
  const count = p.STSI === void 0 || Number(p.STSI) === 0 ? size : number2(p, "STSI");
  if (![start, count].every(Number.isInteger) || start < 0 || count < 8 || start + count > size) throw new Error("1r \u7684 STSI/STSR \u88C1\u5207\u53C2\u6570\u5F02\u5E38\u3002");
  const bytes = type === 0 ? 4 : 8;
  if (buffer.byteLength !== count * bytes) throw new Error("1r \u6587\u4EF6\u957F\u5EA6\u4E0E procs \u4E0D\u7B26\uFF0C\u53EF\u80FD\u662F\u4E8C\u7EF4\u6570\u636E\u6216\u6587\u4EF6\u4E0D\u5B8C\u6574\u3002");
  const view = new DataView(buffer), x = new Float64Array(count), y = new Float64Array(count);
  for (let i = 0; i < count; i++) {
    const j = count - 1 - i;
    x[i] = offset - (j + start) * width / frequency / size;
    y[i] = (type === 0 ? view.getInt32(j * bytes, order === 0) : view.getFloat64(j * bytes, order === 0)) * 2 ** power;
    if (!Number.isFinite(x[i]) || !Number.isFinite(y[i])) throw new Error("1r \u4E2D\u51FA\u73B0\u65E0\u6548\u6570\u503C\u3002");
  }
  const nucleus = p.AXNUC || a.NUC1;
  if (!nucleus || !/^(?:\d+[A-Za-z]+|[A-Za-z]+\d+)$/.test(nucleus)) throw new Error("\u7F3A\u5C11\u6216\u4E0D\u652F\u6301\u7684\u6838\u7D20\u53C2\u6570 AXNUC/NUC1\u3002");
  return { name, series: { x, y }, regions: [], metadata: { kind: "bruker-1r", acquisition: acquisitionFromParameters(a), nucleus, frequencyMHz: Number(a.SFO1) > 0 ? Number(a.SFO1) : null, solvent: a.SOLVENT || "", title: title.trim(), sources: ["1r", "procs", ...acqus ? ["acqus"] : []], processing: "\u5DF2\u5904\u7406\u8C31\u5B9E\u90E8\uFF1B\u6309 NC_proc \u6062\u590D\u5C3A\u5EA6\uFF1B\u5BFC\u5165\u4E0D\u518D\u6B21 FFT \u6216\u6263\u57FA\u7EBF" } };
}
function parseRegions(text2, series) {
  const result = [];
  for (const raw of text2.split(/\r?\n/)) {
    const line = raw.split("#")[0].trim();
    if (!line || line.startsWith("A ")) continue;
    const fields3 = line.split(/\s+/).map(Number);
    if (fields3.length !== 4 || !fields3.every(Number.isFinite)) throw new Error("intrng \u533A\u6BB5\u683C\u5F0F\u5F02\u5E38\u3002");
    const lo = Math.min(fields3[0], fields3[1]), hi = Math.max(fields3[0], fields3[1]);
    if (lo < series.x[0] || hi > series.x[series.x.length - 1] || lo === hi) throw new Error("intrng \u533A\u6BB5\u8D85\u51FA\u8C31\u8303\u56F4\u3002");
    result.push({ lo, hi, name: regionLabel(result.length + 1) });
    if (result.length > 100) throw new Error("\u79EF\u5206\u533A\u6BB5\u8D85\u8FC7 100 \u4E2A\u3002");
  }
  return result;
}
async function importFiles(files, options) {
  if (files.length > NMR_LIMITS.files || files.reduce((n, f2) => n + f2.file.size, 0) > NMR_LIMITS.bytes) throw new Error("\u6BCF\u6279\u6700\u591A 2,000 \u4E2A\u6587\u4EF6\u3001128 MB\u3002");
  const map = /* @__PURE__ */ new Map();
  for (const f2 of files) {
    const path2 = f2.path.replace(/\\/g, "/");
    if (path2.startsWith("/") || path2.split("/").some((s) => s === ".." || s === ".")) throw new Error("\u6587\u4EF6\u8DEF\u5F84\u5F02\u5E38\u3002");
    if (map.has(path2)) throw new Error(`\u672C\u6279\u5B58\u5728\u540C\u540D\u8DEF\u5F84 ${path2}\uFF0C\u8BF7\u5206\u6279\u52A0\u8F7D\u3002`);
    map.set(path2, f2.file);
  }
  const spectra = [...map.keys()].filter((path2) => /(?:^|\/)1r$/.test(path2));
  const csv = [...map.keys()].filter((path2) => /\.(csv|tsv)$/i.test(path2));
  if (!spectra.length && !csv.length) throw new Error([...map.keys()].some((p) => /(?:^|\/)fid$/.test(p)) ? "\u4EC5\u627E\u5230\u539F\u59CB fid\u3002\u9996\u7248\u8BF7\u52A0\u8F7D pdata \u4E2D\u7684 1r + procs\uFF0C\u6216\u8F6F\u4EF6\u5BFC\u51FA\u7684\u8C31 CSV\u3002" : "\u672A\u627E\u5230\u53EF\u5206\u6790\u7684 1r \u6216\u8C31 CSV\uFF1B\u9996\u7248\u652F\u6301\u4E00\u7EF4\u5DF2\u5904\u7406\u8C31\u3002");
  if (spectra.length + csv.length > NMR_LIMITS.samples) throw new Error("\u6BCF\u6279\u6700\u591A 32 \u4E2A\u8C31\u3002");
  const textSamples = [], ambiguities = [];
  for (const path2 of csv) {
    try {
      textSamples.push(parseCSV(await map.get(path2).text(), path2.split("/").pop(), { ...options, columns: options.columnOverrides?.[path2] ?? options.columns }, NMR_LIMITS.points));
    } catch (e) {
      if (e instanceof CSVNeedsConfirmation) ambiguities.push({ ...e.ambiguity, path: path2 });
      else throw e;
    }
  }
  const samples = [], warnings = [];
  let used = 0;
  for (const path2 of spectra) {
    const parent = path2.slice(0, -2), procPath = parent + "procs";
    const procs = map.get(procPath);
    if (!procs) throw new Error(`${path2} \u7F3A\u5C11\u540C\u76EE\u5F55 procs\uFF0C\u65E0\u6CD5\u5EFA\u7ACB ppm \u8F74\u3002`);
    const root = parent.replace(/pdata\/\d+\/$/, "");
    const acqus = map.get(root + "acqus"), title = map.get(parent + "title");
    const titleText = title ? await title.text() : "";
    const sample = decode1r(await map.get(path2).arrayBuffer(), await procs.text(), acqus ? await acqus.text() : "", titleText, titleText.trim().split(/\r?\n/).filter(Boolean).slice(0, 3).join(" \xB7 ") || parent.replace(/\/$/, "") || "Bruker 1r");
    sample.name += parent.match(/pdata\/(\d+)\/$/) ? ` \xB7 p${parent.match(/pdata\/(\d+)\/$/)[1]}` : "";
    sample.metadata.sources = [path2, procPath, ...acqus ? [root + "acqus"] : [], ...title ? [parent + "title"] : []];
    const ranges = map.get(parent + "intrng");
    if (ranges) {
      try {
        sample.regions = parseRegions(await ranges.text(), sample.series);
      } catch (e) {
        warnings.push(`${sample.name}\uFF1A${e instanceof Error ? e.message : "\u539F\u79EF\u5206\u533A\u6BB5\u672A\u5BFC\u5165"}`);
      }
    }
    samples.push(sample);
    used += 2 + Number(Boolean(acqus)) + Number(Boolean(title)) + Number(Boolean(ranges));
  }
  samples.push(...textSamples);
  if (spectra.length && csv.length) warnings.push("\u76EE\u5F55\u8C31\u4E0E CSV \u5206\u522B\u4FDD\u7559\u4E3A\u6837\u54C1\uFF0C\u53EF\u80FD\u662F\u540C\u4E00\u5B9E\u9A8C\u7684\u4E0D\u540C\u5BFC\u51FA\u7248\u672C\uFF1B\u5BF9\u6BD4\u65F6\u8BF7\u6838\u5BF9\u6765\u6E90\u3002");
  return { samples, ignored: Math.max(0, files.length - used - csv.length), warnings, ...ambiguities.length ? { ambiguities } : {} };
}

// src/modules/nmr/peaks.ts
var DEFAULT_PEAK_COUNT = null;
var MAX_PEAK_LABELS = 64;
var peakCandidates = (data) => detectPeaks(data, 1).peaks;
var labelSettings = (sample) => sample.peakLabels ?? { enabled: true, count: DEFAULT_PEAK_COUNT, excluded: [] };
var confident = /* @__PURE__ */ new WeakMap();
function confidentIndices(data) {
  let indices = confident.get(data);
  if (!indices) {
    let min = Infinity, max = -Infinity;
    for (const y of data.y) {
      min = Math.min(min, y);
      max = Math.max(max, y);
    }
    const prominenceFloor = (max - min) * 5e-3;
    indices = new Set(detectPeaks(data, 8).peaks.filter((p) => {
      let left = data.y[p.index], right = left;
      for (let j = Math.max(0, p.index - 12); j < p.index; j++) left = Math.min(left, data.y[j]);
      for (let j = p.index + 1; j <= Math.min(data.y.length - 1, p.index + 12); j++) right = Math.min(right, data.y[j]);
      return data.y[p.index] - Math.max(left, right) >= prominenceFloor;
    }).map((p) => p.index));
    confident.set(data, indices);
  }
  return indices;
}
function selectAutomaticPeaks(sample, settings = labelSettings(sample)) {
  if (settings.count !== null && (!Number.isInteger(settings.count) || settings.count < 1 || settings.count > MAX_PEAK_LABELS)) throw new Error("\u6807\u5CF0\u6570\u91CF\u5E94\u4E3A 1\u201364 \u7684\u6574\u6570\u3002");
  const eligible = settings.count === null ? confidentIndices(sample.data) : null;
  const available = sample.peaks.filter((p) => !p.manual && !settings.excluded.includes(p.index) && (!eligible || eligible.has(p.index)));
  const manualCount = sample.peaks.filter((p) => p.manual && !settings.excluded.includes(p.index)).length;
  const selected = new Set(available.sort((a, b) => Math.abs(sample.data.y[b.index]) - Math.abs(sample.data.y[a.index]) || a.index - b.index).slice(0, Math.min(settings.count ?? available.length, MAX_PEAK_LABELS - manualCount)).map((p) => p.index));
  return { ...sample, peakLabels: settings, peaks: sample.peaks.map((p) => ({ ...p, selected: settings.enabled && !settings.excluded.includes(p.index) && (p.manual || selected.has(p.index)) })) };
}

// src/modules/nmr/state.ts
var spectrumColors = ["#0072B2", "#D55E00", "#009E73", "#CC79A7", "#E69F00", "#56B4E9"];
function createSample(input, id, index) {
  const regions = input.regions.map((r, i) => ({ ...r, id: `${id}-r${i}` }));
  return selectAutomaticPeaks({ id, name: input.name, raw: input.series, data: input.series, metadata: input.metadata, importMetadata: input.metadata, visible: true, color: spectrumColors[index % spectrumColors.length], anchors: [], applied: null, peaks: input.peakCandidates ?? peakCandidates(input.series), regions, reference: null, view: signalView({ data: input.series, regions }), revision: 0 });
}

// src/modules/nmr/render.ts
var PLOT = { width: 1e3, height: 580, left: 55, right: 975, top: 135, bottom: 405 };
var PREVIEW_PLOT = { ...PLOT, top: 106, bottom: 478 };

// src/modules/nmr/comparison.ts
var colors3 = ["#0072B2", "#B54612", "#007D62", "#914A7D", "#785900", "#2C75A0", "#5542A0", "#814F36"];
var dashes = ["", "7 3", "2 3", "8 3 2 3"];
function comparisonGroups(samples) {
  const groups = /* @__PURE__ */ new Map();
  samples.forEach((sample, index) => {
    const nucleus = nucleusLabel(sample.metadata.nucleus);
    const group = groups.get(nucleus) ?? [];
    group.push({ sample, number: index + 1, color: colors3[index % colors3.length], dash: dashes[Math.floor(index / colors3.length)] });
    groups.set(nucleus, group);
  });
  return groups;
}

// src/agentSkills/spectraflow/nmr.ts
var NMR_WORKSPACE_URL = "https://www.spectraflow.cn/?module=nmr";
var MAX_NMR_FILES = 2e3;
var MAX_NMR_BYTES = 128 * 1024 * 1024;
var NMRSAMPLES = 32;
function toArrayBuffer5(bytes) {
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}
function sha256(bytes) {
  return createHash("sha256").update(bytes).digest("hex");
}
function parseNmrManifest(input) {
  let parsed2;
  try {
    parsed2 = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(input.bytes));
  } catch (error) {
    throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u4E0D\u662F\u6709\u6548 JSON\uFF08${error instanceof Error ? error.message : String(error)}\uFF09\u3002`);
  }
  const module = parsed2?.module;
  const samples = parsed2?.samples;
  if (module !== "nmr" || !Array.isArray(samples)) {
    throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u683C\u5F0F\u65E0\u6548\uFF1B\u9700\u8981 module="nmr" \u4E0E samples \u6570\u7EC4\u3002`);
  }
  for (const entry of samples) {
    if (!entry || typeof entry !== "object" || typeof entry.file !== "string" || typeof entry.label !== "string") {
      throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u6761\u76EE\u7F3A\u5C11 file/label\u3002`);
    }
    const metadata = entry.metadata;
    if (!metadata || typeof metadata !== "object" || typeof metadata.nucleus !== "string") {
      throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u6761\u76EE\u7F3A\u5C11 metadata\u3002`);
    }
  }
  return samples;
}
function fileLike(input) {
  const copy = toArrayBuffer5(input.bytes);
  return {
    name: input.name,
    size: input.bytes.byteLength,
    arrayBuffer: async () => toArrayBuffer5(input.bytes),
    text: async () => new TextDecoder("utf-8").decode(input.bytes)
  };
}
function computeSampleSummary(sample) {
  const results = integralResults(sample);
  const preview = previewIntegralResults(sample);
  const previewById = new Map(preview.results.map((item) => [item.region.id, item]));
  const selected = sample.peaks.filter((peak) => peak.selected);
  const viewRange = sample.view ?? fullView(sample.data);
  const peaksInView = selected.filter((peak) => sample.data.x[peak.index] >= viewRange.lo && sample.data.x[peak.index] <= viewRange.hi);
  return {
    id: sample.id,
    name: sample.name,
    kind: sample.metadata.kind,
    nucleus: sample.metadata.nucleus,
    nucleusLabel: nucleusLabel(sample.metadata.nucleus),
    frequencyMHz: sample.metadata.frequencyMHz,
    solvent: sample.metadata.solvent,
    title: sample.metadata.title,
    acquisition: sample.metadata.acquisition ?? null,
    sources: [...sample.metadata.sources],
    processing: sample.metadata.processing,
    points: sample.data.x.length,
    ppmRange: [sample.raw.x[0], sample.raw.x[sample.raw.x.length - 1]],
    viewRange: sample.view ? { lo: sample.view.lo, hi: sample.view.hi, bottom: sample.view.bottom, top: sample.view.top } : null,
    visible: sample.visible,
    color: sample.color,
    peakCandidateCount: sample.peaks.length,
    selectedPeakCount: selected.length,
    selectedPeakPositions: selected.map((peak) => sample.data.x[peak.index]),
    viewPeakCount: peaksInView.length,
    viewPeakPositions: peaksInView.map((peak) => sample.data.x[peak.index]),
    peaks: selected.map((peak) => ({
      ppm: sample.data.x[peak.index],
      intensity: sample.data.y[peak.index],
      manual: peak.manual
    })),
    integralCount: sample.regions.length,
    integrals: results.map((result) => {
      const previewValue = previewById.get(result.region.id);
      return {
        id: result.region.id,
        name: result.region.name,
        loPpm: result.region.lo,
        hiPpm: result.region.hi,
        signedArea: result.area,
        reportedValue: result.value,
        unit: result.unit,
        previewValue: previewValue?.value ?? null,
        previewUnit: previewValue?.unit ?? result.unit
      };
    }),
    previewIntegralReference: preview.reference ? { ...preview.reference } : null,
    previewIntegralAutomatic: preview.automatic,
    regionEndpointsSource: sample.metadata.kind === "spectrum-csv" && sample.regions.length ? "\u914D\u5957\u5143\u6570\u636E\uFF08manifest\uFF09\u7AEF\u70B9\uFF1B\u9762\u79EF\u7531\u5E73\u53F0\u91CD\u65B0\u8BA1\u7B97\uFF0C\u4E0D\u7EE7\u627F\u539F\u8F6F\u4EF6\u79EF\u5206\u503C" : sample.regions.length ? "intrng \u7AEF\u70B9\uFF1B\u9762\u79EF\u7531\u5E73\u53F0\u91CD\u65B0\u8BA1\u7B97" : "\u6587\u4EF6\u672A\u63D0\u4F9B\u79EF\u5206\u533A\u6BB5\u7AEF\u70B9"
  };
}
function summarizeNmrPreview(preview) {
  const samples = preview.samples;
  const active = samples.find((sample) => sample.id === preview.activeId) ?? samples[0];
  const groups = comparisonGroups(samples);
  const spectra = samples.map(computeSampleSummary);
  const warnings = [];
  if (samples.some((sample) => sample.metadata.kind === "spectrum-csv" && sample.metadata.frequencyMHz === null)) {
    warnings.push("\u90E8\u5206 CSV \u672A\u63D0\u4F9B\u89C2\u6D4B\u9891\u7387/\u6838\u7D20\u5143\u6570\u636E\uFF1B\u672A\u4ECE\u6570\u503C\u731C\u6D4B\uFF0C\u62A5\u544A\u4E0E\u56FE\u4E2D\u4FDD\u7559\u7F3A\u7701\u663E\u793A\u3002");
  }
  if (samples.some((sample) => sample.regions.length === 0)) {
    warnings.push("\u90E8\u5206\u6837\u54C1\u6587\u4EF6\u672A\u9644\u5E26\u79EF\u5206\u533A\u6BB5\u7AEF\u70B9\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u6DFB\u52A0\u79EF\u5206\u6216\u63A8\u7B97\u6C22\u6570\u3002");
  }
  let comparison;
  if (samples.length > 1) {
    const activeGroup = nucleusLabel(active.metadata.nucleus);
    const nucleus = (groups.get(activeGroup)?.length ?? 0) >= 2 ? activeGroup : [...groups].find(([, rows2]) => rows2.length >= 2)?.[0] ?? activeGroup;
    const names = (groups.get(nucleus) ?? []).map((item) => item.sample.name);
    comparison = { mode: "comparison", nucleus, sampleNames: names, omitted: 0 };
  }
  return {
    kind: "nmr",
    technique: "nmr",
    workspaceUrl: NMR_WORKSPACE_URL,
    sampleCount: samples.length,
    activeName: active.name,
    viewMode: samples.length > 1 ? "comparison" : "sample",
    nucleusGroups: [...groups].map(([nucleus, rows2]) => ({ nucleus, sampleNames: rows2.map((row) => row.sample.name) })),
    spectra,
    ...comparison ? { comparison } : {},
    integralNote: "\u65E0\u663E\u5F0F\u53C2\u8003\u65F6\u533A\u6BB5\u79EF\u5206\u5355\u4F4D\u4E3A a.u.\xB7ppm\uFF08\u5F3A\u5EA6\xD7ppm \u7684\u6709\u7B26\u53F7\u9762\u79EF\uFF09\uFF0C\u4E0D\u662F\u6C22\u6570\uFF1B\u9884\u89C8\u4E2D\u7684\u76F8\u5BF9\u79EF\u5206\u4EE5\u9996\u4E2A\u6B63\u9762\u79EF\u533A\u6BB5\u4E3A 1\uFF0C\u4EC5\u7528\u4E8E\u663E\u793A\u3002",
    rawFidReprocessing: "unavailable",
    warnings
  };
}
async function prepareNmrPreviews(inputs, options = {}) {
  if (inputs.length < 1) throw new Error("NMR \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u3002");
  if (inputs.length > MAX_NMR_FILES) throw new Error(`NMR \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_NMR_FILES} \u4E2A\u6587\u4EF6\uFF08\u5F53\u524D ${inputs.length} \u4E2A\uFF09\u3002`);
  const totalBytes = inputs.reduce((sum, input) => sum + input.bytes.byteLength, 0);
  if (totalBytes > MAX_NMR_BYTES) throw new Error("NMR \u9884\u89C8\u6279\u91CF\u6587\u4EF6\u603B\u5927\u5C0F\u8D85\u8FC7 128 MB\u3002");
  const manifestEntries = options.manifest ? parseNmrManifest(options.manifest) : [];
  const entryByFile = new Map(manifestEntries.map((entry) => [entry.file, entry]));
  const namedFiles = inputs.map((input) => ({ path: input.path, file: fileLike(input) }));
  const csvEntries = /* @__PURE__ */ new Map();
  for (const input of inputs) {
    const basename2 = input.path.split("/").pop() ?? input.path;
    if (!/\.(csv|tsv)$/i.test(basename2)) continue;
    const entry = entryByFile.get(basename2) ?? entryByFile.get(input.name);
    if (!entry) continue;
    if (entry.bytes !== void 0 && input.bytes.byteLength !== entry.bytes) {
      throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u957F\u5EA6\u4E0D\u5339\u914D\uFF08\u6587\u4EF6 ${input.bytes.byteLength}\uFF0C\u6E05\u5355 ${entry.bytes}\uFF09\u3002`);
    }
    if (entry.sha256 && sha256(input.bytes) !== entry.sha256) {
      throw new Error(`${input.name}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u6821\u9A8C\u5931\u8D25\uFF08SHA-256 \u4E0D\u5339\u914D\uFF09\u3002`);
    }
    csvEntries.set(input.path, entry);
  }
  const manifestSamples = [];
  const remainingFiles = [];
  for (const file of namedFiles) {
    const entry = csvEntries.get(file.path);
    if (!entry) {
      remainingFiles.push(file);
      continue;
    }
    const text2 = await file.file.text();
    const spectrum = parseCSV(text2, entry.label, entry.metadata);
    if (entry.points !== void 0 && spectrum.series.x.length !== entry.points) throw new Error(`${entry.label}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E\u70B9\u6570\u4E0D\u5339\u914D\u3002`);
    if (entry.ppmRange && (spectrum.series.x[0] !== entry.ppmRange[0] || spectrum.series.x[spectrum.series.x.length - 1] !== entry.ppmRange[1])) {
      throw new Error(`${entry.label}\uFF1ANMR \u914D\u5957\u5143\u6570\u636E ppm \u8303\u56F4\u4E0D\u5339\u914D\u3002`);
    }
    spectrum.metadata.acquisition = entry.acquisition;
    spectrum.metadata.sources = [entry.file, "examples/manifest.json"];
    spectrum.metadata.processing = "\u7528\u6237\u6388\u6743\u5B9E\u6D4B\u793A\u4F8B\uFF1B\u8F6F\u4EF6\u5BFC\u51FA\u5DF2\u5904\u7406\u8C31\uFF0C\u4FDD\u7559\u539F\u59CB\u5BFC\u51FA\u5F3A\u5EA6\uFF0C\u4E0D\u518D\u6B21 FFT\uFF1B\u5B9E\u9A8C\u5143\u4FE1\u606F\u6765\u81EA\u914D\u5BF9 acqus";
    spectrum.regions = entry.regions ?? [];
    manifestSamples.push(spectrum);
  }
  let imported = [];
  let warnings = [];
  if (remainingFiles.length) {
    const result = await importFiles(remainingFiles, { ppmConfirmed: false, nucleus: "", frequencyMHz: null, solvent: "" });
    if (result.ambiguities?.length) {
      const detail = result.ambiguities.map((item) => `${item.path}\uFF1A${item.reason}`).join("\uFF1B");
      throw new Error(`${detail} \u8BF7\u660E\u786E ppm \u5217\u540E\u91CD\u8BD5\uFF1B\u79BB\u7EBF\u9884\u89C8\u4E0D\u4F1A\u81EA\u52A8\u731C\u6D4B\u5217\u3002`);
    }
    imported = result.samples;
    warnings = result.warnings;
  }
  const orderedManifest = inputs.map((input) => csvEntries.get(input.path)).filter((entry) => Boolean(entry)).map((entry) => manifestSamples.find((sample) => sample.name === entry.label)).filter((sample) => Boolean(sample));
  const combined = [...imported, ...orderedManifest];
  if (!combined.length) throw new Error("\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684 NMR \u6570\u636E\u3002");
  if (combined.length > NMRSAMPLES) throw new Error(`\u6BCF\u6279\u6700\u591A ${NMRSAMPLES} \u4E2A\u8C31\u3002`);
  const samples = combined.map((item, index) => createSample(item, `nmr-${index + 1}`, index));
  if (options.range) {
    const [lo, hi] = options.range;
    const active = samples[0];
    const full = fullView(active.data);
    if (!Number.isFinite(lo) || !Number.isFinite(hi) || lo >= hi) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08ppm\uFF09\u3002");
    if (lo < full.lo || hi > full.hi) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4F4D\u4E8E\u91C7\u96C6\u8303\u56F4\u5185\uFF08ppm\uFF09\u3002");
    const fitted = fitViewY(active.data, lo, hi);
    active.view = fitted ? { lo, hi, ...fitted } : { ...full, lo, hi };
  }
  const preview = {
    kind: "nmr",
    technique: "nmr",
    samples,
    activeId: samples[0]?.id ?? null,
    initialRange: options.range ?? null,
    notes: warnings
  };
  return { preview, summary: summarizeNmrPreview(preview), warnings };
}
function serializeNmrPreview(preview) {
  return {
    ...preview,
    samples: preview.samples.map((sample) => ({
      ...sample,
      dataIsRaw: sample.data === sample.raw,
      raw: { x: Array.from(sample.raw.x), y: Array.from(sample.raw.y) },
      data: sample.data === sample.raw ? null : { x: Array.from(sample.data.x), y: Array.from(sample.data.y) }
    }))
  };
}

// workbench-modules/ftir/harness/validateFTIRFile.js
var SPA_MAGIC_LENGTH = 18;
var SPA_MAGIC2 = "Spectral Data File";
var AXIS_PATTERNS = [
  { kind: "wavenumber", unit: "cm\u207B\xB9", re: /(cm\s*[-\u2212\u2013]?\s*1|cm\u207b\u00b9|wavenumber|waveno|wave\s*number|\bwn\b|波数)/i },
  { kind: "ppm", unit: "ppm", re: /(\bppm\b|\u03b4\s*ppm|chemical\s*shift|chemicalshift|化学位移)/i },
  { kind: "wavelength", unit: "nm", re: /(\bnm\b|wavelength|波长)/i },
  { kind: "delay", unit: "time", re: /(\bdelay\b|\blifetime\b|\btime\b|\bfs\b|\bps\b|\bns\b|延时|时间|延迟)/i },
  { kind: "diffraction", unit: "2\u03B8", re: /(\b2\s*theta\b|\b2\u03b8\b|two\s*theta|diffraction|衍射角|\btheta\b)/i }
];
function toBytes(bytes) {
  if (!bytes) return null;
  if (bytes instanceof Uint8Array) return bytes;
  if (typeof ArrayBuffer !== "undefined" && bytes instanceof ArrayBuffer) return new Uint8Array(bytes);
  if (Array.isArray(bytes)) return Uint8Array.from(bytes);
  if (bytes.buffer instanceof ArrayBuffer) return new Uint8Array(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  return null;
}
function decodeHeader(bytes, text2) {
  if (typeof text2 === "string" && text2.length) {
    const first = text2.split(/\r?\n/).map((line) => line.trim()).find((line) => line && !line.startsWith("#")) ?? "";
    return first;
  }
  const u8 = toBytes(bytes);
  if (!u8 || u8.length === 0) return "";
  const slice = u8.subarray(0, Math.min(u8.length, 8192));
  let decoded = "";
  try {
    decoded = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { fatal: false }).decode(slice) : String.fromCharCode(...slice);
  } catch {
    decoded = String.fromCharCode(...slice);
  }
  return decoded.split(/\r?\n/).map((line) => line.trim()).find((line) => line && !line.startsWith("#")) ?? "";
}
function headerIsNumeric(header) {
  const cells = header.split(/[,\t;]/).length > 1 ? header.split(/[,\t;]/) : header.split(/\s+/);
  const meaningful = cells.map((c) => c.trim()).filter(Boolean);
  if (!meaningful.length) return true;
  return meaningful.every((cell) => Number.isFinite(Number(cell)));
}
function validateFTIRFile(input = {}) {
  const name = typeof input.name === "string" ? input.name : "";
  const u8 = toBytes(input.bytes);
  if (u8 && u8.length >= SPA_MAGIC_LENGTH) {
    let magic2 = "";
    try {
      magic2 = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { fatal: false }).decode(u8.subarray(0, SPA_MAGIC_LENGTH)) : String.fromCharCode(...u8.subarray(0, SPA_MAGIC_LENGTH));
    } catch {
      magic2 = String.fromCharCode(...u8.subarray(0, SPA_MAGIC_LENGTH));
    }
    if (magic2 === SPA_MAGIC2) {
      return {
        ok: true,
        needsConfirmation: false,
        blocker: null,
        reason: "\u8BC6\u522B\u4E3A\u672C\u5730\u4EEA\u5668 SPA\uFF08OMNIC \u201CSpectral Data File\u201D\uFF09\u3002\u89E3\u6790\u8D70\u4E3B\u7AD9\u5DF2\u9A8C\u8BC1 parseSPA\uFF0C\u4EC5\u63A5\u53D7\u6CE2\u6570\u8F74\u4E3B\u8C31\uFF1B\u672C\u6821\u9A8C\u4E0D\u6539\u52A8\u539F\u59CB\u5B57\u8282\u3002",
        axis: { kind: "wavenumber", unit: "cm\u207B\xB9", evidence: ["SPA magic=Spectral Data File", "parseSPA \u6821\u9A8C\u5934\u5B57\u8282 8=1\uFF08\u6CE2\u6570\u8F74\uFF09"] },
        nativeSPA: true,
        preserved: { originalBytes: true, standardColumns: true },
        header: ""
      };
    }
  }
  let jcampHead = "";
  if (typeof input.text === "string" && input.text.length) jcampHead = input.text.slice(0, 65536);
  else if (u8 && u8.length) {
    try {
      jcampHead = typeof TextDecoder !== "undefined" ? new TextDecoder("utf-8", { fatal: false }).decode(u8.subarray(0, Math.min(u8.length, 65536))) : String.fromCharCode(...u8.subarray(0, Math.min(u8.length, 65536)));
    } catch {
      jcampHead = "";
    }
  }
  if (/^##\s*TITLE\s*=/im.test(jcampHead) && /^##\s*JCAMP-DX\s*=/im.test(jcampHead)) {
    const dataType = (jcampHead.match(/^##\s*DATA TYPE\s*=\s*(.*)$/im) || [])[1]?.trim() || "";
    const xUnits = (jcampHead.match(/^##\s*XUNITS\s*=\s*(.*)$/im) || [])[1]?.trim() || "";
    const probe2 = `${dataType} ${xUnits}`;
    const hits2 = AXIS_PATTERNS.filter((pattern) => pattern.re.test(probe2));
    const wavenumber2 = hits2.filter((hit) => hit.kind === "wavenumber");
    const wrong2 = hits2.filter((hit) => hit.kind !== "wavenumber");
    const jcampEvidence = [`##DATA TYPE=${dataType || "\u672A\u6CE8\u660E"}`, `##XUNITS=${xUnits || "\u672A\u6CE8\u660E"}`];
    const jcampHeader = jcampEvidence.join("\uFF1B");
    if (wavenumber2.length && !wrong2.length) {
      return {
        ok: true,
        needsConfirmation: false,
        blocker: null,
        reason: "JCAMP-DX \u5934\u58F0\u660E\u7EA2\u5916\u6CE2\u6570\u8C31\uFF08##DATA TYPE / ##XUNITS\uFF09\uFF1B\u6309\u6807\u51C6 ##XYDATA \u6570\u503C\u8868\u89E3\u6790\uFF0C\u539F\u59CB\u6587\u4EF6\u4E0D\u6539\u52A8\u3002",
        axis: { kind: "wavenumber", unit: "cm\u207B\xB9", evidence: jcampEvidence },
        nativeSPA: false,
        preserved: { originalBytes: true, standardColumns: true },
        header: jcampHeader
      };
    }
    if (wrong2.length && !wavenumber2.length) {
      const primary = wrong2[0];
      return {
        ok: false,
        needsConfirmation: false,
        blocker: `\u8F74\u5355\u4F4D\u660E\u786E\u4E3A ${primary.unit}\uFF08${primary.kind}\uFF09\uFF0C\u4E0D\u662F FTIR \u7684 cm\u207B\xB9\u3002`,
        reason: `\u62D2\u7EDD\u4EE5 FTIR \u5BFC\u5165\uFF1AJCAMP-DX \u5934 ${jcampEvidence.join("\u3001")} \u6307\u5411 ${primary.kind} \u8F74\uFF1B\u8BF7\u6539\u9009\u5BF9\u5E94\u6A21\u5757\u6216\u63D0\u4F9B\u6CE2\u6570\u6587\u4EF6\u3002\u539F\u59CB\u6587\u4EF6\u672A\u6539\u52A8\u3002`,
        axis: { kind: primary.kind, unit: primary.unit, evidence: jcampEvidence },
        nativeSPA: false,
        preserved: { originalBytes: true, standardColumns: true },
        header: jcampHeader
      };
    }
    if (wrong2.length && wavenumber2.length) {
      return {
        ok: false,
        needsConfirmation: true,
        blocker: null,
        reason: `JCAMP-DX \u5934\u540C\u65F6\u51FA\u73B0\u6CE2\u6570\u5355\u4F4D\u4E0E ${wrong2.map((hit) => hit.unit).join("/")}\uFF0C\u8BC1\u636E\u51B2\u7A81\uFF0C\u8BF7\u786E\u8BA4\u8F74\u5355\u4F4D\u540E\u518D\u4EE5 FTIR \u5BFC\u5165\u3002`,
        axis: { kind: "ambiguous", unit: null, evidence: jcampEvidence },
        nativeSPA: false,
        preserved: { originalBytes: true, standardColumns: true },
        header: jcampHeader
      };
    }
    return {
      ok: true,
      needsConfirmation: true,
      blocker: null,
      reason: `JCAMP-DX \u6587\u4EF6\u5934\u672A\u58F0\u660E\u53EF\u8BC6\u522B\u7684 ##XUNITS / ##DATA TYPE\uFF08${jcampEvidence.join("\uFF0C")}\uFF09\uFF1B\u4E0D\u636E\u6B64\u62D2\u7EDD\uFF0C\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u4E3A\u6CE2\u6570 cm\u207B\xB9\u3002`,
      axis: { kind: "unknown", unit: null, evidence: jcampEvidence },
      nativeSPA: false,
      preserved: { originalBytes: true, standardColumns: true },
      header: jcampHeader
    };
  }
  const header = decodeHeader(u8, input.text);
  const evidence = [];
  const hits = [];
  const probe = header.replace(/[_\-.\\/]+/g, " ");
  if (header && !headerIsNumeric(header)) {
    for (const pattern of AXIS_PATTERNS) {
      const match = header.match(pattern.re) ?? probe.match(pattern.re);
      if (match) {
        hits.push(pattern);
        evidence.push(`${pattern.kind}\u2190"${match[0]}"`);
      }
    }
  }
  const wavenumber = hits.filter((h) => h.kind === "wavenumber");
  const wrong = hits.filter((h) => h.kind !== "wavenumber");
  if (wrong.length && wavenumber.length) {
    return {
      ok: false,
      needsConfirmation: true,
      blocker: null,
      reason: `\u8868\u5934\u540C\u65F6\u51FA\u73B0\u6CE2\u6570\u5355\u4F4D\u4E0E ${wrong.map((h) => h.unit).join("/")}\uFF0C\u8BC1\u636E\u51B2\u7A81\uFF0C\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u5355\u4F4D\u540E\u518D\u4EE5 FTIR \u5BFC\u5165\u3002`,
      axis: { kind: "ambiguous", unit: null, evidence },
      nativeSPA: false,
      preserved: { originalBytes: true, standardColumns: true },
      header
    };
  }
  if (wrong.length) {
    const primary = wrong[0];
    return {
      ok: false,
      needsConfirmation: false,
      blocker: `\u8F74\u5355\u4F4D\u660E\u786E\u4E3A ${primary.unit}\uFF08${primary.kind}\uFF09\uFF0C\u4E0D\u662F FTIR \u7684 cm\u207B\xB9\u3002`,
      reason: `\u62D2\u7EDD\u4EE5 FTIR \u5BFC\u5165\uFF1A\u8868\u5934 ${evidence.join("\u3001")} \u6307\u5411 ${primary.kind} \u8F74\uFF1B\u8BF7\u6539\u9009\u5BF9\u5E94\u6A21\u5757\u6216\u63D0\u4F9B\u6CE2\u6570\u6587\u4EF6\u3002\u539F\u59CB\u6587\u4EF6\u672A\u6539\u52A8\u3002`,
      axis: { kind: primary.kind, unit: primary.unit, evidence },
      nativeSPA: false,
      preserved: { originalBytes: true, standardColumns: true },
      header
    };
  }
  if (wavenumber.length) {
    return {
      ok: true,
      needsConfirmation: false,
      blocker: null,
      reason: "\u8868\u5934\u660E\u786E\u6807\u6CE8\u6CE2\u6570\u5355\u4F4D cm\u207B\xB9\uFF0C\u7B26\u5408 FTIR \u8F74\u7EA6\u5B9A\uFF1B\u539F\u59CB\u5217\u4E0E\u6587\u4EF6\u539F\u6837\u4FDD\u7559\u3002",
      axis: { kind: "wavenumber", unit: "cm\u207B\xB9", evidence },
      nativeSPA: false,
      preserved: { originalBytes: true, standardColumns: true },
      header
    };
  }
  const hasHeader = Boolean(header) && !headerIsNumeric(header);
  return {
    ok: true,
    needsConfirmation: true,
    blocker: null,
    reason: hasHeader ? `\u8868\u5934\u4E3A\u901A\u7528\u5217\u540D\uFF08${header}\uFF09\uFF0C\u672A\u6CE8\u660E\u8F74\u5355\u4F4D\uFF1B\u4E0D\u636E\u6B64\u62D2\u7EDD\uFF0C\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u4E3A\u6CE2\u6570 cm\u207B\xB9\u3002\u4FE1\u53F7\u5355\u4F4D\uFF08A/%T\uFF09\u4ECD\u9700\u786E\u8BA4\u3002` : "\u65E0\u8868\u5934\u6216\u7EAF\u6570\u5B57\u5217\uFF0C\u65E0\u6CD5\u4ECE\u5355\u4F4D\u5224\u65AD\u5B9E\u9A8C\u7C7B\u578B\uFF1B\u4E0D\u636E\u6B64\u62D2\u7EDD\uFF0C\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u4E3A\u6CE2\u6570 cm\u207B\xB9\u3001\u7B2C\u4E8C\u5217\u4E3A\u5438\u5149\u5EA6\u6216\u900F\u8FC7\u7387\u3002",
    axis: { kind: "unknown", unit: null, evidence: ["\u672A\u53D1\u73B0\u660E\u786E\u8F74\u5355\u4F4D token"] },
    nativeSPA: false,
    preserved: { originalBytes: true, standardColumns: true },
    header
  };
}

// src/agentSkills/spectraflow/moduleCapabilities.mjs
var MODULE_CAPABILITIES = Object.freeze({
  uvvis: Object.freeze({
    label: "UV-Vis\uFF08\u7D2B\u5916\u53EF\u89C1\u5438\u6536/\u900F\u8FC7\u7387\uFF09",
    tableName: "UV-Vis (`uvvis`)",
    shortNote: "CSV/TSV/TXT (incl. paired double-header) and Cary DSW; single or multi-file comparison",
    workbench: true,
    singleHtml: true,
    workbenchNote: "text CSV/TSV/TXT and native Cary DSW",
    singleHtmlNote: "text CSV/TSV/TXT (two-column, multi-signal, or paired-label double-header) and native Cary DSW (signal unit must be confirmed); single and comparable multi-spectrum across one or several input files (all spectra merge into one comparison preview; every input must have confirmed units)",
    workbenchMaxFiles: 1
  }),
  raman: Object.freeze({
    label: "Raman\uFF08\u62C9\u66FC\u5149\u8C31\uFF09",
    tableName: "Raman (`raman`)",
    shortNote: "text and WDF/WIP/L6S/L6M/MAT exports; multi-spectrum (\u226464 files); mapping previews (L6M / LabSpec TXT / WITec WIP) with per-pixel spectralSurvey",
    workbench: true,
    singleHtml: true,
    workbenchNote: "WIP/WDF/L6S/L6M/WITec MAT/CSV/TXT (point + mapping)",
    singleHtmlNote: "text and verified WDF/WIP/L6S/L6M/MAT vendor exports (verified examples; format lists are clues, not limits); single and comparable multi-spectrum (up to 64 files, sample sidebar with visibility, overlay/stack, normalize); mapping previews from L6M binary (content-detected LabSpec6 + typm/SpIm), LabSpec mapping TXT and WITec .wip \u2014 main-site Raman platform look: no module title bar, brand action right of \u5BFC\u51FA, no sidebar for a single dataset (left \u6570\u636E list only for a combined multi-scan WIP preview), compact \u56FE\u50CF/\u5149\u8C31 tabs under 780\xD7320 px; full default-processed intensity matrix, overview span map with editable color scale, flip + LabSpec display smoothing, Filter Viewer (Height/Area/Position/Width/Mean, two-decimal band inputs, baseline on), \u5BFB\u627E\u7EC4\u5206 (auto find 1\u20138, add current pixel, clear, \u5E73\u5747\u5149\u8C31 Average/Reset, \u7EC4\u5206\u8C31\u89E3\u6DF7 apply/reset/undo, \u56FE\u50CF\u6DF7\u8272 float with 3 mix modes + layer controls + PNG), pixel spectrum, main-site \u5BFC\u51FA\u9884\u89C8 dialog (PNG/CSV); mapping L6M/TXT multi-file input gives one preview per file (kind raman-mapping-multi); the mapping JSON summary includes a per-pixel peak survey (spectralSurvey: homogeneous flag + spectral classes with pixel share, peaks, extent; average spectrum only when all pixels agree); single-spectrum JSON includes peakCount/peakPositions; a same-basename mapping + point spectrum gets distinct preview names (-raman-spectrum / -raman-mapping); no \u5E73\u5747\u8C31 switch, status caption, \u624B\u52A8\u5904\u7406, extract-to-point-list actions or other image-workbench tabs",
    workbenchMaxFiles: 64
  }),
  tas: Object.freeze({
    label: "TAS\uFF08\u77AC\u6001\u5438\u6536\uFF0C\u4E8C\u7EF4\u6CE2\u957F-\u65F6\u95F4\u77E9\u9635\uFF09",
    tableName: "TAS (`tas`)",
    shortNote: "wavelength \xD7 time matrix CSV/TSV/TXT and Surface Xplorer Version2 UFS binary; heatmap + transient spectrum + kinetics",
    workbench: true,
    singleHtml: true,
    workbenchNote: "UFS (Surface Xplorer Version2) and wavelength \xD7 time matrix CSV/TXT; global fit in the same workbench",
    singleHtmlNote: "wavelength \xD7 time matrix CSV/TSV/TXT and Surface Xplorer Version2 UFS binary (Wavelength nm / Time / dA-DA); heatmap + transient spectrum + kinetics",
    workbenchMaxFiles: 1
  }),
  ftir: Object.freeze({
    label: "FTIR\uFF08\u7EA2\u5916\u5149\u8C31\uFF09",
    tableName: "FTIR (`ftir`)",
    shortNote: "two-column CSV/TSV/TXT, JCAMP-DX (`##XYDATA` numeric tables) and local SPA; single or multi-spectrum",
    workbench: true,
    singleHtml: true,
    workbenchNote: "SPA and two-column CSV/TSV/TXT (cm\u207B\xB9); no integral UI",
    singleHtmlNote: "two-column CSV/TSV/TXT, JCAMP-DX (##XYDATA numeric tables) and local SPA (cm\u207B\xB9); single and comparable multi-spectrum",
    workbenchMaxFiles: 64
  }),
  nmr: Object.freeze({
    label: "NMR\uFF08\u6838\u78C1\u5171\u632F\uFF09",
    tableName: "NMR (`nmr`)",
    shortNote: "ppm CSV/TSV and Bruker `1r`+`procs` grouping; multi-spectrum; integrals a.u.\xB7ppm unless referenced",
    workbench: true,
    singleHtml: true,
    workbenchNote: "ppm CSV/TSV and Bruker `1r`+`procs` (+ `acqus`); multi-file/directory grouping; no raw fid re-processing",
    singleHtmlNote: "ppm CSV/TSV and Bruker `1r`+`procs` (+ `acqus`/`title`/`intrng`) grouping; single and comparable multi-spectrum; integrals stay a.u.\xB7ppm unless referenced; no raw fid re-processing",
    workbenchMaxFiles: 2e3
  }),
  xrd: Object.freeze({
    label: "XRD\uFF08X\u5C04\u7EBF\u884D\u5C04\uFF09",
    tableName: "XRD (`xrd`)",
    shortNote: "RASX and unambiguous 2\u03B8 CSV/TSV/TXT; multi-spectrum; phase identification disabled",
    workbench: true,
    singleHtml: true,
    workbenchNote: "RASX/RAW/RAS/JADE/CSV/TXT (phase identification disabled)",
    singleHtmlNote: "RASX and unambiguous 2\u03B8 CSV/TSV/TXT; single and comparable multi-spectrum; phase identification disabled",
    workbenchMaxFiles: 64
  }),
  pl: Object.freeze({
    label: "PL\uFF08\u5149\u81F4\u53D1\u5149\uFF09",
    tableName: "PL (`pl`)",
    shortNote: "FDS/L6S (nm axis)/CSV/TSV/TXT; multi-spectrum; no background subtraction",
    workbench: true,
    singleHtml: true,
    workbenchNote: "FDS/L6S/CSV/TXT (background subtraction removed)",
    singleHtmlNote: "FDS/L6S (nm axis)/CSV/TSV/TXT; single and comparable multi-spectrum; background subtraction removed",
    workbenchMaxFiles: 64
  }),
  trpl: Object.freeze({
    label: "TRPL\uFF08\u65F6\u95F4\u5206\u8FA8\u5149\u81F4\u53D1\u5149\uFF09",
    tableName: "TRPL (`trpl`)",
    shortNote: "SDT/ASC/CSV/TSV/TXT decay curves; spatial-mapping SDT not importable; follow-up single/double fit via `--trpl-refit`",
    workbench: true,
    singleHtml: true,
    workbenchNote: "SDT/ASC/CSV/TXT (wrong-axis blocked; ambiguous axis needs confirmation)",
    singleHtmlNote: "SDT/ASC/CSV/TSV/TXT (wrong-axis blocked; ambiguous axis rejected pending confirmation; spatial-mapping SDT datasets are not importable here); single and comparable multi-spectrum in one chart with selection-linked export; follow-up single/double exponential refit from the same preview data without a new chart",
    workbenchMaxFiles: 32
  }),
  afm: Object.freeze({
    label: "AFM\uFF08\u539F\u5B50\u529B\u663E\u5FAE\u955C\uFF09",
    tableName: "AFM (`afm`)",
    shortNote: "Shimadzu SSP / Bruker Icon / one CSV/TSV/TXT matrix; height map, roughness, line profile",
    workbench: true,
    singleHtml: true,
    singleHtmlNote: "Shimadzu SSP, Bruker Icon, or one CSV/TSV/TXT matrix per run; height map and roughness (no two-file background subtraction in the offline preview)",
    workbenchNote: "Shimadzu SSP / Bruker Icon SPM / CSV/TSV/TXT matrices (single sample or explicit sample/background roles; SVD/unverified layouts rejected)",
    workbenchMaxFiles: 2
  }),
  tem: Object.freeze({
    label: "TEM\uFF08\u900F\u5C04\u7535\u5B50\u663E\u5FAE\u955C\uFF09",
    tableName: "TEM (`tem`)",
    shortNote: "TIFF/8-bit PNG/JPEG or numeric matrix; calibrated FFT, lattice spacing and averaged profiles",
    workbench: true,
    singleHtml: true,
    singleHtmlNote: "TIFF/8-bit PNG/JPEG or numeric matrix; calibrated full-image FFT, lattice spacing and averaged profiles",
    workbenchNote: "TIFF/8-bit PNG/JPEG/CSV/TXT (manual calibration; filter/IFFT disabled)",
    workbenchMaxFiles: 64
  }),
  sem: Object.freeze({
    label: "SEM\uFF08\u626B\u63CF\u7535\u5B50\u663E\u5FAE\u955C\uFF09",
    tableName: "SEM (`sem`)",
    shortNote: "TIFF/8-bit PNG/JPEG or numeric matrix; optional particle segmentation",
    workbench: true,
    singleHtml: true,
    singleHtmlNote: "TIFF/8-bit PNG/JPEG or numeric matrix; image and optional particle segmentation",
    workbenchNote: "TIFF/8-bit PNG/JPEG/CSV/TXT (manual calibration; local OCR assets, no upload)",
    workbenchMaxFiles: 64
  })
});
var WORKBENCH_TECHNIQUES = Object.freeze(
  Object.keys(MODULE_CAPABILITIES).filter((module) => MODULE_CAPABILITIES[module].workbench)
);
var SINGLE_HTML_TECHNIQUES = Object.freeze(
  Object.keys(MODULE_CAPABILITIES).filter((module) => MODULE_CAPABILITIES[module].singleHtml)
);
function capabilityFor(module) {
  const entry = MODULE_CAPABILITIES[module];
  if (!entry) {
    return {
      module,
      label: module,
      availableInSkill: false,
      availableInWorkbench: false,
      availableInPreview: false
    };
  }
  return {
    module,
    label: entry.label,
    availableInSkill: Boolean(entry.singleHtml),
    availableInWorkbench: false,
    availableInPreview: Boolean(entry.singleHtml),
    singleHtmlNote: entry.singleHtmlNote ?? null
  };
}

// src/modules/electron/jpegSupport.ts
var import_jpeg_js = __toESM(require_jpeg_js(), 1);

// src/modules/electron/core.ts
var EM_FFT_CONVENTION = "gms-3.5.3-real-roi-v1";
var EM_MAX_PIXELS = 67108864;
var EM_MAX_SIDE = 8192;
var EM_MAX_FILE_BYTES = 256 * 1024 * 1024;
var EM_MAX_FFT_SIDE = 4096;
var EM_MAX_FFT_PIXELS = 16777216;
function validateImage(image) {
  if (!Number.isInteger(image.width) || !Number.isInteger(image.height) || image.width < 1 || image.height < 1 || image.width > EM_MAX_SIDE || image.height > EM_MAX_SIDE || image.width * image.height > EM_MAX_PIXELS) throw new Error(`\u56FE\u50CF\u6BCF\u8FB9\u6700\u591A ${EM_MAX_SIDE} px\uFF0C\u603B\u50CF\u7D20\u6700\u591A ${EM_MAX_PIXELS}\uFF08${EM_MAX_SIDE}\xD7${EM_MAX_SIDE}\uFF09\u3002`);
  if (image.pixels.length !== image.width * image.height) throw new Error("\u50CF\u7D20\u6570\u91CF\u4E0E\u56FE\u50CF\u5C3A\u5BF8\u4E0D\u4E00\u81F4\u3002");
  for (const value of image.pixels) if (!Number.isFinite(value)) throw new Error("\u56FE\u50CF\u5305\u542B NaN\u3001Inf \u6216\u65E0\u6548\u6570\u5B57\uFF1B\u8BF7\u68C0\u67E5\u539F\u59CB\u6570\u636E\u3002");
}
function validateCalibration(calibration) {
  if (calibration && (!(calibration.x > 0) || !(calibration.y > 0) || !Number.isFinite(calibration.x) || !Number.isFinite(calibration.y) || !["nm", "\xB5m"].includes(calibration.unit))) throw new Error("\u6807\u5B9A\u7684 x\u3001y \u50CF\u7D20\u5C3A\u5BF8\u5FC5\u987B\u4E3A\u6709\u9650\u6B63\u6570\uFF0C\u5355\u4F4D\u4E3A nm \u6216 \xB5m\u3002");
}
function imageStats(image) {
  let min = Infinity, max = -Infinity;
  for (const value of image.pixels) {
    if (!Number.isFinite(value)) throw new Error("\u56FE\u50CF\u5305\u542B\u65E0\u6548\u6570\u5B57\u3002");
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  if (!image.pixels.length) throw new Error("\u56FE\u50CF\u6CA1\u6709\u50CF\u7D20\u3002");
  const scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  let count = 0, mean2 = 0, m2 = 0;
  for (const value of image.pixels) {
    count++;
    const delta = value / scale - mean2;
    mean2 += delta / count;
    m2 += delta * (value / scale - mean2);
  }
  return { min, max, mean: mean2 * scale, std: Math.sqrt(Math.max(0, m2 / count)) * scale };
}
function validateROI(image, roi) {
  if (![roi.x, roi.y, roi.width, roi.height].every(Number.isInteger) || roi.x < 0 || roi.y < 0 || roi.width < 1 || roi.height < 1 || roi.x + roi.width > image.width || roi.y + roi.height > image.height) throw new Error("\u9009\u533A\u5FC5\u987B\u4E3A\u56FE\u50CF\u8303\u56F4\u5185\u7684\u6574\u6570\u77E9\u5F62\u3002");
  return { ...roi };
}
function cropImage(image, roi) {
  validateROI(image, roi);
  const pixels = new Float64Array(roi.width * roi.height);
  for (let y = 0; y < roi.height; y++) pixels.set(image.pixels.subarray((roi.y + y) * image.width + roi.x, (roi.y + y) * image.width + roi.x + roi.width), y * roi.width);
  return { width: roi.width, height: roi.height, pixels, format: image.format, notes: [...image.notes, `\u9009\u533A x=${roi.x}, y=${roi.y}, ${roi.width}\xD7${roi.height}\uFF1B\u96F6\u57FA\u50CF\u7D20\u5750\u6807\u3002`] };
}
function validatePoint(image, point) {
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y) || point.x < 0 || point.y < 0 || point.x > image.width - 1 || point.y > image.height - 1) throw new Error("\u6D4B\u91CF\u70B9\u5FC5\u987B\u5728\u56FE\u50CF\u7684\u50CF\u7D20\u4E2D\u5FC3\u8303\u56F4\u5185\u3002");
}
function profileWidth(width) {
  if (!Number.isInteger(width) || width < 1 || width > 256) throw new Error("\u5256\u9762\u5E73\u5747\u5BBD\u5EA6\u5FC5\u987B\u4E3A 1\u2013256 px \u7684\u6574\u6570\u3002");
  return width;
}
function profileBandCorners(start, end, width = 1) {
  profileWidth(width);
  if (![start.x, start.y, end.x, end.y].every(Number.isFinite)) throw new Error("\u5256\u9762\u7AEF\u70B9\u5FC5\u987B\u4E3A\u6709\u9650\u50CF\u7D20\u5750\u6807\u3002");
  const dx = end.x - start.x, dy = end.y - start.y, length = Math.hypot(dx, dy);
  if (!Number.isFinite(length)) throw new Error("\u5256\u9762\u957F\u5EA6\u8D85\u8FC7\u6570\u503C\u8303\u56F4\u3002");
  if (width > 1 && !length) throw new Error("\u5E26\u5BBD\u5E73\u5747\u5256\u9762\u9700\u8981\u4E24\u4E2A\u4E0D\u540C\u7684\u7AEF\u70B9\u3002");
  const half = (width - 1) / 2, nx = length ? -dy / length : 0, ny = length ? dx / length : 0;
  return [
    { x: start.x + nx * half, y: start.y + ny * half },
    { x: end.x + nx * half, y: end.y + ny * half },
    { x: end.x - nx * half, y: end.y - ny * half },
    { x: start.x - nx * half, y: start.y - ny * half }
  ];
}
function validateLineProfile(image, start, end, calibration, options = {}) {
  validatePoint(image, start);
  validatePoint(image, end);
  validateCalibration(calibration);
  const width = profileWidth(options.width ?? 1);
  const aggregation = options.aggregation ?? "mean";
  if (!["mean", "sum"].includes(aggregation)) throw new Error("\u5256\u9762\u805A\u5408\u65B9\u5F0F\u5FC5\u987B\u4E3A\u5E73\u5747\u6216\u7D2F\u52A0\u3002");
  if (width > 1) {
    const corners = profileBandCorners(start, end, width);
    if (corners.some((p) => p.x < 0 || p.y < 0 || p.x > image.width - 1 || p.y > image.height - 1)) throw new Error("\u5256\u9762\u91C7\u6837\u5E26\u8D85\u51FA\u56FE\u50CF\u8303\u56F4\uFF0C\u8BF7\u51CF\u5C0F\u5E73\u5747\u5BBD\u5EA6\u6216\u79FB\u52A8\u6D4B\u91CF\u7EBF\u3002");
  }
  const dx = end.x - start.x, dy = end.y - start.y, lengthPx = Math.hypot(dx, dy);
  const distance = Math.hypot(dx * (calibration?.x ?? 1), dy * (calibration?.y ?? 1));
  if (!Number.isFinite(distance)) throw new Error("\u6807\u5B9A\u540E\u7684\u8DDD\u79BB\u8D85\u8FC7\u6570\u503C\u8303\u56F4\uFF0C\u8BF7\u68C0\u67E5\u50CF\u7D20\u5C3A\u5BF8\u3002");
  const intervals = Math.min(8192, Math.ceil(lengthPx));
  const nx = lengthPx ? -dy / lengthPx : 0, ny = lengthPx ? dx / lengthPx : 0;
  return { width, aggregation, dx, dy, distance, intervals, nx, ny };
}
function lineProfile(image, start, end, calibration, options = {}) {
  const { width, aggregation, dx, dy, distance, intervals, nx, ny } = validateLineProfile(image, start, end, calibration, options);
  return Array.from({ length: intervals + 1 }, (_, i) => {
    const t = intervals ? i / intervals : 0, x = start.x + t * dx, y = start.y + t * dy;
    if (width > 1) {
      let intensity = 0;
      for (let j = 0; j < width; j++) {
        const offset = j - (width - 1) / 2;
        const sx = Math.max(0, Math.min(image.width - 1, x + offset * nx)), sy = Math.max(0, Math.min(image.height - 1, y + offset * ny));
        const x02 = Math.floor(sx), y02 = Math.floor(sy), x12 = Math.min(image.width - 1, x02 + 1), y12 = Math.min(image.height - 1, y02 + 1);
        const ax2 = sx - x02, ay2 = sy - y02;
        const top2 = image.pixels[y02 * image.width + x02] * (1 - ax2) + image.pixels[y02 * image.width + x12] * ax2;
        const bottom2 = image.pixels[y12 * image.width + x02] * (1 - ax2) + image.pixels[y12 * image.width + x12] * ax2;
        intensity += (top2 * (1 - ay2) + bottom2 * ay2) / width;
      }
      if (aggregation === "sum") intensity *= width;
      if (!Number.isFinite(intensity)) throw new Error("\u5256\u9762\u805A\u5408\u7ED3\u679C\u8D85\u8FC7\u6570\u503C\u8303\u56F4\u3002");
      return { distance: t * distance, intensity, x, y };
    }
    const x0 = Math.floor(x), y0 = Math.floor(y), x1 = Math.min(image.width - 1, x0 + 1), y1 = Math.min(image.height - 1, y0 + 1);
    const ax = x - x0, ay = y - y0;
    const top = image.pixels[y0 * image.width + x0] * (1 - ax) + image.pixels[y0 * image.width + x1] * ax;
    const bottom = image.pixels[y1 * image.width + x0] * (1 - ax) + image.pixels[y1 * image.width + x1] * ax;
    return { distance: t * distance, intensity: top * (1 - ay) + bottom * ay, x, y };
  });
}
function nextPower2(value) {
  return 2 ** Math.ceil(Math.log2(value));
}
function fftRadix2(re, im, inverse) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) {
    let bit = n >> 1;
    for (; j & bit; bit >>= 1) j ^= bit;
    j ^= bit;
    if (i < j) {
      [re[i], re[j]] = [re[j], re[i]];
      [im[i], im[j]] = [im[j], im[i]];
    }
  }
  for (let size = 2; size <= n; size *= 2) {
    const angle = (inverse ? 2 : -2) * Math.PI / size, ur = Math.cos(angle), ui = Math.sin(angle);
    for (let start = 0; start < n; start += size) {
      let wr = 1, wi = 0;
      for (let j = 0; j < size / 2; j++) {
        const a = start + j, b = a + size / 2, tr = wr * re[b] - wi * im[b], ti = wr * im[b] + wi * re[b];
        re[b] = re[a] - tr;
        im[b] = im[a] - ti;
        re[a] += tr;
        im[a] += ti;
        const oldWr = wr;
        wr = oldWr * ur - wi * ui;
        wi = oldWr * ui + wi * ur;
      }
    }
  }
  if (inverse) for (let i = 0; i < n; i++) {
    re[i] /= n;
    im[i] /= n;
  }
}
function planFFT1D(n, inverse) {
  if ((n & n - 1) === 0) return (re, im) => fftRadix2(re, im, inverse);
  const size = nextPower2(2 * n - 1), sign = inverse ? 1 : -1;
  const cr = new Float64Array(n), ci = new Float64Array(n);
  const br = new Float64Array(size), bi = new Float64Array(size), ar = new Float64Array(size), ai = new Float64Array(size);
  for (let i = 0; i < n; i++) {
    const angle = Math.PI * (i * i % (2 * n)) / n;
    cr[i] = Math.cos(angle);
    ci[i] = sign * Math.sin(angle);
    br[i] = cr[i];
    bi[i] = -ci[i];
    if (i) {
      br[size - i] = cr[i];
      bi[size - i] = -ci[i];
    }
  }
  fftRadix2(br, bi, false);
  return (re, im) => {
    ar.fill(0);
    ai.fill(0);
    for (let i = 0; i < n; i++) {
      ar[i] = re[i] * cr[i] - im[i] * ci[i];
      ai[i] = re[i] * ci[i] + im[i] * cr[i];
    }
    fftRadix2(ar, ai, false);
    for (let i = 0; i < size; i++) {
      const real = ar[i] * br[i] - ai[i] * bi[i];
      ai[i] = ar[i] * bi[i] + ai[i] * br[i];
      ar[i] = real;
    }
    fftRadix2(ar, ai, true);
    const scale = inverse ? 1 / n : 1;
    for (let i = 0; i < n; i++) {
      re[i] = (ar[i] * cr[i] - ai[i] * ci[i]) * scale;
      im[i] = (ar[i] * ci[i] + ai[i] * cr[i]) * scale;
    }
  };
}
function fft2D(re, im, width, height, inverse) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || re.length !== width * height || im.length !== re.length) throw new Error("FFT \u5DE5\u4F5C\u533A\u5C3A\u5BF8\u65E0\u6548\u3002");
  const rr = new Float64Array(width), ri = new Float64Array(width), cr = new Float64Array(height), ci = new Float64Array(height);
  const rowFFT = planFFT1D(width, inverse), columnFFT = width === height ? rowFFT : planFFT1D(height, inverse);
  for (let y = 0; y < height; y++) {
    rr.set(re.subarray(y * width, (y + 1) * width));
    ri.set(im.subarray(y * width, (y + 1) * width));
    rowFFT(rr, ri);
    re.set(rr, y * width);
    im.set(ri, y * width);
  }
  for (let x = 0; x < width; x++) {
    for (let y = 0; y < height; y++) {
      cr[y] = re[y * width + x];
      ci[y] = im[y * width + x];
    }
    columnFFT(cr, ci);
    for (let y = 0; y < height; y++) {
      re[y * width + x] = cr[y];
      im[y * width + x] = ci[y];
    }
  }
}
var hannWindows = /* @__PURE__ */ new Map();
function hannWindow(length) {
  let values = hannWindows.get(length);
  if (!values) {
    values = Float64Array.from({ length }, (_, x) => length > 1 ? (1 - Math.cos(2 * Math.PI * x / (length - 1))) / 2 : 1);
    if (hannWindows.size >= 8) hannWindows.delete(hannWindows.keys().next().value);
    hannWindows.set(length, values);
  }
  return values;
}
function roiMean(image, roi) {
  let min = Infinity, max = -Infinity;
  for (let y = 0; y < roi.height; y++) for (let x = 0; x < roi.width; x++) {
    const value = image.pixels[(y + roi.y) * image.width + x + roi.x];
    if (!Number.isFinite(value)) throw new Error("\u56FE\u50CF\u5305\u542B\u65E0\u6548\u6570\u5B57\u3002");
    min = Math.min(min, value);
    max = Math.max(max, value);
  }
  const scale = Math.max(Math.abs(min), Math.abs(max)) || 1;
  let mean2 = 0, count = 0;
  for (let y = 0; y < roi.height; y++) for (let x = 0; x < roi.width; x++) {
    count++;
    mean2 += (image.pixels[(y + roi.y) * image.width + x + roi.x] / scale - mean2) / count;
  }
  return mean2 * scale;
}
function prepareFFTInput(image, roi, options, re, knownMean) {
  validateROI(image, roi);
  const { width, height } = roi;
  if (width > EM_MAX_FFT_SIDE || height > EM_MAX_FFT_SIDE || width * height > EM_MAX_FFT_PIXELS || re.length !== width * height) throw new Error("FFT \u5DE5\u4F5C\u533A\u5C3A\u5BF8\u65E0\u6548\u3002");
  re.fill(0);
  const mean2 = options.removeMean || options.hann ? knownMean ?? roiMean(image, roi) : 0;
  const wx = options.hann ? hannWindow(roi.width) : null, wy = options.hann ? hannWindow(roi.height) : null;
  for (let y = 0; y < roi.height; y++) for (let x = 0; x < roi.width; x++) {
    re[y * width + x] = (image.pixels[(y + roi.y) * image.width + x + roi.x] - mean2) * (wx?.[x] ?? 1) * (wy?.[y] ?? 1);
  }
}
function fftImage(image, roi, options, transform = fft2D, knownMean) {
  validateROI(image, roi);
  if (roi.width > EM_MAX_FFT_SIDE || roi.height > EM_MAX_FFT_SIDE || roi.width * roi.height > EM_MAX_FFT_PIXELS) throw new Error("FFT \u6BCF\u8FB9\u6700\u591A 4096 px\u3001\u603B\u50CF\u7D20\u6700\u591A 16777216\uFF1B\u8BF7\u5148\u7F29\u5C0F\u5206\u6790\u533A\u57DF\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u964D\u91C7\u6837\u3002");
  const { width, height } = roi;
  const re = new Float64Array(width * height), im = new Float64Array(re.length);
  prepareFFTInput(image, roi, options, re, knownMean);
  transform(re, im, width, height, false);
  for (let i = 0; i < re.length; i++) if (!Number.isFinite(re[i]) || !Number.isFinite(im[i])) throw new Error("FFT \u6570\u503C\u6EA2\u51FA\uFF1B\u8BF7\u68C0\u67E5\u56FE\u50CF\u5F3A\u5EA6\u8303\u56F4\u3002");
  return { width, height, sourceWidth: roi.width, sourceHeight: roi.height, re, im, roi: { ...roi }, removeMean: options.removeMean || options.hann, hann: options.hann, convention: EM_FFT_CONVENTION };
}
function spectrumBin(spectrum, x, y) {
  if (spectrum.layout !== "hermitian-x") {
    const i = y * spectrum.width + x;
    return [spectrum.re[i], spectrum.im[i]];
  }
  const conjugate = x > Math.floor(spectrum.width / 2);
  const px = conjugate ? spectrum.width - x : x, py = conjugate ? (spectrum.height - y) % spectrum.height : y;
  const index = py * (Math.floor(spectrum.width / 2) + 1) + px;
  return [spectrum.re[index], conjugate ? -spectrum.im[index] : spectrum.im[index]];
}
function validateSpectrum(spectrum) {
  const { width, height, sourceWidth, sourceHeight, re, im } = spectrum;
  if (![width, height, sourceWidth, sourceHeight].every(Number.isInteger) || width < 1 || height < 1 || width > EM_MAX_FFT_SIDE || height > EM_MAX_FFT_SIDE || width * height > EM_MAX_FFT_PIXELS || sourceWidth < 1 || sourceHeight < 1 || sourceWidth > width || sourceHeight > height || re.length !== (spectrum.layout === "hermitian-x" ? (Math.floor(width / 2) + 1) * height : width * height) || im.length !== re.length) throw new Error("\u9891\u8C31\u7ED3\u6784\u65E0\u6548\u3002");
}
function spectrumMagnitude(spectrum) {
  validateSpectrum(spectrum);
  const { width, height, re, im } = spectrum, pixels = new Float64Array(width * height);
  const packed2 = spectrum.layout === "hermitian-x", stride = packed2 ? Math.floor(width / 2) + 1 : width;
  const hx = Math.ceil(width / 2), hy = Math.ceil(height / 2);
  for (let y = 0; y < height; y++) {
    const sy = y + hy < height ? y + hy : y + hy - height;
    const row = sy * stride, conjugateRow = (height - sy) % height * stride;
    for (let x = 0; x < width; x++) {
      const sx = x + hx < width ? x + hx : x + hx - width;
      const index = packed2 && sx >= stride ? conjugateRow + width - sx : row + sx;
      pixels[y * width + x] = Math.log1p(Math.hypot(re[index], im[index]));
    }
  }
  return { width, height, pixels, format: "FFT log(1 + amplitude)", notes: ["\u96F6\u9891\u79FB\u5230\u4E2D\u5FC3\uFF1B\u663E\u793A\u4E3A ln(1+|FFT|)\uFF0C\u975E\u5B9E\u6D4B\u884D\u5C04\u56FE\u3002"] };
}
function frequencyAt(spectrum, point, calibration) {
  validateSpectrum(spectrum);
  validatePoint(spectrum, point);
  validateCalibration(calibration);
  const binX = point.x - Math.floor(spectrum.width / 2), binY = point.y - Math.floor(spectrum.height / 2);
  const fx = binX / spectrum.width / (calibration?.x ?? 1);
  const fy = binY / spectrum.height / (calibration?.y ?? 1);
  const magnitude = Math.hypot(fx, fy);
  if (!Number.isFinite(fx) || !Number.isFinite(fy) || !Number.isFinite(magnitude) || binX !== 0 && fx === 0 || binY !== 0 && fy === 0 || magnitude > 0 && !Number.isFinite(1 / magnitude)) throw new Error("\u6807\u5B9A\u540E\u7684\u9891\u7387\u8D85\u8FC7\u6570\u503C\u8303\u56F4\uFF0C\u8BF7\u68C0\u67E5\u50CF\u7D20\u5C3A\u5BF8\u3002");
  return { fx, fy, d: magnitude > 0 ? 1 / magnitude : null, unit: calibration ? `1/${calibration.unit}` : "1/px" };
}
function otsuThreshold(image, roi) {
  validateROI(image, roi);
  const source = roi.x === 0 && roi.y === 0 && roi.width === image.width && roi.height === image.height ? image : cropImage(image, roi);
  const { min, max } = imageStats(source);
  if (min === max) return min;
  const bins = new Uint32Array(256), span = max - min;
  if (!Number.isFinite(span)) throw new Error("\u5F3A\u5EA6\u52A8\u6001\u8303\u56F4\u8D85\u8FC7\u9608\u503C\u7B97\u6CD5\u7684\u6570\u503C\u8303\u56F4\u3002");
  for (const value of source.pixels) bins[Math.min(255, Math.floor((value - min) / span * 256))]++;
  let totalMoment = 0;
  for (let i = 0; i < 256; i++) totalMoment += i * bins[i];
  let count0 = 0, moment0 = 0, best = -1, index = 0;
  for (let i = 0; i < 255; i++) {
    count0 += bins[i];
    moment0 += i * bins[i];
    const count1 = source.pixels.length - count0;
    if (!count0 || !count1) continue;
    const variance = count0 * count1 * (moment0 / count0 - (totalMoment - moment0) / count1) ** 2;
    if (variance > best) {
      best = variance;
      index = i;
    }
  }
  let threshold = min;
  for (const value of source.pixels) if (Math.min(255, Math.floor((value - min) / span * 256)) <= index) threshold = Math.max(threshold, value);
  return threshold;
}

// src/modules/electron/jpegSupport.ts
var MAX_BYTES2 = EM_MAX_FILE_BYTES;
var MAX_MB = Math.round(MAX_BYTES2 / 1048576);
function isJpegBytes(bytes) {
  return bytes.length >= 4 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
}
function dimensions(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > EM_MAX_SIDE || height > EM_MAX_SIDE || width * height > EM_MAX_PIXELS) {
    throw new Error(`\u56FE\u50CF\u6BCF\u8FB9\u6700\u591A ${EM_MAX_SIDE} px\uFF0C\u603B\u50CF\u7D20\u6700\u591A ${EM_MAX_PIXELS}\u3002`);
  }
}
function jpegFrameSize(bytes) {
  if (bytes.length < 4 || bytes[0] !== 255 || bytes[1] !== 216) throw new Error("JPEG \u7F3A\u5C11 SOI \u6807\u8BB0\u3002");
  let at2 = 2;
  while (at2 + 1 < bytes.length) {
    if (bytes[at2] !== 255) throw new Error("JPEG \u6807\u8BB0\u6BB5\u7ED3\u6784\u5F02\u5E38\u3002");
    while (at2 < bytes.length && bytes[at2] === 255) at2 += 1;
    if (at2 >= bytes.length) break;
    const marker = bytes[at2];
    at2 += 1;
    if (marker === 217 || marker === 218) break;
    if (marker === 1) continue;
    if (marker === 0 || marker >= 208 && marker <= 216) throw new Error("JPEG \u5E27\u5934\u524D\u51FA\u73B0\u65E0\u6548\u6807\u8BB0\u3002");
    if (at2 + 2 > bytes.length) throw new Error("JPEG \u6BB5\u957F\u5EA6\u5DF2\u622A\u65AD\u3002");
    const length = bytes[at2] << 8 | bytes[at2 + 1];
    if (length < 2 || at2 + length > bytes.length) throw new Error("JPEG \u6BB5\u957F\u5EA6\u8D8A\u754C\u6216\u6587\u4EF6\u5DF2\u622A\u65AD\u3002");
    const sof = marker >= 192 && marker <= 207 && ![196, 200, 204].includes(marker);
    if (sof) {
      if (marker !== 192 && marker !== 194) throw new Error("JPEG \u4EC5\u652F\u6301\u57FA\u7EBF\u6216\u6E10\u8FDB\u7F16\u7801\u3002");
      if (length < 8) throw new Error("JPEG SOF \u5E27\u5934\u957F\u5EA6\u4E0D\u8DB3\u3002");
      const precision = bytes[at2 + 2];
      const height = bytes[at2 + 3] << 8 | bytes[at2 + 4];
      const width = bytes[at2 + 5] << 8 | bytes[at2 + 6];
      const components = bytes[at2 + 7];
      if (precision !== 8) throw new Error("JPEG \u4EC5\u652F\u6301 8-bit \u7CBE\u5EA6\uFF1B\u8BF7\u7531\u539F\u8F6F\u4EF6\u5BFC\u51FA\u57FA\u7EBF 8-bit JPEG\u3002");
      dimensions(width, height);
      if (length !== 8 + 3 * components) throw new Error("JPEG SOF \u901A\u9053\u8BB0\u5F55\u957F\u5EA6\u4E0D\u7B26\u3002");
      if (components !== 1 && components !== 3) throw new Error(`JPEG \u4EC5\u652F\u6301\u7070\u5EA6(1)\u6216 YCbCr/RGB(3) \u901A\u9053\uFF0C\u5F53\u524D\u4E3A ${components}\uFF1BCMYK \u8BF7\u5148\u8F6C\u6362\u3002`);
      return { width, height, components };
    }
    at2 += length;
  }
  throw new Error("JPEG \u7F3A\u5C11\u53EF\u8BC6\u522B\u7684 SOF \u5E27\u5934\u3002");
}
function jpegStoredRaster(bytes) {
  const pieces = [];
  let at2 = 2;
  let kept = 0;
  while (at2 + 1 < bytes.length) {
    const start = at2;
    if (bytes[at2] !== 255) throw new Error("JPEG \u6807\u8BB0\u6BB5\u7ED3\u6784\u5F02\u5E38\u3002");
    while (bytes[at2] === 255) at2 += 1;
    const marker = bytes[at2];
    at2 += 1;
    if (marker === 218 || marker === 217) break;
    if (marker === 1) continue;
    if (at2 + 2 > bytes.length) throw new Error("JPEG \u6BB5\u957F\u5EA6\u5DF2\u622A\u65AD\u3002");
    const length = bytes[at2] << 8 | bytes[at2 + 1];
    if (length < 2 || at2 + length > bytes.length) throw new Error("JPEG \u6BB5\u957F\u5EA6\u8D8A\u754C\u6216\u6587\u4EF6\u5DF2\u622A\u65AD\u3002");
    if (marker === 225 && length >= 8 && [69, 120, 105, 102, 0, 0].every((value, index) => bytes[at2 + 2 + index] === value)) {
      pieces.push(bytes.subarray(kept, start));
      kept = at2 + length;
    }
    at2 += length;
  }
  if (!pieces.length) return bytes;
  pieces.push(bytes.subarray(kept));
  const result = new Uint8Array(pieces.reduce((total, piece) => total + piece.length, 0));
  let offset = 0;
  for (const piece of pieces) {
    result.set(piece, offset);
    offset += piece.length;
  }
  return result;
}
function decodeJpeg(buffer, retainRGB = false) {
  if (!buffer.byteLength || buffer.byteLength > MAX_BYTES2) throw new Error(`\u6587\u4EF6\u5FC5\u987B\u975E\u7A7A\u4E14\u4E0D\u8D85\u8FC7 ${MAX_MB} MB\u3002`);
  const bytes = new Uint8Array(buffer);
  const { width, height, components } = jpegFrameSize(bytes);
  let decoded;
  try {
    const stored = jpegStoredRaster(bytes);
    decoded = import_jpeg_js.default.decode(stored, {
      useTArray: true,
      formatAsRGBA: true,
      colorTransform: true,
      tolerantDecoding: false,
      maxResolutionInMP: Math.floor(EM_MAX_PIXELS / 1e6),
      maxMemoryUsageInMB: 4096
    });
  } catch (error) {
    throw new Error("JPEG \u89E3\u7801\u5931\u8D25\uFF1A\u6587\u4EF6\u53EF\u80FD\u635F\u574F\u6216\u4F7F\u7528\u4E86\u4E0D\u652F\u6301\u7684\u7F16\u7801\u65B9\u5F0F\u3002");
  }
  if (decoded.width !== width || decoded.height !== height) throw new Error("JPEG \u89E3\u7801\u5C3A\u5BF8\u4E0E SOF \u5E27\u5934\u4E0D\u4E00\u81F4\uFF0C\u672A\u52A0\u8F7D\u3002");
  const count = width * height;
  const pixels = components === 1 ? new Uint8Array(count) : new Float64Array(count);
  const sourceRGB = retainRGB && components === 3 ? new Uint8Array(count * 3) : void 0;
  const data = decoded.data;
  for (let i = 0; i < count; i += 1) {
    const at2 = i * 4;
    const r = data[at2];
    const g = data[at2 + 1];
    const b = data[at2 + 2];
    if (sourceRGB) {
      sourceRGB[i * 3] = r;
      sourceRGB[i * 3 + 1] = g;
      sourceRGB[i * 3 + 2] = b;
    }
    pixels[i] = components === 1 ? r : r === g && g === b ? r : 0.299 * r + 0.587 * g + 0.114 * b;
  }
  const notes = [
    `JPEG \u57FA\u7EBF/\u6E10\u8FDB\u6709\u635F\u89E3\u7801\uFF088-bit\uFF0C${components === 1 ? "\u7070\u5EA6" : "YCbCr/RGB"}\uFF09\uFF1B\u6309 SOF \u539F\u59CB\u5C3A\u5BF8\u548C\u5B58\u50A8\u65B9\u5411\u8BFB\u53D6\uFF1B\u89E3\u7801\u526F\u672C\u79FB\u9664 EXIF\uFF0C\u907F\u514D\u81EA\u52A8\u65CB\u8F6C/\u955C\u50CF\u3002`,
    components === 1 ? "\u76F4\u63A5\u8BFB\u53D6\u89E3\u7801\u540E\u7684\u7070\u5EA6\u6837\u672C\u3002" : "RGB \u8F6C\u7070\u5EA6 = 0.299R + 0.587G + 0.114B\uFF1B\u8FD9\u662F\u663E\u793A\u56FE\u50CF\u5F3A\u5EA6\uFF0C\u4E0D\u662F\u63A2\u6D4B\u5668\u539F\u59CB\u5355\u901A\u9053\u8BA1\u6570\u3002",
    "JPEG \u672A\u8BFB\u53D6\u53EF\u4FE1\u7269\u7406\u50CF\u7D20\u5C3A\u5BF8\uFF1B\u6807\u5B9A\u8BF7\u5728\u6D4B\u91CF\u524D\u786E\u8BA4\u3002\u56FE\u4E2D\u6587\u5B57\u5C5E\u4E8E\u50CF\u7D20\uFF0C\u5B9A\u91CF\u5206\u6790\u8BF7\u7528\u9009\u533A\u6392\u9664\u3002"
  ];
  const image = {
    width,
    height,
    pixels,
    ...sourceRGB ? { sourceRGB } : {},
    format: `JPEG ${components === 1 ? "grayscale" : "YCbCr\u2192RGB8"}`,
    notes
  };
  validateImage(image);
  return image;
}

// src/agentSkills/spectraflow/nativeInspect.ts
var SPA_MAGIC3 = "Spectral Data File";
var NMR_LIMITS_POINTS = 3e5;
var UFS_TIME_TO_PS = { ps: 1, ns: 1e3, us: 1e6, ms: 1e9, s: 1e12 };
var UFS_MAX_CELLS_FOR_CLEANING = 4e6;
function hasSpaMagic(bytes) {
  if (bytes.byteLength < 18) return false;
  try {
    return new TextDecoder("utf-8", { fatal: false }).decode(bytes.subarray(0, 18)) === SPA_MAGIC3;
  } catch {
    return false;
  }
}
function inspectSpaBytes(bytes) {
  if (!hasSpaMagic(bytes)) return null;
  const evidence = ["\u6587\u4EF6\u5934 18 \u5B57\u8282\u9B54\u6570 \u201CSpectral Data File\u201D \u5DF2\u9A8C\u8BC1"];
  if (bytes.byteLength < 304) {
    return { valid: false, error: "\u6587\u4EF6\u6807\u8BC6\u6709\u6548\u4F46\u957F\u5EA6\u4E0D\u8DB3 304 \u5B57\u8282\uFF0C\u6570\u636E\u76EE\u5F55\u4E0D\u5B8C\u6574\u3002", evidence };
  }
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const view = new DataView(buffer);
  try {
    const count = view.getUint16(294, true);
    const tableEnd = 304 + count * 16;
    if (!count || tableEnd > view.byteLength) throw new Error("\u6570\u636E\u76EE\u5F55\u4E0D\u5B8C\u6574\u3002");
    const blocks = /* @__PURE__ */ new Map();
    for (let i = 0; i < count; i += 1) {
      const record = 304 + i * 16;
      const key = view.getUint8(record);
      if (key !== 2 && key !== 3) continue;
      const offset = view.getUint32(record + 2, true);
      const length = view.getUint32(record + 6, true);
      if (offset < tableEnd || !length || offset + length > view.byteLength) throw new Error("\u5149\u8C31\u6570\u636E\u5757\u8D8A\u754C\u6216\u4E0D\u5B8C\u6574\u3002");
      if (blocks.has(key)) throw new Error("\u5305\u542B\u591A\u4E2A\u4E3B\u5149\u8C31\uFF0C\u6682\u4E0D\u652F\u6301\u6B64\u5E03\u5C40\u3002");
      blocks.set(key, { offset, length });
    }
    const header = blocks.get(2);
    const payload = blocks.get(3);
    if (!header || !payload || header.length < 24) throw new Error("\u7F3A\u5C11\u4E3B\u5149\u8C31\u6216\u5149\u8C31\u5934\u3002");
    const n = view.getUint32(header.offset + 4, true);
    if (n < 20 || payload.length !== n * 4) throw new Error("\u5149\u8C31\u70B9\u6570\u4E0E\u6570\u636E\u5757\u957F\u5EA6\u4E0D\u4E00\u81F4\u3002");
    if (view.getUint8(header.offset + 8) !== 1) throw new Error("\u4EC5\u652F\u6301\u6CE2\u6570\u8F74\uFF08cm\u207B\xB9\uFF09\u4E3B\u8C31\uFF0C\u4E0D\u662F\u5E72\u6D89\u56FE\u6216\u5176\u4ED6\u5B9E\u9A8C\u6570\u636E\u3002");
    const unit = view.getUint8(header.offset + 12);
    if (unit !== 16 && unit !== 17) throw new Error("\u4EC5\u652F\u6301\u5438\u5149\u5EA6\u6216\u767E\u5206\u6BD4\u900F\u8FC7\u7387\u5149\u8C31\u3002");
    const first = view.getFloat32(header.offset + 16, true);
    const last = view.getFloat32(header.offset + 20, true);
    if (!Number.isFinite(first) || !Number.isFinite(last) || first <= 0 || last <= 0 || first === last) throw new Error("\u6CE2\u6570\u8303\u56F4\u65E0\u6548\u3002");
    for (let i = 0; i < n; i += 1) {
      const y = view.getFloat32(payload.offset + i * 4, true);
      if (!Number.isFinite(y)) throw new Error("\u5149\u8C31\u5305\u542B\u65E0\u6548\u4FE1\u53F7\u503C\u3002");
    }
    const signalMode = unit === 16 ? "transmittance" : "absorbance";
    const lo = Math.min(first, last);
    const hi = Math.max(first, last);
    evidence.push(`\u4E3B\u5149\u8C31\u7ED3\u6784\u6821\u9A8C\u901A\u8FC7\uFF1A${n} \u70B9\uFF0C\u6CE2\u6570 ${lo}\u2013${hi} cm\u207B\xB9\uFF0C\u4FE1\u53F7 ${signalMode === "absorbance" ? "\u5438\u5149\u5EA6" : "\u900F\u8FC7\u7387"}`);
    return { valid: true, points: n, signalMode, firstWavenumber: first, lastWavenumber: last, evidence };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    evidence.push(`SPA \u9B54\u6570\u5B58\u5728\uFF0C\u4F46\u7ED3\u6784\u6821\u9A8C\u5931\u8D25\uFF1A${message}`);
    return { valid: false, error: message, evidence };
  }
}
function inspectDswBytes(bytes, fileName) {
  if (bytes.byteLength < 18) return null;
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const signature = instrumentSignature(buffer);
  if (signature !== "dsw") return null;
  const evidence = ["\u6587\u4EF6\u5934 18 \u5B57\u8282\u539F\u751F\u7B7E\u540D \u201CVarian UV-VIS-NIR\u201D \u5DF2\u9A8C\u8BC1"];
  try {
    const scans = inspectCaryDsw(buffer, fileName);
    evidence.push(`Cary DSW \u8BB0\u5F55\u7ED3\u6784\u6821\u9A8C\u901A\u8FC7\uFF1A${scans.length} \u6761\u626B\u63CF`);
    for (const scan of scans) {
      const rows2 = scan.table.rows;
      if (rows2.length) evidence.push(`${scan.description}`);
    }
    return { valid: true, scans: scans.length, evidence };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    evidence.push(`\u539F\u751F\u7B7E\u540D\u5B58\u5728\uFF0C\u4F46\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\u5931\u8D25\uFF1A${message}`);
    return { valid: false, error: message, evidence };
  }
}
function parseBrukerParameters(text2) {
  const result = {};
  for (const match of text2.matchAll(/^##\$([A-Za-z0-9_]+)=\s*([^\r\n]*)/gm)) {
    result[match[1]] = match[2].trim().replace(/^<(.*)>$/, "$1");
  }
  return result;
}
function isBrukerParameterText(text2) {
  const head = text2.slice(0, 4096);
  return /^##TITLE=/m.test(head) && /^##(?:JCAMPDX|DATATYPE)=/m.test(head) && /^##\$[A-Za-z0-9_]+=/m.test(head);
}
function numberParam(params, key) {
  const raw = params[key];
  if (raw === void 0 || raw === "") return null;
  const value = Number(raw);
  return Number.isFinite(value) ? value : null;
}
function validateProcs(procsText, acqusText) {
  const evidence = [];
  if (!isBrukerParameterText(procsText)) {
    return { ok: false, error: "\u4E0D\u662F Bruker TopSpin JCAMP-DX \u53C2\u6570\u6587\u4EF6\u3002", evidence };
  }
  const p = parseBrukerParameters(procsText);
  const a = acqusText && isBrukerParameterText(acqusText) ? parseBrukerParameters(acqusText) : {};
  const required2 = ["SI", "OFFSET", "SW_p", "SF", "DTYPP", "BYTORDP", "NC_proc"];
  const missing = required2.filter((key) => numberParam(p, key) === null);
  if (missing.length) {
    return { ok: false, error: `Bruker procs \u7F3A\u5C11\u53C2\u6570 ${missing.join("\u3001")}\u3002`, evidence };
  }
  const parmode = numberParam(a, "PARMODE");
  const pparmod = numberParam(p, "PPARMOD");
  if (parmode !== null && parmode !== 0 || pparmod !== null && pparmod !== 0) {
    return { ok: false, error: "Bruker \u53C2\u6570\u6807\u8BB0\u4E3A\u4E8C\u7EF4\u5B9E\u9A8C\uFF08PARMODE/PPARMOD\u22600\uFF09\uFF0C\u9996\u7248\u4EC5\u652F\u6301\u4E00\u7EF4\u8C31\u3002", evidence };
  }
  const size = numberParam(p, "SI");
  const offset = numberParam(p, "OFFSET");
  const width = numberParam(p, "SW_p");
  const frequency = numberParam(p, "SF");
  const type = numberParam(p, "DTYPP");
  const order = numberParam(p, "BYTORDP");
  const power = numberParam(p, "NC_proc");
  if (![0, 2].includes(type) || ![0, 1].includes(order)) {
    return { ok: false, error: "\u4E0D\u652F\u6301\u7684 1r \u6570\u503C\u7C7B\u578B\u6216\u5B57\u8282\u5E8F\uFF08DTYPP/BYTORDP\uFF09\u3002", evidence };
  }
  if (!Number.isInteger(size) || size < 8 || size > NMR_LIMITS_POINTS || width <= 0 || frequency <= 0 || !Number.isInteger(power) || Math.abs(power) > 100) {
    return { ok: false, error: "Bruker 1r \u70B9\u6570\u3001\u8C31\u5BBD\u3001\u9891\u7387\u6216\u5F3A\u5EA6\u5C3A\u5EA6\u5F02\u5E38\u3002", evidence };
  }
  const start = p.STSR === void 0 ? 0 : numberParam(p, "STSR");
  const count = p.STSI === void 0 || Number(p.STSI) === 0 ? size : numberParam(p, "STSI");
  if (![start, count].every(Number.isInteger) || start < 0 || count < 8 || start + count > size) {
    return { ok: false, error: "Bruker STSI/STSR \u88C1\u5207\u53C2\u6570\u5F02\u5E38\u3002", evidence };
  }
  const nucleus = p.AXNUC || a.NUC1 || "";
  if (!nucleus || !/^(?:\d+[A-Za-z]+|[A-Za-z]+\d+)$/.test(nucleus)) {
    return { ok: false, error: "Bruker \u53C2\u6570\u7F3A\u5C11\u6216\u4E0D\u652F\u6301\u7684\u6838\u7D20 AXNUC/NUC1\u3002", evidence };
  }
  evidence.push(`procs \u4E3A Bruker TopSpin JCAMP-DX \u53C2\u6570\u6587\u4EF6\uFF1ASI=${size}\uFF0COFFSET=${offset} ppm\uFF0CSW_p=${width} Hz\uFF0CSF=${frequency} MHz\uFF0CDTYPP=${type}\uFF0CBYTORDP=${order}\uFF0CNC_proc=${power}\uFF0C\u6838\u7D20 ${nucleus}`);
  return {
    ok: true,
    evidence,
    count,
    bytesPerPoint: type === 0 ? 4 : 8,
    nucleus,
    frequencyMHz: numberParam(a, "SFO1") && numberParam(a, "SFO1") > 0 ? numberParam(a, "SFO1") : null,
    solvent: a.SOLVENT || "",
    params: p,
    acqusParams: a
  };
}
function validate1r(bytes, procs) {
  const evidence = [];
  if (!procs.ok || !procs.count || !procs.bytesPerPoint || !procs.params) {
    return { ok: false, error: "procs \u53C2\u6570\u672A\u901A\u8FC7\u6821\u9A8C\uFF0C\u65E0\u6CD5\u9A8C\u8BC1 1r\u3002", evidence };
  }
  const p = procs.params;
  const expected = procs.count * procs.bytesPerPoint;
  if (bytes.byteLength !== expected) {
    return { ok: false, error: `1r \u6587\u4EF6\u957F\u5EA6 ${bytes.byteLength} \u5B57\u8282\u4E0E procs \u671F\u671B ${expected} \u5B57\u8282\uFF08${procs.count} \u70B9 \xD7 ${procs.bytesPerPoint} \u5B57\u8282\uFF09\u4E0D\u7B26\uFF0C\u53EF\u80FD\u4E0D\u5B8C\u6574\u6216\u4E0D\u662F\u5BF9\u5E94\u8C31\u6587\u4EF6\u3002`, evidence };
  }
  const offset = numberParam(p, "OFFSET");
  const width = numberParam(p, "SW_p");
  const frequency = numberParam(p, "SF");
  const size = numberParam(p, "SI");
  const type = numberParam(p, "DTYPP");
  const order = numberParam(p, "BYTORDP");
  const power = numberParam(p, "NC_proc");
  const start = p.STSR === void 0 ? 0 : numberParam(p, "STSR");
  const count = procs.count;
  const bytesPerPoint = procs.bytesPerPoint;
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const view = new DataView(buffer);
  let minPpm = Infinity;
  let maxPpm = -Infinity;
  let finite = true;
  for (let i = 0; i < count; i += 1) {
    const j = count - 1 - i;
    const x = offset - (j + start) * width / frequency / size;
    const raw = type === 0 ? view.getInt32(j * bytesPerPoint, order === 0) : view.getFloat64(j * bytesPerPoint, order === 0);
    const y = raw * 2 ** power;
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      finite = false;
      break;
    }
    if (x < minPpm) minPpm = x;
    if (x > maxPpm) maxPpm = x;
  }
  if (!finite) return { ok: false, error: "1r \u6570\u503C\u89E3\u7801\u51FA\u73B0\u65E0\u6548\u503C\uFF08\u975E\u6709\u9650\u6570\uFF09\u3002", evidence };
  evidence.push(`1r \u6587\u4EF6\u957F\u5EA6\u4E0E procs \u4E00\u81F4\uFF1A${bytes.byteLength} \u5B57\u8282 = ${count} \u70B9 \xD7 ${bytesPerPoint} \u5B57\u8282\uFF1B\u6309 procs \u53C2\u6570\u53EF\u5B8C\u6574\u89E3\u7801\u4E3A\u6709\u9650\u6570\u503C\uFF0Cppm \u8F74 ${minPpm.toFixed(3)}\u2013${maxPpm.toFixed(3)}`);
  return { ok: true, evidence, range: [minPpm, maxPpm] };
}
function commonAncestor(paths) {
  if (!paths.length) return "";
  const split = paths.map((path2) => path2.split("/"));
  let length = split[0].length;
  for (const parts of split.slice(1)) {
    let i = 0;
    while (i < length && i < parts.length && parts[i] === split[0][i]) i += 1;
    length = i;
  }
  return split[0].slice(0, length).join("/") || "/";
}
var BRUKER_COMPANION_NAMES = /^(?:1r|1i|procs?|proc|title|intrng|acqus|acqu|acqu2s?|fid|fid\.lock|pulseprogram|fqlist|shim|lock|vdlist|vclist|dscale|outd|meta|exs|ser|peaks|baseline|logfile)$/i;
function inspectBrukerGroupSets(inputs) {
  if (!inputs.length) return [];
  const decoded = inputs.map((input) => {
    let text2 = null;
    if (input.text !== void 0) text2 = input.text;
    else if (!input.bytes.includes(0)) {
      try {
        text2 = new TextDecoder("utf-8", { fatal: true }).decode(input.bytes);
      } catch {
        text2 = null;
      }
    }
    return { ...input, text: text2 };
  });
  const paramFiles = decoded.filter((input) => input.text !== null && isBrukerParameterText(input.text));
  if (!paramFiles.length) return [];
  const procsCandidates = paramFiles.filter((input) => {
    const p = parseBrukerParameters(input.text);
    return ["SI", "OFFSET", "SW_p", "SF", "DTYPP", "BYTORDP", "NC_proc"].every((key) => numberParam(p, key) !== null);
  });
  if (!procsCandidates.length) {
    const first = paramFiles[0];
    return [{
      group: {
        kind: "bruker-nmr",
        directory: first.path.replace(/\/[^/]+$/, ""),
        files: paramFiles.map((input) => ({
          role: input.name === "acqus" ? "acqus" : "procs",
          fileName: input.name,
          relativePath: input.name,
          bytes: input.bytes.byteLength,
          importable: false,
          evidence: ["Bruker JCAMP-DX \u53C2\u6570\u6587\u4EF6\uFF0C\u4F46\u7F3A\u5C11 1r \u89E3\u7801\u6240\u9700\u7684 procs \u53C2\u6570\uFF08SI/OFFSET/SW_p/SF/DTYPP/BYTORDP/NC_proc\uFF09"]
        })),
        importable: false,
        error: "\u68C0\u6D4B\u5230 Bruker \u53C2\u6570\u6587\u4EF6\uFF0C\u4F46\u7F3A\u5C11\u5B8C\u6574 procs \u53C2\u6570\uFF1B\u8BF7\u540C\u65F6\u63D0\u4F9B\u540C\u7EC4 1r \u4E0E procs\u3002",
        evidence: ["Bruker JCAMP-DX \u53C2\u6570\u6587\u4EF6\u8BC1\u636E\u5B58\u5728\uFF0C\u4F46\u4E0D\u8DB3\u4EE5\u5EFA\u7ACB\u53EF\u5BFC\u5165\u7684 ppm \u8C31"]
      },
      memberPaths: [...new Set(paramFiles.map((input) => input.path))]
    }];
  }
  const hits = [];
  const claimedProcs = /* @__PURE__ */ new Set();
  for (const procsInput of procsCandidates) {
    if (claimedProcs.has(procsInput.path)) continue;
    claimedProcs.add(procsInput.path);
    const directory = procsInput.path.replace(/\/[^/]+$/, "");
    const pdataMatch = directory.match(/^(.*)\/pdata\/\d+$/);
    const root = pdataMatch ? pdataMatch[1] : directory;
    const acqusInput = decoded.find((input) => input.path === `${root}/acqus`) ?? null;
    const titleInput = decoded.find((input) => input.path === `${directory}/title`) ?? null;
    const intrngInput = decoded.find((input) => input.path === `${directory}/intrng`) ?? null;
    const procsValidation = validateProcs(procsInput.text, acqusInput?.text ?? void 0);
    const sameDir = decoded.filter((input) => input.path.replace(/\/[^/]+$/, "") === directory && input.path !== procsInput.path && input.path !== acqusInput?.path && input.path !== titleInput?.path && input.path !== intrngInput?.path);
    const named = sameDir.find((input) => input.name === "1r") ?? null;
    let oneR = null;
    let oneRValidation = null;
    const tryCandidate = (candidate) => {
      if (!candidate) return null;
      const validation = validate1r(candidate.bytes, procsValidation);
      return { candidate, validation };
    };
    const namedTry = tryCandidate(named);
    if (namedTry?.validation.ok) {
      oneR = namedTry.candidate;
      oneRValidation = namedTry.validation;
    } else {
      for (const candidate of sameDir) {
        if (candidate.path === named?.path) continue;
        if (candidate.text !== null) continue;
        const attempt = tryCandidate(candidate);
        if (attempt?.validation.ok) {
          oneR = attempt.candidate;
          oneRValidation = attempt.validation;
          break;
        }
      }
      if (!oneR && namedTry) {
        oneR = namedTry.candidate;
        oneRValidation = namedTry.validation;
      }
    }
    const groupPaths = [procsInput.path, ...oneR ? [oneR.path] : [], ...acqusInput ? [acqusInput.path] : [], ...titleInput ? [titleInput.path] : [], ...intrngInput ? [intrngInput.path] : []];
    const memberPaths = new Set(groupPaths);
    const companions = decoded.filter((input) => {
      if (memberPaths.has(input.path)) return false;
      if (!BRUKER_COMPANION_NAMES.test(input.name)) return false;
      const parent = input.path.replace(/\/[^/]+$/, "");
      return parent === directory || parent === root;
    }).sort((a, b) => a.path.localeCompare(b.path));
    const base = commonAncestor(groupPaths);
    const relative2 = (path2) => base && path2.startsWith(base.endsWith("/") ? base : `${base}/`) ? path2.slice(base.endsWith("/") ? base.length : base.length + 1) : path2.split("/").pop() ?? path2;
    const files = [];
    files.push({
      role: "procs",
      fileName: procsInput.name,
      relativePath: relative2(procsInput.path),
      bytes: procsInput.bytes.byteLength,
      importable: procsValidation.ok,
      evidence: procsValidation.evidence,
      ...procsValidation.error ? { error: procsValidation.error } : {}
    });
    if (oneR && oneRValidation) {
      files.push({
        role: "1r",
        fileName: oneR.name,
        relativePath: relative2(oneR.path),
        bytes: oneR.bytes.byteLength,
        importable: oneRValidation.ok,
        evidence: oneRValidation.evidence,
        ...oneRValidation.error ? { error: oneRValidation.error } : {}
      });
    } else if (named) {
      files.push({
        role: "1r",
        fileName: named.name,
        relativePath: relative2(named.path),
        bytes: named.bytes.byteLength,
        importable: false,
        evidence: [],
        error: "\u540C\u540D 1r \u6587\u4EF6\u672A\u901A\u8FC7 procs \u7ED3\u6784/\u6570\u503C\u6821\u9A8C\u3002"
      });
    }
    if (acqusInput) {
      files.push({
        role: "acqus",
        fileName: acqusInput.name,
        relativePath: relative2(acqusInput.path),
        bytes: acqusInput.bytes.byteLength,
        importable: true,
        evidence: ["Bruker TopSpin JCAMP-DX \u91C7\u96C6\u53C2\u6570\u6587\u4EF6\uFF08acqus\uFF09"]
      });
    }
    if (titleInput) {
      files.push({ role: "title", fileName: titleInput.name, relativePath: relative2(titleInput.path), bytes: titleInput.bytes.byteLength, importable: true, evidence: ["Bruker \u6837\u54C1\u6807\u9898\u6587\u4EF6"] });
    }
    if (intrngInput) {
      files.push({ role: "intrng", fileName: intrngInput.name, relativePath: relative2(intrngInput.path), bytes: intrngInput.bytes.byteLength, importable: true, evidence: ["Bruker \u79EF\u5206\u533A\u6BB5\u6587\u4EF6"] });
    }
    for (const input of companions) {
      memberPaths.add(input.path);
      files.push({ role: "other", fileName: input.name, relativePath: relative2(input.path), bytes: input.bytes.byteLength, importable: false, evidence: ["\u540C\u7EC4\u9644\u52A0\u6587\u4EF6\uFF08\u6807\u51C6 Bruker \u4F34\u968F\u6587\u4EF6\uFF0C\u672A\u53C2\u4E0E 1r+procs \u7ED3\u6784\u6821\u9A8C\uFF09"] });
    }
    const importable = Boolean(procsValidation.ok && oneR && oneRValidation?.ok);
    const evidence = [
      ...procsValidation.evidence,
      ...oneRValidation ? oneRValidation.evidence : [],
      acqusInput ? "acqus \u4E3A Bruker TopSpin JCAMP-DX \u91C7\u96C6\u53C2\u6570\u6587\u4EF6" : "\u672A\u63D0\u4F9B acqus\uFF08\u53EF\u9009\uFF09",
      oneR && oneR.name !== "1r" ? `1r \u89D2\u8272\u7531\u5185\u5BB9\u4E0E\u5B57\u8282\u957F\u5EA6\u6821\u9A8C\u786E\u5B9A\uFF08\u6587\u4EF6\u540D\u4E3A ${oneR.name}\uFF0C\u975E\u4EC5\u51ED\u6587\u4EF6\u540D\uFF09` : "1r \u89D2\u8272\u7531\u540C\u76EE\u5F55\u5185\u5BB9\u4E0E\u5B57\u8282\u957F\u5EA6\u6821\u9A8C\u786E\u5B9A"
    ];
    let error;
    if (!procsValidation.ok) error = procsValidation.error;
    else if (!oneR || !oneRValidation?.ok) error = namedTry?.validation.error ?? oneRValidation?.error ?? "\u7F3A\u5C11\u53EF\u6821\u9A8C\u7684 1r \u8C31\u6587\u4EF6\uFF08\u9700\u4E0E procs \u540C\u76EE\u5F55\uFF09\u3002";
    hits.push({
      group: {
        kind: "bruker-nmr",
        directory,
        files,
        importable,
        ...error ? { error } : {},
        evidence,
        ...importable && oneRValidation?.range ? {
          details: {
            points: procsValidation.count,
            nucleus: procsValidation.nucleus,
            frequencyMHz: procsValidation.frequencyMHz ?? null,
            solvent: procsValidation.solvent ?? "",
            ppmRange: oneRValidation.range,
            sources: files.filter((file) => file.role === "procs" || file.role === "1r" || file.role === "acqus").map((file) => file.relativePath)
          }
        } : {}
      },
      memberPaths: [...memberPaths]
    });
  }
  hits.sort((left, right) => Number(right.group.importable) - Number(left.group.importable));
  return hits;
}
function inspectBrukerGroup(inputs) {
  return inspectBrukerGroupSets(inputs)[0]?.group ?? null;
}
function hasUfsHeader(bytes) {
  if (bytes.byteLength < 12) return false;
  const view = new DataView(bytes.buffer, bytes.byteOffset, Math.min(bytes.byteLength, 32));
  const length = view.getUint32(0, false);
  if (length < 6 || length > 64 || 4 + length > bytes.byteLength) return false;
  const text2 = new TextDecoder("latin1").decode(bytes.subarray(4, 4 + length));
  return /^Version\d+$/i.test(text2);
}
function inspectUfsBytes(bytes) {
  const evidence = [];
  try {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = 0;
    const requireBytes = (count) => {
      if (!Number.isSafeInteger(count) || count < 0 || count > view.byteLength - offset) {
        throw new Error("UFS \u6587\u4EF6\u4E0D\u5B8C\u6574\u6216\u957F\u5EA6\u5F02\u5E38\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u5BFC\u51FA\u3002");
      }
    };
    const uint32 = () => {
      requireBytes(4);
      const value = view.getUint32(offset, false);
      offset += 4;
      return value;
    };
    const string = () => {
      const length = uint32();
      requireBytes(length);
      if (length > 1024 * 1024) throw new Error("UFS \u6587\u672C\u5B57\u6BB5\u8FC7\u957F\uFF0C\u6587\u4EF6\u683C\u5F0F\u5F02\u5E38\u3002");
      const value = new TextDecoder().decode(new Uint8Array(bytes.buffer, bytes.byteOffset + offset, length));
      offset += length;
      return value;
    };
    const readDoublesLazy = (label, minCount, positive3) => {
      const count = uint32();
      if (count < minCount) throw new Error(`UFS ${label}\u70B9\u6570\u91CF\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u8BC6\u522B\u4E3A\u6709\u6548 TAS \u6570\u636E\u3002`);
      requireBytes(count * 8);
      let min = Infinity;
      let max = -Infinity;
      let previous = -Infinity;
      for (let i = 0; i < count; i += 1) {
        const value = view.getFloat64(offset + i * 8, false);
        if (!Number.isFinite(value) || positive3 && value <= 0 || i > 0 && value <= previous) {
          throw new Error(`UFS ${label}\u8F74\u5FC5\u987B\u662F\u6709\u9650\u4E14\u4E25\u683C\u9012\u589E\u7684${positive3 ? "\u6B63" : ""}\u6570\u503C\u3002`);
        }
        previous = value;
        if (value < min) min = value;
        if (value > max) max = value;
      }
      offset += count * 8;
      return { count, min, max };
    };
    const version = string();
    if (version !== "Version2") throw new Error("\u6682\u4E0D\u652F\u6301\u6B64 UFS \u7248\u672C\uFF0C\u8BF7\u5BFC\u51FA\u4E3A TAS CSV \u540E\u52A0\u8F7D\u3002");
    const axisLabel = string();
    const axisUnit = string();
    if (axisLabel !== "Wavelength" || axisUnit !== "nm") {
      throw new Error("UFS \u6CE2\u957F\u8F74\u6216\u5355\u4F4D\u4E0D\u53D7\u652F\u6301\uFF1B\u5F53\u524D\u8981\u6C42 Wavelength / nm\u3002");
    }
    const wavelength = readDoublesLazy("\u6CE2\u957F", 11, true);
    if (string() !== "Time") throw new Error("UFS \u65F6\u95F4\u8F74\u6807\u7B7E\u5F02\u5E38\uFF0C\u8981\u6C42 Time\u3002");
    const timeUnit = string();
    if (!Object.prototype.hasOwnProperty.call(UFS_TIME_TO_PS, timeUnit)) {
      throw new Error("UFS \u65F6\u95F4\u5355\u4F4D\u4E0D\u53D7\u652F\u6301\uFF0C\u4E0D\u80FD\u53EF\u9760\u6362\u7B97\u4E3A ps\u3002");
    }
    const timeToPs = UFS_TIME_TO_PS[timeUnit];
    const originalTime = readDoublesLazy("\u65F6\u95F4", 10, false);
    if (!Number.isFinite(originalTime.min * timeToPs) || !Number.isFinite(originalTime.max * timeToPs)) {
      throw new Error("UFS \u65F6\u95F4\u8F74\u6362\u7B97\u540E\u8D85\u51FA\u6709\u6548\u8303\u56F4\u3002");
    }
    const signalLabel = string();
    const signalUnit = string();
    if (!/^da$/i.test(signalLabel) || signalUnit !== "" && signalUnit !== "OD") {
      throw new Error("UFS \u4FE1\u53F7\u7C7B\u578B\u4E0D\u53D7\u652F\u6301\uFF1B\u5F53\u524D\u4EC5\u652F\u6301 dA / DA \u77AC\u6001\u5438\u6536\u6570\u636E\uFF0C\u8BF7\u68C0\u67E5\u662F\u5426\u4E0E TAS \u6A21\u5757\u5339\u914D\u3002");
    }
    const rows2 = uint32();
    const columns = uint32();
    if (rows2 !== wavelength.count || columns !== originalTime.count) {
      throw new Error("UFS \u77E9\u9635\u5C3A\u5BF8\u4E0E\u6CE2\u957F/\u65F6\u95F4\u8F74\u4E0D\u4E00\u81F4\uFF0C\u6587\u4EF6\u683C\u5F0F\u5F02\u5E38\u3002");
    }
    const cells = rows2 * columns;
    requireBytes(cells * 8);
    offset += cells * 8;
    const notes = string();
    if (offset !== view.byteLength) {
      throw new Error("UFS \u5305\u542B\u672A\u77E5\u9644\u52A0\u6570\u636E\uFF0C\u6682\u4E0D\u652F\u6301\u6B64\u7ED3\u6784\uFF0C\u8BF7\u5BFC\u51FA\u4E3A TAS CSV \u540E\u52A0\u8F7D\u3002");
    }
    evidence.push(
      `UFS \u5934\u90E8\u7ED3\u6784\u6821\u9A8C\u901A\u8FC7\uFF1A${version}\uFF0C${wavelength.count} \u6CE2\u957F \xD7 ${originalTime.count} \u65F6\u95F4\u70B9\uFF0C\u539F\u59CB\u65F6\u95F4\u5355\u4F4D ${timeUnit}\uFF08\xD7${timeToPs} \u2192 ps\uFF09\uFF0C\u4FE1\u53F7 ${signalLabel}/${signalUnit || "\u7A7A"}\uFF0C\u5907\u6CE8 ${notes.length ? `\u201C${notes.slice(0, 80)}\u201D` : "\u7A7A"}`
    );
    return {
      valid: true,
      evidence,
      version,
      wavelengths: wavelength.count,
      times: originalTime.count,
      wavelengthRangeNm: [wavelength.min, wavelength.max],
      timeRangePs: [originalTime.min * timeToPs, originalTime.max * timeToPs],
      originalTimeUnit: timeUnit,
      timeToPs,
      signalLabel,
      signalUnit,
      notes
    };
  } catch (error) {
    return {
      valid: false,
      error: error instanceof Error ? error.message : String(error),
      evidence
    };
  }
}
function inspectUfsImportability(bytes, inspection) {
  if (!inspection.valid) return inspection;
  const evidence = [...inspection.evidence];
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  try {
    let offset = 0;
    const uint32 = () => {
      const value = view.getUint32(offset, false);
      offset += 4;
      return value;
    };
    const skipString = () => {
      const length = uint32();
      offset += length;
    };
    skipString();
    skipString();
    skipString();
    const wavelengthCount = uint32();
    const wavelengthAxis = [];
    for (let i = 0; i < wavelengthCount; i += 1) wavelengthAxis.push(view.getFloat64(offset + i * 8, false));
    offset += wavelengthCount * 8;
    skipString();
    skipString();
    const timeCount = uint32();
    const originalTimeAxis = [];
    for (let i = 0; i < timeCount; i += 1) originalTimeAxis.push(view.getFloat64(offset + i * 8, false));
    offset += timeCount * 8;
    const timeToPs = inspection.timeToPs ?? 1;
    const timeAxis = originalTimeAxis.map((value) => value * timeToPs);
    skipString();
    skipString();
    const rows2 = uint32();
    const columns = uint32();
    const cells = rows2 * columns;
    const rangeStart = offset;
    const importableNotes = [];
    let importable = true;
    let importNote;
    let missingCells = 0;
    if (cells <= UFS_MAX_CELLS_FOR_CLEANING) {
      const parsedRows = [];
      for (let r = 0; r < rows2; r += 1) {
        const values = new Array(columns);
        let rowMissing = 0;
        for (let c = 0; c < columns; c += 1) {
          const raw = view.getFloat64(rangeStart + (r * columns + c) * 8, false);
          const value = Number.isFinite(raw) ? raw : null;
          values[c] = value;
          if (value === null) rowMissing += 1;
        }
        missingCells += rowMissing;
        parsedRows.push({ wavelength: wavelengthAxis[r], values, missingCount: rowMissing });
      }
      try {
        const cleaned = cleanTASMatrixRows(parsedRows, timeAxis, "ufs");
        const diagnostics = cleaned.importDiagnostics;
        evidence.push(
          `UFS \u6570\u636E\u6E05\u6D17\u9884\u68C0\u901A\u8FC7\uFF1A\u4FDD\u7559 ${diagnostics.keptRows}/${diagnostics.originalRows} \u6761\u6CE2\u957F\u884C\uFF08\u5220\u9664\u5168\u7F3A\u5931 ${diagnostics.droppedAllMissingRows} \u884C\u3001\u7F3A\u5931\u8FC7\u591A ${diagnostics.droppedSparseRows} \u884C\uFF09\uFF0C\u7F3A\u5931 ${diagnostics.missingCells} \u4E2A\u5355\u5143\u683C\uFF0C\u63D2\u503C\u8865\u9F50 ${diagnostics.interpolatedCells} \u4E2A\uFF0C\u4FDD\u7559\u6CE2\u957F ${diagnostics.retainedWavelengthMin.toFixed(1)}\u2013${diagnostics.retainedWavelengthMax.toFixed(1)} nm`
        );
        return {
          ...inspection,
          evidence,
          importable: true,
          missingCells: diagnostics.missingCells,
          cleaning: diagnostics
        };
      } catch (error) {
        importable = false;
        importNote = `UFS \u7ED3\u6784\u6709\u6548\uFF08${inspection.version}\uFF09\uFF0C\u4F46\u6309\u4E3B\u7AD9\u5BFC\u5165\u6E05\u6D17\u89C4\u5219\u4E0D\u53EF\u7528\uFF1A${error instanceof Error ? error.message : String(error)}`;
        evidence.push(importNote);
      }
    } else {
      importableNotes.push("\u77E9\u9635\u8F83\u5927\uFF0C\u4EC5\u5B8C\u6210\u6709\u754C\u7ED3\u6784\u9884\u68C0\uFF1B\u79BB\u7EBF\u9884\u89C8\u6309\u76F8\u540C\u89C4\u5219\u6E05\u6D17\u3002");
      evidence.push(...importableNotes);
    }
    if (importable) {
      evidence.push(`UFS \u7ED3\u6784\u9884\u68C0\u901A\u8FC7\uFF1A${inspection.version}\uFF0C${inspection.wavelengths} \u6CE2\u957F \xD7 ${inspection.times} \u65F6\u95F4\u70B9\uFF0C\u539F\u59CB\u65F6\u95F4\u5355\u4F4D ${inspection.originalTimeUnit}\uFF08\xD7${inspection.timeToPs} \u2192 ps\uFF09\uFF0C\u4FE1\u53F7 ${inspection.signalLabel}/${inspection.signalUnit || "\u7A7A"}\uFF0C\u65F6\u95F4 ${inspection.timeRangePs[0].toFixed(3)}\u2013${inspection.timeRangePs[1].toFixed(3)} ps\uFF0C\u6CE2\u957F ${inspection.wavelengthRangeNm[0].toFixed(2)}\u2013${inspection.wavelengthRangeNm[1].toFixed(2)} nm`);
    }
    return {
      ...inspection,
      evidence,
      importable,
      ...importNote ? { importNote } : {},
      ...inspection.importable === void 0 && missingCells > 0 ? { missingCells } : {}
    };
  } catch (error) {
    return {
      ...inspection,
      valid: false,
      importable: false,
      error: error instanceof Error ? error.message : String(error),
      evidence: [...evidence, `UFS \u6E05\u6D17\u9884\u68C0\u5F02\u5E38\uFF1A${error instanceof Error ? error.message : String(error)}`]
    };
  }
}
function decodeUfsMatrix(bytes) {
  const header = inspectUfsBytes(bytes);
  if (!header.valid) return { ok: false, error: header.error ?? "UFS \u5934\u90E8\u7ED3\u6784\u6821\u9A8C\u5931\u8D25\u3002" };
  try {
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = 0;
    const uint32 = () => {
      if (offset + 4 > view.byteLength) throw new Error("UFS \u6587\u4EF6\u4E0D\u5B8C\u6574\u6216\u957F\u5EA6\u5F02\u5E38\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u662F\u5426\u5B8C\u6574\u5BFC\u51FA\u3002");
      const value = view.getUint32(offset, false);
      offset += 4;
      return value;
    };
    const string = () => {
      const length = uint32();
      if (length > 1024 * 1024 || offset + length > view.byteLength) throw new Error("UFS \u6587\u672C\u5B57\u6BB5\u5F02\u5E38\u6216\u6587\u4EF6\u4E0D\u5B8C\u6574\u3002");
      const value = new TextDecoder().decode(new Uint8Array(bytes.buffer, bytes.byteOffset + offset, length));
      offset += length;
      return value;
    };
    const version = string();
    if (version !== "Version2") throw new Error("\u6682\u4E0D\u652F\u6301\u6B64 UFS \u7248\u672C\uFF0C\u8BF7\u5BFC\u51FA\u4E3A TAS CSV \u540E\u52A0\u8F7D\u3002");
    if (string() !== "Wavelength" || string() !== "nm") throw new Error("UFS \u6CE2\u957F\u8F74\u6216\u5355\u4F4D\u4E0D\u53D7\u652F\u6301\uFF1B\u5F53\u524D\u8981\u6C42 Wavelength / nm\u3002");
    const wavelengthCount = uint32();
    if (wavelengthCount < 11 || offset + wavelengthCount * 8 > view.byteLength) throw new Error("UFS \u6CE2\u957F\u8F74\u6570\u636E\u5F02\u5E38\u6216\u6587\u4EF6\u4E0D\u5B8C\u6574\u3002");
    const wavelengthAxis = [];
    for (let i = 0; i < wavelengthCount; i += 1) wavelengthAxis.push(view.getFloat64(offset + i * 8, false));
    offset += wavelengthCount * 8;
    if (string() !== "Time") throw new Error("UFS \u65F6\u95F4\u8F74\u6807\u7B7E\u5F02\u5E38\uFF0C\u8981\u6C42 Time\u3002");
    const timeUnit = string();
    if (!Object.prototype.hasOwnProperty.call(UFS_TIME_TO_PS, timeUnit)) throw new Error("UFS \u65F6\u95F4\u5355\u4F4D\u4E0D\u53D7\u652F\u6301\uFF0C\u4E0D\u80FD\u53EF\u9760\u6362\u7B97\u4E3A ps\u3002");
    const timeToPs = UFS_TIME_TO_PS[timeUnit];
    const timeCount = uint32();
    if (timeCount < 10 || offset + timeCount * 8 > view.byteLength) throw new Error("UFS \u65F6\u95F4\u8F74\u6570\u636E\u5F02\u5E38\u6216\u6587\u4EF6\u4E0D\u5B8C\u6574\u3002");
    const timeAxisPs = [];
    for (let i = 0; i < timeCount; i += 1) {
      const value = view.getFloat64(offset + i * 8, false) * timeToPs;
      if (!Number.isFinite(value)) throw new Error("UFS \u65F6\u95F4\u8F74\u6362\u7B97\u540E\u8D85\u51FA\u6709\u6548\u8303\u56F4\u3002");
      timeAxisPs.push(value);
    }
    offset += timeCount * 8;
    const signalLabel = string();
    const signalUnit = string();
    if (!/^da$/i.test(signalLabel) || signalUnit !== "" && signalUnit !== "OD") throw new Error("UFS \u4FE1\u53F7\u7C7B\u578B\u4E0D\u53D7\u652F\u6301\uFF1B\u5F53\u524D\u4EC5\u652F\u6301 dA / DA \u77AC\u6001\u5438\u6536\u6570\u636E\u3002");
    const rows2 = uint32();
    const columns = uint32();
    if (rows2 !== wavelengthCount || columns !== timeCount) throw new Error("UFS \u77E9\u9635\u5C3A\u5BF8\u4E0E\u6CE2\u957F/\u65F6\u95F4\u8F74\u4E0D\u4E00\u81F4\uFF0C\u6587\u4EF6\u683C\u5F0F\u5F02\u5E38\u3002");
    const cells = rows2 * columns;
    if (!Number.isSafeInteger(cells) || offset + cells * 8 > view.byteLength) throw new Error("UFS \u77E9\u9635\u6570\u636E\u4E0D\u5B8C\u6574\u6216\u8D85\u8FC7\u53EF\u8BFB\u53D6\u8303\u56F4\u3002");
    const matrix = [];
    for (let r = 0; r < rows2; r += 1) {
      const row = new Array(columns);
      for (let c = 0; c < columns; c += 1) {
        const raw = view.getFloat64(offset + (r * columns + c) * 8, false);
        row[c] = Number.isFinite(raw) ? raw : null;
      }
      matrix.push(row);
    }
    offset += cells * 8;
    const notes = string();
    if (offset !== view.byteLength) throw new Error("UFS \u5305\u542B\u672A\u77E5\u9644\u52A0\u6570\u636E\uFF0C\u6682\u4E0D\u652F\u6301\u6B64\u7ED3\u6784\uFF0C\u8BF7\u5BFC\u51FA\u4E3A TAS CSV \u540E\u52A0\u8F7D\u3002");
    return {
      ok: true,
      data: {
        wavelengthAxis,
        timeAxisPs,
        matrix,
        notes,
        originalTimeUnit: timeUnit,
        timeToPs,
        signalLabel,
        signalUnit
      }
    };
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error) };
  }
}
var PNG_SIGNATURE = [137, 80, 78, 71, 13, 10, 26, 10];
function isPngBytes(bytes) {
  return bytes.byteLength >= 8 && PNG_SIGNATURE.every((value, index) => bytes[index] === value);
}
function isTiffBytes(bytes) {
  return bytes.byteLength >= 4 && (bytes[0] === 73 && bytes[1] === 73 || bytes[0] === 77 && bytes[1] === 77);
}
function isJpegBytes2(bytes) {
  return bytes.byteLength >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
}
function isBmpBytes(bytes) {
  return bytes.byteLength >= 2 && bytes[0] === 66 && bytes[1] === 77;
}
function inspectImageBytes(bytes) {
  if (isPngBytes(bytes)) {
    const evidence = ["PNG 8 \u5B57\u8282\u7B7E\u540D\u5DF2\u9A8C\u8BC1"];
    if (bytes.byteLength < 33) {
      return { format: "PNG", valid: false, error: "PNG \u6587\u4EF6\u5934\u4E0D\u5B8C\u6574\uFF08\u7F3A\u5C11\u5B8C\u6574 IHDR\uFF09\u3002", evidence };
    }
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const chunkLength = view.getUint32(8, false);
    const chunkType = new TextDecoder("latin1").decode(bytes.subarray(12, 16));
    if (chunkLength !== 13 || chunkType !== "IHDR") {
      return { format: "PNG", valid: false, error: "PNG \u7B2C\u4E00\u5757\u5FC5\u987B\u4E3A\u957F\u5EA6 13 \u7684 IHDR\u3002", evidence };
    }
    const width = view.getUint32(16, false);
    const height = view.getUint32(20, false);
    const bitDepth = bytes[24];
    const colorType = bytes[25];
    const compression = bytes[26];
    const filter = bytes[27];
    const interlace = bytes[28];
    const base = { format: "PNG", width, height, bitDepth, colorType, evidence };
    if (!width || !height) return { ...base, valid: false, error: "PNG IHDR \u5BBD/\u9AD8\u65E0\u6548\u3002" };
    if (bitDepth !== 8 || ![0, 2, 4, 6].includes(colorType)) {
      return { ...base, valid: false, error: "\u5F53\u524D PNG \u4EC5\u652F\u6301 8-bit \u7070\u5EA6\u6216 RGB\uFF08\u542B\u5168\u4E0D\u900F\u660E alpha\uFF09\uFF0C\u4E0D\u652F\u6301\u8C03\u8272\u677F\u6216 16-bit\u3002" };
    }
    if (compression !== 0 || filter !== 0 || interlace !== 0) {
      return { ...base, valid: false, error: "PNG \u538B\u7F29/\u6EE4\u6CE2\u65B9\u5F0F\u6216\u4EA4\u9519\u5E03\u5C40\u6682\u4E0D\u652F\u6301\u3002" };
    }
    const tail = bytes.byteLength >= 12 ? bytes.subarray(bytes.byteLength - 12) : null;
    if (!tail || new DataView(tail.buffer, tail.byteOffset, tail.byteLength).getUint32(0, false) !== 0 || new TextDecoder("latin1").decode(tail.subarray(4, 8)) !== "IEND") {
      return { ...base, valid: false, error: "PNG \u7ED3\u675F\u5757 IEND \u7F3A\u5931\uFF08\u6587\u4EF6\u53EF\u80FD\u622A\u65AD\uFF09\u3002" };
    }
    evidence.push(`IHDR\uFF1A${width}\xD7${height}\uFF0C${bitDepth}-bit\uFF0C\u989C\u8272\u7C7B\u578B ${colorType}\uFF0C\u975E\u4EA4\u9519`);
    return { ...base, valid: true };
  }
  if (isTiffBytes(bytes)) {
    const evidence = ["TIFF \u5B57\u8282\u5E8F\u6807\u8BB0\uFF08II/MM\uFF09\u5DF2\u9A8C\u8BC1"];
    if (bytes.byteLength < 10) return { format: "TIFF", valid: false, error: "TIFF \u6587\u4EF6\u5934\u4E0D\u5B8C\u6574\u3002", evidence };
    const little = bytes[0] === 73;
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    const magic2 = view.getUint16(2, little);
    if (magic2 === 43) return { format: "TIFF", valid: false, error: "\u6682\u4E0D\u652F\u6301 BigTIFF\uFF1B\u8BF7\u5BFC\u51FA\u5355\u5E45\u672A\u538B\u7F29\u7070\u5EA6 TIFF\u3002", evidence };
    if (magic2 !== 42) return { format: "TIFF", valid: false, error: "\u672A\u77E5 TIFF \u9B54\u6570\uFF0C\u4E0D\u80FD\u6309\u540E\u7F00\u63A8\u6D4B\u5E03\u5C40\u3002", evidence };
    const ifd = view.getUint32(4, little);
    if (ifd < 8 || ifd + 2 > bytes.byteLength) return { format: "TIFF", valid: false, error: "TIFF \u56FE\u50CF\u76EE\u5F55\u5730\u5740\u65E0\u6548\u3002", evidence };
    const count = view.getUint16(ifd, little);
    if (!count || count > 256 || ifd + 2 + count * 12 > bytes.byteLength) {
      return { format: "TIFF", valid: false, error: "TIFF \u56FE\u50CF\u76EE\u5F55\u6761\u76EE\u6570\u5F02\u5E38\u6216\u8D8A\u754C\u3002", evidence };
    }
    let width;
    let height;
    for (let i = 0; i < count; i += 1) {
      const entry = ifd + 2 + i * 12;
      const tag = view.getUint16(entry, little);
      const type = view.getUint16(entry + 2, little);
      const valueCount = view.getUint32(entry + 4, little);
      if (tag === 256 || tag === 257) {
        const scalar2 = type === 3 ? view.getUint16(entry + 8, little) : view.getUint32(entry + 8, little);
        if (tag === 256) width = scalar2;
        else height = scalar2;
        if (valueCount !== 1 || !(scalar2 > 0)) {
          return { format: "TIFF", valid: false, error: `TIFF \u5B57\u6BB5 ${tag} \u7684\u5C3A\u5BF8\u65E0\u6548\u3002`, evidence };
        }
      }
    }
    evidence.push(`TIFF 6.0 \u5934\u4E0E IFD\uFF08${count} \u9879${width && height ? `\uFF0C${width}\xD7${height}` : ""}\uFF09\uFF1B\u5B8C\u6574\u50CF\u7D20\u5E03\u5C40\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C`);
    return { format: "TIFF", valid: true, width, height, evidence };
  }
  if (isJpegBytes2(bytes)) {
    const evidence = ["JPEG SOI \u6807\u8BB0\uFF08FF D8 FF\uFF09\u5DF2\u9A8C\u8BC1"];
    try {
      const frame = jpegFrameSize(bytes);
      evidence.push(`SOF \u5E27\u5934\uFF1A${frame.width}\xD7${frame.height}\uFF0C8-bit\uFF0C${frame.components === 1 ? "\u7070\u5EA6" : "YCbCr/RGB \u4E09\u901A\u9053"}`);
      return { format: "JPEG", valid: true, width: frame.width, height: frame.height, bitDepth: 8, colorType: frame.components === 1 ? 0 : 2, evidence };
    } catch (error) {
      return { format: "JPEG", valid: false, error: error instanceof Error ? error.message : String(error), evidence };
    }
  }
  if (isBmpBytes(bytes)) {
    return {
      format: "BMP",
      valid: false,
      error: "\u5F53\u524D\u7535\u5B50\u663E\u5FAE\u8BFB\u53D6\u5668\u4EC5\u652F\u6301\u9650\u5B9A TIFF\u30018-bit PNG\u3001JPEG \u548C\u7EAF\u6570\u503C\u77E9\u9635\uFF0C\u4E0D\u652F\u6301 BMP \u56FE\u50CF\uFF1B\u53EF\u5148\u672C\u5730\u8F6C\u6362\u4E3A 8-bit PNG \u6216 TIFF \u4E34\u65F6\u526F\u672C\u540E\u518D\u6309 TEM/SEM \u5904\u7406\u3002",
      evidence: ["BMP \u56FE\u50CF\u9B54\u6570"]
    };
  }
  return null;
}
function inspectAfmNativePrefix(prefix) {
  const head = new TextDecoder("latin1").decode(prefix.subarray(0, Math.min(prefix.byteLength, 64)));
  if (head.startsWith("Shimadzu SPM File Format Version ")) {
    const version = head.slice("Shimadzu SPM File Format Version ".length).split(/\r?\n/)[0].trim();
    if (version !== "4.30") {
      return {
        format: "Shimadzu SPM-9700",
        valid: false,
        error: `Shimadzu SPM \u7248\u672C ${version || "\u672A\u77E5"} \u672A\u9A8C\u8BC1\uFF1B\u5F53\u524D\u4EC5\u652F\u6301 4.30 \u5E03\u5C40\u3002`,
        evidence: [`Shimadzu SPM \u6587\u4EF6\u9B54\u6570\uFF08\u7248\u672C ${version || "\u672A\u77E5"}\uFF09`],
        version
      };
    }
    return {
      format: "Shimadzu SPM-9700",
      valid: true,
      version,
      evidence: ["Shimadzu SPM File Format Version 4.30 \u9B54\u6570\u4E0E\u7248\u672C\u5DF2\u9A8C\u8BC1"]
    };
  }
  if (head.startsWith("\\*File list")) {
    return {
      format: "Bruker Icon",
      valid: true,
      evidence: ["Bruker Icon \u201C\\*File list\u201D \u539F\u751F\u9B54\u6570\u5DF2\u9A8C\u8BC1\uFF1B\u516B\u5757\u5E03\u5C40/\u901A\u9053/\u6807\u5B9A\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C"]
    };
  }
  if (head.startsWith("\\*Scanner list") || head.includes("Shimadzu SPM")) {
    return {
      format: "unknown-native",
      valid: false,
      error: "\u68C0\u6D4B\u5230 AFM \u5382\u5546\u6587\u672C\u7247\u6BB5\uFF0C\u4F46\u7F3A\u5C11\u5B8C\u6574\u7684\u5DF2\u9A8C\u8BC1\u6587\u4EF6\u5934\u7248\u672C/\u9B54\u6570\u3002",
      evidence: ["AFM \u5382\u5546\u6587\u672C\u7247\u6BB5"]
    };
  }
  return null;
}
function inspectAfmNativeBytes(bytes) {
  const prefix = inspectAfmNativePrefix(bytes.subarray(0, Math.min(bytes.byteLength, 64)));
  if (!prefix) return null;
  if (!prefix.valid) return prefix;
  if (prefix.format === "Shimadzu SPM-9700") {
    const HEADER = 32768;
    if (bytes.byteLength < HEADER) {
      return { ...prefix, valid: false, error: "\u5C9B\u6D25 Shimadzu SPM \u6587\u4EF6\u5934\u4E0D\u8DB3 32768 \u5B57\u8282\u6216\u5DF2\u622A\u65AD\u3002" };
    }
    const headerBytes = bytes.subarray(0, HEADER);
    let end = -1;
    for (let i = 0; i < headerBytes.byteLength; i += 1) if (headerBytes[i] === 26) {
      end = i;
      break;
    }
    if (end < 0) return { ...prefix, valid: false, error: "\u5C9B\u6D25 Shimadzu SPM \u6587\u4EF6\u5934\u7F3A\u5C11\u7ED3\u675F\u6807\u8BB0\u3002" };
    const header = new TextDecoder("latin1").decode(headerBytes.subarray(0, end)).replace(/\0/g, "");
    if (/^\[UNIT\]/m.test(header)) return { ...prefix, valid: false, error: "\u5C9B\u6D25 UNIT \u6269\u5C55\u5E03\u5C40\u5C1A\u672A\u9A8C\u8BC1\u3002" };
    const field = (key) => header.match(new RegExp(`^${key}\\s*:\\s*(.+?)\\s*$`, "m"))?.[1]?.trim();
    const dataType = field("DataType");
    const hasInvalid = field("HasInvalidValue");
    if (dataType !== "SHORT" || hasInvalid !== "No") {
      return { ...prefix, valid: false, error: "\u5C9B\u6D25 DataType/HasInvalidValue \u5E03\u5C40\u672A\u9A8C\u8BC1\uFF08\u8981\u6C42 SHORT/No\uFF09\u3002" };
    }
    const width = Number(field("PixelsX"));
    const height = Number(field("PixelsY"));
    const levels = Number(field("PixelsZ"));
    if (!(width === 256 && height === 256 || width === 512 && height === 512) || levels !== 65536) {
      return { ...prefix, valid: false, error: "\u5C9B\u6D25\u50CF\u7D20\u5C3A\u5BF8\u6216\u9AD8\u5EA6\u7EA7\u6570\u4E0D\u662F\u5DF2\u9A8C\u8BC1\u5E03\u5C40\u3002" };
    }
    if (bytes.byteLength !== HEADER + width * height * 2) {
      return { ...prefix, valid: false, error: `\u5C9B\u6D25\u6587\u4EF6\u957F\u5EA6 ${bytes.byteLength} \u4E0E\u5934\u90E8\u58F0\u660E ${width}\xD7${height}\xD72 \u5B57\u8282\u4E0D\u7B26\uFF08\u622A\u65AD\u6216\u542B\u9644\u52A0\u6570\u636E\uFF09\u3002` };
    }
    const dataName = field("DataName") ?? "";
    if (!["HeightRetrace", "HeightTrace", "DeflectionRetrace", "DeflectionTrace"].includes(dataName)) {
      return { ...prefix, valid: false, error: `\u5C9B\u6D25 DataName ${dataName || "\u7A7A"} \u672A\u5728\u5DF2\u9A8C\u8BC1\u901A\u9053\u8303\u56F4\u5185\u3002` };
    }
    prefix.evidence.push(`\u5934\u5B57\u6BB5\u6821\u9A8C\uFF1A${width}\xD7${height}\uFF0CSHORT\uFF0C65536 \u7EA7\uFF0C\u6587\u4EF6\u957F\u5EA6 ${bytes.byteLength} = 32768 + ${width * height} \xD7 2`);
  } else if (prefix.format === "Bruker Icon") {
    const probe = new TextDecoder("latin1").decode(bytes.subarray(0, Math.min(bytes.byteLength, 1024 * 1024)));
    const end = probe.indexOf("\\*File list end\r\n");
    if (end < 0) return { ...prefix, valid: false, error: "Bruker Icon \u6587\u4EF6\u5934\u672A\u7ED3\u675F\u6216\u622A\u65AD\u3002" };
    const header = probe.slice(0, end + "\\*File list end\r\n".length);
    const version = header.match(/^\\Version:\s*(\S+)\s*$/m)?.[1];
    if (version !== "0x10000107") {
      return { ...prefix, valid: false, error: `Bruker Icon \u7248\u672C ${version ?? "\u7F3A\u5931"} \u672A\u9A8C\u8BC1\uFF08\u8981\u6C42 0x10000107\uFF09\u3002` };
    }
    if (!/^\\\*Scanner list\r?$/m.test(header.split("\\*Ciao image list\r\n")[0] ?? "")) {
      return { ...prefix, valid: false, error: "Bruker Icon \u626B\u63CF\u5668\u8BB0\u5F55\u6216\u6587\u4EF6\u5934\u5E03\u5C40\u672A\u9A8C\u8BC1\u3002" };
    }
    prefix.evidence.push("Bruker Icon \u6587\u4EF6\u5934\u7ED3\u675F\u6807\u8BB0\u4E0E 0x10000107 \u7248\u672C\u5DF2\u9A8C\u8BC1\uFF1B\u5B8C\u6574\u516B\u5757/\u4F20\u611F\u5668\u5E03\u5C40\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C");
  }
  return prefix;
}
function readZipEntryNames(bytes) {
  if (bytes.byteLength < 22) return { names: [], error: "ZIP \u7ED3\u675F\u8BB0\u5F55\u4E0D\u5B8C\u6574\u3002" };
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const min = Math.max(0, bytes.byteLength - 65557);
  let end = bytes.byteLength - 22;
  for (; end >= min; end -= 1) {
    if (view.getUint32(end, true) === 101010256 && end + 22 + view.getUint16(end + 20, true) === bytes.byteLength) break;
  }
  if (end < min) return { names: [], error: "\u672A\u627E\u5230 ZIP \u7ED3\u675F\u8BB0\u5F55\u3002" };
  const count = view.getUint16(end + 10, true);
  const size = view.getUint32(end + 12, true);
  const offset = view.getUint32(end + 16, true);
  if (count < 1 || count > 512 || offset + size !== end) return { names: [], error: "ZIP \u76EE\u5F55\u6570\u91CF\u6216\u957F\u5EA6\u5F02\u5E38\u3002" };
  const names = [];
  let cursor = offset;
  for (let i = 0; i < count; i += 1) {
    if (cursor + 46 > end || view.getUint32(cursor, true) !== 33639248) return { names: [], error: "ZIP \u4E2D\u592E\u76EE\u5F55\u635F\u574F\u3002" };
    const nameLength = view.getUint16(cursor + 28, true);
    const extra = view.getUint16(cursor + 30, true);
    const comment = view.getUint16(cursor + 32, true);
    if (cursor + 46 + nameLength + extra + comment > end) return { names: [], error: "ZIP \u76EE\u5F55\u6761\u76EE\u8D8A\u754C\u3002" };
    names.push(new TextDecoder("utf-8").decode(bytes.subarray(cursor + 46, cursor + 46 + nameLength)));
    cursor += 46 + nameLength + extra + comment;
  }
  return { names };
}
function inspectZipRasx(bytes) {
  if (bytes.byteLength < 4 || !(bytes[0] === 80 && bytes[1] === 75)) return null;
  const evidence = ["PK \u5F00\u5934\u7684 ZIP \u5BB9\u5668"];
  const { names, error } = readZipEntryNames(bytes);
  if (error) return { isZip: true, looksLikeRasx: false, error, evidence: [...evidence, `ZIP \u7ED3\u6784\u672A\u901A\u8FC7\uFF1A${error}`] };
  const hasCore = names.includes("root.xml") && names.includes("Data0/Profile0.txt") && names.includes("Data0/MesurementConditions0.xml");
  const hasOtherProfiles = names.some((name) => /^Data\d+\/Profile\d+\.txt$/.test(name) && name !== "Data0/Profile0.txt");
  if (hasCore) {
    evidence.push(`ZIP \u6761\u76EE\u542B root.xml / Data0/Profile0.txt / Data0/MesurementConditions0.xml${hasOtherProfiles ? "\uFF08\u542B\u591A\u626B\u63CF\uFF09" : ""}`);
    return { isZip: true, looksLikeRasx: !hasOtherProfiles, entries: names, evidence, ...hasOtherProfiles ? { error: "RASX \u5305\u542B\u591A\u4E2A\u626B\u63CF\uFF0C\u5F53\u524D\u8BF7\u5206\u522B\u5BFC\u51FA\u3002" } : {} };
  }
  evidence.push(`ZIP \u6761\u76EE ${names.slice(0, 5).join("\u3001")}${names.length > 5 ? "\u2026" : ""}\uFF0C\u672A\u53D1\u73B0 Rigaku RASX \u5FC5\u9700\u6210\u5458`);
  return { isZip: true, looksLikeRasx: false, entries: names, evidence };
}
function inspectTrplSdtHeader(bytes) {
  if (bytes.byteLength < 34) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const revision = view.getUint16(0, true);
  const marker = view.getUint16(32, true);
  if (marker !== 21845 && revision !== 751) return null;
  const evidence = [];
  if (revision === 751 && marker === 21845) {
    evidence.push("SPC-150N/SDT revision 15\uFF080x02ef\uFF09\u5934\u4E0E 0x5555 \u6709\u6548\u6807\u8BB0\u5DF2\u9A8C\u8BC1");
    if (bytes.byteLength < 42) return { signature: true, valid: false, error: "SDT \u6587\u4EF6\u5934\u4E0D\u5B8C\u6574\u3002", version: revision, evidence };
    let sum = 0;
    const limit = Math.min(42, bytes.byteLength);
    for (let p = 0; p + 1 < limit; p += 2) sum = sum + view.getUint16(p, true) & 65535;
    if (sum !== 21930) return { signature: true, valid: false, error: "SDT \u6587\u4EF6\u5934\u6821\u9A8C\u548C\u9519\u8BEF\u3002", version: revision, evidence };
    evidence.push("\u6587\u4EF6\u5934\u6821\u9A8C\u548C 0x55aa \u901A\u8FC7\uFF1B\u6570\u636E\u5757\u5E03\u5C40\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C");
    let mapping = false;
    try {
      const offset = view.getInt32(14, true);
      if (offset >= 42 && offset + 12 <= bytes.byteLength) {
        mapping = view.getUint16(offset + 10, true) === 4201;
      }
    } catch {
      mapping = false;
    }
    if (mapping) evidence.push("\u6570\u636E\u5757\u7C7B\u578B\u4E3A\u7A7A\u95F4 Mapping\uFF080x1069\uFF0C\u9010\u50CF\u7D20\u8870\u51CF\uFF09\uFF0C\u4E0D\u662F\u5355\u70B9\u8870\u51CF\u66F2\u7EBF");
    return { signature: true, valid: true, version: revision, evidence, ...mapping ? { mapping: true } : {} };
  }
  evidence.push("\u68C0\u6D4B\u5230 SDT \u6837\u6587\u4EF6\u5934\u7247\u6BB5\uFF0C\u4F46 revision/0x5555 \u6807\u8BB0\u4E0D\u5B8C\u6574");
  return { signature: true, valid: false, error: "SDT \u5934\u6807\u8BB0\u4E0D\u5B8C\u6574\u6216\u4E0D\u5339\u914D\u3002", version: revision, evidence };
}
function inspectRigakuRawBytes(bytes) {
  if (bytes.byteLength < 16 || bytes[0] !== 70 || bytes[1] !== 73) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const evidence = ["Rigaku RAW \u201CFI\u201D \u9B54\u6570"];
  const pushable = bytes.byteLength >= 3158 && bytes.byteLength <= 20 * 1024 * 1024;
  const marker = (offset, text2) => bytes.byteLength >= offset + 4 && bytes[offset] === text2.charCodeAt(0) && bytes[offset + 1] === text2.charCodeAt(1) && view.getUint16(offset + 2, true) === 0;
  const header = view.getUint32(4, true) === 216 && view.getUint32(8, true) === 12 && view.getUint32(12, true) === 67536;
  if (!pushable || !header || !marker(24, "BU") || !marker(3138, "DA") || view.getUint16(2954, true) !== 11 || view.getUint16(3150, true) !== 4 || view.getUint16(3152, true) !== 1) {
    return {
      valid: false,
      error: "\u68C0\u6D4B\u5230 FI \u9B54\u6570\uFF0C\u4F46\u4E0D\u7B26\u5408\u5DF2\u9A8C\u8BC1\u7684 Rigaku FI/BU/DA \u5355\u626B\u63CF\u5E03\u5C40\uFF08\u5B8C\u6574\u5E03\u5C40/\u6570\u636E\u957F\u5EA6\u6821\u9A8C\u672A\u901A\u8FC7\uFF09\u3002",
      evidence
    };
  }
  const count = view.getUint32(3154, true);
  const blockLength = view.getUint32(3146, true);
  if (count < 2 || count > 5e5 || bytes.byteLength !== 3158 + count * 4 || blockLength !== count * 4 + 8) {
    return {
      valid: false,
      error: "\u68C0\u6D4B\u5230 FI \u9B54\u6570\uFF0C\u4F46 RAW \u6570\u636E\u957F\u5EA6\u3001\u70B9\u6570\u6216\u6570\u636E\u5757\u4E0E\u5DF2\u9A8C\u8BC1\u5E03\u5C40\u4E0D\u4E00\u81F4\u3002",
      evidence
    };
  }
  evidence.push(`FI/BU/DA \u5DF2\u9A8C\u8BC1\u5E03\u5C40\u504F\u79FB\u4E0E\u6570\u636E\u5757\u68C0\u67E5\u901A\u8FC7\uFF08${count} \u70B9\uFF09`);
  return { valid: true, evidence };
}

// src/agentSkills/spectraflow/inspect.ts
function detectTasMatrix(lines) {
  const clean = lines.map((line) => line.replace(/^\uFEFF/, "").trim()).filter(Boolean);
  if (clean.length < 10) return null;
  const delimiter = clean[0].includes(",") ? "," : clean[0].includes("	") ? "	" : null;
  if (!delimiter) return null;
  const cellsOf = (line) => line.split(delimiter).map((cell) => cell.trim());
  const header = cellsOf(clean[0]);
  if (header.length < 9) return null;
  const headerValues = header.map(numericValue);
  if (headerValues.some((value) => value === null)) return null;
  const flag = headerValues[0];
  if (Math.abs(flag) > 1e-3) return null;
  const times = headerValues.slice(1);
  if (times.length < 8 || times.some((value) => !Number.isFinite(value))) return null;
  const timeIncreasing = times.every((value, index) => index === 0 || value > times[index - 1]);
  const timeDecreasing = times.every((value, index) => index === 0 || value < times[index - 1]);
  if (!timeIncreasing && !timeDecreasing) return null;
  const wavelengths = [];
  let missingCells = 0;
  for (let index = 1; index < clean.length; index += 1) {
    const cells = cellsOf(clean[index]);
    if (cells.length !== header.length) break;
    const values = cells.map(numericValue);
    const wavelength = values[0];
    if (wavelength === null || wavelength < 100 || wavelength > 5e3) break;
    for (let column = 1; column < values.length; column += 1) {
      if (values[column] === null) missingCells += 1;
    }
    wavelengths.push(wavelength);
  }
  if (wavelengths.length < 8) return null;
  const wavelengthIncreasing = wavelengths.every((value, index) => index === 0 || value > wavelengths[index - 1]);
  const wavelengthDecreasing = wavelengths.every((value, index) => index === 0 || value < wavelengths[index - 1]);
  if (!wavelengthIncreasing && !wavelengthDecreasing) return null;
  const footer = clean.slice(wavelengths.length + 1).join("\n");
  const timeZero = footer.match(/Time\s*Zero\s*:\s*([-+]?\d*\.?\d+(?:[eE][-+]?\d+)?)/i);
  const importable = clean.length > 10 && header.length > 10 && wavelengths.length > 10;
  const importNote = importable ? void 0 : `\u7ED3\u6784\u63A5\u8FD1 TAS\uFF0C\u4F46\u672A\u8FBE\u5230\u4E3B\u7AD9\u5BFC\u5165\u4E0B\u9650\uFF08\u9700 >10 \u975E\u7A7A\u884C\u3001>10 \u5217\u3001>10 \u4E2A\u6CE2\u957F\u70B9\uFF1B\u5F53\u524D ${clean.length} \u884C / ${header.length} \u5217 / ${wavelengths.length} \u4E2A\u6CE2\u957F\u70B9\uFF09\uFF0C\u5F53\u524D\u4E0D\u53EF\u5BFC\u5165\uFF0C\u4E5F\u4E0D\u4F1A\u8FDB\u5165\u5904\u7406\u3002`;
  return {
    wavelengths: wavelengths.length,
    times: times.length,
    wavelengthRange: [Math.min(...wavelengths), Math.max(...wavelengths)],
    timeRange: [Math.min(...times), Math.max(...times)],
    timeZeroPs: timeZero ? Number(timeZero[1]) : null,
    ...missingCells > 0 ? { missingCells } : {},
    importable,
    ...importNote ? { importNote } : {}
  };
}
function splitFlexible3(line) {
  const trimmed = line.trim();
  if (trimmed.includes(",")) return trimmed.split(",").map((cell) => cell.trim());
  if (trimmed.includes("	")) return trimmed.split("	").map((cell) => cell.trim());
  return trimmed.split(/\s+/).map((cell) => cell.trim()).filter(Boolean);
}
function numericValue(cell) {
  if (cell === void 0) return null;
  const normalized = cell.trim().replace(/^\uFEFF/, "").replace(/^["']|["']$/g, "").replace(/\u2212/g, "-");
  if (!normalized) return null;
  const value = Number(normalized);
  return Number.isFinite(value) ? value : null;
}
function isVendorComment(line) {
  return /^\s*(#|\/\/|!)/.test(line);
}
function analyzeRows(lines) {
  const cleanLines = lines.map((line) => line.replace(/^\uFEFF/, "").trim()).filter(Boolean);
  const nonComment = cleanLines.filter((line) => !isVendorComment(line));
  const sampleRows = [];
  let headerIndex = -1;
  let headers = null;
  for (let i = 0; i < Math.min(nonComment.length, 20); i += 1) {
    const cells = splitFlexible3(nonComment[i]);
    const numeric6 = cells.filter((cell) => numericValue(cell) !== null).length;
    const hasLetters = cells.some((cell) => new RegExp("\\p{L}", "u").test(cell));
    if (hasLetters && numeric6 < 2) {
      headerIndex = i;
      headers = cells;
      break;
    }
  }
  let pairs = [];
  let numericLines = 0;
  for (let i = headerIndex + 1; i < nonComment.length; i += 1) {
    const cells = splitFlexible3(nonComment[i]);
    const values = cells.map(numericValue);
    const numericCells = values.filter((value) => value !== null);
    if (numericCells.length < 2) continue;
    numericLines += 1;
    if (sampleRows.length < 3) sampleRows.push(cells.slice(0, 6));
    if (numericCells.length === 2) pairs.push({ x: numericCells[0], y: numericCells[1] });
  }
  if (numericLines === 0 && headerIndex < 0) {
    for (const line of nonComment) {
      const cells = splitFlexible3(line);
      const values = cells.map(numericValue);
      const numericCells = values.filter((value) => value !== null);
      if (numericCells.length < 2) continue;
      numericLines += 1;
      if (sampleRows.length < 3) sampleRows.push(cells.slice(0, 6));
      if (numericCells.length === 2) pairs.push({ x: numericCells[0], y: numericCells[1] });
    }
  }
  const xs = pairs.map((pair) => pair.x), ys = pairs.map((pair) => pair.y);
  const stats = pairs.length ? {
    pointCount: pairs.length,
    x: { first: xs[0], last: xs[xs.length - 1], min: Math.min(...xs), max: Math.max(...xs), descending: xs[0] > xs[xs.length - 1] },
    y: { min: Math.min(...ys), max: Math.max(...ys) }
  } : { pointCount: null, x: null, y: null };
  const xIncreasing = pairs.length > 1 && pairs.every((pair, index) => index === 0 || pair.x > pairs[index - 1].x);
  return { headers, sampleRows, ...stats, numericLineCount: numericLines, xIncreasing };
}
function buildCandidates(context) {
  const xText = context.xLabel.toLowerCase();
  const yText = context.yLabel.toLowerCase();
  const allText = `${xText} ${yText}`;
  const candidates = [];
  const add = (module, score, evidence) => {
    if (score <= 0) return;
    const unique = [...new Set(evidence)];
    const capability = capabilityFor(module);
    candidates.push({
      module,
      label: capability.label,
      score,
      evidence: unique,
      confidence: "low",
      availableInSkill: capability.availableInSkill,
      availableInWorkbench: capability.availableInWorkbench,
      availableInPreview: capability.availableInPreview
    });
  };
  {
    let score = 0;
    const evidence = [];
    if (/wavelength|波长|\bnm\b/.test(xText)) {
      score += 25;
      evidence.push(`\u6A2A\u5750\u6807\u8868\u5934\u542B\u6CE2\u957F\u7EBF\u7D22\uFF08${context.xLabel}\uFF09`);
    }
    if (/absorbance|absorb|transmittance|透过率|吸光度|%t\b/.test(yText)) {
      score += 30;
      evidence.push(`\u7EB5\u5750\u6807\u8868\u5934\u542B\u5438\u5149\u5EA6/\u900F\u8FC7\u7387\u7EBF\u7D22\uFF08${context.yLabel}\uFF09`);
    }
    if (/wavelength|波长|\bnm\b/.test(xText) && /absorbance|absorb|transmittance|透过率|吸光度|%t\b/.test(yText)) score += 20;
    if (score > 0 && context.x && context.x.min >= 180 && context.x.max <= 1200) {
      score += 15;
      evidence.push(`\u6A2A\u5750\u6807\u6570\u503C\u8303\u56F4 ${context.x.min}\u2013${context.x.max} \u843D\u5728\u5E38\u89C1\u7D2B\u5916-\u53EF\u89C1\u6CE2\u957F\u8303\u56F4`);
    }
    if (/raman|拉曼|shift|cm\s*[-^]?\s*1|cm⁻¹|波数/.test(xText)) {
      score -= 30;
    }
    add("uvvis", score, evidence);
  }
  {
    let score = 0;
    const evidence = [];
    if (context.vendorRaman) {
      score += 65;
      evidence.push(`\u6587\u4EF6\u683C\u5F0F\u4E3A\u62C9\u66FC\u5382\u5546\u5BFC\u51FA${context.format ? `\uFF08${context.format}\uFF09` : ""}`);
    }
    if (/raman|拉曼|shift|rel\.?\s*1\/cm|cm\s*[-^]?\s*1|cm⁻¹|波数/.test(xText)) {
      score += 30;
      evidence.push(`\u6A2A\u5750\u6807\u8868\u5934\u542B\u62C9\u66FC\u4F4D\u79FB/\u6CE2\u6570\u7EBF\u7D22\uFF08${context.xLabel}\uFF09`);
    }
    if (/intensity|counts?|a\.?u\.?|强度|信号|signal/.test(yText)) {
      score += 25;
      evidence.push(`\u7EB5\u5750\u6807\u8868\u5934\u4E3A\u5F3A\u5EA6/\u8BA1\u6570\uFF08${context.yLabel}\uFF09`);
    }
    if (!context.vendorRaman && score > 0 && context.x && context.x.min >= -200 && context.x.max <= 4500 && !/wavelength|波长|\bnm\b|ppm|2theta|2θ|衍射/.test(xText)) {
      score += 15;
      evidence.push(`\u6A2A\u5750\u6807\u6570\u503C\u8303\u56F4 ${context.x.min}\u2013${context.x.max} \u4E0E\u5E38\u89C1\u62C9\u66FC\u4F4D\u79FB\u8303\u56F4\u76F8\u7B26`);
    }
    if (/wavelength|波长|\bnm\b/.test(xText) && /absorbance|absorb|transmittance|透过率/.test(yText)) score -= 40;
    if (/(?:^|[\s,(])(?:time|delay|decay|tcspc)(?:[\s_\-]*\(?(?:ps|ns|us|ms|s)\)?)?(?=[\s,)]|$)/i.test(xText) || /时间|衰减|延迟/.test(xText)) score -= 40;
    add("raman", score, evidence);
  }
  {
    let score = 0;
    const evidence = [];
    const cmHeader = /wavenumber|波数|cm\s*[-^]?\s*1|cm⁻¹/.test(xText);
    const ftirSignal = /transmittance|透过率|%t\b|absorbance|absorb/.test(yText);
    if (cmHeader && ftirSignal) {
      score += 30;
      evidence.push(`\u6A2A\u5750\u6807\u542B\u6CE2\u6570\u3001\u7EB5\u5750\u6807\u542B\u900F\u8FC7\u7387/\u5438\u5149\u5EA6\uFF08${context.xLabel} / ${context.yLabel}\uFF09`);
    }
    if (cmHeader && context.x && (context.x.descending || context.x.max >= 1500)) {
      score += 30;
      evidence.push(context.x.descending ? "\u6A2A\u5750\u6807\u6309\u9AD8\u6CE2\u6570\u5230\u4F4E\u6CE2\u6570\u6392\u5217\uFF0C\u7B26\u5408 FTIR \u5BFC\u51FA\u4E60\u60EF" : `\u6A2A\u5750\u6807\u4E0A\u9650 ${context.x.max} cm\u207B\xB9 \u843D\u5728\u5E38\u89C1\u7EA2\u5916\u6CE2\u6570\u533A\u95F4`);
    }
    add("ftir", score, evidence);
  }
  {
    let score = 0;
    const evidence = [];
    if (/2\s*theta|2θ|two.?theta|衍射角|衍射/.test(allText)) {
      score += 55;
      evidence.push(`\u8868\u5934\u542B 2\u03B8/\u884D\u5C04\u89D2\u7EBF\u7D22\uFF08${context.xLabel || context.yLabel}\uFF09`);
    }
    if (context.x && context.x.min >= 0 && context.x.max <= 100 && score > 0) {
      score += 15;
      evidence.push(`\u6A2A\u5750\u6807\u6570\u503C\u8303\u56F4 ${context.x.min}\u2013${context.x.max} \u4E0E\u5E38\u89C1\u884D\u5C04\u89D2\u8303\u56F4\u76F8\u7B26`);
    }
    add("xrd", score, evidence);
  }
  {
    let score = 0;
    const evidence = [];
    if (/\bppm\b|chemical shift|化学位移|f1\s*\[ppm\]/.test(allText)) {
      score += 60;
      evidence.push(`\u8868\u5934\u542B ppm/\u5316\u5B66\u4F4D\u79FB\u7EBF\u7D22\uFF08${context.xLabel || context.yLabel}\uFF09`);
    }
    add("nmr", score, evidence);
  }
  {
    let score = 0;
    const evidence = [];
    if (/wavelength|波长|\bnm\b/.test(xText) && /intensity|counts?|photoluminescence|荧光|\bpl\b/.test(yText) && !/absorbance|absorb|transmittance|透过率/.test(yText)) {
      score += 45;
      evidence.push(`\u6A2A\u5750\u6807\u4E3A\u6CE2\u957F\uFF08${context.xLabel}\uFF09\uFF0C\u7EB5\u5750\u6807\u4E3A\u53D1\u5149/\u5F3A\u5EA6\uFF08${context.yLabel}\uFF09\uFF0C\u672A\u89C1\u5438\u5149\u5EA6\u6216\u900F\u8FC7\u7387\u8868\u5934`);
    }
    add("pl", score, evidence);
  }
  if (!context.headers && context.x && context.y && context.pointCount !== null && context.pointCount >= 50 && context.x.min >= 150 && context.x.max <= 2e3 && context.x.max - context.x.min >= 50) {
    const round2 = (value) => String(Math.round(value * 100) / 100);
    const range = `${round2(context.x.min)}\u2013${round2(context.x.max)}`;
    const nonNegative = context.y.min >= 0;
    const countsLike = nonNegative && context.y.max >= 100;
    add("uvvis", countsLike ? 20 : 30, [
      `\u65E0\u8868\u5934\u4E24\u5217\u6570\u503C\uFF0C\u6A2A\u5750\u6807 ${range} \u843D\u5728\u5E38\u89C1\u7D2B\u5916-\u53EF\u89C1/\u8FD1\u7EA2\u5916\u6CE2\u957F\u8303\u56F4\uFF08\u4EC5\u4F9D\u636E\u6570\u503C\u8303\u56F4\u63A8\u65AD\uFF0C\u6CE2\u957F\u5355\u4F4D\u672A\u6CE8\u660E\uFF09`,
      ...countsLike ? [] : ["\u7EB5\u5750\u6807\u91CF\u7EA7\u8F83\u5C0F\uFF0C\u7B26\u5408\u5438\u5149\u5EA6/\u900F\u8FC7\u7387\u91CF\u7EA7"]
    ]);
    if (nonNegative) {
      add("pl", countsLike ? 40 : 26, [
        `\u65E0\u8868\u5934\u4E24\u5217\u6570\u503C\uFF0C\u6A2A\u5750\u6807 ${range} \u843D\u5728\u5E38\u89C1\u8367\u5149\u53D1\u5C04\u6CE2\u6BB5\uFF08\u4EC5\u4F9D\u636E\u6570\u503C\u8303\u56F4\u63A8\u65AD\uFF0C\u6CE2\u957F\u5355\u4F4D\u672A\u6CE8\u660E\uFF09`,
        ...countsLike ? [`\u7EB5\u5750\u6807\u4E3A ${context.y.min}\u2013${context.y.max} \u7684\u6B63\u8BA1\u6570\u5F3A\u5EA6\uFF0C\u66F4\u50CF\u8367\u5149\u8BA1\u6570\u800C\u4E0D\u662F 0\u20132 \u7684\u5438\u5149\u5EA6`] : []
      ]);
    }
  }
  {
    let score = 0;
    const evidence = [];
    const timeAxis = /(?:^|[\s,(])(?:time|delay|decay|tcspc|lifetime)(?:[\s_\-]*\(?(?:ps|ns|us|ms|s)\)?)?(?=[\s,)]|$)/i.test(xText) || /(?:时间|衰减|延迟)(?:\s*\(?\s*(?:ps|ns|us|ms|s)\s*\)?)?/.test(xText);
    const countsAxis = /counts?|cps|intensity|强度|信号|signal|photons?/i.test(yText);
    if (timeAxis && countsAxis) {
      score += 50;
      evidence.push(`\u6A2A\u5750\u6807\u4E3A\u65F6\u95F4/\u8870\u51CF\uFF08${context.xLabel}\uFF09\uFF0C\u7EB5\u5750\u6807\u4E3A\u8BA1\u6570/\u5F3A\u5EA6\uFF08${context.yLabel}\uFF09\uFF0C\u7B26\u5408 TRPL \u8870\u51CF\u66F2\u7EBF\u8868\u5934`);
    }
    const headerlessAscDecay = !context.headers && /\.asc$/i.test(context.fileName) && context.pointCount !== null && context.pointCount >= 100 && context.x !== null && context.y !== null && context.xIncreasing && context.x.min >= 0 && context.x.first <= context.x.max && context.x.first <= 1 && context.x.max <= 1e5 && context.y.min >= 0 && context.y.max > context.y.min;
    if (headerlessAscDecay) {
      score += 50;
      evidence.push(
        ".asc \u6269\u5C55\u540D\u4EC5\u4F5C\u7EBF\u7D22",
        "\u65E0\u8868\u5934\u4E24\u5217\u6570\u503C\uFF0C\u6A2A\u5750\u6807\u4ECE 0 \u5F00\u59CB\u4E14\u5355\u8C03\uFF08\u65F6\u95F4/\u5EF6\u8FDF\u8F74\u7279\u5F81\uFF09",
        "\u7EB5\u8F74\u4E3A\u975E\u8D1F\u8BA1\u6570/\u5F3A\u5EA6",
        `\u5171 ${context.pointCount} \u70B9`
      );
    }
    add("trpl", score, evidence);
  }
  candidates.sort((left, right) => right.score - left.score);
  const top = candidates[0];
  const second = candidates[1];
  for (const candidate of candidates) {
    if (candidate.score >= 65 && (!second || candidate !== top || top.score - second.score >= 15)) candidate.confidence = "high";
    else if (candidate.score >= 35) candidate.confidence = "medium";
    else candidate.confidence = "low";
  }
  return candidates;
}
function makeInspectionContext(fileName, bytes, content) {
  const lines = content.replace(/^\uFEFF/, "").split(/\r?\n/);
  const ocean = lines.some((line) => />>+\s*begin\s+spectral\s+data\s*<<+/i.test(line));
  const labspec = lines.slice(0, 100).some((line) => /^#\s*(?:Acq|Laser|LabSpec|Spectro|Grating|Exposure|Xaxis|Xunit|Axis|Instrument)[^=]*=/i.test(line));
  const format = ocean ? "Ocean Insight OceanView TXT" : labspec ? "HORIBA LabSpec TXT" : null;
  const stats = analyzeRows(lines);
  const xHeader = stats.headers?.[0] ?? "";
  const yHeader = stats.headers?.[1] ?? "";
  const xLabel = labspec || ocean || stats.headers ? xHeader : "";
  const yLabel = labspec || ocean || stats.headers ? yHeader : "";
  return { fileName, bytes, format, ...stats, headers: stats.headers, xLabel, yLabel };
}
function detectNumericGrid(lines) {
  const rows2 = lines.map((line) => line.replace(/^\uFEFF/, "").trim()).filter((line) => line && !isVendorComment(line)).map((line) => splitFlexible3(line).map(numericValue));
  const numericRows = rows2.filter((cells) => cells.length >= 3 && cells.every((value) => value !== null));
  if (numericRows.length < 3) return null;
  const columns = numericRows[0].length;
  if (numericRows.some((cells) => cells.length !== columns)) return null;
  if (numericRows.length < rows2.length * 0.8) return null;
  let min = Infinity;
  let max = -Infinity;
  let finiteCells = 0;
  for (const cells of numericRows) {
    for (const value of cells) {
      finiteCells += 1;
      if (value < min) min = value;
      if (value > max) max = value;
    }
  }
  return {
    rows: numericRows.length,
    columns,
    finiteCells,
    min,
    max,
    // A text header row would have been excluded above; report whether every line was numeric.
    headerless: numericRows.length === rows2.length
  };
}
function ambiguousMatrixInspection(grid2, fileName, byteLength, options = { suffixAllowsMatrix: true }) {
  const evidence = [
    `\u68C0\u6D4B\u5230 ${grid2.rows} \u884C \xD7 ${grid2.columns} \u5217\u7EAF\u6570\u503C\u77E9\u9635\uFF08\u503C\u57DF ${grid2.min}\u2013${grid2.max}\uFF0C${grid2.headerless ? "\u65E0\u8868\u5934" : "\u5DF2\u5FFD\u7565\u975E\u6570\u503C\u884C"}\uFF09`,
    "AFM\u3001TEM \u4E0E SEM \u5747\u53EF\u8BFB\u53D6 CSV/TSV/TXT \u6570\u503C\u77E9\u9635\uFF0C\u5F53\u524D\u5185\u5BB9\u4E0D\u542B\u552F\u4E00\u533A\u5206\u5B9E\u9A8C\u7C7B\u578B\u7684\u7269\u7406\u6807\u5B9A/\u8F74\u5355\u4F4D\u7EBF\u7D22"
  ];
  if (!options.suffixAllowsMatrix) evidence.push("\u5F53\u524D\u6587\u4EF6\u540E\u7F00\u4E0D\u5728 AFM/TEM/SEM \u6587\u672C\u77E9\u9635\u8BFB\u53D6\u5668\u5141\u8BB8\u7684\u540E\u7F00\u5185\uFF08\u9700 .csv/.tsv/.txt\uFF0CAFM \u53E6\u542B .spm\uFF09");
  const candidates = [
    capabilityCandidate("afm", 45, "medium", [...evidence, "AFM \u6587\u672C\u77E9\u9635\u652F\u6301 .csv/.tsv/.txt/.spm\uFF1B\u9700\u786E\u8BA4\u89D2\u8272\uFF08sample/background\uFF09\u4E0E\u9AD8\u5EA6\u8F74\u542B\u4E49"], { importable: void 0 }),
    capabilityCandidate("tem", 45, "medium", [...evidence, "TEM \u6587\u672C\u77E9\u9635\u8BFB\u53D6\u5668\u8981\u6C42 .csv/.tsv/.txt\uFF1B\u65E0\u7269\u7406\u6807\u5B9A\u5143\u6570\u636E\u65F6\u5BFC\u5165\u540E\u4FDD\u6301\u672A\u6807\u5B9A"], { importable: void 0 }),
    capabilityCandidate("sem", 45, "medium", [...evidence, "SEM \u6587\u672C\u77E9\u9635\u8BFB\u53D6\u5668\u8981\u6C42 .csv/.tsv/.txt\uFF1B\u50CF\u7D20\u5355\u4F4D\u672A\u6807\u5B9A\u65F6\u4E0D\u4F1A\u81EA\u52A8\u6807\u5B9A"], { importable: void 0 })
  ];
  return {
    candidates,
    recommended: null,
    note: "\u7EAF\u6570\u503C\u4E8C\u7EF4\u77E9\u9635\u5728 AFM\u3001TEM\u3001SEM \u4E4B\u95F4\u5B58\u5728\u672C\u8D28\u6B67\u4E49\uFF1B\u4EC5\u51ED\u77E9\u9635\u5185\u5BB9\u4E0D\u80FD\u552F\u4E00\u5224\u65AD\u5B9E\u9A8C\u7C7B\u578B\u3002\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u5B9E\u9A8C\u6A21\u5757\u5219\u6309\u7528\u6237\u6240\u8FF0\uFF0C\u5426\u5219\u8BF7\u7528\u6237\u786E\u8BA4\u6A21\u5757\uFF08\u5E76\u8BF4\u660E\u6765\u6E90/\u6807\u5B9A\uFF09\uFF1B\u672C\u5DE5\u5177\u4E0D\u4F1A\u81EA\u52A8\u9009\u62E9\u6216\u5207\u6362\u6A21\u5757\u3002"
  };
}
function afmNativeInspection(afm, fileName, byteLength) {
  const format = afm.valid ? `${afm.format} \u539F\u751F\uFF08${afm.format === "Shimadzu SPM-9700" ? `SPM File Format Version ${afm.version ?? "4.30"}` : "Bruker Icon"}\uFF09` : `${afm.format} \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09`;
  const evidence = [...afm.evidence, ...afm.error ? [afm.error] : []];
  const candidate = capabilityCandidate("afm", afm.valid ? 92 : 30, afm.valid ? "high" : "low", evidence, { importable: afm.valid });
  return {
    fileName,
    bytes: byteLength,
    format,
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    candidates: [candidate],
    recommended: "afm",
    requiresConfirmation: true,
    importable: afm.valid,
    note: afm.valid ? "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u539F\u751F\u6587\u4EF6\u5934\u4E0E\u5E03\u5C40\u6821\u9A8C\u8BC6\u522B\u7684 AFM \u6587\u4EF6\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002\u6837\u54C1/\u80CC\u666F\u89D2\u8272\u7531\u7528\u6237\u663E\u5F0F\u6807\u6CE8\uFF0C\u4E0D\u4ECE\u6587\u4EF6\u540D\u6216\u987A\u5E8F\u63A8\u65AD\u3002" : `\u68C0\u6D4B\u5230 ${afm.format} \u6587\u4EF6\u5934\u7EBF\u7D22\uFF0C\u4F46\u672A\u901A\u8FC7\u9A8C\u8BC1\uFF08${afm.error ?? "\u7ED3\u6784\u4E0D\u7B26"}\uFF09\uFF1B\u4EC5\u4F5C\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002`
  };
}
function ufsInspectionFromBytes(bytes, fileName, byteLength) {
  const header = inspectUfsBytes(bytes);
  const inspection = header.valid ? inspectUfsImportability(bytes, header) : header;
  const valid2 = inspection.valid;
  const importable = Boolean(inspection.importable);
  const evidence = [...inspection.evidence];
  if (inspection.error) evidence.push(inspection.error);
  if (inspection.importNote) evidence.push(inspection.importNote);
  const lower = fileName.toLowerCase();
  const misnamed = valid2 && !lower.endsWith(".ufs");
  if (valid2) {
    evidence.push(
      misnamed ? "\u5185\u5BB9\u4E3A\u6709\u6548\u7684 Surface Xplorer Version2 UFS\uFF1B\u6587\u4EF6\u540D\u540E\u7F00\u4E0D\u662F .ufs\uFF0C\u4F46 CLI \u6309\u5185\u5BB9\u8BC6\u522B\u5E76\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u91CD\u547D\u540D" : "\u6269\u5C55\u540D\u4E3A .ufs\uFF0C\u4E0E\u5185\u5BB9\u4E00\u81F4"
    );
  }
  const candidate = capabilityCandidate("tas", valid2 ? importable ? 94 : 55 : 32, valid2 ? importable ? "high" : "low" : "low", evidence, {
    importable: valid2 ? importable : false
  });
  const note = valid2 ? importable ? misnamed ? "\u5185\u5BB9\u4E3A\u6709\u6548 Surface Xplorer Version2 UFS\uFF08TAS \u539F\u751F\uFF0CdA/DA\u3001Wavelength nm\uFF09\uFF0C\u6587\u4EF6\u540D\u540E\u7F00\u4E0D\u662F .ufs\uFF1BCLI \u6309\u5185\u5BB9\u8BC6\u522B\u5E76\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u91CD\u547D\u540D\u3002\u79BB\u7EBF TAS \u9884\u89C8\u53EF\u76F4\u63A5\u89E3\u6790\u8BE5\u4E8C\u8FDB\u5236 UFS\uFF0C\u65E0\u9700\u5148\u5BFC\u51FA\u6587\u672C\u77E9\u9635\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002" : "\u6839\u636E UFS \u539F\u751F\u7ED3\u6784\u4E0E\u53EA\u8BFB\u6E05\u6D17\u9884\u68C0\u8BC6\u522B\u7684 TAS \u5019\u9009\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\uFF1B\u79BB\u7EBF TAS \u9884\u89C8\u53EF\u76F4\u63A5\u89E3\u6790 Surface Xplorer Version2 UFS\uFF08dA/DA\u3001Wavelength nm\uFF09\uFF0C\u65E0\u9700\u5148\u5BFC\u51FA\u6587\u672C\u77E9\u9635\u3002" : `UFS \u5934\u90E8\u7ED3\u6784\u6709\u6548\u4F46\u672A\u901A\u8FC7\u4E3B\u7AD9\u6E05\u6D17/\u5BFC\u5165\u9884\u68C0\uFF1A${inspection.importNote ?? "\u4E0D\u53EF\u5BFC\u5165"}\uFF1B\u4E0D\u80FD\u4F5C\u4E3A\u53EF\u5BFC\u5165\u6587\u4EF6\u5904\u7406\u3002` : `\u68C0\u6D4B\u5230 UFS \u5934\u90E8\u7EBF\u7D22\u4F46\u672A\u901A\u8FC7\u7ED3\u6784\u6821\u9A8C\uFF08${inspection.error ?? "\u7ED3\u6784\u4E0D\u7B26"}\uFF09\uFF1B\u4EC5\u4F5C\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002\u5DE5\u4F5C\u53F0 TAS \u8981\u6C42 .ufs \u6269\u5C55\u540D\u5E76\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C Version2\u3001\u6CE2\u957F/\u65F6\u95F4\u5355\u4F4D\u4E0E\u77E9\u9635\u3002`;
  return {
    fileName,
    bytes: byteLength,
    format: valid2 ? "Surface Xplorer Version2 UFS\uFF08TAS \u539F\u751F\uFF09" : "Surface Xplorer UFS \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09",
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    ...valid2 && inspection.wavelengths && inspection.times ? {
      matrix: {
        wavelengths: inspection.wavelengths,
        times: inspection.times,
        wavelengthRange: inspection.wavelengthRangeNm ?? [0, 0],
        timeRange: inspection.timeRangePs ?? [0, 0],
        timeZeroPs: null,
        ...inspection.missingCells !== void 0 ? { missingCells: inspection.missingCells } : {},
        importable,
        ...inspection.importNote ? { importNote: inspection.importNote } : {}
      }
    } : {},
    ufs: { ...inspection, evidence: void 0 },
    candidates: [candidate],
    recommended: "tas",
    requiresConfirmation: true,
    importable: valid2 ? importable : false,
    note
  };
}
function imageInspectionFromBytes(image, fileName, byteLength) {
  const format = `${image.format} \u56FE\u50CF${image.width && image.height ? `\uFF08${image.width}\xD7${image.height}\uFF09` : ""}`;
  const evidence = [...image.evidence, ...image.error ? [image.error] : []];
  if (!image.valid) {
    if (image.format === "PNG" || image.format === "TIFF" || image.format === "JPEG") {
      const candidates2 = [
        capabilityCandidate("tem", 30, "low", evidence, { importable: false }),
        capabilityCandidate("sem", 30, "low", evidence, { importable: false })
      ];
      return {
        fileName,
        bytes: byteLength,
        format: `${image.format} \u56FE\u50CF\u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09`,
        headers: null,
        sampleRows: [],
        pointCount: null,
        x: null,
        y: null,
        image: { ...image, evidence: void 0 },
        candidates: candidates2,
        recommended: null,
        requiresConfirmation: true,
        importable: false,
        note: `\u68C0\u6D4B\u5230 ${image.format} \u56FE\u50CF\u7B7E\u540D\u4F46\u672A\u901A\u8FC7\u6709\u754C\u7ED3\u6784\u6821\u9A8C\uFF08${image.error ?? "\u7ED3\u6784\u4E0D\u7B26"}\uFF09\uFF1BTEM/SEM \u4E3B\u7AD9\u89E3\u6790\u5668\u4E5F\u4F1A\u62D2\u7EDD\uFF0C\u4E0D\u53EF\u5BFC\u5165\u3002`
      };
    }
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      image: { ...image, evidence: void 0 },
      candidates: [],
      recommended: null,
      requiresConfirmation: true,
      importable: false,
      note: `${image.error ?? "\u4E0D\u652F\u6301\u8BE5\u56FE\u50CF\u683C\u5F0F"} \u7535\u5B50\u663E\u5FAE\u8BFB\u53D6\u5668\u652F\u6301\u9650\u5B9A TIFF\u30018-bit PNG\u3001JPEG \u548C\u7EAF\u6570\u503C\u77E9\u9635\uFF1B\u5176\u4ED6\u4F4D\u56FE\u53EF\u5148\u672C\u5730\u65E0\u635F/\u6805\u683C\u8F6C\u4E3A 8-bit PNG \u6216 TIFF \u4E34\u65F6\u526F\u672C\uFF0C\u518D\u6309 TEM/SEM \u5904\u7406\u3002`
    };
  }
  const baseEvidence = [...evidence, "PNG/TIFF/JPEG \u56FE\u50CF\u540C\u65F6\u53EF\u7531 TEM \u4E0E SEM \u5171\u4EAB\u7535\u5B50\u663E\u5FAE\u8BFB\u53D6\u5668\u8BFB\u53D6\uFF1B\u4EC5\u51ED\u56FE\u50CF\u5185\u5BB9\u65E0\u6CD5\u533A\u5206\u6A21\u5757"];
  const candidates = [
    capabilityCandidate("tem", 60, "medium", baseEvidence, { importable: true }),
    capabilityCandidate("sem", 60, "medium", baseEvidence, { importable: true })
  ];
  return {
    fileName,
    bytes: byteLength,
    format,
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    image: { ...image, evidence: void 0 },
    candidates,
    recommended: null,
    requiresConfirmation: true,
    importable: true,
    note: "\u56FE\u50CF\u683C\u5F0F\u7EBF\u7D22\u6307\u5411 TEM \u6216 SEM\uFF08\u5171\u4EAB\u7535\u5B50\u663E\u5FAE\u56FE\u50CF\u8BFB\u53D6\u5668\uFF09\uFF0C\u65E0\u6CD5\u4EC5\u51ED\u5185\u5BB9\u552F\u4E00\u786E\u5B9A\uFF1B\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u6A21\u5757\u5219\u6309\u7528\u6237\u6240\u8FF0\uFF0C\u5426\u5219\u8BF7\u7528\u6237\u786E\u8BA4\u6A21\u5757\u3002\u7269\u7406\u50CF\u7D20\u6807\u5B9A\u4E0D\u968F\u666E\u901A\u56FE\u50CF\u63A8\u65AD\uFF0C\u5BFC\u5165\u540E\u4FDD\u6301\u672A\u6807\u5B9A\uFF0C\u7531\u7528\u6237\u624B\u52A8\u6807\u5B9A\u3002"
  };
}
function containerInspection(fileName, byteLength, format, note) {
  return {
    fileName,
    bytes: byteLength,
    format,
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    candidates: [],
    recommended: null,
    requiresConfirmation: true,
    note
  };
}
function otherRasterFormat(bytes) {
  const head6 = new TextDecoder("latin1").decode(bytes.subarray(0, Math.min(6, bytes.byteLength)));
  if (head6 === "GIF87a" || head6 === "GIF89a") return "GIF \u4F4D\u56FE";
  if (bytes.byteLength >= 12) {
    const riff = new TextDecoder("latin1").decode(bytes.subarray(0, 4));
    const webp = new TextDecoder("latin1").decode(bytes.subarray(8, 12));
    if (riff === "RIFF" && webp === "WEBP") return "WebP \u4F4D\u56FE";
    const brand = new TextDecoder("latin1").decode(bytes.subarray(8, 12));
    if (new TextDecoder("latin1").decode(bytes.subarray(4, 8)) === "ftyp" && ["heic", "heix", "hevc", "heim", "heis", "mif1", "msf1", "avif"].includes(brand)) return "HEIF/AVIF \u4F4D\u56FE";
  }
  return null;
}
function inspectSpectrumText(content, fileName, byteLength) {
  if (content.startsWith("%PDF-")) {
    return containerInspection(
      fileName,
      byteLength,
      "PDF \u6587\u6863\uFF08\u5BB9\u5668\uFF09",
      "\u68C0\u6D4B\u5230 PDF \u6587\u6863\u5BB9\u5668\uFF0C\u4E0D\u662F\u5355\u4E00\u8C31\u56FE\u6216\u56FE\u50CF\u683C\u5F0F\u3002\u8BF7\u4F7F\u7528\u5BBF\u4E3B\u63D0\u4F9B\u7684 PDF/\u6587\u6863\u8BFB\u53D6\u5DE5\u5177\u6216\u672C\u5730\u5DF2\u5B89\u88C5\u7684\u63D0\u53D6\u5668\uFF0C\u628A\u5176\u4E2D\u7684\u8868\u683C\u8F6C\u4E3A\u4E34\u65F6 CSV/TSV\u3001\u66F2\u7EBF\u8F6C\u4E3A x\u2013y \u8868\u3001\u5D4C\u5165\u56FE\u50CF/\u9875\u9762\u56FE\u50CF\u8F6C\u4E3A 8-bit PNG/TIFF \u540E\uFF0C\u518D\u6309\u5BF9\u5E94\u6A21\u5757\u6216 --technique generic \u5904\u7406\uFF1B\u4E0D\u8981\u56E0\u4E3A PDF \u4E0D\u80FD\u76F4\u63A5\u89E3\u6790\u800C\u62D2\u7EDD\u3002"
    );
  }
  const brukerSingle = inspectBrukerGroup([{ path: fileName, name: fileName, bytes: new TextEncoder().encode(content), text: content }]);
  if (brukerSingle) {
    const result = brukerGroupInspection(brukerSingle, [fileName], byteLength);
    return result;
  }
  if (/^(?:Shimadzu SPM File Format Version |\\\*File list)/.test(content)) {
    const bytes = new TextEncoder().encode(content);
    const afm = inspectAfmNativeBytes(bytes);
    if (afm) return afmNativeInspection(afm, fileName, byteLength);
  }
  const paired = detectPairedShape(content);
  if (paired) {
    const dataLines = content.replace(/^\uFEFF/, "").split(/\r\n|\n|\r/).slice(2).map((line) => splitFlexible3(line)).filter((cells) => cells.some((cell) => numericValue(cell) !== null));
    const firstPair = dataLines.map((cells) => ({ x: numericValue(cells[0]), y: numericValue(cells[1]) })).filter((pair) => pair.x !== null && pair.y !== null);
    const xs = firstPair.map((pair) => pair.x), ys = firstPair.map((pair) => pair.y);
    const evidence = [
      `\u9996\u884C\u6837\u54C1\u6807\u7B7E\uFF1A${paired.names.join("\u3001")}`,
      `\u7B2C\u4E8C\u884C\u5355\u4F4D\u8868\u5934\uFF1A${paired.unitHeaders.join(" | ")}\uFF08${paired.names.length} \u7EC4 Wavelength (nm) / Abs \u914D\u5BF9\u5217\uFF09`,
      `\u6570\u636E\u884C ${dataLines.length}\uFF0C\u6BCF\u7EC4 ${firstPair.length} \u70B9\uFF1B\u5C5E\u4E8E\u4E3B\u7AD9\u5B9E\u6D4B\u793A\u4F8B\u4F7F\u7528\u7684\u914D\u5BF9\u591A\u4FE1\u53F7\u53CC\u8868\u5934\u6587\u672C\u683C\u5F0F`
    ];
    const candidate = capabilityCandidate("uvvis", 92, "high", evidence, { importable: true });
    const xStats = xs.length ? {
      first: xs[0],
      last: xs[xs.length - 1],
      min: Math.min(...xs),
      max: Math.max(...xs),
      descending: xs[0] > xs[xs.length - 1]
    } : null;
    const yStats = ys.length ? { min: Math.min(...ys), max: Math.max(...ys) } : null;
    return {
      fileName,
      bytes: byteLength,
      format: "UV-Vis \u914D\u5BF9\u591A\u4FE1\u53F7\u6587\u672C\uFF08\u53CC\u8868\u5934\uFF09",
      headers: paired.unitHeaders,
      sampleRows: dataLines.slice(0, 3).map((cells) => cells.slice(0, 6)),
      pointCount: firstPair.length,
      x: xStats,
      y: yStats,
      candidates: [candidate],
      recommended: "uvvis",
      requiresConfirmation: true,
      importable: true,
      note: "\u6839\u636E\u53CC\u884C\u8868\u5934\uFF08\u9996\u884C\u6837\u54C1\u540D + \u7B2C\u4E8C\u884C Wavelength (nm)/Abs \u914D\u5BF9\u5355\u4F4D\u884C\uFF09\u4E0E\u914D\u5BF9\u6570\u636E\u5217\u8BC6\u522B\u7684 UV-Vis \u591A\u4FE1\u53F7\u6587\u672C\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002"
    };
  }
  if (isJcampDxSpectrum(content)) {
    try {
      const jcamp = parseJcampDxFtir(content);
      const xs = jcamp.xAxis, ys = jcamp.yAxis;
      let xMin = Infinity, xMax = -Infinity, yMin = Infinity, yMax = -Infinity;
      for (const value of xs) {
        if (value < xMin) xMin = value;
        if (value > xMax) xMax = value;
      }
      for (const value of ys) {
        if (value < yMin) yMin = value;
        if (value > yMax) yMax = value;
      }
      const dataType = jcamp.headers["DATA TYPE"] ?? "\u672A\u6CE8\u660E";
      const xUnits = jcamp.headers["XUNITS"] ?? "\u672A\u6CE8\u660E";
      const yUnits = jcamp.headers["YUNITS"] ?? "\u672A\u6CE8\u660E";
      const evidence = [
        `JCAMP-DX \u6587\u4EF6\u5934\uFF1A##DATA TYPE=${dataType}\uFF0C##XUNITS=${xUnits}\uFF0C##YUNITS=${yUnits}`,
        `##XYDATA=${jcamp.form} \u89E3\u7801 ${xs.length} \u70B9\uFF0C\u6A2A\u5750\u6807 ${xMin.toFixed(2)}\u2013${xMax.toFixed(2)} ${xUnits}`
      ];
      if (jcamp.signalMode === "unknown") evidence.push("##YUNITS \u672A\u58F0\u660E\u5438\u5149\u5EA6/\u900F\u8FC7\u7387\uFF0C\u4FE1\u53F7\u5355\u4F4D\u5F85\u786E\u8BA4");
      const candidate = capabilityCandidate("ftir", 92, "high", evidence, { importable: true });
      return {
        fileName,
        bytes: byteLength,
        format: "JCAMP-DX \u7EA2\u5916\u5149\u8C31\uFF08FTIR\uFF09",
        headers: null,
        sampleRows: [0, 1, 2].filter((index) => index < xs.length).map((index) => [String(xs[index]), String(ys[index])]),
        pointCount: xs.length,
        x: { first: xs[0], last: xs[xs.length - 1], min: xMin, max: xMax, descending: xs[0] > xs[xs.length - 1] },
        y: { min: yMin, max: yMax },
        candidates: [candidate],
        recommended: "ftir",
        requiresConfirmation: true,
        importable: true,
        note: "\u6839\u636E JCAMP-DX \u6807\u51C6\u6587\u4EF6\u5934\u4E0E ##XYDATA \u6570\u503C\u8868\u8BC6\u522B\u7684 FTIR \u6587\u672C\u5149\u8C31\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002"
      };
    } catch (error) {
      return {
        fileName,
        bytes: byteLength,
        format: "JCAMP-DX \u6587\u672C\uFF08\u89E3\u6790\u5931\u8D25\uFF09",
        headers: null,
        sampleRows: [],
        pointCount: null,
        x: null,
        y: null,
        candidates: [],
        recommended: null,
        requiresConfirmation: true,
        importable: false,
        note: `\u68C0\u6D4B\u5230 JCAMP-DX \u6587\u4EF6\u5934\uFF0C\u4F46\u672A\u80FD\u89E3\u6790\u6570\u503C\u8868\uFF1A${error instanceof Error ? error.message : String(error)}`
      };
    }
  }
  const context = makeInspectionContext(fileName, byteLength, content);
  const tasMatrix = context.format === null ? detectTasMatrix(content.split(/\r?\n/)) : null;
  if (tasMatrix) {
    let importable = tasMatrix.importable;
    let importNote = tasMatrix.importNote;
    if (importable) {
      try {
        parseTASFileContent(content, fileName);
      } catch (error) {
        importable = false;
        importNote = `\u7ED3\u6784\u8FD1\u4F3C TAS\uFF0C\u4F46\u6309\u4E3B\u7AD9\u5BFC\u5165\u6E05\u6D17\u89C4\u5219\u4E0D\u53EF\u7528\uFF1A${error instanceof Error ? error.message : String(error)}`;
      }
    }
    const matrix = {
      ...tasMatrix,
      importable,
      ...importNote ? { importNote } : {}
    };
    const evidence = [
      `\u7B2C\u4E00\u884C\u9996\u503C\u22480\uFF0C\u5176\u4F59 ${matrix.times} \u5217\u4E3A${matrix.timeRange[1] > matrix.timeRange[0] ? "\u9012\u589E" : "\u9012\u51CF"}\u65F6\u95F4\u8F74\uFF08${matrix.timeRange[0]}\u2013${matrix.timeRange[1]}\uFF09`,
      `\u540E\u7EED ${matrix.wavelengths} \u884C\u9996\u5217\u4E3A\u6CE2\u957F\u8F74\uFF08${matrix.wavelengthRange[0].toFixed(2)}\u2013${matrix.wavelengthRange[1].toFixed(2)} nm\uFF09\uFF0C\u6BCF\u884C\u5BF9\u5E94\u4E00\u6761\u65F6\u95F4\u5E8F\u5217`,
      matrix.timeZeroPs !== null ? `\u6587\u4EF6\u5C3E\u90E8\u542B Time Zero: ${matrix.timeZeroPs} \u5143\u6570\u636E` : "\u6587\u4EF6\u5C3E\u90E8\u542B\u91C7\u96C6\u5907\u6CE8\u884C",
      matrix.importable ? `\u7ED3\u6784\u7B26\u5408\u4E3B\u7AD9\u5BFC\u5165\u4E0B\u9650\uFF0C\u4E14\u53EA\u8BFB\u9884\u68C0\u901A\u8FC7\u4E3B\u7AD9\u6E05\u6D17\u89C4\u5219\uFF08${matrix.wavelengths} \u6CE2\u957F\u70B9 \xD7 ${matrix.times} \u65F6\u95F4\u70B9\u5747\u8D85\u8FC7 10\uFF09` : matrix.importNote ?? "\u672A\u8FBE\u5230\u4E3B\u7AD9\u5BFC\u5165\u7ED3\u6784\u4E0B\u9650"
    ];
    const capability = capabilityFor("tas");
    const candidates2 = [{
      module: "tas",
      label: capability.label,
      score: matrix.importable ? 95 : 45,
      confidence: matrix.importable ? "high" : "low",
      evidence,
      availableInSkill: capability.availableInSkill,
      availableInWorkbench: capability.availableInWorkbench,
      availableInPreview: capability.availableInPreview,
      importable: matrix.importable
    }];
    return {
      fileName,
      bytes: byteLength,
      format: "TAS \u4E8C\u7EF4\u77E9\u9635 CSV\uFF08\u6CE2\u957F \xD7 \u65F6\u95F4\uFF09",
      headers: null,
      sampleRows: context.sampleRows,
      pointCount: null,
      x: null,
      y: null,
      matrix,
      candidates: candidates2,
      recommended: "tas",
      requiresConfirmation: true,
      importable: matrix.importable,
      note: matrix.importable ? "\u4EC5\u6839\u636E\u6587\u4EF6\u7ED3\u6784\u3001\u8868\u5934\u8BC1\u636E\u4E0E\u53EA\u8BFB\u6E05\u6D17\u9884\u68C0\u7ED9\u51FA\u7684\u5019\u9009\uFF0C\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u786E\u8BA4\uFF09\u3002" : "\u7ED3\u6784\u8FD1\u4F3C TAS\uFF0C\u4F46\u672A\u901A\u8FC7\u4E3B\u7AD9\u5BFC\u5165/\u6E05\u6D17\u9884\u68C0\uFF0C\u4E0D\u80FD\u4F5C\u4E3A\u53EF\u5BFC\u5165\u6587\u4EF6\u5904\u7406\uFF1B\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u5176\u6240\u8FF0\u5904\u7406\uFF0C\u65E0\u9700\u518D\u95EE\u3002"
    };
  }
  const vendorRaman = context.format !== null;
  const grid2 = detectNumericGrid(content.split(/\r?\n/));
  const candidates = buildCandidates({
    fileName: context.fileName,
    headers: context.headers,
    xLabel: context.xLabel,
    yLabel: context.yLabel,
    x: context.x,
    y: context.y,
    pointCount: context.pointCount,
    xIncreasing: context.xIncreasing,
    format: context.format,
    vendorRaman
  });
  {
    const ramanEvidence = [];
    if (/^##FILETYPE\s*=\s*Raman/im.test(content)) ramanEvidence.push("RRUFF \u5143\u6570\u636E ##FILETYPE=Raman Processed");
    if (/^##RAMAN WAVELENGTH\s*=\s*\d/im.test(content)) ramanEvidence.push("RRUFF \u5143\u6570\u636E ##RAMAN WAVELENGTH\uFF08\u6FC0\u5149\u6CE2\u957F\u7EBF\u7D22\uFF09");
    if (/^#\s*Instrument\s*=\s*.*LabRAM/im.test(content)) ramanEvidence.push("LabSpec/HORIBA Instrument \u5143\u6570\u636E");
    const spectrumAxis = content.match(/^#\s*AxisType\[(\d+)\]\s*=\s*Spectr\s*$/im);
    const spectrumUnit = content.match(/^#\s*AxisUnit\[(\d+)\]\s*=\s*(?:rel\.?\s*)?(?:1\/cm|cm\s*[\^\-]?\s*1|cm\u207b\u00b9)\s*$/im);
    if (spectrumAxis && spectrumUnit && spectrumAxis[1] === spectrumUnit[1]) {
      ramanEvidence.push(`LabSpec \u914D\u5BF9\u8F74\u5143\u6570\u636E #AxisType[${spectrumAxis[1]}]=Spectr / #AxisUnit[${spectrumUnit[1]}]=1/cm`);
    }
    const headerSample = content.slice(0, 16 * 1024);
    if (/^#\s*AxisType\[0\]\s*=\s*Intens\s*$/mi.test(headerSample) && /^#\s*AxisType\[1\]\s*=\s*Spectr\s*$/mi.test(headerSample) && /^#\s*AxisType\[2\]\s*=\s*X\s*$/mi.test(headerSample) && /^#\s*AxisType\[3\]\s*=\s*Y\s*$/mi.test(headerSample)) {
      ramanEvidence.push("LabSpec \u9762\u626B\u8F74\u5143\u6570\u636E #AxisType[0]=Intens / [1]=Spectr / [2]=X / [3]=Y\uFF08\u4E8C\u7EF4\u9762\u626B TXT\uFF09");
    }
    if (ramanEvidence.length) {
      const existing = candidates.find((candidate) => candidate.module === "raman");
      const score = Math.max(existing?.score ?? 0, ramanEvidence.length > 1 ? 70 : 55);
      if (existing) {
        existing.evidence = [.../* @__PURE__ */ new Set([...existing.evidence, ...ramanEvidence])];
        existing.score = score;
        existing.confidence = score >= 65 ? "high" : "medium";
      } else {
        candidates.push(capabilityCandidate("raman", score, score >= 65 ? "high" : "medium", ramanEvidence, { importable: void 0 }));
      }
      candidates.sort((left, right) => right.score - left.score);
    }
  }
  let recommended = candidates[0]?.module ?? null;
  let note = candidates.length === 0 ? "\u73B0\u6709\u8868\u5934\u4E0E\u6570\u503C\u7ED3\u6784\u4E0D\u8DB3\u4EE5\u5224\u65AD\u5B9E\u9A8C\u7C7B\u578B\uFF0C\u8BF7\u5411\u7528\u6237\u786E\u8BA4\u3002" : "\u4EC5\u6839\u636E\u6587\u4EF6\u7ED3\u6784\u4E0E\u8868\u5934\u8BC1\u636E\u7ED9\u51FA\u7684\u5019\u9009\uFF0C\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u786E\u8BA4\uFF09\u3002";
  let topImportable;
  if (!candidates.some((candidate) => candidate.module === "xrd") && /\.rasx$/i.test(fileName) && context.format === null) {
    context.format = "Rigaku RASX \u6269\u5C55\u540D\u7EBF\u7D22\uFF08\u5185\u5BB9\u975E ZIP \u5BB9\u5668\uFF0C\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
    candidates.push(capabilityCandidate("xrd", 25, "low", [
      "\u6269\u5C55\u540D .rasx \u4EC5\u4F5C\u7EBF\u7D22\uFF1BRigaku RASX \u5FC5\u987B\u662F\u542B root.xml/Data0 \u6210\u5458\u7684 ZIP \u5BB9\u5668\uFF0C\u5F53\u524D\u5185\u5BB9\u4E0D\u662F ZIP"
    ], { importable: false }));
    recommended = null;
    topImportable = false;
    note = "\u6587\u4EF6\u4F7F\u7528 .rasx \u540E\u7F00\uFF0C\u4F46\u5185\u5BB9\u4E0D\u662F ZIP/RASX \u5BB9\u5668\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\uFF1B\u540E\u7F00\u5355\u72EC\u4E0D\u6784\u6210\u652F\u6301\u8BC1\u636E\u3002";
  }
  if (candidates.length === 0 && grid2) {
    const ambiguous = ambiguousMatrixInspection(grid2, fileName, byteLength, {
      suffixAllowsMatrix: /\.(?:csv|tsv|txt|spm)$/i.test(fileName)
    });
    candidates.push(...ambiguous.candidates);
    recommended = ambiguous.recommended;
    note = ambiguous.note;
  }
  if (context.pointCount !== null && context.pointCount >= 1 && context.pointCount < 5) {
    note = `${note}\u6709\u6548\u6570\u503C\u70B9\u4EC5 ${context.pointCount} \u4E2A\uFF0C\u5C11\u4E8E\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u6240\u9700\u7684 5 \u4E2A\u70B9\uFF0C\u65E0\u6CD5\u751F\u6210\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u3002`;
  }
  const genericPreview = context.pointCount !== null && context.pointCount >= 5 && context.x && context.y ? {
    technique: "generic",
    label: "\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8",
    points: context.pointCount,
    xRange: [context.x.min, context.x.max],
    yRange: [context.y.min, context.y.max],
    note: "\u6587\u4EF6\u53EF\u6309\u6570\u503C\u4E00\u7EF4\u8C31\uFF08\u4E24\u5217 x\u2013y\uFF09\u76F4\u63A5\u7ED8\u5236\u901A\u7528\u9884\u89C8\uFF0C\u8F93\u51FA\u5E26\u7B26\u53F7\u7684\u5C40\u90E8\u6781\u503C\uFF08peaks \u5C40\u90E8\u6781\u5927\u4E0E troughs \u5C40\u90E8\u6781\u5C0F\uFF09\u3002\u4EC5\u5F53\u786E\u8BA4\u8BE5\u6570\u636E\u4E0D\u5C5E\u4E8E\u4EE5\u4E0A\u5DF2\u652F\u6301\u6A21\u5757\uFF08\u6216\u7528\u6237\u8BF4\u660E\u7684\u7C7B\u578B\u4E0D\u5728\u652F\u6301\u8303\u56F4\uFF09\u65F6\uFF0C\u624D\u4F7F\u7528 --technique generic\uFF1B\u5B83\u4E0D\u5957\u7528\u4EFB\u4F55\u6A21\u5757\u7684\u9ED8\u8BA4\u5904\u7406\u3001\u5CF0\u6807\u89C4\u5219\u4E0E\u7ED3\u8BBA\u6A21\u677F\u3002"
  } : void 0;
  return {
    fileName,
    bytes: byteLength,
    format: context.format,
    headers: context.headers,
    sampleRows: context.sampleRows,
    pointCount: context.pointCount,
    x: context.x,
    y: context.y,
    ...grid2 ? { grid: grid2 } : {},
    ...genericPreview ? { genericPreview } : {},
    ...topImportable !== void 0 ? { importable: topImportable } : {},
    candidates,
    recommended,
    requiresConfirmation: true,
    note
  };
}
var WITEC_MAGIC = /* @__PURE__ */ new Set(["WIT_PRCT", "WIT_DATA", "WIT_PR06", "WIT_DA06"]);
function asciiPrefix(bytes, length) {
  return bytes.length >= length ? new TextDecoder().decode(bytes.subarray(0, length)) : "";
}
function hasBinaryHeaderSignature(bytes) {
  const prefix4 = asciiPrefix(bytes, 4);
  const prefix8 = asciiPrefix(bytes, 8);
  const prefix18 = asciiPrefix(bytes, 18);
  const prefix20 = asciiPrefix(bytes, 20);
  const prefix32 = asciiPrefix(bytes, 32);
  return prefix4 === "WDF1" || prefix8 === "LabSpec6" || WITEC_MAGIC.has(prefix8) || prefix18 === "Spectral Data File" || bytes[0] === 17 && prefix18.slice(1) === "Varian UV-VIS-NIR" || prefix18.startsWith("IIHIDTAG") || prefix20.startsWith("MATLAB 5.0 MAT-file") || prefix32.startsWith("Shimadzu SPM File Format Version ") || prefix4 === "\\*Fi" || hasUfsHeader(bytes) || isPngBytes(bytes) || isTiffBytes(bytes) || isJpegBytes2(bytes) || isBmpBytes(bytes) || bytes.byteLength >= 4 && bytes[0] === 80 && bytes[1] === 75 && (bytes[2] === 3 || bytes[2] === 5) || inspectTrplSdtHeader(bytes)?.signature === true;
}
function capabilityCandidate(module, score, confidence, evidence, overrides = {}) {
  const capability = capabilityFor(module);
  return {
    module,
    label: capability.label,
    score,
    confidence,
    evidence: [...new Set(evidence)],
    availableInSkill: capability.availableInSkill,
    availableInWorkbench: capability.availableInWorkbench,
    availableInPreview: capability.availableInPreview,
    ...overrides
  };
}
function brukerGroupInspection(group, names, totalBytes) {
  const valid2 = group.importable && Boolean(group.details);
  const format = valid2 ? "Bruker TopSpin 1r + procs\uFF08\u672C\u5730\u5DF2\u5904\u7406\u4E00\u7EF4\u8C31\uFF09" : "Bruker TopSpin \u53C2\u6570/\u8C31\u6587\u4EF6\uFF08\u672A\u901A\u8FC7 1r+procs \u7ED3\u6784\u6821\u9A8C\uFF09";
  const files = group.files.map((file) => ({
    fileName: file.fileName,
    bytes: file.bytes,
    format: file.role === "procs" ? "Bruker TopSpin procs\uFF08JCAMP-DX \u53C2\u6570\uFF09" : file.role === "1r" ? "Bruker TopSpin 1r\uFF08\u4E8C\u8FDB\u5236\u8C31\u6570\u636E\uFF09" : file.role === "acqus" ? "Bruker TopSpin acqus\uFF08JCAMP-DX \u91C7\u96C6\u53C2\u6570\uFF09" : file.role === "title" ? "Bruker title\uFF08\u6837\u54C1\u6807\u9898\uFF09" : file.role === "intrng" ? "Bruker intrng\uFF08\u79EF\u5206\u533A\u6BB5\uFF09" : "\u540C\u7EC4\u9644\u52A0\u6587\u4EF6",
    importable: file.importable,
    ...file.error ? { error: file.error } : {}
  }));
  const evidence = [
    ...group.evidence,
    ...group.details ? [
      `1r+procs \u5206\u7EC4\uFF08\u6309\u76EE\u5F55\u4E0E\u5185\u5BB9\u6821\u9A8C\uFF0C\u975E\u4EC5\u51ED\u6587\u4EF6\u540D\uFF09\uFF1A${group.details.sources.join(" + ")}`,
      `\u6838\u7D20 ${group.details.nucleus}\uFF0C${group.details.points} \u70B9\uFF0Cppm \u8F74 ${group.details.ppmRange[0].toFixed(3)}\u2013${group.details.ppmRange[1].toFixed(3)}${group.details.solvent ? `\uFF0C\u6EB6\u5242 ${group.details.solvent}` : ""}`
    ] : []
  ];
  if (!valid2) {
    return {
      fileName: names.join(" + "),
      bytes: totalBytes,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates: [],
      recommended: null,
      requiresConfirmation: true,
      importable: false,
      group,
      files,
      note: group.error ? `\u68C0\u6D4B\u5230 Bruker \u53C2\u6570/\u8C31\u6587\u4EF6\u7EBF\u7D22\uFF0C\u4F46\u672A\u901A\u8FC7 1r+procs \u53EA\u8BFB\u7ED3\u6784\u6821\u9A8C\uFF1A${group.error} \u9700\u8981\u540C\u76EE\u5F55\u6709\u6548 1r \u4E0E procs \u624D\u80FD\u4F5C\u4E3A NMR \u5BFC\u5165\uFF1B\u4E0D\u63A8\u8350\u4E5F\u4E0D\u5904\u7406\u3002` : "Bruker 1r+procs \u672A\u901A\u8FC7\u53EA\u8BFB\u7ED3\u6784\u6821\u9A8C\uFF0C\u4E0D\u63A8\u8350\u4E5F\u4E0D\u5904\u7406\u3002"
    };
  }
  const candidate = capabilityCandidate("nmr", 96, "high", evidence, { importable: true });
  return {
    fileName: names.join(" + "),
    bytes: totalBytes,
    format,
    headers: null,
    sampleRows: [],
    pointCount: group.details?.points ?? null,
    x: null,
    y: null,
    candidates: [candidate],
    recommended: "nmr",
    requiresConfirmation: true,
    importable: true,
    group,
    files,
    note: "\u4EC5\u6839\u636E\u6587\u4EF6\u5185\u5BB9\u3001\u76EE\u5F55\u5206\u7EC4\u4E0E\u53EA\u8BFB\u7ED3\u6784\u6821\u9A8C\u7ED9\u51FA\u7684\u5019\u9009\uFF0C\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u76F4\u63A5\u6309\u7528\u6237\u6240\u8FF0\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u786E\u8BA4\uFF09\uFF1BBruker 1r+procs \u9700\u6309\u540C\u4E00\u7EC4\u4E00\u8D77\u4F20\u5165\u5DE5\u4F5C\u53F0\u6216\u79BB\u7EBF\u5355 HTML \u9884\u89C8\u3002"
  };
}
function inspectGroupInputs(inputs) {
  const totalBytes = inputs.reduce((sum, input) => sum + (input.declaredBytes ?? input.bytes.byteLength), 0);
  const groupHits = inspectBrukerGroupSets(inputs);
  const consumedPaths = new Set(groupHits.flatMap((hit) => hit.memberPaths));
  const remaining = inputs.filter((input) => !consumedPaths.has(input.path));
  if (groupHits.length === 1 && remaining.length === 0) {
    return brukerGroupInspection(groupHits[0].group, inputs.map((input) => input.name), totalBytes);
  }
  const units = [];
  for (const hit of groupHits) {
    const members = inputs.filter((input) => hit.memberPaths.includes(input.path));
    const memberNames = members.length ? members.map((input) => input.name) : hit.group.files.map((file) => file.fileName);
    const memberBytes = members.reduce((sum, input) => sum + (input.declaredBytes ?? input.bytes.byteLength), 0);
    const inspection = brukerGroupInspection(hit.group, memberNames, memberBytes);
    units.push({ inspection, files: inspection.files ?? [] });
  }
  const singles = remaining.map((input) => {
    const single = input.text !== void 0 ? inspectSpectrumText(input.text, input.name, input.declaredBytes ?? input.bytes.byteLength) : inspectBinaryFile(input.bytes, input.name, input.declaredBytes ?? input.bytes.byteLength);
    return { input, single };
  });
  for (const { input, single } of singles) {
    const files2 = {
      fileName: input.name,
      bytes: input.declaredBytes ?? input.bytes.byteLength,
      format: single.format ?? null,
      ...single.importable !== void 0 ? { importable: single.importable } : {},
      ...single.note ? { note: single.note } : {},
      recommended: single.recommended,
      candidateModules: single.candidates.map((candidate) => candidate.module),
      candidates: single.candidates.map((candidate) => ({ module: candidate.module, confidence: candidate.confidence, score: candidate.score })),
      ...single.matrix ? { matrix: true } : {},
      ...single.grid ? { grid: true } : {},
      ...single.image ? { image: true } : {}
    };
    units.push({ inspection: single, files: [files2] });
  }
  const moduleCounts = /* @__PURE__ */ new Map();
  for (const unit of units) {
    for (const module of new Set(unit.inspection.candidates.map((candidate) => candidate.module))) {
      moduleCounts.set(module, (moduleCounts.get(module) ?? 0) + 1);
    }
  }
  const recs = units.map((unit) => unit.inspection.recommended);
  const consensus = recs.length > 0 && recs[0] && recs.every((rec) => rec === recs[0]) ? recs[0] : null;
  const unitLabel = groupHits.length === 0 ? "\u4E2A\u6587\u4EF6" : "\u4E2A\u8F93\u5165\u5355\u5143";
  const candidates = [...moduleCounts.entries()].sort((left, right) => {
    if (left[0] === consensus) return -1;
    if (right[0] === consensus) return 1;
    return right[1] - left[1];
  }).map(([module, count]) => {
    const capability = capabilityFor(module);
    const matchingUnits = units.filter((unit) => unit.inspection.candidates.some((candidate) => candidate.module === module));
    const importable2 = matchingUnits.every((unit) => unit.inspection.importable !== false);
    const hasImportable = matchingUnits.some((unit) => unit.inspection.importable !== void 0);
    const allUnits = count === units.length;
    return {
      module,
      label: capability.label,
      score: consensus === module ? 80 : allUnits ? 45 : 30,
      confidence: consensus === module ? "high" : allUnits ? "medium" : "low",
      evidence: [`${count}/${units.length} ${unitLabel}\u7684\u5185\u5BB9/\u683C\u5F0F\u8BC1\u636E\u652F\u6301 ${module}${consensus === module ? "\uFF08\u5404\u8F93\u5165\u7ED3\u679C\u4E00\u81F4\uFF09" : ""}`],
      availableInSkill: capability.availableInSkill,
      availableInWorkbench: capability.availableInWorkbench,
      availableInPreview: capability.availableInPreview,
      ...hasImportable ? { importable: importable2 } : {}
    };
  });
  const files = units.flatMap((unit) => unit.files);
  const formats = units.map((unit) => unit.inspection.format);
  const format = formats.length > 0 && formats.every((item) => item === formats[0]) ? formats[0] : null;
  const importable = units.every((unit) => unit.inspection.importable !== void 0) ? units.every((unit) => unit.inspection.importable === true) : void 0;
  const notes = [];
  if (consensus) notes.push(`${units.length} ${unitLabel}\u5747\u63A8\u8350 ${consensus}\uFF1B\u9010\u6587\u4EF6\u8BC6\u522B\u7ED3\u679C\u4E0E\u8BC1\u636E\u89C1 files\uFF0C\u53EF\u6309\u8BE5\u7C7B\u578B\u786E\u8BA4\u6216\u5206\u522B\u5904\u7406\u3002`);
  else if (candidates.length) notes.push(`\u8FD9\u4E9B\u8F93\u5165\u7684\u5019\u9009\u7C7B\u578B\u4E0D\u4E00\u81F4\uFF08${candidates.map((candidate) => candidate.module).join(" / ")}\uFF09\uFF1B\u8BF7\u53C2\u8003 files \u4E2D\u9010\u6587\u4EF6\u7684\u8BC6\u522B\u7ED3\u679C\u5E76\u5206\u522B\u786E\u8BA4\u6216\u5904\u7406\u3002`);
  else notes.push("\u8FD9\u4E9B\u6587\u4EF6\u90FD\u672A\u8BC6\u522B\u51FA\u660E\u786E\u5019\u9009\u7C7B\u578B\uFF1B\u8BF7\u53C2\u8003 files \u4E2D\u9010\u6587\u4EF6\u7684\u8BC6\u522B\u7ED3\u679C\u5E76\u5206\u522B\u786E\u8BA4\u3002");
  const hasBrukerClue = singles.some(({ single }) => /^Bruker|^procs$|^acqus$/i.test(single.format ?? "") || single.group?.kind === "bruker-nmr") || groupHits.some((hit) => !hit.group.importable);
  if (hasBrukerClue && consensus !== "nmr") {
    notes.push("\u5176\u4E2D\u5B58\u5728\u672A\u901A\u8FC7\u6821\u9A8C\u7684 Bruker \u53C2\u6570/\u8C31\u6587\u4EF6\u7EBF\u7D22\uFF1B\u9700\u8981\u540C\u76EE\u5F55\u6709\u6548 1r \u4E0E procs \u624D\u80FD\u4F5C\u4E3A NMR \u5BFC\u5165\uFF0C\u5176\u4F59\u6587\u4EF6\u7684\u5019\u9009\u89C1 files\u3002");
  }
  return {
    fileName: inputs.map((input) => input.name).join(" + "),
    bytes: totalBytes,
    format,
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    candidates,
    recommended: consensus,
    requiresConfirmation: true,
    ...importable !== void 0 ? { importable } : {},
    files,
    note: notes.join(" ")
  };
}
function inspectBinaryFile(bytes, fileName, byteLength) {
  if (asciiPrefix(bytes, 5) === "%PDF-") {
    return containerInspection(
      fileName,
      byteLength,
      "PDF \u6587\u6863\uFF08\u5BB9\u5668\uFF09",
      "\u68C0\u6D4B\u5230 PDF \u6587\u6863\u5BB9\u5668\uFF0C\u4E0D\u662F\u5355\u4E00\u8C31\u56FE\u6216\u56FE\u50CF\u683C\u5F0F\u3002\u8BF7\u4F7F\u7528\u5BBF\u4E3B\u63D0\u4F9B\u7684 PDF/\u6587\u6863\u8BFB\u53D6\u5DE5\u5177\u6216\u672C\u5730\u5DF2\u5B89\u88C5\u7684\u63D0\u53D6\u5668\uFF0C\u628A\u5176\u4E2D\u7684\u8868\u683C\u8F6C\u4E3A\u4E34\u65F6 CSV/TSV\u3001\u66F2\u7EBF\u8F6C\u4E3A x\u2013y \u8868\u3001\u5D4C\u5165\u56FE\u50CF/\u9875\u9762\u56FE\u50CF\u8F6C\u4E3A 8-bit PNG/TIFF \u540E\uFF0C\u518D\u6309\u5BF9\u5E94\u6A21\u5757\u6216 --technique generic \u5904\u7406\uFF1B\u4E0D\u8981\u56E0\u4E3A PDF \u4E0D\u80FD\u76F4\u63A5\u89E3\u6790\u800C\u62D2\u7EDD\u3002"
    );
  }
  const otherRaster = otherRasterFormat(bytes);
  if (otherRaster) {
    return containerInspection(
      fileName,
      byteLength,
      `${otherRaster}\uFF08\u9700\u8F6C\u6362\uFF09`,
      `\u68C0\u6D4B\u5230 ${otherRaster}\uFF08\u4F4D\u56FE\u5BB9\u5668\uFF09\u3002\u53EF\u5148\u672C\u5730\u8F6C\u6362\u4E3A 8-bit PNG \u6216 TIFF \u4E34\u65F6\u526F\u672C\uFF0C\u518D\u6309 TEM/SEM \u5904\u7406\uFF08\u82E5\u4E3A AFM \u7EB9\u7406\u56FE\uFF0C\u8BF7\u5148\u53D6\u5F97\u9AD8\u5EA6\u77E9\u9635\u6216\u660E\u786E\u6309\u56FE\u50CF\u5904\u7406\uFF09\uFF1B\u4E0D\u6539\u53D8\u6E90\u6587\u4EF6\uFF0C\u4E0D\u628A\u6B64\u683C\u5F0F\u672C\u8EAB\u5F53\u4F5C\u65E0\u6CD5\u5904\u7406\u7684\u7406\u7531\u3002`
    );
  }
  const prefix4 = asciiPrefix(bytes, 4);
  const prefix8 = asciiPrefix(bytes, 8);
  const prefix18 = asciiPrefix(bytes, 18);
  const prefix20 = asciiPrefix(bytes, 20);
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  let format = null;
  let note;
  let recommended = null;
  let importable;
  const candidates = [];
  const signature = bytes.byteLength >= 18 ? instrumentSignature(buffer) : null;
  if (signature === "dsw") {
    const inspected = inspectDswBytes(bytes, fileName);
    if (inspected?.valid) {
      format = "Cary DSW\uFF08Varian UV-VIS-NIR \u539F\u751F\u5149\u8C31\uFF09";
      candidates.push(capabilityCandidate("uvvis", 96, "high", inspected.evidence, {
        importable: true
      }));
      recommended = "uvvis";
      importable = true;
      note = "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u539F\u751F\u6587\u4EF6\u5934\u4E0E\u5B8C\u6574\u8BB0\u5F55\u7ED3\u6784\u8BC6\u522B\u7684 Cary DSW\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\uFF1B\u7EB5\u8F74\u5355\u4F4D\u7531\u7528\u6237\u786E\u8BA4\u540E\u4F7F\u7528\uFF08\u79BB\u7EBF\u5355 HTML \u9884\u89C8\u9700 --signal-unit\uFF0C\u4E0D\u4F1A\u81EA\u52A8\u731C\u6D4B\uFF09\u3002";
    } else {
      format = "Cary DSW \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
      candidates.push(capabilityCandidate("uvvis", 30, "low", inspected?.evidence ?? ["\u68C0\u6D4B\u5230 Varian UV-VIS-NIR \u7B7E\u540D\uFF0C\u4F46\u7ED3\u6784\u6821\u9A8C\u5931\u8D25"], {
        importable: false
      }));
      recommended = "uvvis";
      importable = false;
      note = `\u68C0\u6D4B\u5230 Cary DSW \u539F\u751F\u7B7E\u540D\uFF0C\u4F46\u672A\u901A\u8FC7\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\uFF08${inspected?.error ?? "\u672A\u77E5\u9519\u8BEF"}\uFF09\uFF1B\u4EC5\u4F5C\u683C\u5F0F\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002`;
    }
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates,
      recommended,
      requiresConfirmation: true,
      importable,
      note
    };
  }
  if (signature === "fds") {
    format = "Hitachi FDS\uFF08PL \u539F\u751F\u683C\u5F0F\uFF09";
    candidates.push(capabilityCandidate("pl", 90, "high", [
      "\u6587\u4EF6\u5934 18 \u5B57\u8282\u539F\u751F\u7B7E\u540D \u201CIIHIDTAG\u201D \u5DF2\u9A8C\u8BC1\uFF0C\u5C5E\u4E8E Hitachi FDS \u539F\u751F\u683C\u5F0F",
      "\u8BE5\u539F\u751F\u683C\u5F0F\u5C5E\u4E8E PL \u6A21\u5757\uFF0C\u4E0D\u5C5E\u4E8E UV-Vis \u6A21\u5757\uFF1BPL \u79BB\u7EBF\u9884\u89C8\u5DF2\u63A5\u5165"
    ], { importable: true }));
    recommended = "pl";
    importable = true;
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates,
      recommended,
      requiresConfirmation: true,
      importable,
      note: "\u68C0\u6D4B\u5230 Hitachi FDS \u539F\u751F\u7B7E\u540D\uFF1B\u5C5E\u4E8E PL \u6A21\u5757\u3002\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\uFF1B\u4EC5\u901A\u8FC7\u672C\u673A PL \u5DE5\u4F5C\u53F0\u5BFC\u5165\uFF08\u539F\u751F EX/EM \u5E03\u5C40\u4E0E\u6CE2\u957F\u5355\u4F4D\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6821\u9A8C\uFF09\u3002"
    };
  }
  if (hasUfsHeader(bytes) || /\.ufs$/i.test(fileName)) {
    return ufsInspectionFromBytes(bytes, fileName, byteLength);
  }
  const image = inspectImageBytes(bytes);
  if (image) return imageInspectionFromBytes(image, fileName, byteLength);
  const afm = inspectAfmNativeBytes(bytes);
  if (afm) return afmNativeInspection(afm, fileName, byteLength);
  const zip = inspectZipRasx(bytes);
  if (zip) {
    if (zip.looksLikeRasx) {
      format = "Rigaku RASX\uFF08ZIP \u5BB9\u5668\uFF09";
      candidates.push(capabilityCandidate("xrd", 92, "high", [...zip.evidence, "RASX \u5FC5\u9700\u6210\u5458 root.xml / Data0/Profile0.txt / Data0/MesurementConditions0.xml \u5B58\u5728"], { importable: true }));
      recommended = "xrd";
      importable = true;
      return {
        fileName,
        bytes: byteLength,
        format,
        headers: null,
        sampleRows: [],
        pointCount: null,
        x: null,
        y: null,
        candidates,
        recommended,
        requiresConfirmation: true,
        importable,
        note: "\u6839\u636E ZIP \u5185\u5BB9\u6210\u5458\u4E0E\u7ED3\u6784\u8BC6\u522B\u7684 Rigaku RASX \u5019\u9009\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\uFF1B\u5B8C\u6574 XML/\u626B\u63CF\u7248\u672C\u3001\u70B9\u6570\u4E0E 2\u03B8 \u8F74\u6821\u9A8C\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6267\u884C\u3002\u7269\u76F8\u9274\u5B9A\u5728\u751F\u4EA7\u53C2\u8003 3063f0e \u4E2D\u5173\u95ED\u3002"
      };
    }
    const zipEntries = zip.entries ?? [];
    const office = zipEntries.includes("word/document.xml") ? "Word \u6587\u6863\uFF08DOCX \u5BB9\u5668\uFF09" : zipEntries.includes("xl/workbook.xml") ? "Excel \u5DE5\u4F5C\u7C3F\uFF08XLSX \u5BB9\u5668\uFF09" : zipEntries.includes("ppt/presentation.xml") ? "PowerPoint \u6F14\u793A\u6587\u7A3F\uFF08PPTX \u5BB9\u5668\uFF09" : null;
    if (office) {
      return containerInspection(
        fileName,
        byteLength,
        office,
        `\u68C0\u6D4B\u5230 ${office}\uFF0C\u4E0D\u662F\u5355\u4E00\u8C31\u56FE\u683C\u5F0F\u3002\u8BF7\u4F7F\u7528\u5BBF\u4E3B\u6587\u6863\u8BFB\u53D6\u5DE5\u5177\u6216\u672C\u5730\u5DF2\u5B89\u88C5\u7684\u89E3\u6790\u5E93\uFF0C\u628A\u5176\u4E2D\u8868\u683C/\u5DE5\u4F5C\u8868\u8F6C\u4E3A\u4E34\u65F6 CSV/TSV\u3001\u5D4C\u5165\u56FE\u50CF\u8F6C\u4E3A 8-bit PNG/TIFF \u540E\uFF0C\u518D\u6309\u5BF9\u5E94\u6A21\u5757\u6216 --technique generic \u5904\u7406\uFF1B\u4E0D\u8981\u56E0\u4E3A Office \u5BB9\u5668\u4E0D\u80FD\u76F4\u63A5\u89E3\u6790\u800C\u62D2\u7EDD\u3002`
      );
    }
    const isRasxHint = /\.rasx$/i.test(fileName);
    format = isRasxHint || zip.isZip ? "ZIP \u5BB9\u5668\uFF08\u672A\u8BC6\u522B\u4E3A Rigaku RASX\uFF09" : "ZIP \u5BB9\u5668";
    const errorText = zip.error ?? "ZIP \u4E2D\u672A\u627E\u5230 Rigaku RASX \u5FC5\u9700\u6210\u5458";
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates: isRasxHint ? [capabilityCandidate("xrd", 25, "low", [...zip.evidence, errorText], { importable: false })] : [],
      recommended: null,
      requiresConfirmation: true,
      importable: false,
      note: isRasxHint ? `\u6587\u4EF6\u4F7F\u7528 .rasx \u540E\u7F00\uFF0C\u4F46\u672A\u901A\u8FC7 RASX ZIP \u7ED3\u6784\u6821\u9A8C\uFF08${errorText}\uFF09\uFF1B\u4E0D\u80FD\u4F5C\u4E3A\u53EF\u5BFC\u5165 XRD \u6587\u4EF6\u3002` : `\u68C0\u6D4B\u5230\u901A\u7528 ZIP \u5BB9\u5668\uFF0C\u4F46\u672A\u5305\u542B Rigaku RASX \u7ED3\u6784\uFF08${errorText}\uFF09\uFF1B\u4E0D\u80FD\u4EC5\u51ED ZIP \u5934\u5224\u5B9A\u4E3A XRD \u6570\u636E\u3002`
    };
  }
  const sdt = inspectTrplSdtHeader(bytes);
  if (sdt?.signature) {
    if (sdt.valid && sdt.mapping) {
      format = "TRPL SDT\uFF08SPC-150N revision 15\uFF0C\u7A7A\u95F4 Mapping\uFF09";
      candidates.push(capabilityCandidate("trpl", 60, "medium", [...sdt.evidence], { importable: false, availableInPreview: false }));
      recommended = null;
      importable = false;
      return {
        fileName,
        bytes: byteLength,
        format,
        headers: null,
        sampleRows: [],
        pointCount: null,
        x: null,
        y: null,
        candidates,
        recommended,
        requiresConfirmation: true,
        importable,
        note: "\u8FD9\u662F TRPL \u7A7A\u95F4 Mapping \u7684 SDT \u6570\u636E\uFF08\u9010\u50CF\u7D20\u8870\u51CF\uFF09\uFF0C\u4E0D\u662F\u5355\u70B9\u8870\u51CF\u66F2\u7EBF\uFF1B\u79BB\u7EBF\u5355 HTML \u9884\u89C8\u4E0D\u652F\u6301 Mapping\uFF0C\u4E0D\u80FD\u751F\u6210\u9884\u89C8\uFF0C\u8BF7\u5728 SpectraFlow \u4E3B\u7AD9\u7684 TRPL Mapping \u89C6\u56FE\u67E5\u770B\u539F\u59CB\u6587\u4EF6\u3002"
      };
    }
    format = sdt.valid ? "TRPL SDT\uFF08SPC-150N revision 15\uFF09" : "TRPL SDT \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
    candidates.push(capabilityCandidate("trpl", sdt.valid ? 88 : 30, sdt.valid ? "high" : "low", [...sdt.evidence, ...sdt.error ? [sdt.error] : []], { importable: sdt.valid }));
    recommended = "trpl";
    importable = sdt.valid;
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates,
      recommended,
      requiresConfirmation: true,
      importable,
      note: sdt.valid ? "SDT \u5934\u6807\u8BB0\u4E0E\u6821\u9A8C\u548C\u901A\u8FC7\uFF1B\u6570\u636E\u5757\u3001\u65F6\u95F4\u6807\u5B9A\u4E0E\u8BA1\u6570\u7531\u4E3B\u7AD9\u672A\u4FEE\u6539 TRPL \u89E3\u6790\u5668\u6267\u884C\uFF0C\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002" : `\u68C0\u6D4B\u5230 SDT \u6837\u6587\u4EF6\u5934\u7EBF\u7D22\uFF0C\u4F46\u672A\u901A\u8FC7\u6821\u9A8C\uFF08${sdt.error ?? "\u5934\u7ED3\u6784\u4E0D\u5B8C\u6574"}\uFF09\uFF1B\u4EC5\u4F5C\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002`
    };
  }
  const raw = inspectRigakuRawBytes(bytes);
  if (raw) {
    format = raw.valid ? "Rigaku RAW\uFF08FI/BU/DA\uFF09" : "Rigaku RAW \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
    candidates.push(capabilityCandidate("xrd", raw.valid ? 85 : 30, raw.valid ? "high" : "low", [...raw.evidence, ...raw.error ? [raw.error] : []], { importable: raw.valid }));
    recommended = "xrd";
    importable = raw.valid;
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: null,
      x: null,
      y: null,
      candidates,
      recommended,
      requiresConfirmation: true,
      importable,
      note: raw.valid ? "Rigaku RAW \u5DF2\u9A8C\u8BC1\u5E03\u5C40\u504F\u79FB\u68C0\u67E5\u901A\u8FC7\uFF1B\u5B8C\u6574\u70B9/\u8303\u56F4/2\u03B8 \u8F74\u6821\u9A8C\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6267\u884C\uFF0C\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\u3002" : `\u68C0\u6D4B\u5230 FI \u9B54\u6570\u4F46\u672A\u901A\u8FC7\u5E03\u5C40\u6821\u9A8C\uFF08${raw.error ?? "\u7ED3\u6784\u4E0D\u7B26"}\uFF09\uFF1B\u4EC5\u4F5C\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002`
    };
  }
  const spa = inspectSpaBytes(bytes);
  if (spa) {
    if (spa.valid) {
      format = "Thermo OMNIC SPA\uFF08\u672C\u5730\u4EEA\u5668\u4E3B\u8C31\uFF09";
      candidates.push(capabilityCandidate("ftir", 96, "high", spa.evidence, { importable: true }));
      recommended = "ftir";
      importable = true;
      note = "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684 SPA \u9B54\u6570\u4E0E\u5B8C\u6574\u4E3B\u8C31\u7ED3\u6784\u8BC6\u522B\u7684 FTIR \u539F\u751F\u6587\u4EF6\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u8BE2\u95EE\uFF09\uFF1B\u53EF\u901A\u8FC7\u79BB\u7EBF\u5355 HTML \u9884\u89C8\uFF08FTIR\uFF09\u5BFC\u5165\u3002";
    } else {
      format = "Thermo OMNIC SPA \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
      candidates.push(capabilityCandidate("ftir", 30, "low", spa.evidence, { importable: false }));
      recommended = "ftir";
      importable = false;
      note = `\u68C0\u6D4B\u5230 SPA \u6587\u4EF6\u5934\u9B54\u6570\uFF0C\u4F46\u672A\u901A\u8FC7\u5B8C\u6574\u4E3B\u8C31\u7ED3\u6784\u6821\u9A8C\uFF08${spa.error ?? "\u672A\u77E5\u9519\u8BEF"}\uFF09\uFF1B\u4EC5\u4F5C\u683C\u5F0F\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u5BFC\u5165\u3002`;
    }
    return {
      fileName,
      bytes: byteLength,
      format,
      headers: null,
      sampleRows: [],
      pointCount: spa.points ?? null,
      x: null,
      y: null,
      candidates,
      recommended,
      requiresConfirmation: true,
      importable,
      note
    };
  }
  if (prefix4 === "WDF1") {
    let readable = false;
    let failure = "";
    if (bytes.byteLength < 512) {
      failure = `\u6587\u4EF6\u4EC5 ${bytes.byteLength} \u5B57\u8282\uFF0C\u4F4E\u4E8E WDF1 \u6700\u5C0F 512 \u5B57\u8282\u5934`;
    } else {
      try {
        const parsed2 = parseRenishawWdf(buffer, fileName);
        readable = parsed2.spectra.length > 0;
        if (!readable) failure = "\u672A\u89E3\u6790\u5230\u6709\u6548\u5149\u8C31\u8BB0\u5F55";
      } catch (error) {
        failure = error instanceof Error ? error.message : "\u7ED3\u6784\u6821\u9A8C\u5931\u8D25";
      }
    }
    if (readable) {
      format = "Renishaw WiRE WDF1";
      candidates.push(capabilityCandidate("raman", 80, "high", ["\u6587\u4EF6\u5934\u7B7E\u540D WDF1 \u4E14\u5B8C\u6574\u5757\u7ED3\u6784/\u8BB0\u5F55\u6821\u9A8C\u901A\u8FC7\uFF0C\u53EF\u8BFB\u4F5C Renishaw WiRE WDF1 \u5149\u8C31"], { importable: true }));
      recommended = "raman";
      importable = true;
      note = "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u6587\u4EF6\u5934\u7B7E\u540D\u4E0E\u7ED3\u6784\u6821\u9A8C\u8BC6\u522B\u7684\u5382\u5546\u683C\u5F0F\uFF0C\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF1B\u672A\u8BF4\u660E\u65F6\u518D\u6309\u6A2A\u8F74\u5355\u4F4D\u786E\u8BA4\u5B9E\u9A8C\u7C7B\u578B\u3002";
    } else {
      format = "Renishaw WiRE WDF1 \u6587\u4EF6\u5934\uFF08\u7ED3\u6784\u672A\u9A8C\u8BC1\uFF09";
      candidates.push(capabilityCandidate("raman", 30, "low", [`\u68C0\u6D4B\u5230 WDF1 \u6587\u4EF6\u5934\u7B7E\u540D\uFF0C\u4F46\u672A\u901A\u8FC7\u5B8C\u6574\u7ED3\u6784/\u8BB0\u5F55\u6821\u9A8C\uFF08${failure}\uFF09\uFF1B\u4EC5\u80FD\u4F5C\u4E3A Renishaw WDF1 \u5382\u5546\u7ED3\u6784\u7EBF\u7D22\uFF0C\u4E0D\u80FD\u786E\u8BA4\u662F\u6709\u6548\u5149\u8C31\u6587\u4EF6`], { importable: false }));
      recommended = "raman";
      importable = false;
      note = "\u4EC5\u68C0\u6D4B\u5230 WDF1 \u6587\u4EF6\u5934\uFF0C\u672A\u80FD\u9A8C\u8BC1\u5B8C\u6574\u7ED3\u6784\u6216\u5149\u8C31\u8BB0\u5F55\uFF0C\u4E0D\u80FD\u636E\u6B64\u786E\u8BA4\u6587\u4EF6\u53EF\u76F4\u63A5\u8BFB\u53D6\uFF1B\u8BF7\u5148\u6838\u5BF9\u539F\u59CB\u5BFC\u51FA\u6587\u4EF6\u3002";
    }
  } else if (prefix8 === "LabSpec6") {
    const l6m = isLabSpecMapBinary(bytes);
    if (l6m) {
      format = "HORIBA LabSpec 6 \u9762\u626B\uFF08L6M\uFF09";
      let validated = false;
      let failure = "";
      let dims = "";
      if (bytes.byteLength >= byteLength) {
        try {
          const parsed2 = parseLabSpecMap(bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength), fileName);
          validated = true;
          dims = `${parsed2.x.length} \xD7 ${parsed2.y.length} pixels\uFF0C${parsed2.shift.length} \u6CE2\u6570\u70B9\uFF0C\u5171 ${parsed2.x.length * parsed2.y.length * parsed2.shift.length} \u4E2A\u5F3A\u5EA6\u503C`;
        } catch (error) {
          failure = error instanceof Error ? error.message : String(error);
        }
      }
      if (validated) {
        candidates.push(capabilityCandidate("raman", 90, "high", [
          `\u6587\u4EF6\u5934 LabSpec6 + \u6D4B\u91CF\u7C7B\u578B typm/SpIm \u5DF2\u9A8C\u8BC1\uFF1A\u4E8C\u7EF4\u9762\u626B\uFF08${dims}\uFF09`,
          "\u62C9\u66FC\u4F4D\u79FB\u8F74\u3001X/Y \u7A7A\u95F4\u7F51\u683C\u4E0E\u5F3A\u5EA6\u603B\u6570\u7ED3\u6784\u6821\u9A8C\u901A\u8FC7\uFF0C\u53EF\u76F4\u63A5\u751F\u6210\u62C9\u66FC\u9762\u626B\u9884\u89C8\u3002"
        ], { importable: true }));
        recommended = "raman";
        importable = true;
        note = "HORIBA LabSpec 6 L6M \u4E8C\u7EF4\u9762\u626B\uFF08\u7ED3\u6784\u5DF2\u9A8C\u8BC1\uFF09\uFF1B\u53EF\u76F4\u63A5\u6309\u62C9\u66FC\u9762\u626B\u751F\u6210\u9884\u89C8\u3002";
      } else if (bytes.byteLength < byteLength) {
        candidates.push(capabilityCandidate("raman", 85, "high", [
          "\u6587\u4EF6\u5934 LabSpec6 + \u6D4B\u91CF\u7C7B\u578B typm/SpIm \u5DF2\u9A8C\u8BC1\uFF0C\u5C5E\u4E8E HORIBA LabSpec 6 L6M \u4E8C\u7EF4\u9762\u626B",
          "\u8BC6\u522B\u9636\u6BB5\u53EA\u8BFB\u53D6\u4E86\u6587\u4EF6\u5934\uFF08\u5927\u6587\u4EF6\uFF09\uFF0C\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\u5728\u5904\u7406\u65F6\u6267\u884C\u3002"
        ], { importable: true }));
        recommended = "raman";
        importable = true;
        note = "HORIBA LabSpec 6 L6M \u4E8C\u7EF4\u9762\u626B\uFF08\u6309\u6587\u4EF6\u5934\u8BC6\u522B\uFF09\uFF1B\u5904\u7406\u65F6\u4F1A\u505A\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\u3002";
      } else {
        candidates.push(capabilityCandidate("raman", 40, "low", [
          `\u68C0\u6D4B\u5230 LabSpec6 \u9762\u626B\u6D4B\u91CF\u7C7B\u578B\uFF08typm/SpIm\uFF09\u6587\u4EF6\u5934\uFF0C\u4F46\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\u5931\u8D25\uFF1A${failure || "\u672A\u77E5\u9519\u8BEF"}`
        ], { importable: false }));
        recommended = "raman";
        importable = false;
        note = `\u68C0\u6D4B\u5230 HORIBA LabSpec 6 L6M \u9762\u626B\u6587\u4EF6\u5934\uFF0C\u4F46\u5B8C\u6574\u7ED3\u6784\u6821\u9A8C\u5931\u8D25\uFF08${failure || "\u672A\u77E5\u9519\u8BEF"}\uFF09\uFF0C\u4E0D\u80FD\u786E\u8BA4\u53EF\u76F4\u63A5\u8BFB\u53D6\u3002`;
      }
    } else {
      const measureType = labSpecMeasurementType(bytes);
      if (measureType && measureType !== "Intens") {
        format = `HORIBA LabSpec 6\uFF08typm=${measureType}\uFF09`;
        candidates.push(capabilityCandidate("raman", 30, "low", [
          `\u6587\u4EF6\u5934 LabSpec6 \u7684\u6D4B\u91CF\u7C7B\u578B\u4E3A typm=${measureType}\uFF0C\u65E2\u4E0D\u662F\u5355\u8C31\uFF08Intens\uFF09\u4E5F\u4E0D\u662F\u4E8C\u7EF4\u9762\u626B\uFF08SpIm\uFF09`,
          "\u5F53\u524D\u4E3B\u7AD9\u4E0E\u79BB\u7EBF\u9884\u89C8\u90FD\u6CA1\u6709\u8BE5\u7C7B\u578B\uFF08\u4F8B\u5982 LabSpec \u7684\u89C6\u9891/\u65F6\u95F4\u5E8F\u5217\u5BB9\u5668\uFF09\u7684\u89E3\u6790\u5668\uFF0C\u4E0D\u80FD\u751F\u6210\u9884\u89C8"
        ], { importable: false, availableInPreview: false }));
        recommended = null;
        importable = false;
        note = `\u6587\u4EF6\u662F LabSpec 6 \u7684 typm=${measureType} \u7C7B\u578B\uFF0C\u4E0D\u662F\u53EF\u89E3\u6790\u7684\u5355\u8C31\u6216\u9762\u626B\uFF1B\u79BB\u7EBF\u9884\u89C8\u65E0\u6CD5\u5904\u7406\uFF0C\u8BF7\u5728 LabSpec \u8F6F\u4EF6\u4E2D\u5BFC\u51FA\u5149\u8C31\uFF08TXT/CSV\uFF09\u6216\u9762\u626B\u540E\u91CD\u8BD5\u3002`;
      } else {
        format = "HORIBA LabSpec 6";
        candidates.push(capabilityCandidate("raman", 60, "medium", [
          "\u6587\u4EF6\u5934\u7B7E\u540D LabSpec6 \u5DF2\u9A8C\u8BC1\uFF0C\u5C5E\u4E8E HORIBA LabSpec 6 \u7ED3\u6784\uFF08\u975E L6M \u4E8C\u7EF4\u9762\u626B\u7C7B\u578B\uFF09\uFF1B\u5B8C\u6574\u8BB0\u5F55\u9700\u7531\u89E3\u6790\u5668\u6821\u9A8C",
          "LabSpec 6 \u5355\u8C31\u6587\u4EF6\u53EF\u80FD\u4FDD\u5B58 Raman \u4F4D\u79FB\u8F74\uFF0C\u4E5F\u53EF\u80FD\u4FDD\u5B58\u6CE2\u957F\u8F74\uFF08PL\uFF09\uFF1B\u4EC5\u51ED\u7B7E\u540D\u4E0D\u80FD\u65AD\u5B9A\u5B9E\u9A8C\u7C7B\u578B\uFF0C\u9700\u786E\u8BA4\u6A2A\u8F74\u5355\u4F4D\u3002"
        ]));
        candidates.push(capabilityCandidate("pl", 55, "medium", ["LabSpec 6 \u6587\u4EF6\u53EF\u80FD\u4FDD\u5B58\u6CE2\u957F\u8F74\uFF08PL\uFF09\uFF0C\u9700\u786E\u8BA4\u6A2A\u8F74\u5355\u4F4D\u3002"]));
        candidates.sort((left, right) => right.score - left.score);
        recommended = candidates[0]?.module ?? null;
        note = "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u6587\u4EF6\u5934\u7B7E\u540D\u8BC6\u522B\u7684 LabSpec 6 \u5355\u8C31\u7ED3\u6784\uFF1B\u5B9E\u9A8C\u7C7B\u578B\u9700\u6309\u6A2A\u8F74\u5355\u4F4D\u786E\u8BA4\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\uFF0C\u4E0D\u518D\u91CD\u590D\u8BE2\u95EE\uFF09\u3002";
      }
    }
  } else if (WITEC_MAGIC.has(prefix8)) {
    format = "WITec WIP";
    candidates.push(capabilityCandidate("raman", 80, "high", [`\u6587\u4EF6\u5934\u7B7E\u540D ${prefix8} \u5DF2\u9A8C\u8BC1\uFF0C\u53EF\u8BFB\u4F5C WITec WIP \u5149\u8C31`], { importable: true }));
    recommended = "raman";
    importable = true;
    note = "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u6587\u4EF6\u5934\u7B7E\u540D\u8BC6\u522B\u7684\u5382\u5546\u683C\u5F0F\uFF0C\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF1B\u672A\u8BF4\u660E\u65F6\u518D\u6309\u6A2A\u8F74\u5355\u4F4D\u786E\u8BA4\u5B9E\u9A8C\u7C7B\u578B\u3002";
  } else if (prefix20.startsWith("MATLAB 5.0 MAT-file")) {
    const latin1 = new TextDecoder("latin1").decode(bytes);
    const hasAxisScale = /axisscale/i.test(latin1);
    const hasImageSize = /imagesize/i.test(latin1);
    const hasData = /data/i.test(latin1);
    if (hasAxisScale && (hasData || hasImageSize)) {
      const markers = ["axisscale", ...hasData ? ["data"] : [], ...hasImageSize ? ["imagesize"] : []].join(" / ");
      format = "WITec Suite MAT\uFF08MATLAB 5.0\uFF09";
      candidates.push(capabilityCandidate("raman", 55, "medium", [
        `MATLAB 5.0 \u5BB9\u5668\u5185\u5BB9\u4E2D\u68C0\u51FA WITec Suite \u7684 ${markers} \u7ED3\u6784\u6807\u8BB0`,
        "WITec Suite \u5BFC\u51FA\u7684\u8C31/\u9762\u626B MAT \u4EE5 data \u4E0E axisscale \u4FDD\u5B58\u6570\u636E\u4E0E\u8F74\uFF1B\u4ECD\u9700\u5411\u7528\u6237\u786E\u8BA4\u5B9E\u9A8C\u7C7B\u578B\u4E0E\u6A2A\u8F74\u5355\u4F4D\uFF0C\u5B8C\u6574\u7ED3\u6784\u7531\u89E3\u6790\u5668\u6821\u9A8C"
      ]));
      recommended = "raman";
      note = "\u6839\u636E MATLAB 5.0 \u5BB9\u5668\u5185\u7684 data/axisscale\uFF08WITec Suite\uFF09\u7ED3\u6784\u6807\u8BB0\u8BC6\u522B\u7684 Raman \u5019\u9009\uFF1B\uFF08\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF0C\u65E0\u9700\u518D\u6B21\u786E\u8BA4\uFF09\uFF1B\u5B8C\u6574\u7ED3\u6784\u3001\u6CE2\u6570\u8F74\u4E0E\u9762\u626B\u5E03\u5C40\u7531\u89E3\u6790\u5668\u6821\u9A8C\u3002";
    } else {
      format = "MATLAB 5.0 MAT-file\uFF08\u901A\u7528\u5BB9\u5668\uFF09";
      note = "\u68C0\u6D4B\u5230 MATLAB 5.0 \u901A\u7528\u5BB9\u5668\u6587\u4EF6\u5934\uFF1BWITec Suite \u7684 data/axisscale \u7ED3\u6784\u5C1A\u672A\u9A8C\u8BC1\uFF0C\u4E0D\u80FD\u4EC5\u51ED\u901A\u7528\u5934\u5224\u5B9A\u4E3A WITec \u6216 Raman\uFF0C\u8BF7\u786E\u8BA4\u6587\u4EF6\u6765\u6E90\u540E\u518D\u5904\u7406\u3002";
    }
  } else if (fileName === "1r") {
    note = "\u6587\u4EF6\u540D\u4E3A 1r \u4EC5\u4F5C\u7EBF\u7D22\uFF1B\u5355\u72EC\u4E8C\u8FDB\u5236 1r \u7F3A\u5C11\u540C\u7EC4 procs\uFF0C\u65E0\u6CD5\u5EFA\u7ACB ppm \u8F74\u6216\u6821\u9A8C\u6570\u503C\u3002\u8BF7\u628A\u540C\u76EE\u5F55\u7684 1r \u4E0E procs\uFF08\u53EF\u9009 acqus\uFF09\u4E00\u8D77\u4F20\u7ED9 --inspect\u3002";
  }
  return {
    fileName,
    bytes: byteLength,
    format,
    headers: null,
    sampleRows: [],
    pointCount: null,
    x: null,
    y: null,
    candidates,
    recommended,
    requiresConfirmation: true,
    ...importable !== void 0 ? { importable } : {},
    note: note ?? (format ? "\u6839\u636E\u53EF\u9A8C\u8BC1\u7684\u6587\u4EF6\u5934\u7B7E\u540D\u8BC6\u522B\u7684\u5382\u5546\u683C\u5F0F\uFF0C\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u7C7B\u578B\u5219\u6309\u7528\u6237\u6240\u8FF0\u76F4\u63A5\u5904\u7406\uFF1B\u672A\u8BF4\u660E\u65F6\u518D\u6309\u6A2A\u8F74\u5355\u4F4D\u786E\u8BA4\u5B9E\u9A8C\u7C7B\u578B\u3002" : "\u672A\u80FD\u4ECE\u53EF\u9A8C\u8BC1\u7684\u6587\u4EF6\u5934\u7B7E\u540D\u8BC6\u522B\u5B9E\u9A8C\u7C7B\u578B\uFF08\u6269\u5C55\u540D\u4EC5\u4F5C\u7EBF\u7D22\uFF09\uFF0C\u8BF7\u5411\u7528\u6237\u786E\u8BA4\u3002")
  };
}
var NATIVE_FORMAT_MODULE = [
  { test: (format) => format.startsWith("Cary DSW"), modules: ["uvvis"] },
  { test: (format) => format.startsWith("Thermo OMNIC SPA"), modules: ["ftir"] },
  { test: (format) => format.startsWith("Hitachi FDS"), modules: ["pl"] },
  { test: (format) => format.startsWith("Renishaw WiRE WDF1") && !format.includes("\u672A\u9A8C\u8BC1"), modules: ["raman"] },
  { test: (format) => format.startsWith("WITec WIP"), modules: ["raman"] },
  { test: (format) => format.startsWith("Bruker TopSpin 1r + procs"), modules: ["nmr"] },
  { test: (format) => format.startsWith("Surface Xplorer Version2 UFS"), modules: ["tas"] },
  { test: (format) => format.startsWith("Shimadzu SPM-9700 \u539F\u751F") || format.startsWith("Bruker Icon \u539F\u751F"), modules: ["afm"] },
  { test: (format) => /^(?:PNG|TIFF) 图像（|^(?:PNG|TIFF) 图像文件头/.test(format), modules: ["tem", "sem"] },
  { test: (format) => format.startsWith("Rigaku RASX\uFF08ZIP"), modules: ["xrd"] },
  { test: (format) => format.startsWith("Rigaku RAW\uFF08FI"), modules: ["xrd"] },
  { test: (format) => format.startsWith("TRPL SDT\uFF08SPC-150N"), modules: ["trpl"] }
];
function detectTechniqueConflict(inspection, technique, mode = "preview") {
  const evidence = [];
  if (inspection.matrix && technique !== "tas") {
    evidence.push("\u6587\u4EF6\u4E3A TAS \u4E8C\u7EF4\u6CE2\u957F-\u65F6\u95F4\u77E9\u9635\uFF08\u7B2C\u4E00\u884C\u65F6\u95F4\u8F74\u3001\u540E\u7EED\u884C\u6CE2\u957F+\u5F3A\u5EA6\uFF09");
  }
  if (inspection.group?.kind === "bruker-nmr" && inspection.group.importable && technique !== "nmr") {
    evidence.push("\u6587\u4EF6\u7EC4\u901A\u8FC7 Bruker 1r+procs \u7ED3\u6784\u6821\u9A8C\uFF0C\u5C5E\u4E8E NMR \u5DF2\u5904\u7406\u8C31");
  }
  if (inspection.format) {
    for (const entry of NATIVE_FORMAT_MODULE) {
      if (entry.test(inspection.format) && !entry.modules.includes(technique)) {
        evidence.push(`\u6587\u4EF6\u683C\u5F0F\u8BC1\u636E\u4E3A ${inspection.format}\uFF0C\u5C5E\u4E8E ${entry.modules.join(" / ")}`);
        break;
      }
    }
  }
  if (inspection.files?.length) {
    for (const file of inspection.files) {
      if (file.matrix && technique !== "tas") {
        evidence.push(`\u6587\u4EF6 ${file.fileName} \u4E3A TAS \u4E8C\u7EF4\u6CE2\u957F-\u65F6\u95F4\u77E9\u9635`);
      }
      if (file.format) {
        for (const entry of NATIVE_FORMAT_MODULE) {
          if (entry.test(file.format) && !entry.modules.includes(technique)) {
            evidence.push(`\u6587\u4EF6 ${file.fileName} \u683C\u5F0F\u8BC1\u636E\u4E3A ${file.format}\uFF0C\u5C5E\u4E8E ${entry.modules.join(" / ")}`);
            break;
          }
        }
      }
    }
  }
  if (evidence.length) {
    return {
      conflict: true,
      message: `\u6570\u636E\u5F02\u5E38\uFF1A${evidence.join("\uFF1B")}\uFF0C\u4E0E\u6307\u5B9A\u6280\u672F\u7C7B\u578B ${technique} \u51B2\u7A81\u3002\u8BF7\u5148\u6838\u5BF9\u5B9E\u9A8C\u7C7B\u578B\u6216\u6539\u9009\u5BF9\u5E94\u6A21\u5757\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u6539\u5224\u6216\u5207\u6362\u6A21\u5757\u3002`,
      evidence
    };
  }
  if (mode === "workbench") return { conflict: false };
  const top = inspection.candidates[0];
  if (top && top.module !== technique) {
    const requested = inspection.candidates.find((candidate) => candidate.module === technique);
    if (!requested && top.score >= 50) {
      return {
        conflict: true,
        message: `\u6570\u636E\u5F02\u5E38\uFF1A\u6587\u4EF6\u8BC1\u636E\u66F4\u7B26\u5408 ${top.module}\uFF08${top.evidence.join("\uFF1B")}\uFF09\uFF0C\u4E0E\u6307\u5B9A\u6280\u672F\u7C7B\u578B ${technique} \u51B2\u7A81\u3002\u8BF7\u5148\u6838\u5BF9\u5B9E\u9A8C\u7C7B\u578B\u6216\u6539\u9009\u5BF9\u5E94\u6A21\u5757\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u6539\u5224\u6216\u5207\u6362\u6A21\u5757\u3002`,
        evidence: top.evidence
      };
    }
  }
  return { conflict: false };
}

// src/agentSkills/spectraflow/imaging.ts
import { deflateSync, gzipSync as gzipSync2 } from "node:zlib";

// src/modules/afm/nativeParser.ts
var MAX_BYTES3 = 16 * 1024 * 1024;
var text = (data) => new TextDecoder("iso-8859-1").decode(data);
var fail2 = (reason) => {
  throw new Error(`AFM \u539F\u751F\u6587\u4EF6\u65E0\u6CD5\u5B89\u5168\u8BD5\u8BFB\uFF1A${reason}`);
};
var posInt = (value, label) => {
  if (!value || !/^\d+$/.test(value.trim())) return fail2(`\u7F3A\u5C11\u6216\u65E0\u6548\u7684 ${label}`);
  const n = Number(value.trim());
  if (!Number.isSafeInteger(n) || n <= 0) return fail2(`\u65E0\u6548\u7684 ${label}`);
  return n;
};
var number3 = (s, name) => {
  if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(s.trim())) return fail2(`\u65E0\u6548\u7684 ${name}`);
  const n = Number(s);
  if (!Number.isFinite(n)) return fail2(`\u65E0\u6548\u7684 ${name}`);
  return n;
};
var lengthNm = (s, name) => {
  const m = s?.trim().match(/^([+\-\d.eE]+)\s*(nm|um|µm|~m)$/);
  if (!m) return fail2(`${name} \u7684\u957F\u5EA6\u5355\u4F4D\u672A\u786E\u8BA4`);
  const n = number3(m[1], name) * (m[2] === "nm" ? 1 : 1e3);
  if (!(n > 0)) return fail2(`\u65E0\u6548\u7684 ${name}`);
  return n;
};
var fields2 = (s) => {
  const out = /* @__PURE__ */ new Map();
  for (const line of s.split(/\r?\n/)) {
    const m = line.match(/^\\?((?:@\d+:)?[^:]+):\s*(.*?)\s*$/);
    if (m) {
      if (out.has(m[1])) fail2(`\u91CD\u590D\u5B57\u6BB5 ${m[1]}`);
      out.set(m[1], m[2]);
    }
  }
  return out;
};
var required = (map, key) => map.get(key) ?? fail2(`\u7F3A\u5C11\u5B57\u6BB5 ${key}`);
var directionOf = (s) => s === "Trace" || s === "Retrace" ? s : fail2("\u626B\u63CF\u65B9\u5411\u672A\u786E\u8BA4");
var rows = (values, width, height, scale, reverseRows, zero = 0) => Array.from({ length: height }, (_, y) => {
  const start = (reverseRows ? height - 1 - y : y) * width;
  return Array.from({ length: width }, (_2, x) => (values[start + x] - zero) * scale);
});
function isAFMNative(buffer) {
  const prefix = text(new Uint8Array(buffer, 0, Math.min(64, buffer.byteLength)));
  return prefix.startsWith("\\*File list") || prefix.startsWith("Shimadzu SPM File Format Version ");
}
function parseAFMNative(buffer) {
  if (buffer.byteLength > MAX_BYTES3 || buffer.byteLength < 64) return fail2("\u6587\u4EF6\u5927\u5C0F\u8D85\u51FA\u652F\u6301\u8303\u56F4");
  const bytes = new Uint8Array(buffer), prefix = text(bytes.subarray(0, Math.min(64, bytes.length)));
  if (prefix.startsWith("\\*File list\r\n")) return parseBruker(bytes);
  if (prefix.startsWith("Shimadzu SPM File Format Version ")) return parseShimadzu(bytes);
  return fail2("\u672A\u8BC6\u522B\u7684\u6587\u4EF6\u9B54\u6570");
}
function parseBruker(bytes) {
  const headerProbe = text(bytes.subarray(0, Math.min(bytes.length, 1024 * 1024)));
  const end = headerProbe.indexOf("\\*File list end\r\n");
  if (end < 0) return fail2("Bruker \u6587\u4EF6\u5934\u672A\u7ED3\u675F");
  const header = headerProbe.slice(0, end + "\\*File list end\r\n".length);
  const version = header.match(/^\\Version:\s*(\S+)\s*$/m)?.[1];
  if (version !== "0x10000107") return fail2("Bruker \u7248\u672C\u672A\u9A8C\u8BC1");
  const head = header.split("\\*Ciao image list\r\n");
  if (head.length !== 9) return fail2("Bruker \u901A\u9053\u8BB0\u5F55\u6570\u91CF\u4E0D\u662F\u5DF2\u68C0\u67E5\u7684\u516B\u5757");
  if ((head[0].match(/^\\\*Scanner list\r?$/gm) ?? []).length !== 1) return fail2("Bruker \u626B\u63CF\u5668\u8BB0\u5F55\u672A\u9A8C\u8BC1");
  const sensitivityMatch = head[0].match(/^\\@Sens\. ZsensSens:\s*V\s+([+\-\d.eE]+)\s+nm\/V\s*$/m);
  if (!sensitivityMatch) return fail2("\u9AD8\u5EA6\u4F20\u611F\u5668\u6807\u5B9A\u6216\u5355\u4F4D\u672A\u786E\u8BA4");
  const sensitivity = number3(sensitivityMatch[1], "\u9AD8\u5EA6\u7075\u654F\u5EA6");
  if (!(sensitivity > 0)) return fail2("\u9AD8\u5EA6\u7075\u654F\u5EA6\u5FC5\u987B\u5927\u4E8E\u96F6");
  const dataLengthMatch = head[0].match(/^\\Data length:\s*(\d+)\s*$/m);
  const headerLength = posInt(dataLengthMatch?.[1], "\u5934\u90E8\u957F\u5EA6");
  const headerEnd = end + "\\*File list end\r\n".length;
  if (headerLength <= headerEnd || headerLength > bytes.length || bytes[headerEnd] !== 26) return fail2("\u5934\u90E8\u957F\u5EA6\u6216\u7ED3\u675F\u6807\u8BB0\u4E0D\u4E00\u81F4");
  for (let i = headerEnd + 1; i < headerLength; i++) if (bytes[i] !== 0) return fail2("Bruker \u5934\u90E8\u586B\u5145\u5E03\u5C40\u672A\u9A8C\u8BC1");
  const allowed = /* @__PURE__ */ new Set(["Height Sensor", "Peak Force Error", "DMTModulus", "Adhesion", "Deformation", "Amplitude2", "Phase2", "Potential"]);
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const channels = [];
  let expectedOffset = headerLength;
  for (let i = 0; i < 8; i++) {
    const section = head[i + 1].split(/\r?\n\\\*/)[0];
    const f2 = fields2(section);
    if (required(f2, "Invalid Data Flag") !== "None" || required(f2, "Invalid Data Fill") !== "None") return fail2("Bruker \u65E0\u6548\u503C\u7F16\u7801\u672A\u9A8C\u8BC1");
    required(f2, "@2:Z scale");
    required(f2, "@2:Z offset");
    const width = posInt(f2.get("Samps/line"), "\u5217\u6570"), height = posInt(f2.get("Number of lines"), "\u884C\u6570");
    const byteDepth = posInt(f2.get("Bytes/pixel"), "\u50CF\u7D20\u5B57\u8282\u6570"), off = posInt(f2.get("Data offset"), "\u6570\u636E\u504F\u79FB"), len = posInt(f2.get("Data length"), "\u6570\u636E\u957F\u5EA6");
    if (width !== 256 || height !== 256 || byteDepth !== 4 || len !== width * height * 4 || off !== expectedOffset || off + len > bytes.length) return fail2("Bruker \u6570\u636E\u5757\u5C3A\u5BF8\u3001\u504F\u79FB\u6216\u5E03\u5C40\u4E0D\u5339\u914D");
    expectedOffset = off + len;
    const image = f2.get("@2:Image Data") ?? f2.get("@3:Image Data") ?? fail2("\u7F3A\u5C11\u901A\u9053\u6807\u7B7E");
    const imageMatch = image.match(/^S\s+\[([^\]]*)\]\s+"([^"]+)"$/);
    if (!imageMatch || !allowed.has(imageMatch[2])) return fail2("Bruker \u901A\u9053\u7C7B\u578B\u672A\u9A8C\u8BC1");
    const label = imageMatch[2], dir = directionOf(required(f2, "Line Direction"));
    const frame = required(f2, "Frame direction");
    if (frame !== "Up" && frame !== "Down") return fail2("\u5E27\u65B9\u5411\u672A\u9A8C\u8BC1");
    const size = required(f2, "Scan Size").match(/^([+\-\d.eE]+)\s+([+\-\d.eE]+)\s+(nm|um|µm|~m)$/);
    if (!size) return fail2("Bruker \u626B\u63CF\u8303\u56F4\u683C\u5F0F\u672A\u9A8C\u8BC1");
    const sizeX = lengthNm(`${size[1]} ${size[3]}`, "X \u626B\u63CF\u8303\u56F4"), sizeY = lengthNm(`${size[2]} ${size[3]}`, "Y \u626B\u63CF\u8303\u56F4");
    const raw = new Int32Array(width * height);
    for (let k = 0; k < raw.length; k++) raw[k] = view.getInt32(off + k * 4, true);
    let scale = null;
    if (label === "Height Sensor") {
      if (imageMatch[1] !== "ZSensor") return fail2("\u9AD8\u5EA6\u901A\u9053\u5B9A\u4E49\u4E0D\u5339\u914D");
      const scaleMatch = required(f2, "@2:Z scale").match(/^V\s+\[Sens\. ZsensSens\]\s+\([^)]*\)\s+([+\-\d.eE]+)\s+V$/);
      const offsetMatch = required(f2, "@2:Z offset").match(/^V\s+\[Sens\. ZsensSens\]\s+\([^)]*\)\s+([+\-\d.eE]+)\s+V$/);
      if (!scaleMatch || !offsetMatch || number3(offsetMatch[1], "\u9AD8\u5EA6\u504F\u79FB") !== 0) return fail2("\u9AD8\u5EA6\u7F29\u653E\u6216\u504F\u79FB\u5E03\u5C40\u672A\u9A8C\u8BC1");
      scale = number3(scaleMatch[1], "\u9AD8\u5EA6\u8303\u56F4") * sensitivity / 2 ** 32;
      if (!(scale > 0)) return fail2("\u9AD8\u5EA6\u7F29\u653E\u65E0\u6548");
    }
    channels.push({ id: `${i}-${label}-${dir}`, label, direction: dir, frameDirection: frame, unit: scale === null ? null : "nm", matrix: scale === null ? null : rows(raw, width, height, scale, false), rawValues: raw, width, height, scanSizeXNm: sizeX, scanSizeYNm: sizeY, available: scale !== null, reason: scale === null ? "\u8BE5\u901A\u9053\u7684\u7269\u7406\u6807\u5B9A\u5C1A\u672A\u6838\u9A8C\uFF0C\u4EC5\u4FDD\u7559\u539F\u59CB\u6574\u6570\u3002" : null, orientation: "\u6309\u914D\u5957\u5BFC\u51FA\u6838\u9A8C\u7684\u884C\u5E8F\u8BFB\u53D6\u3002" });
  }
  if (expectedOffset !== bytes.length || channels.filter((c) => c.label === "Height Sensor").length !== 1) return fail2("Bruker \u6570\u636E\u5757\u4E0D\u5B8C\u6574\u6216\u9AD8\u5EA6\u901A\u9053\u4E0D\u552F\u4E00");
  for (const name of ["Peak Force Error", "DMTModulus", "Adhesion", "Deformation", "Phase2"]) if (channels.filter((c) => c.label === name).length !== 1) return fail2(`Bruker ${name} \u8BB0\u5F55\u4E0D\u5B8C\u6574`);
  const potentials = channels.filter((c) => c.label === "Potential"), amplitudes = channels.filter((c) => c.label === "Amplitude2");
  if (!(potentials.length === 1 && amplitudes.length === 1 || potentials.length === 2 && amplitudes.length === 0 && potentials[0].direction !== potentials[1].direction)) return fail2("Bruker \u901A\u9053\u7EC4\u5408\u672A\u9A8C\u8BC1");
  return { format: "Bruker Icon", version, experimental: true, channels };
}
function parseShimadzu(bytes) {
  const HEADER = 32768;
  if (bytes.length < HEADER) return fail2("\u5C9B\u6D25\u6587\u4EF6\u5934\u622A\u65AD");
  const headerText = text(bytes.subarray(0, HEADER)), end = headerText.indexOf("");
  if (end < 0) return fail2("\u5C9B\u6D25\u6587\u4EF6\u5934\u672A\u7ED3\u675F");
  const h = headerText.slice(0, end).replace(/\0/g, "");
  const firstLine = h.split(/\r?\n/)[0].trim();
  if (firstLine !== "Shimadzu SPM File Format Version 4.30") return fail2("\u5C9B\u6D25\u7248\u672C\u672A\u9A8C\u8BC1");
  if (/^\[UNIT\]/m.test(h)) return fail2("\u5C9B\u6D25 UNIT \u6269\u5C55\u5C1A\u672A\u9A8C\u8BC1");
  const section = (name2) => h.match(new RegExp(`\\[${name2}\\]\\s*([\\s\\S]*?)(?=\\r?\\n\\[|$)`))?.[1] ?? fail2(`\u7F3A\u5C11 ${name2} \u8BB0\u5F55`);
  const top = fields2(h.split(/\r?\n\[/)[0]), scan = fields2(section("SCANNING PARAMS")), signal = fields2(section("SIGNAL PARAMS"));
  if (required(top, "DataType") !== "SHORT" || required(top, "HasInvalidValue") !== "No") return fail2("\u5C9B\u6D25\u6570\u636E\u7C7B\u578B\u6216\u65E0\u6548\u503C\u6807\u8BB0\u672A\u9A8C\u8BC1");
  const width = posInt(scan.get("PixelsX"), "\u5217\u6570"), height = posInt(scan.get("PixelsY"), "\u884C\u6570"), levels = posInt(scan.get("PixelsZ"), "\u9AD8\u5EA6\u7EA7\u6570");
  if (!(width === 256 && height === 256 || width === 512 && height === 512) || levels !== 65536 || bytes.length !== HEADER + width * height * 2) return fail2("\u5C9B\u6D25\u6570\u636E\u5C3A\u5BF8\u6216\u957F\u5EA6\u672A\u9A8C\u8BC1");
  const name = required(signal, "Name"), direction = directionOf(required(signal, "Direction"));
  if (required(top, "DataName") !== `${name}${direction}` || !["Height", "Deflection"].includes(name)) return fail2("\u5C9B\u6D25\u4FE1\u53F7\u7C7B\u578B\u4E0D\u5339\u914D");
  const sizeX = lengthNm(scan.get("SizeX"), "X \u626B\u63CF\u8303\u56F4"), sizeY = lengthNm(scan.get("SizeY"), "Y \u626B\u63CF\u8303\u56F4");
  const z = required(scan, "SizeZ").match(/^([+\-\d.eE]+)\s*(nm|V)$/);
  if (!z || name === "Height" && z[2] !== "nm" || name === "Deflection" && z[2] !== "V") return fail2("\u5C9B\u6D25\u4FE1\u53F7\u5355\u4F4D\u672A\u9A8C\u8BC1");
  const range = number3(z[1], "\u4FE1\u53F7\u8303\u56F4");
  if (!(range > 0)) return fail2("\u4FE1\u53F7\u8303\u56F4\u65E0\u6548");
  const offset = required(scan, "OffsetZ").match(/^([+\-\d.eE]+)\s*(nm|um|µm|V)$/);
  if (!offset || number3(offset[1], "Z \u504F\u79FB") !== 0) return fail2("\u5C9B\u6D25\u975E\u96F6 Z \u504F\u79FB\u5C1A\u672A\u9A8C\u8BC1");
  const raw = new Uint16Array(width * height), view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  let min = 65535, max = 0;
  for (let i = 0; i < raw.length; i++) {
    const n = view.getUint16(HEADER + i * 2, true);
    raw[i] = n;
    min = Math.min(min, n);
    max = Math.max(max, n);
  }
  const minHeader = number3(required(top, "/MinValue"), "\u6700\u5C0F\u503C"), maxHeader = number3(required(top, "/MaxValue"), "\u6700\u5927\u503C");
  if (min !== minHeader || max !== maxHeader) return fail2("\u5C9B\u6D25\u50CF\u7D20\u8303\u56F4\u4E0E\u6587\u4EF6\u5934\u4E0D\u4E00\u81F4");
  const scale = name === "Height" ? range / (levels - 1) : null;
  const channel = { id: `${name}-${direction}`, label: name, direction, frameDirection: null, unit: scale === null ? null : "nm", matrix: scale === null ? null : rows(raw, width, height, scale, true, min), rawValues: raw, width, height, scanSizeXNm: sizeX, scanSizeYNm: sizeY, available: scale !== null, reason: scale === null ? "\u8BEF\u5DEE\u4FE1\u53F7\uFF08Deflection\uFF09\u4E0D\u662F\u9AD8\u5EA6\uFF0C\u7535\u538B\u6807\u5B9A\u5C1A\u672A\u4E0E\u5382\u5546\u5BFC\u51FA\u6838\u9A8C\u3002" : null, orientation: "\u6309\u914D\u5957\u5BFC\u51FA\u6838\u9A8C\u7684\u884C\u5E8F\u8BFB\u53D6\u3002" };
  return { format: "Shimadzu SPM-9700", version: "4.30", experimental: true, channels: [channel] };
}

// src/modules/afm/parser.ts
var NUMBER_PATTERN = /^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/;
var INVALID_TOKENS = /* @__PURE__ */ new Set([
  "",
  "nan",
  "na",
  "n/a",
  "null",
  "none",
  "inf",
  "+inf",
  "-inf",
  "infinity",
  "+infinity",
  "-infinity",
  "--",
  "---",
  "*****"
]);
function cleanToken(token) {
  return token.trim().replace(/^\uFEFF/, "");
}
function parseToken(token) {
  const clean = cleanToken(token);
  const normalized = clean.toLowerCase();
  if (INVALID_TOKENS.has(normalized)) {
    return { value: Number.NaN, isInvalid: true, isNumericLike: true };
  }
  if (!NUMBER_PATTERN.test(clean)) {
    return { value: Number.NaN, isInvalid: true, isNumericLike: false };
  }
  const value = Number(clean);
  return Number.isFinite(value) ? { value, isInvalid: false, isNumericLike: true } : { value: Number.NaN, isInvalid: true, isNumericLike: true };
}
function parseAFMMatrix(content, fileName) {
  const rows2 = [];
  const rowWidths = [];
  const skippedLines = [];
  let invalidCellCount = 0;
  const lines = content.split(/\r?\n/);
  lines.forEach((rawLine, index) => {
    const line = rawLine.trim();
    if (!line) {
      return;
    }
    const tokens = (rawLine.includes(",") ? rawLine.split(",") : rawLine.includes("	") ? rawLine.split("	") : line.split(/\s+/)).map(cleanToken);
    const row = [];
    let hasFiniteNumber = false;
    let nonNumericTokens = 0;
    let hasExplicitNumericToken = false;
    tokens.forEach((token) => {
      const parsed2 = parseToken(token);
      if (parsed2.isInvalid && parsed2.isNumericLike) {
        invalidCellCount += 1;
      }
      if (parsed2.isInvalid && !parsed2.isNumericLike) {
        nonNumericTokens += 1;
      }
      if (!parsed2.isInvalid) {
        hasFiniteNumber = true;
      }
      if (parsed2.isNumericLike && token !== "") hasExplicitNumericToken = true;
      row.push(parsed2.value);
    });
    if (row.length > 0 && (hasFiniteNumber || hasExplicitNumericToken || rows2.length > 0 && nonNumericTokens === 0)) {
      if (row.length > 2048 || rows2.length >= 2048) {
        throw new Error("\u77E9\u9635\u8D85\u8FC7 2048 \xD7 2048 \u50CF\u7D20\u7684\u5904\u7406\u4E0A\u9650\u3002");
      }
      invalidCellCount += nonNumericTokens;
      rows2.push(row);
      rowWidths.push(row.length);
      return;
    }
    skippedLines.push({ line: index + 1, text: rawLine.trim().slice(0, 160) });
  });
  if (rows2.length === 0) {
    throw new Error("\u672A\u627E\u5230\u53EF\u89E3\u6790\u7684 AFM \u6570\u5B57\u77E9\u9635\u3002\u8BF7\u786E\u8BA4\u6587\u4EF6\u5305\u542B\u4E8C\u7EF4\u6570\u5B57\u6570\u636E\u3002");
  }
  const columns = Math.max(...rowWidths);
  const matrix = rows2.map((row) => {
    if (row.length === columns) {
      return row;
    }
    return [...row, ...Array.from({ length: columns - row.length }, () => Number.NaN)];
  });
  const totalCells = matrix.length * columns;
  const finiteCount = matrix.reduce(
    (count, row) => count + row.reduce((rowCount, value) => rowCount + (Number.isFinite(value) ? 1 : 0), 0),
    0
  );
  const paddedInvalidCells = totalCells - finiteCount - invalidCellCount;
  const normalizedInvalidCount = invalidCellCount + Math.max(0, paddedInvalidCells);
  return {
    fileName,
    label: fileName.replace(/\.[^.]+$/, ""),
    matrix,
    shape: {
      rows: matrix.length,
      columns
    },
    diagnostics: {
      skippedLineCount: skippedLines.length,
      skippedLines: skippedLines.slice(0, 20),
      finiteCount,
      invalidCellCount: normalizedInvalidCount,
      finiteRatio: totalCells > 0 ? finiteCount / totalCells : 0,
      raggedRows: rows2.filter((row) => row.length !== columns).length,
      rowWidthMin: Math.min(...rowWidths),
      rowWidthMax: Math.max(...rowWidths)
    }
  };
}

// src/modules/afm/processor.ts
function finiteValues(matrix) {
  const values = [];
  matrix.forEach((row) => {
    row.forEach((value) => {
      if (Number.isFinite(value)) {
        values.push(value);
      }
    });
  });
  return values;
}
function percentile(sortedValues, fraction) {
  if (sortedValues.length === 0) {
    return Number.NaN;
  }
  if (sortedValues.length === 1) {
    return sortedValues[0];
  }
  const index = fraction * (sortedValues.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);
  if (lower === upper) {
    return sortedValues[lower];
  }
  const weight = index - lower;
  return sortedValues[lower] * (1 - weight) + sortedValues[upper] * weight;
}
function computeAFMStats(matrix) {
  const values = finiteValues(matrix);
  if (values.length === 0) {
    throw new Error("AFM \u77E9\u9635\u6CA1\u6709\u6709\u6548\u6570\u5B57\uFF0C\u65E0\u6CD5\u7EDF\u8BA1\u3002");
  }
  const sorted = [...values].sort((a, b) => a - b);
  const sum = values.reduce((total, value) => total + value, 0);
  const mean2 = sum / values.length;
  const variance = values.reduce((total, value) => total + (value - mean2) ** 2, 0) / values.length;
  const totalCells = matrix.reduce((total, row) => total + row.length, 0);
  return {
    finiteCount: values.length,
    invalidCount: totalCells - values.length,
    finiteRatio: totalCells > 0 ? values.length / totalCells : 0,
    min: sorted[0],
    max: sorted[sorted.length - 1],
    mean: mean2,
    median: percentile(sorted, 0.5),
    std: Math.sqrt(variance),
    p01: percentile(sorted, 0.01),
    p99: percentile(sorted, 0.99)
  };
}
function computeAFMDisplayRange(matrix, options) {
  const stats = computeAFMStats(matrix);
  if (options.mode === "manual" && Number.isFinite(options.manualMin) && Number.isFinite(options.manualMax) && Number(options.manualMax) > Number(options.manualMin)) {
    return { min: Number(options.manualMin), max: Number(options.manualMax) };
  }
  const range = options.mode === "full" ? { min: stats.min, max: stats.max } : { min: stats.p01, max: stats.p99 };
  if (range.min === range.max) {
    return { min: range.min - 0.5, max: range.max + 0.5 };
  }
  return range;
}
var afmDisplayFormatter = new Intl.NumberFormat("en-US", {
  useGrouping: false,
  minimumFractionDigits: 2,
  maximumFractionDigits: 2
});

// src/modules/afm/colormaps.ts
function hexToRgb(hex) {
  const clean = hex.replace("#", "");
  return [
    Number.parseInt(clean.slice(0, 2), 16),
    Number.parseInt(clean.slice(2, 4), 16),
    Number.parseInt(clean.slice(4, 6), 16)
  ];
}
function stops(colors4) {
  return colors4.map((color, index) => ({
    position: colors4.length === 1 ? 0 : index / (colors4.length - 1),
    color: hexToRgb(color)
  }));
}
var AFM_COLOR_MAPS = [
  {
    id: "afm-warm",
    label: "AFM warm",
    kind: "sequential",
    stops: stops(["#45280A", "#6B3A10", "#9B5524", "#C47A38", "#DFA64E", "#F0CD7E", "#FBF0D6"])
  },
  {
    id: "grayscale",
    label: "Grayscale",
    kind: "sequential",
    stops: stops(["#000000", "#3C3C3C", "#737373", "#B7B7B7", "#FFFFFF"])
  },
  {
    id: "copper",
    label: "Copper",
    kind: "sequential",
    stops: stops(["#150B04", "#5A2B13", "#9B5128", "#D28A52", "#F6D0A2"])
  },
  {
    id: "magma",
    label: "Magma",
    kind: "sequential",
    stops: stops(["#000004", "#3B0F70", "#8C2981", "#DE4968", "#FE9F6D", "#FCFDBF"])
  },
  {
    id: "inferno",
    label: "Inferno",
    kind: "sequential",
    stops: stops(["#000004", "#420A68", "#932667", "#DD513A", "#FCA50A", "#FCFFA4"])
  },
  {
    id: "viridis",
    label: "Viridis",
    kind: "sequential",
    stops: stops(["#440154", "#3B528B", "#21918C", "#5EC962", "#FDE725"])
  },
  {
    id: "blue-white-red",
    label: "Blue-white-red",
    kind: "diverging",
    stops: stops(["#313695", "#74ADD1", "#F7F7F7", "#F46D43", "#A50026"])
  }
];
function getAFMColorMap(id) {
  return AFM_COLOR_MAPS.find((colorMap) => colorMap.id === id) ?? AFM_COLOR_MAPS[0];
}
function sampleAFMColor(colorMapId, value) {
  const colorMap = getAFMColorMap(colorMapId);
  const t = Math.max(0, Math.min(1, value));
  for (let index = 0; index < colorMap.stops.length - 1; index += 1) {
    const current = colorMap.stops[index];
    const next = colorMap.stops[index + 1];
    if (t <= next.position) {
      const weight = (t - current.position) / (next.position - current.position || 1);
      return [
        Math.round(current.color[0] + (next.color[0] - current.color[0]) * weight),
        Math.round(current.color[1] + (next.color[1] - current.color[1]) * weight),
        Math.round(current.color[2] + (next.color[2] - current.color[2]) * weight)
      ];
    }
  }
  return colorMap.stops[colorMap.stops.length - 1].color;
}

// src/modules/afm/terrainProcessing.ts
function dimensions2(matrix) {
  if (!Array.isArray(matrix) || matrix.length === 0 || !Array.isArray(matrix[0]) || matrix[0].length === 0) {
    throw new Error("\u56FE\u50CF\u77E9\u9635\u4E3A\u7A7A\u3002");
  }
  const width = matrix[0].length;
  if (matrix.some((row) => !Array.isArray(row) || row.length !== width || row.some((value) => typeof value !== "number"))) {
    throw new Error("\u56FE\u50CF\u77E9\u9635\u5FC5\u987B\u4E3A\u7B49\u5BBD\u6570\u5B57\u77E9\u9635\u3002");
  }
  return { width, height: matrix.length };
}
function rectBounds(rect, width, height) {
  if (!rect) return { x0: 0, y0: 0, x1: width - 1, y1: height - 1 };
  if (![rect.x0, rect.y0, rect.x1, rect.y1].every(Number.isInteger)) throw new Error("\u53C2\u8003\u533A\u57DF\u5FC5\u987B\u4F7F\u7528\u6574\u6570\u50CF\u7D20\u5750\u6807\u3002");
  const result = { x0: Math.min(rect.x0, rect.x1), x1: Math.max(rect.x0, rect.x1), y0: Math.min(rect.y0, rect.y1), y1: Math.max(rect.y0, rect.y1) };
  if (result.x0 < 0 || result.y0 < 0 || result.x1 >= width || result.y1 >= height) throw new Error("\u53C2\u8003\u533A\u57DF\u8D85\u51FA\u56FE\u50CF\u8303\u56F4\u3002");
  return result;
}
function referenceSelector(matrix, options) {
  const { width, height } = dimensions2(matrix);
  const bounds = rectBounds(options.reference, width, height);
  if (options.maskMode && !options.mask) throw new Error("\u6307\u5B9A\u63A9\u819C\u6A21\u5F0F\u65F6\u5FC5\u987B\u63D0\u4F9B\u63A9\u819C\u3002");
  if (options.mask && (options.mask.length !== height || options.mask.some((row) => row.length !== width || row.some((value) => typeof value !== "boolean")))) {
    throw new Error("\u63A9\u819C\u5C3A\u5BF8\u5FC5\u987B\u4E0E\u56FE\u50CF\u4E00\u81F4\u3002");
  }
  const mode = options.maskMode ?? "include";
  if (mode !== "include" && mode !== "exclude") throw new Error("\u672A\u77E5\u63A9\u819C\u6A21\u5F0F\u3002");
  return (x, y) => x >= bounds.x0 && x <= bounds.x1 && y >= bounds.y0 && y <= bounds.y1 && (!options.mask || (mode === "include" ? options.mask[y][x] : !options.mask[y][x]));
}
function levelPlane(matrix, options = {}) {
  const { width, height } = dimensions2(matrix);
  const selected = referenceSelector(matrix, options);
  let count = 0, sumX = 0, sumY = 0, sumZ = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const z = matrix[y][x];
    if (Number.isFinite(z) && selected(x, y)) {
      count++;
      sumX += x;
      sumY += y;
      sumZ += z;
    }
  }
  if (count < 3) throw new Error("\u5E73\u9762\u62DF\u5408\u81F3\u5C11\u9700\u8981\u4E09\u4E2A\u6709\u6548\u53C2\u8003\u70B9\u3002");
  const mx = sumX / count, my = sumY / count, mz = sumZ / count;
  let xx = 0, xy = 0, yy = 0, xz = 0, yz = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const z = matrix[y][x];
    if (Number.isFinite(z) && selected(x, y)) {
      const dx = x - mx, dy = y - my, dz = z - mz;
      xx += dx * dx;
      xy += dx * dy;
      yy += dy * dy;
      xz += dx * dz;
      yz += dy * dz;
    }
  }
  const determinant = xx * yy - xy * xy;
  if (!Number.isFinite(determinant) || determinant <= Math.max(1, xx * yy) * 1e-12) throw new Error("\u53C2\u8003\u70B9\u5171\u7EBF\u6216\u5206\u5E03\u4E0D\u8DB3\uFF0C\u65E0\u6CD5\u62DF\u5408\u5E73\u9762\u3002");
  const a = (xz * yy - yz * xy) / determinant, b = (yz * xx - xz * xy) / determinant, c = mz - a * mx - b * my;
  if (![a, b, c].every(Number.isFinite)) throw new Error("\u5E73\u9762\u62DF\u5408\u7ED3\u679C\u65E0\u6548\u3002");
  return { matrix: matrix.map((row, y) => row.map((z, x) => Number.isFinite(z) ? z - (a * x + b * y + c) : Number.NaN)), plane: { a, b, c, count } };
}
function surfaceRoughness(matrix, reference) {
  const { width, height } = dimensions2(matrix), bounds = rectBounds(reference, width, height);
  let count = 0, invalidCount = 0, mean2 = 0;
  for (let y = bounds.y0; y <= bounds.y1; y++) for (let x = bounds.x0; x <= bounds.x1; x++) {
    const z = matrix[y][x];
    if (!Number.isFinite(z)) {
      invalidCount++;
      continue;
    }
    count++;
    mean2 += (z - mean2) / count;
  }
  if (!count || !Number.isFinite(mean2)) throw new Error("\u9009\u533A\u6CA1\u6709\u6709\u6548\u6570\u636E\u3002");
  let absolute = 0, squared = 0;
  for (let y = bounds.y0; y <= bounds.y1; y++) for (let x = bounds.x0; x <= bounds.x1; x++) {
    const z = matrix[y][x];
    if (Number.isFinite(z)) {
      const d = z - mean2;
      absolute += Math.abs(d);
      squared += d * d;
    }
  }
  const sa = absolute / count, sq = Math.sqrt(squared / count);
  if (![sa, sq].every(Number.isFinite)) throw new Error("\u7C97\u7CD9\u5EA6\u7ED3\u679C\u65E0\u6548\u3002");
  return { mean: mean2, sa, sq, count, invalidCount };
}

// src/modules/electron/semAcquisition.ts
var decimal = "[0-9]+(?:[.,][0-9]+)?";
var lengthUnit = "(?:nm|\xB5m|\u03BCm|um|mm)";
var lengthValue = new RegExp(`^(${decimal})\\s*(${lengthUnit})$`, "i");
var number4 = (value) => value && new RegExp(`^${decimal}$`).test(value) ? Number(value.replace(",", ".")) : NaN;
function scanMetadata(image, scanWidth, scanHeight, field) {
  if (scanWidth !== image.width || !Number.isInteger(scanHeight) || scanHeight < image.height * 0.8 || scanHeight > image.height) return {};
  const scanROI = { x: 0, y: 0, width: scanWidth, height: scanHeight };
  const match = lengthValue.exec(field ?? "");
  if (!match) return { scanROI };
  const value = number4(match[1]), unit = match[2].toLowerCase();
  const pitch = value * (unit === "nm" ? 1 : unit === "mm" ? 1e6 : 1e3) / scanWidth;
  if (!(pitch > 0 && Number.isFinite(pitch))) return { scanROI };
  return { scanROI, calibration: { x: pitch, y: pitch, unit: "nm", source: `HFW ${field} / ${scanWidth} px\uFF1B\u6309\u65B9\u50CF\u7D20\u6362\u7B97` } };
}
function readSEMPrivateTag(bytes, image) {
  if (bytes.length > 16384) return;
  let text2;
  try {
    text2 = new TextDecoder("gb18030", { fatal: true }).decode(bytes).replace(/\0+$/, "");
  } catch {
    return;
  }
  if (!text2.startsWith("[Beam]") || text2.includes("\0")) return;
  const fields3 = /* @__PURE__ */ new Map(), sections = /* @__PURE__ */ new Set();
  let section = "";
  for (const row of text2.split(/\r?\n/)) {
    const line = row.trim();
    if (!line) continue;
    const header = /^\[([a-z]+)\]$/i.exec(line);
    if (header) {
      section = header[1];
      if (sections.has(section)) return;
      sections.add(section);
      continue;
    }
    const entry = /^([a-z][a-z0-9]*)=(.*)$/i.exec(line);
    if (!section || !entry) return;
    const key = `${section}.${entry[1]}`;
    if (fields3.has(key)) return;
    fields3.set(key, entry[2]);
  }
  const get = (key) => fields3.get(key);
  if (get("System.Version") !== "2.6" || !/^3\.2\.3\.\d+$/.test(get("System.SoftwareVersion") ?? "") || !/^SEM(?:4000|5000)$/.test(get("System.ProductName") ?? "")) return;
  const scanWidth = number4(get("Scan.ResolutionX")), scanHeight = number4(get("Scan.ResolutionY"));
  const metadata = scanMetadata(image, scanWidth, scanHeight, get("Beam.HFW"));
  if (!metadata.scanROI) return;
  const displayed = [];
  const add = (label, value) => {
    if (value) displayed.push({ label, value });
  };
  const addNumber = (label, key, unit, factor = 1) => {
    const value = number4(get(key));
    if (Number.isFinite(value) && value > 0) add(label, `${value * factor}${unit ? ` ${unit}` : ""}`);
  };
  const detector = get("Detector.DetectorName");
  if (/^[\w /-]{1,24}$/.test(detector ?? "")) add("\u63A2\u6D4B\u5668", detector);
  addNumber("\u52A0\u901F\u7535\u538B", "HV.HvVoltage", "kV", 1e-3);
  addNumber("\u5DE5\u4F5C\u8DDD\u79BB", "Beam.WD", "mm");
  if (metadata.calibration) add("\u6C34\u5E73\u89C6\u573A", get("Beam.HFW")?.replace("\u03BC", "\xB5"));
  const magnification = number4(get("Beam.VisibleMultiple"));
  if (magnification > 0) add("\u6807\u79F0\u500D\u7387", `\xD7${magnification}`);
  addNumber("\u50CF\u7D20\u9A7B\u7559\u65F6\u95F4", "Scan.PointTime", "\xB5s");
  add("\u91C7\u96C6\u5C3A\u5BF8", `${scanWidth} \xD7 ${scanHeight} px`);
  return { source: "tiff-34682", fields: displayed, ...metadata };
}
function findSEMFooter(image) {
  const { width, height, pixels } = image;
  if (width < 320 || height < 240) return;
  const stride = Math.max(1, Math.floor(width / 120));
  let previous = 0, bestDifference = 36, best, uniform = 0, runs = 0;
  for (let y = Math.floor(height * 0.8); y < height; y++) {
    const row = [];
    for (let x = stride; x < width - stride; x += stride) row.push(pixels[y * width + x]);
    row.sort((a, b) => a - b);
    const middle = row[Math.floor(row.length / 2)];
    const close = row.filter((value) => Math.abs(value - middle) <= 6).length / row.length;
    if (close > 0.85 && Math.abs(previous - middle) > bestDifference && y > height * 0.8 && height - y >= 20) {
      best = y;
      bestDifference = Math.abs(previous - middle);
      uniform = 0;
      runs = 0;
    }
    if (best !== void 0) {
      runs++;
      if (close > 0.67) uniform++;
    }
    previous = middle;
  }
  return runs >= 20 && uniform / runs >= 0.8 ? best : void 0;
}

// src/modules/electron/tiffLzw.ts
function decodeTiffLZW(input, expectedBytes) {
  if (!Number.isSafeInteger(expectedBytes) || expectedBytes < 1 || expectedBytes > 134217728) throw new Error("TIFF LZW \u89E3\u538B\u5C3A\u5BF8\u65E0\u6548\u6216\u8D85\u9650\u3002");
  const output = new Uint8Array(expectedBytes), prefix = new Uint16Array(4096), suffix = new Uint8Array(4096), stack = new Uint8Array(4097);
  let at2 = 0, pending = 0, pendingBits = 0, width = 9, next = 258, previous = -1, first = 0, written = 0, started = false;
  const readCode = () => {
    while (pendingBits < width) {
      if (at2 === input.length) throw new Error("TIFF LZW \u5DF2\u622A\u65AD\u6216\u7F3A\u5C11\u7ED3\u675F\u7801\u3002");
      pending = pending << 8 | input[at2++];
      pendingBits += 8;
    }
    pendingBits -= width;
    const code = pending >>> pendingBits & (1 << width) - 1;
    pending &= (1 << pendingBits) - 1;
    return code;
  };
  while (true) {
    let code = readCode();
    if (!started && code !== 256) throw new Error("TIFF LZW \u6BCF\u6BB5\u5FC5\u987B\u4EE5\u6E05\u8868\u7801\u5F00\u59CB\u3002");
    started = true;
    if (code === 256) {
      width = 9;
      next = 258;
      previous = -1;
      continue;
    }
    if (code === 257) {
      if (written !== expectedBytes) throw new Error("TIFF LZW \u89E3\u538B\u957F\u5EA6\u4E0E\u56FE\u50CF\u5C3A\u5BF8\u4E0D\u7B26\u3002");
      if (at2 !== input.length || pending !== 0) throw new Error("TIFF LZW \u7ED3\u675F\u7801\u540E\u542B\u989D\u5916\u6570\u636E\u3002");
      return output;
    }
    if (previous < 0) {
      if (code > 255) throw new Error("TIFF LZW \u6E05\u8868\u540E\u7684\u9996\u7801\u65E0\u6548\u3002");
      if (written === expectedBytes) throw new Error("TIFF LZW \u89E3\u538B\u6570\u636E\u8D85\u8FC7\u58F0\u660E\u5C3A\u5BF8\u3002");
      output[written++] = code;
      first = code;
      previous = code;
      continue;
    }
    const incoming = code;
    let count = 0;
    if (code === next) {
      stack[count++] = first;
      code = previous;
    } else if (code > next) throw new Error("TIFF LZW \u5B57\u5178\u7801\u65E0\u6548\u3002");
    while (code > 255) {
      if (code >= next || count >= 4096) throw new Error("TIFF LZW \u5B57\u5178\u94FE\u65E0\u6548\u3002");
      stack[count++] = suffix[code];
      code = prefix[code];
    }
    first = code;
    stack[count++] = first;
    if (written + count > expectedBytes) throw new Error("TIFF LZW \u89E3\u538B\u6570\u636E\u8D85\u8FC7\u58F0\u660E\u5C3A\u5BF8\u3002");
    while (count) output[written++] = stack[--count];
    if (next < 4096) {
      prefix[next] = previous;
      suffix[next] = first;
      next++;
      if (width < 12 && next === (1 << width) - 1) width++;
    }
    previous = incoming;
  }
}

// src/modules/electron/calibrationMetadata.ts
var MAX_CALIBRATION_DESCRIPTION_BYTES = 262144;
var positive = (n) => n !== void 0 && Number.isFinite(n) && n > 0;
var number5 = (text2) => text2 !== void 0 && /^[+]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(text2) ? Number(text2) : NaN;
function nmFactor(unit) {
  const value = unit?.trim().replace(/\\u00[bB]5/g, "\xB5").toLowerCase();
  return value ? { pm: 1e-3, nm: 1, um: 1e3, "\xB5m": 1e3, "\u03BCm": 1e3, micron: 1e3, micrometer: 1e3, micrometre: 1e3, mm: 1e6, cm: 1e7, m: 1e9, "\xE5": 0.1, angstrom: 0.1 }[value] ?? NaN : NaN;
}
function valid(x, y, source) {
  return positive(x) && positive(y) ? { x, y, unit: "nm", source } : void 0;
}
function omeAttributes(xml2) {
  if (xml2.length > MAX_CALIBRATION_DESCRIPTION_BYTES || /<!DOCTYPE|<!ENTITY/i.test(xml2)) return;
  const tags = xml2.match(/<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<[^>]*>/g) ?? [];
  if (tags.length > 2048) return;
  const stack = [];
  let root = false, images = 0, pixels, closed = false;
  for (const tag of tags) {
    if (tag.startsWith("<!--") || tag.startsWith("<?xml ")) continue;
    if (tag.startsWith("<?") || tag.startsWith("<!")) return;
    if (tag.startsWith("</")) {
      const name2 = /^<\/([\w:.-]+)\s*>$/.exec(tag)?.[1];
      if (!name2 || stack.pop() !== name2) return;
      if (!stack.length) closed = true;
      continue;
    }
    const head = /^<([\w:.-]+)([\s\S]*?)(\/?)>$/.exec(tag);
    if (!head || closed) return;
    const [, name, body, selfClosed] = head, attrs = {};
    const pattern = /\s+([\w:.-]+)\s*=\s*(["'])(.*?)\2/gy;
    let at2 = 0;
    while (at2 < body.length) {
      if (!body.slice(at2).trim()) break;
      pattern.lastIndex = at2;
      const match = pattern.exec(body);
      if (!match || attrs[match[1]] !== void 0) return;
      const value = match[3].replace(/&(?:amp|lt|gt|quot|apos|#\d+|#x[\da-fA-F]+);/g, (entity) => {
        if (entity.startsWith("&#")) {
          const n = entity.startsWith("&#x") ? parseInt(entity.slice(3, -1), 16) : parseInt(entity.slice(2, -1), 10);
          return n > 0 && n <= 1114111 && !(n >= 55296 && n <= 57343) ? String.fromCodePoint(n) : "\0";
        }
        return { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" }[entity];
      });
      if (value.includes("\0") || /&[^\s]*;/.test(value)) return;
      attrs[match[1]] = value;
      at2 = pattern.lastIndex;
    }
    if (!root) {
      if (name !== "OME" || !/^https?:\/\/www\.openmicroscopy\.org\/Schemas\/OME\/2016-06$/.test(attrs.xmlns ?? "")) return;
      root = true;
    }
    if (name === "Image" && stack.join("/") === "OME") {
      images++;
      if (images > 1) return;
    }
    if (name === "Pixels" && stack.join("/") === "OME/Image") {
      if (pixels) return;
      pixels = attrs;
    }
    if (name === "TiffData" && stack.join("/") === "OME/Image/Pixels" && (["IFD", "FirstZ", "FirstC", "FirstT"].some((key) => attrs[key] !== void 0 && number5(attrs[key]) !== 0) || attrs.PlaneCount !== void 0 && number5(attrs.PlaneCount) !== 1)) return;
    if (name === "BinData" && stack.join("/") === "OME/Image/Pixels") return;
    if (name === "UUID" && stack.join("/") === "OME/Image/Pixels/TiffData") return;
    if (!selfClosed) {
      stack.push(name);
      if (stack.length > 32) return;
    }
  }
  return root && closed && !stack.length && images === 1 ? pixels : void 0;
}
function readTIFFSpatialCalibration(input) {
  const description = input.description?.replace(/\0+$/, "").trim();
  const none = (reason = "\u7269\u7406\u50CF\u7D20\u5C3A\u5BF8\u672A\u77E5\uFF1BTIFF DPI \u672A\u7528\u4F5C\u6837\u54C1\u6807\u5B9A\u3002") => ({ notes: [reason] });
  if (!description) return none();
  if (description.length > MAX_CALIBRATION_DESCRIPTION_BYTES) return none("TIFF\u63CF\u8FF0\u8D85\u8FC7\u6807\u5B9A\u8BFB\u53D6\u9884\u7B97\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
  if (/^ImageJ=/.test(description)) {
    const fields3 = {};
    for (const row of description.split(/\r?\n/)) {
      const match = /^([^=]+)=(.*)$/.exec(row);
      if (!match) continue;
      const key = match[1].trim().toLowerCase();
      if (fields3[key] !== void 0) return none("ImageJ\u5143\u6570\u636E\u5B57\u6BB5\u91CD\u590D\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
      fields3[key] = match[2].trim();
    }
    if (fields3.images !== void 0 && number5(fields3.images) !== 1 || ["channels", "slices", "frames"].some((key) => fields3[key] !== void 0 && number5(fields3[key]) !== 1)) return none("ImageJ\u63CF\u8FF0\u542B\u591A\u5E45/\u591A\u7EF4\u6570\u636E\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\uFF0C\u8BF7\u5BFC\u51FA\u5355\u5E45\u3002");
    const factor = nmFactor(fields3.unit);
    if (!positive(factor) || !positive(input.xResolution) || !positive(input.yResolution) || input.resolutionUnit !== 1) return none("ImageJ\u7269\u7406\u5355\u4F4D\u3001\u53CC\u8F74\u5206\u8FA8\u7387\u6216ResolutionUnit\u4E0D\u5B8C\u6574/\u4E0D\u53D7\u652F\u6301\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
    if (fields3.yunit !== void 0 && nmFactor(fields3.yunit) !== factor) return none("ImageJ\u53CC\u8F74\u5355\u4F4D\u51B2\u7A81\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
    const calibration = valid(factor / input.xResolution, factor / input.yResolution, `ImageJ TIFF: unit=${fields3.unit}; XResolution=${input.xResolution}; YResolution=${input.yResolution}; ResolutionUnit=1`);
    return calibration ? { calibration, notes: ["\u5DF2\u8BFB\u53D6ImageJ\u660E\u786E\u79D1\u5B66\u5355\u4F4D\u53CA\u53CC\u8F74\u50CF\u7D20\u6807\u5B9A\uFF1B\u666E\u901A\u6253\u5370DPI\u672A\u7528\u4E8E\u6837\u54C1\u5C3A\u5EA6\u3002"] } : none("ImageJ\u6807\u5B9A\u6362\u7B97\u8D85\u51FA\u6709\u9650\u6B63\u6570\u8303\u56F4\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u3002");
  }
  if (/^<\?xml\b|^<OME\b/.test(description)) {
    const attrs = omeAttributes(description);
    if (!attrs) return none("OME\u5143\u6570\u636E\u4E0D\u662F\u53D7\u652F\u6301\u7684\u5355\u56FE2016-06\u5E03\u5C40\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
    if (number5(attrs.SizeX) !== input.width || number5(attrs.SizeY) !== input.height || ["SizeZ", "SizeC", "SizeT"].some((key) => number5(attrs[key]) !== 1)) return none("OME\u5C3A\u5BF8\u4E0E\u5F53\u524D\u5355\u5E45\u56FE\u50CF\u4E0D\u4E00\u81F4\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
    const fx = nmFactor(attrs.PhysicalSizeXUnit), fy = nmFactor(attrs.PhysicalSizeYUnit);
    const calibration = valid(number5(attrs.PhysicalSizeX) * fx, number5(attrs.PhysicalSizeY) * fy, `OME 2016-06: PhysicalSizeX=${attrs.PhysicalSizeX} ${attrs.PhysicalSizeXUnit}; PhysicalSizeY=${attrs.PhysicalSizeY} ${attrs.PhysicalSizeYUnit}`);
    return calibration ? { calibration, notes: ["\u5DF2\u8BFB\u53D6OME\u5355\u5E45\u56FE\u660E\u786EPhysicalSizeX/Y\u53CA\u5355\u4F4D\uFF1BTIFF\u6253\u5370DPI\u672A\u7528\u4E8E\u6837\u54C1\u5C3A\u5EA6\u3002"] } : none("OME\u7F3A\u5C11\u6709\u6548\u53CC\u8F74\u7269\u7406\u50CF\u7D20\u5C3A\u5BF8\u6216\u660E\u786E\u5355\u4F4D\uFF1B\u672A\u81EA\u52A8\u5E94\u7528\u6807\u5B9A\u3002");
  }
  return none();
}

// src/modules/electron/parser.ts
var MAX_BYTES4 = EM_MAX_FILE_BYTES;
var MAX_MB2 = Math.round(MAX_BYTES4 / 1048576);
function checkBuffer(buffer) {
  if (!buffer.byteLength || buffer.byteLength > MAX_BYTES4) throw new Error(`\u6587\u4EF6\u5FC5\u987B\u975E\u7A7A\u4E14\u4E0D\u8D85\u8FC7 ${MAX_MB2} MB\u3002`);
}
function dimensions3(width, height) {
  if (!Number.isInteger(width) || !Number.isInteger(height) || width < 1 || height < 1 || width > EM_MAX_SIDE || height > EM_MAX_SIDE || width * height > EM_MAX_PIXELS) throw new Error(`\u56FE\u50CF\u6BCF\u8FB9\u6700\u591A ${EM_MAX_SIDE} px\uFF0C\u603B\u50CF\u7D20\u6700\u591A ${EM_MAX_PIXELS}\u3002`);
}
function isTIFF(bytes) {
  return bytes.length >= 4 && (bytes[0] === 73 && bytes[1] === 73 || bytes[0] === 77 && bytes[1] === 77);
}
function isPNG(bytes) {
  return [137, 80, 78, 71, 13, 10, 26, 10].every((n, i) => bytes[i] === n);
}
function parseEMBuffer(buffer, name, retainRGB = false) {
  checkBuffer(buffer);
  const bytes = new Uint8Array(buffer);
  if (isTIFF(bytes)) return parseTIFF(buffer, retainRGB);
  if (isPNG(bytes)) throw new Error("PNG \u9700\u8981\u5F02\u6B65\u89E3\u7801\uFF0C\u8BF7\u4F7F\u7528\u6A21\u5757\u5185\u6587\u4EF6\u52A0\u8F7D\u5165\u53E3\u3002");
  if (isJpegBytes(bytes)) throw new Error("JPEG \u9700\u8981\u5F02\u6B65\u89E3\u7801\uFF0C\u8BF7\u4F7F\u7528\u6A21\u5757\u5185\u6587\u4EF6\u52A0\u8F7D\u5165\u53E3\u3002");
  if (!/\.(csv|tsv|txt)$/i.test(name)) throw new Error("\u672A\u8BC6\u522B\u7684\u56FE\u50CF\u683C\u5F0F\u3002\u5F53\u524D\u652F\u6301\u9650\u5B9A TIFF\u30018-bit PNG\u3001JPEG \u548C\u7EAF\u6570\u503C\u77E9\u9635\uFF1BDM3/DM4/EMD \u7B49\u539F\u751F\u5E03\u5C40\u5C1A\u672A\u9A8C\u8BC1\u3002");
  let text2;
  try {
    text2 = new TextDecoder("utf-8", { fatal: true }).decode(buffer).replace(/^\uFEFF/, "");
  } catch {
    throw new Error("\u6570\u503C\u77E9\u9635\u5FC5\u987B\u4E3A UTF-8 \u6587\u672C\u3002");
  }
  if (text2.includes("\0")) throw new Error("\u6587\u4EF6\u542B\u4E8C\u8FDB\u5236\u5185\u5BB9\uFF0C\u4E0D\u80FD\u6309\u6587\u672C\u77E9\u9635\u8BFB\u53D6\u3002");
  const lines = text2.trim().split(/\r?\n/);
  if (lines.length < 2) throw new Error("\u8BF7\u52A0\u8F7D\u81F3\u5C11 2 \u884C\u30012 \u5217\u7684\u56FE\u50CF\u77E9\u9635\uFF1B\u4E00\u7EF4\u8C31\u4E0D\u80FD\u4F5C\u4E3A\u56FE\u50CF\u3002");
  const comma = lines[0].includes(","), tab = !comma && lines[0].includes("	");
  let width = 0, pixels;
  for (let y = 0; y < lines.length; y++) {
    const line = lines[y].trim();
    if (!line) throw new Error(`\u77E9\u9635\u7B2C ${y + 1} \u884C\u4E3A\u7A7A\u3002`);
    const parts = comma ? line.split(",") : tab ? line.split("	") : line.split(/\s+/);
    if (!width) {
      width = parts.length;
      dimensions3(width, lines.length);
      if (width < 2) throw new Error("\u56FE\u50CF\u77E9\u9635\u81F3\u5C11\u9700\u8981\u4E24\u5217\uFF0C\u4E0D\u80FD\u52A0\u8F7D\u4E00\u7EF4\u8C31\u3002");
      pixels = new Float64Array(width * lines.length);
    }
    if (parts.length !== width) throw new Error(`\u77E9\u9635\u7B2C ${y + 1} \u884C\u5217\u6570\u4E0D\u4E00\u81F4\u3002`);
    for (let x = 0; x < parts.length; x++) {
      const token = parts[x].trim();
      if (!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(token)) throw new Error(`\u77E9\u9635\u7B2C ${y + 1} \u884C\u542B\u7A7A\u503C\u3001\u975E\u6570\u5B57\u6216\u8868\u5934\uFF1B\u8BF7\u5BFC\u51FA\u7EAF\u6570\u503C\u77E9\u9635\u3002`);
      const value = Number(token);
      if (!Number.isFinite(value)) throw new Error(`\u77E9\u9635\u7B2C ${y + 1} \u884C\u5B58\u5728\u8D85\u8303\u56F4\u6570\u5B57\u3002`);
      pixels[y * width + x] = value;
    }
  }
  const image = { width, height: lines.length, pixels, format: "UTF-8 numeric matrix", notes: ["\u6309\u539F\u59CB\u6587\u672C\u884C\u5217\u987A\u5E8F\u8BFB\u53D6\uFF1B\u4E0D\u81EA\u52A8\u63A8\u6D4B\u7269\u7406\u5355\u4F4D\u6216\u56FE\u50CF\u5B9E\u9A8C\u7C7B\u578B\u3002"] };
  validateImage(image);
  return image;
}
function parseTIFF(buffer, retainRGB) {
  const view = new DataView(buffer), little = view.getUint8(0) === 73;
  const bounds = (offset, length) => {
    if (!Number.isSafeInteger(offset) || !Number.isSafeInteger(length) || offset < 0 || length < 0 || offset + length > buffer.byteLength) throw new Error("TIFF \u8BB0\u5F55\u8D8A\u754C\u6216\u6587\u4EF6\u5DF2\u622A\u65AD\u3002");
  };
  const u16 = (offset) => {
    bounds(offset, 2);
    return view.getUint16(offset, little);
  };
  const u32 = (offset) => {
    bounds(offset, 4);
    return view.getUint32(offset, little);
  };
  bounds(0, 8);
  const magic2 = u16(2);
  if (magic2 === 43) throw new Error("\u6682\u4E0D\u652F\u6301 BigTIFF\uFF1B\u8BF7\u5BFC\u51FA\u5355\u5E45\u672A\u538B\u7F29\u7070\u5EA6 TIFF\u3002");
  if (magic2 !== 42) throw new Error("\u672A\u77E5 TIFF \u9B54\u6570\uFF0C\u4E0D\u80FD\u6309\u540E\u7F00\u63A8\u6D4B\u5E03\u5C40\u3002");
  const ifd = u32(4);
  if (ifd < 8) throw new Error("TIFF \u56FE\u50CF\u76EE\u5F55\u5730\u5740\u65E0\u6548\u3002");
  const count = u16(ifd);
  if (!count || count > 256) throw new Error("TIFF \u56FE\u50CF\u76EE\u5F55\u6761\u76EE\u6570\u5F02\u5E38\u3002");
  bounds(ifd + 2, count * 12 + 4);
  if (u32(ifd + 2 + count * 12) !== 0) throw new Error("\u5F53\u524D\u53EA\u8BFB\u53D6\u5355\u5E45 TIFF\uFF1B\u591A\u9875\u6216\u591A\u626B\u63CF\u6587\u4EF6\u8BF7\u9010\u5E45\u5BFC\u51FA\uFF0C\u4E0D\u4F1A\u53EA\u5BFC\u5165\u7B2C\u4E00\u9875\u3002");
  const tags = /* @__PURE__ */ new Map();
  const typeBytes = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };
  for (let i = 0; i < count; i++) {
    const at2 = ifd + 2 + i * 12, tag = u16(at2), type = u16(at2 + 2), n = u32(at2 + 4), size = typeBytes[type];
    if (!size || !n || n > MAX_BYTES4 / size) throw new Error("TIFF \u5B57\u6BB5\u7C7B\u578B\u6216\u957F\u5EA6\u4E0D\u53D7\u652F\u6301\u3002");
    const length = n * size, offset = length <= 4 ? at2 + 8 : u32(at2 + 8);
    bounds(offset, length);
    if (tags.has(tag)) throw new Error("TIFF \u542B\u91CD\u590D\u5B57\u6BB5\uFF0C\u5E03\u5C40\u4E0D\u660E\u786E\u3002");
    tags.set(tag, { type, count: n, offset });
  }
  const values = (tag, fallback) => {
    const field = tags.get(tag);
    if (!field) {
      if (fallback !== void 0) return [fallback];
      throw new Error(`TIFF \u7F3A\u5C11\u5FC5\u8981\u5B57\u6BB5 ${tag}\u3002`);
    }
    if (![1, 3, 4].includes(field.type) || field.count > EM_MAX_SIDE + 1) throw new Error(`TIFF \u5B57\u6BB5 ${tag} \u7684\u6574\u6570\u5E03\u5C40\u4E0D\u652F\u6301\u3002`);
    return Array.from({ length: field.count }, (_, i) => field.type === 1 ? view.getUint8(field.offset + i) : field.type === 3 ? u16(field.offset + i * 2) : u32(field.offset + i * 4));
  };
  const scalar2 = (tag, fallback) => {
    const v = values(tag, fallback);
    if (v.length !== 1) throw new Error(`TIFF \u5B57\u6BB5 ${tag} \u5FC5\u987B\u4E3A\u5355\u503C\u3002`);
    return v[0];
  };
  const width = scalar2(256), height = scalar2(257);
  dimensions3(width, height);
  const bitDepths = values(258, 1), compression = scalar2(259, 1), photo = scalar2(262), samples = scalar2(277, 1), orientation = scalar2(274, 1);
  const sampleFormats = values(339, 1), sampleFormat = sampleFormats[0], bits = bitDepths[0], predictor = scalar2(317, 1);
  const rgb = samples === 3 && photo === 2;
  if (![1, 5].includes(compression)) throw new Error(`\u6682\u4E0D\u652F\u6301 TIFF \u538B\u7F29\u4EE3\u7801 ${compression}\uFF1B\u8BF7\u5BFC\u51FA\u672A\u538B\u7F29\u6216\u6807\u51C6 LZW TIFF\u3002`);
  if (tags.has(338) || !(samples === 1 && [0, 1].includes(photo) || rgb)) throw new Error("TIFF \u4EC5\u652F\u6301\u5355\u901A\u9053\u7070\u5EA6\u6216\u65E0\u989D\u5916\u901A\u9053\u7684 RGB8\uFF1B\u8C03\u8272\u677F\u3001alpha \u6216\u5176\u4ED6\u901A\u9053\u5E03\u5C40\u4E0D\u652F\u6301\u3002");
  if (bitDepths.length !== samples || bitDepths.some((v) => v !== bits) || ![1, samples].includes(sampleFormats.length) || sampleFormats.some((v) => v !== sampleFormat)) throw new Error("TIFF \u5404\u901A\u9053\u4F4D\u6DF1/\u6837\u672C\u683C\u5F0F\u5FC5\u987B\u4E00\u81F4\u4E14\u5B57\u6BB5\u6570\u91CF\u5339\u914D\u3002");
  if (rgb && (bits !== 8 || sampleFormat !== 1)) throw new Error("RGB TIFF \u5F53\u524D\u53EA\u652F\u6301\u6BCF\u901A\u9053 8-bit \u65E0\u7B26\u53F7\u6574\u6570\uFF1B\u4E0D\u4F1A\u9759\u9ED8\u622A\u65AD\u66F4\u9AD8\u4F4D\u6DF1\u3002");
  if (orientation !== 1) throw new Error("TIFF Orientation \u4E0D\u662F\u5DE6\u4E0A\u8D77\u70B9\uFF1B\u8BF7\u5148\u7531\u539F\u8F6F\u4EF6\u6309\u539F\u4F4D\u6DF1\u8F6C\u6B63\u5BFC\u51FA\u3002");
  if (scalar2(266, 1) !== 1 || scalar2(284, 1) !== 1 || tags.has(322) || tags.has(323) || tags.has(324) || tags.has(325)) throw new Error("TIFF \u4F4D\u987A\u5E8F\u3001\u5E73\u9762\u6216 tile \u5E03\u5C40\u6682\u4E0D\u652F\u6301\uFF1B\u8BF7\u5BFC\u51FA\u666E\u901A chunky strip \u56FE\u50CF\u3002");
  if (tags.has(330)) throw new Error("TIFF \u542B\u5B50\u56FE\u50CF\u76EE\u5F55\uFF0C\u5F53\u524D\u4E0D\u8BFB\u53D6\u542B\u591A\u56FE\u5C42/\u9884\u89C8\u7684\u5E03\u5C40\u3002");
  if (!(sampleFormat === 1 && [8, 16, 32].includes(bits) || sampleFormat === 2 && [8, 16, 32].includes(bits) || sampleFormat === 3 && [32, 64].includes(bits))) throw new Error(`\u6682\u4E0D\u652F\u6301 TIFF SampleFormat=${sampleFormat}\u3001BitsPerSample=${bits}\u3002`);
  if (!(predictor === 1 || predictor === 2 && compression === 5 && sampleFormat === 1 && [8, 16].includes(bits))) throw new Error("TIFF \u9884\u6D4B\u5668\u4EC5\u652F\u6301\u65E0\u9884\u6D4B\u6216 LZW \u4E0B\u7684 uint8/uint16 \u6C34\u5E73\u5DEE\u5206\u3002");
  const offsets = values(273), counts = values(279), rowsPerStrip = scalar2(278, 4294967295), bytesPerSample = bits / 8;
  if (rowsPerStrip < 1 || offsets.length !== Math.ceil(height / rowsPerStrip) || counts.length !== offsets.length) throw new Error("TIFF strip \u6570\u91CF\u4E0E\u56FE\u50CF\u5C3A\u5BF8\u4E0D\u4E00\u81F4\u3002");
  const ranges = offsets.map((offset, i) => {
    const rows2 = Math.min(rowsPerStrip, height - i * rowsPerStrip), length = rows2 * width * bytesPerSample * samples;
    if (!counts[i] || compression === 1 && counts[i] !== length) throw new Error("TIFF strip \u5B57\u8282\u6570\u4E0E\u58F0\u660E\u4F4D\u6DF1/\u5C3A\u5BF8\u4E0D\u5339\u914D\u3002");
    bounds(offset, counts[i]);
    if (offset < 8) throw new Error("TIFF \u50CF\u7D20\u6BB5\u5730\u5740\u65E0\u6548\u3002");
    return { start: offset, end: offset + counts[i] };
  }).sort((a, b) => a.start - b.start);
  for (let i = 1; i < ranges.length; i++) if (ranges[i].start < ranges[i - 1].end) throw new Error("TIFF \u50CF\u7D20\u6BB5\u76F8\u4E92\u91CD\u53E0\uFF0C\u62D2\u7EDD\u8BFB\u53D6\u3002");
  for (const range of ranges) if (range.start < ifd + 2 + count * 12 + 4 && range.end > ifd) throw new Error("TIFF \u50CF\u7D20\u6BB5\u4E0E\u56FE\u50CF\u76EE\u5F55\u91CD\u53E0\u3002");
  const PixelArray = rgb ? Float64Array : sampleFormat === 3 ? bits === 32 ? Float32Array : Float64Array : sampleFormat === 2 ? bits === 8 ? Int8Array : bits === 16 ? Int16Array : Int32Array : bits === 8 ? Uint8Array : bits === 16 ? Uint16Array : Uint32Array;
  const pixels = new PixelArray(width * height);
  const sourceRGB = rgb && retainRGB ? new Uint8Array(pixels.length * 3) : void 0;
  let pixel = 0;
  for (let strip = 0; strip < offsets.length; strip++) {
    const rows2 = Math.min(rowsPerStrip, height - strip * rowsPerStrip), length = rows2 * width * bytesPerSample * samples;
    const stored = new Uint8Array(buffer, offsets[strip], counts[strip]);
    const decoded = compression === 5 ? decodeTiffLZW(stored, length) : stored;
    const data = new DataView(decoded.buffer, decoded.byteOffset, decoded.byteLength);
    if (predictor === 2) {
      const rowSamples = width * samples;
      for (let row = 0; row < rows2; row++) for (let x = samples; x < rowSamples; x++) {
        const at2 = (row * rowSamples + x) * bytesPerSample, previous = at2 - samples * bytesPerSample;
        if (bits === 8) data.setUint8(at2, data.getUint8(at2) + data.getUint8(previous));
        else data.setUint16(at2, data.getUint16(at2, little) + data.getUint16(previous, little), little);
      }
    }
    for (let at2 = 0; at2 < decoded.length; at2 += bytesPerSample * samples) {
      let value;
      if (rgb) {
        const r = data.getUint8(at2), g = data.getUint8(at2 + 1), b = data.getUint8(at2 + 2);
        if (sourceRGB) {
          sourceRGB[pixel * 3] = r;
          sourceRGB[pixel * 3 + 1] = g;
          sourceRGB[pixel * 3 + 2] = b;
        }
        value = r === g && g === b ? r : 0.299 * r + 0.587 * g + 0.114 * b;
      } else value = sampleFormat === 3 ? bits === 32 ? data.getFloat32(at2, little) : data.getFloat64(at2, little) : sampleFormat === 2 ? bits === 8 ? data.getInt8(at2) : bits === 16 ? data.getInt16(at2, little) : data.getInt32(at2, little) : bits === 8 ? data.getUint8(at2) : bits === 16 ? data.getUint16(at2, little) : data.getUint32(at2, little);
      if (!Number.isFinite(value)) throw new Error("TIFF \u5B58\u5728 NaN/Inf \u50CF\u7D20\uFF0C\u672A\u52A0\u8F7D\u3002");
      pixels[pixel++] = value;
    }
  }
  const sampleName = rgb ? "RGB8 \u2192 \u7070\u5EA6" : `${sampleFormat === 3 ? "float" : sampleFormat === 2 ? "int" : "uint"}${bits}`;
  const descriptionField = tags.get(270);
  let description, descriptionWarning;
  if (descriptionField) {
    if (descriptionField.type !== 2 || descriptionField.count > MAX_CALIBRATION_DESCRIPTION_BYTES) descriptionWarning = "TIFF\u63CF\u8FF0\u683C\u5F0F\u4E0D\u652F\u6301\u6216\u8D85\u8FC7256KiB\uFF1B\u672A\u81EA\u52A8\u8BFB\u53D6\u5143\u6570\u636E\u6807\u5B9A\u3002";
    else {
      const bytes = new Uint8Array(buffer, descriptionField.offset, descriptionField.count);
      try {
        description = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      } catch {
        const legacy = new TextDecoder("windows-1252").decode(bytes);
        if (/^ImageJ=/.test(legacy)) description = legacy;
        else descriptionWarning = "TIFF\u63CF\u8FF0\u4E0D\u662F\u6709\u6548UTF-8\uFF1B\u672A\u81EA\u52A8\u8BFB\u53D6\u5143\u6570\u636E\u6807\u5B9A\u3002";
      }
    }
  }
  const rational = (tag) => {
    const field = tags.get(tag);
    if (!field || field.type !== 5 || field.count !== 1) return;
    const numerator = u32(field.offset), denominator = u32(field.offset + 4);
    return numerator > 0 && denominator > 0 ? numerator / denominator : void 0;
  };
  const resolutionUnitField = tags.get(296);
  const resolutionUnit = resolutionUnitField?.type === 3 && resolutionUnitField.count === 1 ? u16(resolutionUnitField.offset) : void 0;
  const metadata = readTIFFSpatialCalibration({ description, xResolution: rational(282), yResolution: rational(283), resolutionUnit, width, height });
  const notes = [`TIFF 6.0\uFF0C${little ? "II \u5C0F\u7AEF" : "MM \u5927\u7AEF"}\uFF0C\u5355\u5E45 ${sampleName}\uFF1B${compression === 5 ? "LZW \u65E0\u635F\u89E3\u538B" : "\u672A\u538B\u7F29"}\u3002`, ...metadata.notes];
  if (descriptionWarning) notes.push(descriptionWarning);
  if (rgb) notes.push("RGB8 \u5BFC\u51FA\u56FE\u6309 0.299R+0.587G+0.114B \u8F6C\u7070\u5EA6\uFF0C\u4E2D\u6027 RGB \u503C\u7CBE\u786E\u4FDD\u7559\uFF1B\u8FD9\u662F\u5BFC\u51FA\u56FE\u50CF\u5F3A\u5EA6\uFF0C\u4E0D\u662F\u539F\u59CB\u5355\u901A\u9053\u63A2\u6D4B\u5668\u8BA1\u6570\u3002");
  if (predictor === 2) notes.push("\u5DF2\u6309 TIFF \u6C34\u5E73\u5DEE\u5206\u9884\u6D4B\u5668\u9010\u884C\u6062\u590D\u539F\u6837\u672C\u503C\u3002");
  if (photo === 0) notes.push("PhotometricInterpretation=0\uFF08WhiteIsZero\uFF09\uFF1B\u539F\u59CB\u6570\u503C\u4FDD\u7559\uFF0C\u672A\u6309\u663E\u793A\u8BED\u4E49\u53CD\u76F8\u3002");
  const privateField = tags.get(34682);
  const semAcquisition = privateField?.type === 2 && privateField.count <= 16384 ? readSEMPrivateTag(new Uint8Array(buffer, privateField.offset, privateField.count), { width, height }) : void 0;
  return { width, height, pixels, sourceRGB, format: `TIFF ${sampleName}${compression === 5 ? " LZW" : ""}`, notes, spatialCalibration: metadata.calibration, semAcquisition };
}
var crcTable = Uint32Array.from({ length: 256 }, (_, value) => {
  for (let k = 0; k < 8; k++) value = value & 1 ? 3988292384 ^ value >>> 1 : value >>> 1;
  return value >>> 0;
});
function crc322(bytes, start, end) {
  let crc = 4294967295;
  for (let i = start; i < end; i++) crc = crcTable[(crc ^ bytes[i]) & 255] ^ crc >>> 8;
  return (crc ^ 4294967295) >>> 0;
}
async function parsePNG(buffer, retainRGB) {
  const bytes = new Uint8Array(buffer), view = new DataView(buffer);
  let at2 = 8, width = 0, height = 0, channels = 0, ended = false, seenIDAT = false, idatEnded = false;
  const chunks = [];
  while (at2 < bytes.length) {
    if (at2 + 12 > bytes.length) throw new Error("PNG chunk \u5DF2\u622A\u65AD\u3002");
    const length = view.getUint32(at2), end = at2 + 12 + length;
    if (end > bytes.length || length > MAX_BYTES4) throw new Error("PNG chunk \u957F\u5EA6\u8D8A\u754C\u3002");
    const type = String.fromCharCode(...bytes.subarray(at2 + 4, at2 + 8));
    if (crc322(bytes, at2 + 4, at2 + 8 + length) !== view.getUint32(at2 + 8 + length)) throw new Error(`PNG ${type} \u6821\u9A8C\u548C\u4E0D\u5339\u914D\u3002`);
    if (at2 === 8 && type !== "IHDR") throw new Error("PNG \u7B2C\u4E00\u5757\u5FC5\u987B\u4E3A IHDR\u3002");
    if (type === "IHDR") {
      if (at2 !== 8 || length !== 13) throw new Error("PNG IHDR \u7ED3\u6784\u5F02\u5E38\u3002");
      width = view.getUint32(at2 + 8);
      height = view.getUint32(at2 + 12);
      dimensions3(width, height);
      const depth = bytes[at2 + 16], color = bytes[at2 + 17];
      if (depth !== 8 || ![0, 2, 4, 6].includes(color)) throw new Error("\u5F53\u524D PNG \u4EC5\u652F\u6301 8-bit \u7070\u5EA6\u6216 RGB\uFF08\u542B\u5168\u4E0D\u900F\u660E alpha\uFF09\uFF0C\u4E0D\u652F\u6301\u8C03\u8272\u677F\uFF1B16-bit \u8BF7\u5BFC\u51FA\u672A\u538B\u7F29 TIFF \u4FDD\u7559\u4F4D\u6DF1\u3002");
      if (bytes[at2 + 18] !== 0 || bytes[at2 + 19] !== 0 || bytes[at2 + 20] !== 0) throw new Error("PNG \u538B\u7F29/\u6EE4\u6CE2\u65B9\u5F0F\u6216\u4EA4\u9519\u5E03\u5C40\u6682\u4E0D\u652F\u6301\u3002");
      channels = color === 0 ? 1 : color === 2 ? 3 : color === 4 ? 2 : 4;
    } else if (type === "IDAT") {
      if (idatEnded) throw new Error("PNG IDAT \u5FC5\u987B\u8FDE\u7EED\u3002");
      chunks.push(bytes.subarray(at2 + 8, at2 + 8 + length));
      seenIDAT = true;
    } else if (type === "IEND") {
      if (length !== 0 || !seenIDAT || end !== bytes.length) throw new Error("PNG \u7ED3\u675F\u5757\u5F02\u5E38\u6216\u542B\u989D\u5916\u56FE\u50CF\u5185\u5BB9\u3002");
      ended = true;
      break;
    } else {
      if (seenIDAT) idatEnded = true;
      if (type === "tRNS" || type === "acTL" || type === "fcTL" || type === "fdAT") throw new Error("\u6682\u4E0D\u652F\u6301\u900F\u660E\u6216\u52A8\u753B PNG\uFF1B\u8BF7\u5BFC\u51FA\u5355\u5E45\u4E0D\u900F\u660E\u56FE\u50CF\u3002");
      if (type[0] === type[0].toUpperCase() && type !== "PLTE") throw new Error(`PNG \u5173\u952E chunk ${type} \u4E0D\u652F\u6301\u3002`);
    }
    at2 = end;
  }
  if (!ended || !channels) throw new Error("PNG \u7F3A\u5C11\u5B8C\u6574\u7684\u56FE\u50CF\u5185\u5BB9\u3002");
  if (typeof DecompressionStream === "undefined") throw new Error("\u5F53\u524D\u6D4F\u89C8\u5668\u4E0D\u652F\u6301\u672C\u5730 PNG \u89E3\u538B\uFF0C\u8BF7\u6539\u7528 TIFF \u6216\u66F4\u65B0\u6D4F\u89C8\u5668\u3002");
  const compressedLength = chunks.reduce((sum, chunk) => sum + chunk.length, 0), compressed = new Uint8Array(compressedLength);
  let offset = 0;
  for (const chunk of chunks) {
    compressed.set(chunk, offset);
    offset += chunk.length;
  }
  const stride = width * channels, expected = height * (stride + 1), raw = new Uint8Array(expected);
  const reader = new Blob([compressed]).stream().pipeThrough(new DecompressionStream("deflate")).getReader();
  offset = 0;
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      if (offset + value.length > expected) {
        await reader.cancel();
        throw new Error("PNG \u89E3\u538B\u5C3A\u5BF8\u8D85\u8FC7 IHDR \u58F0\u660E\u3002");
      }
      raw.set(value, offset);
      offset += value.length;
    }
  } catch (error) {
    throw new Error(error instanceof Error ? `PNG \u89E3\u538B\u5931\u8D25\uFF1A${error.message}` : "PNG \u89E3\u538B\u5931\u8D25\u3002");
  }
  if (offset !== expected) throw new Error("PNG \u89E3\u538B\u6570\u636E\u957F\u5EA6\u4E0E\u56FE\u50CF\u5C3A\u5BF8\u4E0D\u4E00\u81F4\u3002");
  const decoded = new Uint8Array(height * stride), pixels = channels === 1 || channels === 2 ? new Uint8Array(width * height) : new Float64Array(width * height);
  const paeth = (a, b, c) => {
    const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
    return pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
  };
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    if (filter > 4) throw new Error("PNG \u884C\u6EE4\u6CE2\u7C7B\u578B\u65E0\u6548\u3002");
    for (let x = 0; x < stride; x++) {
      const index = y * stride + x, a = x >= channels ? decoded[index - channels] : 0, b = y ? decoded[index - stride] : 0, c = y && x >= channels ? decoded[index - stride - channels] : 0;
      decoded[index] = raw[y * (stride + 1) + x + 1] + (filter === 1 ? a : filter === 2 ? b : filter === 3 ? Math.floor((a + b) / 2) : filter === 4 ? paeth(a, b, c) : 0);
    }
  }
  const hasAlpha = channels === 2 || channels === 4, grayscale = channels <= 2;
  const sourceRGB = !grayscale && retainRGB ? hasAlpha ? new Uint8Array(pixels.length * 3) : decoded : void 0;
  for (let i = 0; i < pixels.length; i++) {
    const index = i * channels;
    if (hasAlpha && decoded[index + channels - 1] !== 255) throw new Error("PNG \u542B\u90E8\u5206\u900F\u660E\u6216\u5168\u900F\u660E\u50CF\u7D20\uFF1B\u4E0D\u8FDB\u884C\u80CC\u666F\u5408\u6210\uFF0C\u8BF7\u5148\u660E\u786E\u5BFC\u51FA\u4E3A\u4E0D\u900F\u660E\u56FE\u50CF\u3002");
    const r = decoded[index], g = decoded[index + 1], b = decoded[index + 2];
    if (sourceRGB && hasAlpha) {
      sourceRGB[i * 3] = r;
      sourceRGB[i * 3 + 1] = g;
      sourceRGB[i * 3 + 2] = b;
    }
    pixels[i] = grayscale || r === g && g === b ? r : 0.299 * r + 0.587 * g + 0.114 * b;
  }
  const notes = [grayscale ? "\u76F4\u63A5\u8BFB\u53D6 8-bit \u7070\u5EA6\u6837\u672C\uFF0C\u672A\u5E94\u7528 gamma \u6216 ICC \u663E\u793A\u53D8\u6362\u3002" : "RGB \u8F6C\u7070\u5EA6 = 0.299R + 0.587G + 0.114B\uFF1B\u4E0D\u662F\u63A2\u6D4B\u5668\u539F\u59CB\u5355\u901A\u9053\u8BA1\u6570\u3002", "PNG \u7269\u7406\u50CF\u7D20\u5C3A\u5BF8\u672A\u77E5\uFF0C\u8BF7\u5728\u6D4B\u91CF\u524D\u786E\u8BA4\u6807\u5B9A\uFF1B\u56FE\u4E2D\u6807\u5C3A/\u6587\u5B57\u4E5F\u5C5E\u4E8E\u50CF\u7D20\uFF0C\u8BF7\u7528\u9009\u533A\u6392\u9664\u3002"];
  if (hasAlpha) notes.push("\u5DF2\u9010\u50CF\u7D20\u9A8C\u8BC1 alpha=255\uFF0C\u4EC5\u4E22\u5F03\u5168\u4E0D\u900F\u660E alpha \u901A\u9053\uFF1B\u672A\u8FDB\u884C\u80CC\u666F\u5408\u6210\u3002");
  return { width, height, pixels, sourceRGB, format: `${grayscale ? "PNG uint8 grayscale" : "PNG RGB8 \u2192 grayscale"}${hasAlpha ? " (opaque alpha)" : ""}`, notes };
}
async function readEMArrayBuffer(buffer, name, retainRGB = false) {
  checkBuffer(buffer);
  const bytes = new Uint8Array(buffer);
  const image = isPNG(bytes) ? await parsePNG(buffer, retainRGB) : isJpegBytes(bytes) ? decodeJpeg(buffer, retainRGB) : parseEMBuffer(buffer, name, retainRGB);
  validateImage(image);
  return image;
}

// src/modules/electron/semParticleContours.ts
function traceSEMContours(labels, keep, sizes, roi, border) {
  const { width, height } = roi, stride = width + 1;
  const visited = new Uint8Array(stride * (height + 1));
  const paths = /* @__PURE__ */ new Map();
  const dx = [1, 0, -1, 0], dy = [0, 1, 0, -1];
  const at2 = (x, y) => x >= 0 && x < width && y >= 0 && y < height ? labels[y * width + x] : 0;
  const boundary = (x, y, direction, id) => {
    switch (direction) {
      case 0:
        return at2(x, y) === id && at2(x, y - 1) !== id;
      case 1:
        return at2(x - 1, y) === id && at2(x, y) !== id;
      case 2:
        return at2(x - 1, y - 1) === id && at2(x - 1, y) !== id;
      default:
        return at2(x, y - 1) === id && at2(x - 1, y - 1) !== id;
    }
  };
  const turnOrder = [1, 0, 3, 2];
  function trace(startX, startY, startDirection, id) {
    if (visited[startY * stride + startX] & 1 << startDirection) return;
    if (!boundary(startX, startY, startDirection, id)) return;
    let x = startX, y = startY, direction = startDirection;
    const ring = [`M${x + roi.x} ${y + roi.y}`];
    do {
      const previous = direction;
      visited[y * stride + x] |= 1 << direction;
      x += dx[direction];
      y += dy[direction];
      for (const turn of turnOrder) {
        direction = (previous + turn) % 4;
        if (boundary(x, y, direction, id)) break;
      }
      if (previous !== direction) ring.push(previous % 2 ? `V${y + roi.y}` : `H${x + roi.x}`);
    } while (x !== startX || y !== startY || direction !== startDirection);
    ring.push("Z");
    let path2 = paths.get(id);
    if (!path2) {
      path2 = [];
      paths.set(id, path2);
    }
    path2.push(ring.join(""));
  }
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const id = labels[y * width + x];
    if (!keep[id]) continue;
    trace(x, y, 0, id);
    trace(x + 1, y, 1, id);
    trace(x + 1, y + 1, 2, id);
    trace(x, y + 1, 3, id);
  }
  return Array.from(paths, ([id, rings]) => ({ id, pixels: sizes[id], path: rings.join(""), ...border?.[id] ? { touchesBorder: true } : {} }));
}
function includeSEMRegion(region, excludeBorder) {
  return !excludeBorder || !region.touchesBorder || Boolean(region.manual);
}
function semRegionDiameters(regions, calibration) {
  validateCalibration(calibration);
  const pixelArea = (calibration?.x ?? 1) * (calibration?.y ?? 1);
  return Float64Array.from(regions, (region) => {
    const area2 = region.pixels * pixelArea;
    if (!Number.isFinite(area2) || area2 <= 0) throw new Error("\u6807\u5B9A\u540E\u7684\u9762\u79EF\u8D85\u8FC7\u6570\u503C\u8303\u56F4\uFF0C\u8BF7\u68C0\u67E5\u50CF\u7D20\u5C3A\u5BF8\u3002");
    return 2 * Math.sqrt(area2 / Math.PI);
  }).sort();
}

// src/modules/electron/semParticleAnalysis.ts
var smoothWeights = [14, 23, 33, 38, 40, 38, 33, 23, 14];
var smoothRadius = 4;
function smoothScan(image, roi) {
  const { width, height } = roi;
  const smoothed = new Float64Array(width * height);
  const rows2 = Array.from({ length: 2 * smoothRadius + 1 }, () => new Float64Array(width));
  for (let y = 0; y < height + smoothRadius; y++) {
    if (y < height) {
      const row = rows2[y % rows2.length], start = (roi.y + y) * image.width + roi.x;
      for (let x = 0; x < width; x++) {
        let sum = 0;
        for (let k = 0; k < smoothWeights.length; k++) {
          const sx = Math.min(width - 1, Math.max(0, x + k - smoothRadius));
          sum += smoothWeights[k] / 256 * image.pixels[start + sx];
        }
        row[x] = sum;
      }
    }
    if (y < smoothRadius) continue;
    const output = y - smoothRadius;
    for (let k = 0; k < smoothWeights.length; k++) {
      const sy = Math.min(height - 1, Math.max(0, output + k - smoothRadius));
      const row = rows2[sy % rows2.length], weight = smoothWeights[k] / 256;
      for (let x = 0; x < width; x++) smoothed[output * width + x] += weight * row[x];
    }
  }
  return { width, height, pixels: smoothed, format: "SEM analysis", notes: [] };
}
function foregroundMask(scan, threshold, bright, automatic) {
  const { width, height, pixels } = scan;
  const foreground = new Uint8Array(pixels.length);
  const cols = automatic ? Math.ceil(width / 160) : 1, rows2 = automatic ? Math.ceil(height / 160) : 1;
  const values = new Float64Array(cols * rows2).fill(threshold);
  if (automatic) {
    for (let row = 0; row < rows2; row++) for (let col = 0; col < cols; col++) {
      const x = Math.floor(col * width / cols), y = Math.floor(row * height / rows2);
      const right = Math.floor((col + 1) * width / cols), bottom = Math.floor((row + 1) * height / rows2);
      const local = otsuThreshold(scan, { x, y, width: right - x, height: bottom - y });
      let low = 0, high = 0, countLow = 0, countHigh = 0;
      for (let sy = y; sy < bottom; sy++) for (let sx = x; sx < right; sx++) {
        const value = pixels[sy * width + sx];
        if (value <= local) {
          countLow++;
          low += (value - low) / countLow;
        } else {
          countHigh++;
          high += (value - high) / countHigh;
        }
      }
      const margin = countLow && countHigh ? 0.22 * (high - low) : 0;
      values[row * cols + col] = bright ? Math.min(threshold, local - margin) : Math.max(threshold, local + margin);
    }
  }
  for (let y = 0; y < height; y++) {
    const v = Math.max(0, Math.min(rows2 - 1, (y + 0.5) / height * rows2 - 0.5)), y0 = Math.floor(v), y1 = Math.min(y0 + 1, rows2 - 1);
    for (let x = 0; x < width; x++) {
      const u = Math.max(0, Math.min(cols - 1, (x + 0.5) / width * cols - 0.5)), x0 = Math.floor(u), x1 = Math.min(x0 + 1, cols - 1);
      const top = values[y0 * cols + x0] * (1 - (u - x0)) + values[y0 * cols + x1] * (u - x0);
      const bottom = values[y1 * cols + x0] * (1 - (u - x0)) + values[y1 * cols + x1] * (u - x0);
      const limit = cols * rows2 > 1 ? top * (1 - (v - y0)) + bottom * (v - y0) : values[0];
      const p = y * width + x;
      foreground[p] = Number(bright ? pixels[p] > limit : pixels[p] <= limit);
    }
  }
  return { foreground, adaptive: cols * rows2 > 1 };
}
function fillSmallHoles(foreground, width, height, maxArea) {
  let queue = new Int32Array(Math.min(foreground.length, 4096));
  for (let seed = 0; seed < foreground.length; seed++) {
    if (foreground[seed]) continue;
    let head = 0, tail = 1, border = false;
    queue[0] = seed;
    foreground[seed] = 2;
    while (head < tail) {
      const p = queue[head++], x = p % width, y = Math.floor(p / width);
      border ||= x === 0 || x === width - 1 || y === 0 || y === height - 1;
      const add = (q) => {
        if (foreground[q]) return;
        foreground[q] = 2;
        if (tail === queue.length) {
          const expanded = new Int32Array(Math.min(queue.length * 2, foreground.length));
          expanded.set(queue);
          queue = expanded;
        }
        queue[tail++] = q;
      };
      if (x > 0) add(p - 1);
      if (x + 1 < width) add(p + 1);
      if (y > 0) add(p - width);
      if (y + 1 < height) add(p + width);
    }
    if (!border && tail <= maxArea) for (let i = 0; i < tail; i++) foreground[queue[i]] = 1;
  }
}
function distanceToBackground(foreground, width, height) {
  const distance = new Uint16Array(foreground.length);
  let max = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const p = y * width + x;
    if (foreground[p] !== 1) continue;
    distance[p] = Math.min(
      x ? distance[p - 1] + 3 : 3,
      y ? distance[p - width] + 3 : 3,
      x && y ? distance[p - width - 1] + 4 : 4,
      y && x + 1 < width ? distance[p - width + 1] + 4 : 4
    );
  }
  for (let y = height - 1; y >= 0; y--) for (let x = width - 1; x >= 0; x--) {
    const p = y * width + x;
    if (!distance[p]) continue;
    distance[p] = Math.min(
      distance[p],
      x + 1 < width ? distance[p + 1] + 3 : 3,
      y + 1 < height ? distance[p + width] + 3 : 3,
      x && y + 1 < height ? distance[p + width - 1] + 4 : 4,
      x + 1 < width && y + 1 < height ? distance[p + width + 1] + 4 : 4
    );
    max = Math.max(max, distance[p]);
  }
  return { distance, max };
}
function watershed(distance, max, width, height, prominence) {
  const count = new Uint32Array(max + 2);
  for (const value of distance) if (value >= prominence) count[value + 1]++;
  for (let i = 1; i < count.length; i++) count[i] += count[i - 1];
  const peaks = new Uint32Array(count[max + 1]), offsets = count.slice();
  for (let p = 0; p < distance.length; p++) if (distance[p] >= prominence) peaks[offsets[distance[p]]++] = p;
  const heads = new Int32Array(max + 1).fill(-1), tails = heads.slice();
  const links = new Int32Array(distance.length);
  function push(level, p) {
    if (heads[level] < 0) heads[level] = p;
    else links[tails[level]] = p;
    tails[level] = p;
    links[p] = -1;
  }
  function pop(level) {
    const p = heads[level];
    heads[level] = links[p];
    return p;
  }
  const inside = (x, y) => x >= 0 && x < width && y >= 0 && y < height;
  const reconstruction = new Uint16Array(distance.length);
  for (let level = max - prominence; level > 0; level--) {
    for (let i = count[level + prominence]; i < count[level + prominence + 1]; i++) {
      const p = peaks[i];
      if (!reconstruction[p]) {
        reconstruction[p] = level;
        push(level, p);
      }
    }
    while (heads[level] >= 0) {
      const p = pop(level), x = p % width, y = Math.floor(p / width);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!inside(x + dx, y + dy)) continue;
        const q = p + dy * width + dx;
        if (distance[q] && !reconstruction[q]) {
          const next = Math.min(level, distance[q]);
          reconstruction[q] = next;
          push(next, q);
        }
      }
    }
  }
  const labels = new Int32Array(distance.length);
  let objects = 0;
  const isMarker = (p) => distance[p] - reconstruction[p] >= prominence;
  for (const seed of peaks) {
    if (labels[seed] || !isMarker(seed)) continue;
    objects++;
    labels[seed] = objects;
    let head = seed, tail = seed;
    links[seed] = -1;
    while (head >= 0) {
      const p = head, x = p % width, y = Math.floor(p / width);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        if (!inside(x + dx, y + dy)) continue;
        const q = p + dy * width + dx;
        if (!labels[q] && isMarker(q)) {
          labels[q] = objects;
          links[tail] = q;
          tail = q;
          links[q] = -1;
        }
      }
      head = links[p];
    }
  }
  for (const p of peaks) if (labels[p]) push(distance[p], p);
  for (let level = max; level > 0; level--) while (heads[level] >= 0) {
    const p = pop(level), x = p % width, y = Math.floor(p / width);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      if (!inside(x + dx, y + dy)) continue;
      const q = p + dy * width + dx;
      if (distance[q] && !labels[q]) {
        labels[q] = labels[p];
        push(Math.min(level, distance[q]), q);
      }
    }
  }
  return { labels, objects };
}
function mergeShallowBasins(labels, objects, distance, width) {
  const peak = new Uint16Array(objects + 1), parent = Int32Array.from({ length: objects + 1 }, (_, i) => i);
  for (let p = 0; p < labels.length; p++) if (labels[p]) peak[labels[p]] = Math.max(peak[labels[p]], distance[p]);
  const root = (id) => {
    while (parent[id] !== id) {
      parent[id] = parent[parent[id]];
      id = parent[id];
    }
    return id;
  };
  function merge(p, q) {
    const a = labels[p], b = labels[q];
    if (!a || !b || a === b || Math.min(distance[p], distance[q]) < 0.8 * Math.min(peak[a], peak[b])) return;
    const ra = root(a), rb = root(b);
    if (ra !== rb) parent[Math.max(ra, rb)] = Math.min(ra, rb);
  }
  for (let p = 0; p < labels.length; p++) {
    if (!labels[p]) continue;
    if (p % width < width - 1) merge(p, p + 1);
    if (p + width < labels.length) merge(p, p + width);
  }
  for (let p = 0; p < labels.length; p++) if (labels[p]) labels[p] = root(labels[p]);
}
function fillSEMInteriorTexture(labels, size, width, height) {
  let queue = new Int32Array(Math.min(labels.length, 4096));
  const added = new Uint32Array(size.length);
  for (let seed = 0; seed < labels.length; seed++) {
    if (labels[seed] !== 0) continue;
    let head = 0, tail = 1, owner = 0, exterior = false;
    queue[0] = seed;
    labels[seed] = -1;
    const visit = (q) => {
      const id = labels[q];
      if (id > 0) {
        if (!owner) owner = id;
        else if (owner !== id) exterior = true;
      } else if (id === 0) {
        labels[q] = -1;
        if (tail === queue.length) {
          const expanded = new Int32Array(Math.min(2 * tail, labels.length));
          expanded.set(queue);
          queue = expanded;
        }
        queue[tail++] = q;
      }
    };
    while (head < tail) {
      const p = queue[head++], x = p % width, y = Math.floor(p / width);
      if (x > 0) visit(p - 1);
      else exterior = true;
      if (x + 1 < width) visit(p + 1);
      else exterior = true;
      if (y > 0) visit(p - width);
      else exterior = true;
      if (y + 1 < height) visit(p + width);
      else exterior = true;
    }
    const budget = Math.min(2048, Math.floor(size[owner] * 5e-3));
    if (exterior || !owner || tail + added[owner] > budget) continue;
    for (let i = 0; i < tail; i++) labels[queue[i]] = owner;
    added[owner] += tail;
  }
  for (let p = 0; p < labels.length; p++) if (labels[p] < 0) labels[p] = 0;
  for (let id = 1; id < size.length; id++) size[id] += added[id];
}
function analyzeSEMParticles(image, roi, options, calibration) {
  validateROI(image, roi);
  validateCalibration(calibration);
  if (!Number.isSafeInteger(options.minArea) || options.minArea < 1 || options.minArea > EM_MAX_PIXELS || options.threshold !== void 0 && !Number.isFinite(options.threshold)) {
    throw new Error("\u6700\u5C0F\u9762\u79EF\u987B\u4E3A\u6709\u6548\u7684\u6B63\u6574\u6570\u50CF\u7D20\uFF0C\u9608\u503C\u987B\u4E3A\u6709\u9650\u6570\u5B57\u3002");
  }
  const { width, height } = roi;
  const scan = smoothScan(image, roi);
  const threshold = options.threshold ?? otsuThreshold(scan, { x: 0, y: 0, width, height });
  const result = { roi, threshold, adaptive: false, unit: calibration?.unit ?? "px", regions: [], diameters: new Float64Array(0), edgeExcluded: 0, smallExcluded: 0 };
  if (options.threshold === void 0 && scan.pixels.every((value) => value === scan.pixels[0])) return result;
  const { foreground, adaptive } = foregroundMask(scan, threshold, options.bright, options.threshold === void 0);
  result.adaptive = adaptive;
  fillSmallHoles(foreground, width, height, Math.min(500, 3 * options.minArea));
  const { distance, max } = distanceToBackground(foreground, width, height);
  const prominence = Math.min(15, Math.max(3, Math.floor(3.5 * Math.sqrt(options.minArea / Math.PI))));
  const { labels, objects } = watershed(distance, max, width, height, prominence);
  mergeShallowBasins(labels, objects, distance, width);
  const size = new Uint32Array(objects + 1), border = new Uint8Array(objects + 1), keep = new Uint8Array(objects + 1);
  for (const id of labels) size[id]++;
  if (objects) fillSEMInteriorTexture(labels, size, width, height);
  for (let x = 0; x < width; x++) {
    border[labels[x]] = 1;
    border[labels[(height - 1) * width + x]] = 1;
  }
  for (let y = 0; y < height; y++) {
    border[labels[y * width]] = 1;
    border[labels[(y + 1) * width - 1]] = 1;
  }
  let retained = 0;
  for (let i = 1; i <= objects; i++) {
    if (!size[i]) continue;
    if (options.excludeBorder && border[i]) {
      result.edgeExcluded++;
      continue;
    }
    if (size[i] < options.minArea) {
      result.smallExcluded++;
      continue;
    }
    if (++retained > 1e4) throw new Error("\u5019\u9009\u9897\u7C92\u8D85\u8FC7 10000 \u4E2A\uFF0C\u8BF7\u7F29\u5C0F\u9009\u533A\u6216\u63D0\u9AD8\u6700\u5C0F\u9762\u79EF\u3002");
    keep[i] = 1;
  }
  if (retained) {
    result.regions = traceSEMContours(labels, keep, size, roi, border);
    result.diameters = semRegionDiameters(result.regions, calibration);
  }
  return result;
}
function semDiameterPercentile(sorted, fraction) {
  const index = (sorted.length - 1) * fraction, low = Math.floor(index);
  return sorted[low] + (sorted[Math.ceil(index)] - sorted[low]) * (index - low);
}

// src/modules/electron/semExport.ts
function semParticleCSV(regions, calibration) {
  const unit = calibration?.unit === "\xB5m" ? "um" : "nm";
  const headings = ["source", "touches_edge", "area_px2", "equivalent_diameter_px"];
  if (calibration) headings.push(`area_${unit}2`, `equivalent_diameter_${unit}`);
  const lines = regions.map((region) => {
    const area2 = region.pixels;
    const row = [region.manual ? "manual" : "automatic", region.touchesBorder ? 1 : 0, area2, 2 * Math.sqrt(area2 / Math.PI)];
    if (calibration) {
      const physicalArea = area2 * calibration.x * calibration.y;
      row.push(physicalArea, 2 * Math.sqrt(physicalArea / Math.PI));
    }
    return row.join(",");
  });
  return new Blob([[headings.join(","), ...lines, ""].join("\r\n")], { type: "text/csv;charset=utf-8" });
}

// src/modules/electron/metrology.ts
function positive2(value, label) {
  if (!Number.isFinite(value) || value <= 0) throw new Error(`${label}\u987B\u4E3A\u6709\u9650\u6B63\u6570\u3002`);
  return value;
}
function nonnegative(value, label) {
  if (!Number.isFinite(value) || value < 0) throw new Error(`${label}\u987B\u4E3A\u6709\u9650\u975E\u8D1F\u6570\u3002`);
  return value;
}
function finiteResult(value, label = "\u8BA1\u7B97\u7ED3\u679C") {
  if (!Number.isFinite(value)) throw new Error(`${label}\u8D85\u51FA\u6570\u503C\u8303\u56F4\uFF0C\u8BF7\u68C0\u67E5\u8F93\u5165\u3002`);
  return value;
}
function measureFringePositions(positions, scaleRelativeStandardUncertainty = 0) {
  if (positions.length < 2 || positions.length > 8193 || positions.some((v, i) => !Number.isFinite(v) || i > 0 && v <= positions[i - 1])) throw new Error("\u987B\u586B\u51992\u20138193\u4E2A\u4E25\u683C\u9012\u589E\u3001\u8FDE\u7EED\u540C\u7C7B\u6761\u7EB9\u4E2D\u5FC3\uFF0C\u4E0D\u80FD\u6F0F\u5CF0\u6216\u91CD\u590D\u3002");
  nonnegative(scaleRelativeStandardUncertainty, "\u6807\u5B9A\u76F8\u5BF9\u6807\u51C6\u4E0D\u786E\u5B9A\u5EA6");
  const n = positions.length, meanI = (n - 1) / 2;
  const offsets = positions.map((x) => x - positions[0]), meanX = offsets.reduce((a, b) => a + b, 0) / n;
  let xx = 0, xy = 0;
  for (let i = 0; i < n; i++) {
    xx += (i - meanI) ** 2;
    xy += (i - meanI) * (offsets[i] - meanX);
  }
  const d = positive2(finiteResult(xy / xx), "\u62DF\u5408\u95F4\u8DDD"), intercept = meanX - meanI * d;
  const residual = offsets.reduce((sum, x, i) => sum + (x - intercept - i * d) ** 2, 0);
  const standardError = n > 2 ? finiteResult(Math.sqrt(residual / (n - 2) / xx)) : null;
  return { method: "reviewed-peaks", intervals: n - 1, d, repeatabilityStandardError: standardError, standardUncertainty: standardError === null ? null : finiteResult(Math.hypot(standardError, d * scaleRelativeStandardUncertainty)), residualRMS: finiteResult(Math.sqrt(residual / n)), scaleRelativeStandardUncertainty, peakPositions: [...positions] };
}
function refineProfilePeaks(profile, minSeparation, contrastFraction = 0.35) {
  positive2(minSeparation, "\u6700\u5C0F\u5CF0\u95F4\u8DDD");
  if (profile.length < 3 || profile.length > 8193 || profile.some((p, i) => !Number.isFinite(p.intensity) || !Number.isFinite(p.distance) || i > 0 && p.distance <= profile[i - 1].distance)) throw new Error("\u7EBF\u5256\u9762\u987B\u5305\u542B3\u20138193\u4E2A\u7B49\u95F4\u8DDD\u6709\u9650\u6837\u672C\u3002");
  if (!Number.isFinite(contrastFraction) || contrastFraction < 0 || contrastFraction > 1) throw new Error("\u5CF0\u9AD8\u5EA6\u95E8\u69DB\u987B\u4E3A0\u20131\u3002");
  const step = profile[1].distance - profile[0].distance;
  if (profile.some((p, i) => i && Math.abs(p.distance - profile[i - 1].distance - step) > 1e-6 * step)) throw new Error("\u4E9A\u50CF\u7D20\u5CF0\u62DF\u5408\u8981\u6C42\u7B49\u95F4\u8DDD\u5256\u9762\u3002");
  let min = Infinity, max = -Infinity;
  for (const p of profile) {
    min = Math.min(min, p.intensity);
    max = Math.max(max, p.intensity);
  }
  if (min === max) return [];
  const candidates = [], threshold = min + (max - min) * contrastFraction;
  for (let i = 1; i < profile.length - 1; i++) {
    const a = profile[i - 1].intensity, b = profile[i].intensity, c = profile[i + 1].intensity;
    if (!(b > a && b >= c && b >= threshold)) continue;
    const denominator = a - 2 * b + c;
    const fraction = denominator < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (a - c) / denominator)) : 0;
    candidates.push({ x: finiteResult(profile[i].distance + fraction * step), intensity: b });
  }
  const kept = [];
  for (const candidate of candidates.sort((a, b) => b.intensity - a.intensity)) if (kept.every((p) => Math.abs(p.x - candidate.x) >= minSeparation)) kept.push(candidate);
  return kept.sort((a, b) => a.x - b.x).map((p) => p.x);
}
function refineSpectrumPeak(spectrum, seed) {
  const { width, height, re, im } = spectrum;
  if (!Number.isFinite(seed.x) || !Number.isFinite(seed.y) || seed.x < 0 || seed.y < 0 || seed.x >= width || seed.y >= height || re.length !== (spectrum.layout === "hermitian-x" ? (Math.floor(width / 2) + 1) * height : width * height) || im.length !== re.length) throw new Error("\u9891\u8C31\u9009\u70B9\u6216\u7ED3\u6784\u65E0\u6548\u3002");
  const value = (x, y) => Math.log1p(Math.hypot(...spectrumBin(spectrum, (x + Math.ceil(width / 2)) % width, (y + Math.ceil(height / 2)) % height)));
  let point = { x: Math.round(seed.x), y: Math.round(seed.y) }, best = -Infinity;
  for (let y = Math.max(0, Math.round(seed.y) - 2); y <= Math.min(height - 1, Math.round(seed.y) + 2); y++) for (let x = Math.max(0, Math.round(seed.x) - 2); x <= Math.min(width - 1, Math.round(seed.x) + 2); x++) {
    const v = value(x, y);
    if (!Number.isFinite(v)) throw new Error("\u9891\u8C31\u5305\u542B\u975E\u6709\u9650\u6570\u3002");
    const tolerance = 32 * Number.EPSILON * Math.max(1, Math.abs(v), Number.isFinite(best) ? Math.abs(best) : 0);
    if (!Number.isFinite(best) || v > best + tolerance || Math.abs(v - best) <= tolerance && Math.hypot(x - seed.x, y - seed.y) < Math.hypot(point.x - seed.x, point.y - seed.y)) {
      best = v;
      point = { x, y };
    }
  }
  const delta = (a, b, c) => {
    const denominator = a - 2 * b + c;
    return b >= a && b >= c && denominator < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (a - c) / denominator)) : 0;
  };
  return { x: point.x + (point.x > 0 && point.x < width - 1 ? delta(value(point.x - 1, point.y), best, value(point.x + 1, point.y)) : 0), y: point.y + (point.y > 0 && point.y < height - 1 ? delta(value(point.x, point.y - 1), best, value(point.x, point.y + 1)) : 0) };
}

// src/modules/electron/profileMeasurement.ts
function profilePeriod(points) {
  const empty = { period: null, correlation: 0, peaks: [] };
  if (points.length < 24 || points.length > 8193) return empty;
  const step = points[1].distance - points[0].distance;
  if (!(step > 0) || points.some((p, i) => !Number.isFinite(p.intensity) || !Number.isFinite(p.distance) || i > 0 && Math.abs(p.distance - points[i - 1].distance - step) > step * 1e-6)) return empty;
  const mean2 = points.reduce((n, p) => n + p.intensity / points.length, 0);
  const amplitude = Math.max(...points.map((p) => Math.abs(p.intensity - mean2)));
  if (!(amplitude > Math.max(1, Math.abs(mean2)) * 1e-12)) return empty;
  const values = points.map((p) => (p.intensity - mean2) / amplitude);
  const maximum = Math.min(1024, Math.floor((points.length - 1) / 3)), correlations = new Float64Array(maximum + 1);
  for (let lag = 1; lag <= maximum; lag++) {
    let ab = 0, aa = 0, bb = 0;
    for (let i = 0; i < values.length - lag; i++) {
      const a = values[i], b = values[i + lag];
      ab += a * b;
      aa += a * a;
      bb += b * b;
    }
    correlations[lag] = aa > 0 && bb > 0 ? ab / Math.sqrt(aa * bb) : 0;
  }
  for (let lag = 3; lag < maximum; lag++) if (correlations[lag] >= 0.5 && correlations[lag] > correlations[lag - 1] && correlations[lag] >= correlations[lag + 1]) {
    const a = correlations[lag - 1], b = correlations[lag], c = correlations[lag + 1], den = a - 2 * b + c;
    const fraction = den < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (a - c) / den)) : 0;
    const period = (lag + fraction) * step;
    return { period, correlation: b, peaks: refineProfilePeaks(points, period * 0.65, 0.25) };
  }
  return empty;
}
function profileCursorMeasurement(points, cursors, period) {
  const length = points[points.length - 1]?.distance ?? 0, fractions = cursors.map((v) => Math.max(0, Math.min(1, Number.isFinite(v) ? v : 0)));
  const a = fractions[0] * length, b = fractions[1] * length, lo = Math.min(a, b), hi = Math.max(a, b);
  const peaks = period.peaks.filter((p) => p >= lo && p <= hi), intervals = peaks.slice(1).map((p, i) => p - peaks[i]);
  const mean2 = intervals.length ? (peaks[peaks.length - 1] - peaks[0]) / intervals.length : null;
  const cv = mean2 ? Math.sqrt(intervals.reduce((n, v) => n + (v - mean2) ** 2, 0) / intervals.length) / mean2 : Infinity;
  const reliable = Boolean(peaks.length >= 4 && mean2 && period.period && cv <= 0.2 && Math.abs(mean2 - period.period) / period.period <= 0.2);
  return { a, b, distance: hi - lo, peaks, intervals: intervals.length, meanSpacing: reliable ? mean2 : null, coefficientOfVariation: Number.isFinite(cv) ? cv : null, scope: "automatic fringe-period candidate; requires line perpendicular to fringes" };
}

// src/modules/electron/latticeSupport.ts
var angleDistance = (a, b) => Math.min(Math.abs(a - b), 180 - Math.abs(a - b));
var median2 = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0;
function mapLatticeSupport(image, roi, cal, targets, fft) {
  const periods = targets.map((t) => t.fftD / Math.hypot(Math.cos(t.angle * Math.PI / 180) * cal.x, Math.sin(t.angle * Math.PI / 180) * cal.y));
  const period = Math.max(4, ...periods), requested = Math.ceil(20 * period / 16) * 16;
  const side = Math.min(768, requested), step = Math.max(4, Math.ceil(1.5 * period));
  const nx = Math.ceil(roi.width / step), ny = Math.ceil(roi.height / step);
  const xEdges = Array.from({ length: nx + 1 }, (_, i) => roi.x + Math.floor(i * roi.width / nx));
  const yEdges = Array.from({ length: ny + 1 }, (_, i) => roi.y + Math.floor(i * roi.height / ny));
  const windowWidth = Math.min(side, roi.width), windowHeight = Math.min(side, roi.height);
  const bits = new Uint8Array(nx * ny), distances = new Float64Array(nx * ny * targets.length);
  distances.fill(NaN);
  const df = Math.max(1 / (windowWidth * cal.x), 1 / (windowHeight * cal.y));
  const ringHalfWidths = targets.map((t) => Math.max(2 * df, 0.08 / t.fftD));
  const angleBin = 5, angleTolerance = 8, minimumContrast = 4, minimumPowerFraction = 0.015;
  const analysis = {
    method: "annular-angular-power-v1",
    angleBin,
    angleTolerance,
    ringHalfWidths,
    minimumContrast,
    minimumPowerFraction,
    minimumRepeats: Math.min(windowWidth, windowHeight) / period,
    step
  };
  const map = { xEdges, yEdges, windowWidth, windowHeight, candidateIds: targets.map((t) => t.id), bits, distances, analysis };
  if (!targets.length) return map;
  let rings;
  const evaluated = /* @__PURE__ */ new Map();
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const window2 = {
      x: Math.max(roi.x, Math.min(roi.x + roi.width - windowWidth, Math.floor((xEdges[x] + xEdges[x + 1] - windowWidth) / 2))),
      y: Math.max(roi.y, Math.min(roi.y + roi.height - windowHeight, Math.floor((yEdges[y] + yEdges[y + 1] - windowHeight) / 2))),
      width: windowWidth,
      height: windowHeight
    };
    const key = `${window2.x},${window2.y}`, previous = evaluated.get(key), cell = y * nx + x;
    if (previous !== void 0) {
      bits[cell] = bits[previous];
      distances.set(distances.subarray(previous * targets.length, (previous + 1) * targets.length), cell * targets.length);
      continue;
    }
    evaluated.set(key, cell);
    const spectrum = fft(image, window2, { removeMean: true, hann: true });
    const packed2 = spectrum.layout === "hermitian-x", stride = packed2 ? Math.floor(windowWidth / 2) + 1 : windowWidth;
    if (!rings) {
      rings = targets.map(() => []);
      for (let iy = 0; iy < windowHeight; iy++) for (let ix = 0; ix < stride; ix++) {
        const kx = ix <= windowWidth / 2 ? ix : ix - windowWidth, ky = iy <= windowHeight / 2 ? iy : iy - windowHeight;
        if (Math.hypot(kx, ky) < 5) continue;
        const fx = kx / (windowWidth * cal.x), fy = ky / (windowHeight * cal.y), frequency = Math.hypot(fx, fy);
        const angle = (Math.atan2(fy, fx) * 180 / Math.PI + 180) % 180, bucket = Math.floor(angle / angleBin), fraction = angle / angleBin - bucket;
        const multiplier = packed2 && ix !== 0 && !(windowWidth % 2 === 0 && ix === windowWidth / 2) ? 2 : 1;
        targets.forEach((t, c) => {
          if (Math.abs(frequency - 1 / t.fftD) <= ringHalfWidths[c]) rings[c].push({ index: iy * stride + ix, angle, frequency, multiplier, bucket, fraction });
        });
      }
    }
    let totalPower = 0;
    for (let i = 0; i < spectrum.re.length; i++) {
      const ix = i % stride, multiplier = packed2 && ix !== 0 && !(windowWidth % 2 === 0 && ix === windowWidth / 2) ? 2 : 1;
      totalPower += multiplier * (spectrum.re[i] ** 2 + spectrum.im[i] ** 2);
    }
    if (!(totalPower > 0)) continue;
    targets.forEach((target, channel) => {
      const histogram = new Float64Array(36), counts = new Float64Array(36);
      let sectorPower = 0, sectorFrequency = 0, sectorCount = 0;
      for (const b of rings[channel]) {
        const power = b.multiplier * (spectrum.re[b.index] ** 2 + spectrum.im[b.index] ** 2), next = (b.bucket + 1) % 36;
        histogram[b.bucket] += power * (1 - b.fraction);
        histogram[next] += power * b.fraction;
        counts[b.bucket] += b.multiplier * (1 - b.fraction);
        counts[next] += b.multiplier * b.fraction;
        if (angleDistance(b.angle, target.angle) <= angleTolerance) {
          sectorPower += power;
          sectorFrequency += power * b.frequency;
          sectorCount += b.multiplier;
        }
      }
      const background = median2(Array.from(histogram, (p, i) => counts[i] ? p / counts[i] : 0));
      const contrast = sectorCount ? sectorPower / sectorCount / Math.max(background, totalPower * 1e-15) : 0;
      if (contrast >= minimumContrast && sectorPower / totalPower >= minimumPowerFraction) {
        const cell2 = y * nx + x;
        bits[cell2] |= 1 << channel;
        distances[cell2 * targets.length + channel] = sectorPower / sectorFrequency;
      }
    });
  }
  return map;
}

// src/modules/electron/latticeProfile.ts
function stableFringeRun(profile, expectedD) {
  const peaks = refineProfilePeaks(profile, 0.6 * expectedD, 0.2);
  const runs = [[]];
  for (const peak of peaks) {
    let run2 = runs[runs.length - 1];
    const gap = run2.length ? (peak - run2[run2.length - 1]) / expectedD : 1;
    if (gap < 0.75 || gap > 1.25) {
      run2 = [];
      runs.push(run2);
    }
    run2.push(peak);
  }
  const maximum = Math.max(0, ...runs.map((run2) => run2.length));
  for (let count = maximum; count >= 9; count--) {
    let best;
    for (const run2 of runs) for (let start = 0; start + count <= run2.length; start++) {
      const positions = run2.slice(start, start + count), intervals = count - 1;
      const d = (positions[intervals] - positions[0]) / intervals;
      const fit = measureFringePositions(positions);
      const intervalSD = Math.sqrt(positions.slice(1).reduce((sum, p, i) => sum + (p - positions[i] - d) ** 2, 0) / (intervals - 1));
      if (Math.abs(d / expectedD - 1) > 0.05 || intervalSD / d > 0.15 || (fit.residualRMS ?? Infinity) / d > 0.12) continue;
      if (!best || fit.residualRMS < best.residualRMS) best = { positions, d, intervalSD, residualRMS: fit.residualRMS, regressionD: fit.d };
    }
    if (best) return best;
  }
  return void 0;
}

// src/modules/electron/latticeRecognition.ts
var angularDistance = (a, b) => Math.min(Math.abs(a - b), 180 - Math.abs(a - b));
var median4 = (values) => {
  values.sort((a, b) => a - b);
  return values[Math.floor(values.length / 2)] ?? 0;
};
function latticeTiles(roi) {
  if (Math.min(roi.width, roi.height) < 64) throw new Error("\u8BC6\u522B\u533A\u57DF\u6BCF\u8FB9\u81F3\u5C11\u9700\u8981 64 \u4E2A\u539F\u59CB\u50CF\u7D20\u3002");
  const nx = Math.ceil(roi.width / 512), ny = Math.ceil(roi.height / 512), tiles = [];
  for (let y = 0; y < ny; y++) for (let x = 0; x < nx; x++) {
    const x0 = Math.floor(x * roi.width / nx), y0 = Math.floor(y * roi.height / ny);
    tiles.push({ x: roi.x + x0, y: roi.y + y0, width: Math.floor((x + 1) * roi.width / nx) - x0, height: Math.floor((y + 1) * roi.height / ny) - y0 });
  }
  return tiles;
}
function localPeaks(image, roi, cal, transform) {
  const spectrum = fftImage(image, roi, { removeMean: true, hann: true }, transform);
  const magnitude = spectrumMagnitude(spectrum), { width: w, height: h, pixels } = magnitude;
  let maximumAmplitude = 0;
  for (const value of pixels) maximumAmplitude = Math.max(maximumAmplitude, Math.expm1(value));
  const logAmplitude = Float64Array.from(pixels, (value) => Math.log(Math.max(Math.expm1(value), maximumAmplitude * 1e-15, Number.MIN_VALUE)));
  const cx = Math.floor(w / 2), cy = Math.floor(h / 2), radius = Math.min(w, h) * 0.45;
  const rings = Array.from({ length: Math.ceil(radius) + 2 }, () => []);
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    const r = Math.hypot(x - cx, y - cy);
    if (r >= 6 && r < radius) rings[Math.floor(r)].push(logAmplitude[y * w + x]);
  }
  const background = rings.map((ring) => median4(ring));
  const peaks = [];
  for (let y = 2; y < h - 2; y++) for (let x = 2; x < w - 2; x++) {
    if (y < cy || y === cy && x <= cx) continue;
    const r = Math.hypot(x - cx, y - cy), v = logAmplitude[y * w + x];
    if (r < 6 || r >= radius || v - background[Math.floor(r)] < 2.5) continue;
    let maximum = true;
    for (let dy = -2; dy <= 2 && maximum; dy++) for (let dx = -2; dx <= 2; dx++) {
      if ((dx || dy) && logAmplitude[(y + dy) * w + x + dx] >= v) {
        maximum = false;
        break;
      }
    }
    if (!maximum) continue;
    const p = refineSpectrumPeak(spectrum, { x, y });
    const gx = (p.x - cx) / (w * cal.x), gy = (p.y - cy) / (h * cal.y);
    const angle = (Math.atan2(gy, gx) * 180 / Math.PI + 180) % 180;
    const prominence = v - background[Math.floor(r)];
    peaks.push({ gx, gy, d: 1 / Math.hypot(gx, gy), angle, peak: p, roi, prominence, strength: v });
  }
  peaks.sort((a, b) => b.strength - a.strength);
  return peaks.filter((p) => p.strength >= (peaks[0]?.strength ?? 0) - 1.9).slice(0, 8);
}
function recognizeLatticeSpacings(image, roi, calibration, transform, windowFFT, options) {
  validateROI(image, roi);
  validateCalibration(calibration);
  if (!calibration) throw new Error("\u8BF7\u5148\u8C03\u6574\u6807\u5B9A\uFF1B\u9700\u8981\u53EF\u9760\u7684 nm/px \u6216 \xB5m/px \u624D\u80FD\u8BC6\u522B\u6676\u9762\u95F4\u8DDD\u3002");
  const factor = calibration.unit === "\xB5m" ? 1e3 : 1;
  const cal = { x: calibration.x * factor, y: calibration.y * factor, unit: "nm" };
  const started = performance.now(), tiles = latticeTiles(roi);
  const groups = [];
  for (const tile of tiles) for (const p of localPeaks(image, tile, cal, transform)) {
    if (options && (1 / p.d < options.frequencyBand[0] || 1 / p.d > options.frequencyBand[1])) continue;
    const group = groups.find((g) => Math.abs(p.d / g.best.d - 1) < 0.05 && angularDistance(p.angle, g.best.angle) < 8);
    if (!group) groups.push({ best: p, members: [p] });
    else {
      group.members.push(p);
      if (p.strength > group.best.strength) group.best = p;
    }
  }
  groups.sort((a, b) => b.best.strength + Math.log1p(b.members.length) - (a.best.strength + Math.log1p(a.members.length)));
  const chosen = groups.slice(0, 6), candidates = [];
  const usedTiles = /* @__PURE__ */ new Set();
  for (const group of chosen) {
    const ordered = [...group.members].sort((a2, b2) => b2.strength - a2.strength);
    const p = ordered.find((q) => !usedTiles.has(JSON.stringify(q.roi))) ?? group.best;
    usedTiles.add(JSON.stringify(p.roi));
    const spectrum = fftImage(image, p.roi, { removeMean: true, hann: true }, transform);
    const magnitude = spectrumMagnitude(spectrum), g2 = p.gx ** 2 + p.gy ** 2;
    const v = { x: p.gx / (g2 * cal.x), y: p.gy / (g2 * cal.y) }, periodPixels = Math.hypot(v.x, v.y);
    const profileWidth2 = Math.max(1, Math.min(31, Math.floor(periodPixels) | 1));
    const center = { x: p.roi.x + (p.roi.width - 1) / 2, y: p.roi.y + (p.roi.height - 1) / 2 };
    const halfWidth = (profileWidth2 - 1) / 2;
    const availableX = (p.roi.width - 1) / 2 - Math.abs(v.y / periodPixels) * halfWidth - 2;
    const availableY = (p.roi.height - 1) / 2 - Math.abs(v.x / periodPixels) * halfWidth - 2;
    const halfCycles = Math.min(Math.abs(v.x) > 1e-12 ? availableX / Math.abs(v.x) : Infinity, Math.abs(v.y) > 1e-12 ? availableY / Math.abs(v.y) : Infinity);
    if (!(halfCycles > 1)) continue;
    let a = { x: center.x - v.x * halfCycles, y: center.y - v.y * halfCycles };
    let b = { x: center.x + v.x * halfCycles, y: center.y + v.y * halfCycles };
    let profile = lineProfile(image, a, b, cal, { width: profileWidth2, aggregation: "mean" });
    const measured = stableFringeRun(profile, p.d);
    let fringe;
    if (measured) {
      const fullLength = profile[profile.length - 1].distance, from = measured.positions[0] / fullLength, to = measured.positions[measured.positions.length - 1] / fullLength;
      const dx = b.x - a.x, dy = b.y - a.y, origin = a;
      a = { x: origin.x + from * dx, y: origin.y + from * dy };
      b = { x: origin.x + to * dx, y: origin.y + to * dy };
      fringe = { ...measured, positions: measured.positions.map((value) => value - measured.positions[0]) };
      profile = lineProfile(image, a, b, cal, { width: profileWidth2, aggregation: "mean" });
    }
    candidates.push({
      id: candidates.length + 1,
      d: measured?.d ?? p.d,
      fftD: p.d,
      method: measured ? "profile-mean" : "fft",
      fringe,
      gx: p.gx,
      gy: p.gy,
      angle: p.angle,
      roi: p.roi,
      peak: p.peak,
      opposite: { x: (2 * Math.floor(spectrum.width / 2) - p.peak.x + spectrum.width) % spectrum.width, y: (2 * Math.floor(spectrum.height / 2) - p.peak.y + spectrum.height) % spectrum.height },
      magnitude,
      prominence: p.prominence,
      support: new Set(group.members.map((q) => JSON.stringify(q.roi))).size,
      a,
      b,
      cycles: fringe ? fringe.positions.length - 1 : 0,
      profileWidth: profileWidth2,
      periodPx: fringe && fringe.positions.length > 1 ? Math.hypot(b.x - a.x, b.y - a.y) / (fringe.positions.length - 1) : periodPixels,
      profile
    });
  }
  for (const candidate of candidates) {
    const fundamental = candidates.find((other) => other.fftD > candidate.fftD * 1.8 && angularDistance(other.angle, candidate.angle) < 8 && Math.abs(other.fftD / candidate.fftD - Math.round(other.fftD / candidate.fftD)) < 0.12);
    if (fundamental) candidate.harmonicOf = fundamental.id;
  }
  const regions = options?.skipRegions ? { xEdges: [roi.x, roi.x + roi.width], yEdges: [roi.y, roi.y + roi.height], windowWidth: roi.width, windowHeight: roi.height, candidateIds: [], bits: new Uint8Array(1), distances: new Float64Array() } : mapLatticeSupport(image, roi, cal, candidates, windowFFT ?? ((input, window2, options2) => fftImage(input, window2, options2, transform)));
  return { version: "native-local-fft-v4", regions, roi: { ...roi }, calibrationNM: cal, tiles: tiles.length, elapsedMs: performance.now() - started, candidates };
}

// src/modules/electron/castanoMapping.ts
var median5 = (values) => values.sort((a, b) => a - b)[Math.floor(values.length / 2)] ?? 0;
function primaryRepeat(image, roi, cal, fft) {
  const f2 = fft(image, roi, { removeMean: true, hann: true });
  const df = Math.min(1 / (roi.width * cal.x), 1 / (roi.height * cal.y));
  const maxFrequency = 0.45 / Math.max(cal.x, cal.y), n = Math.ceil(maxFrequency / df) + 1;
  const power = new Float64Array(n), count = new Float64Array(n);
  const packed2 = f2.layout === "hermitian-x", stride = packed2 ? Math.floor(roi.width / 2) + 1 : roi.width;
  for (let y = 0; y < roi.height; y++) for (let x = 0; x < stride; x++) {
    const kx = x <= roi.width / 2 ? x : x - roi.width, ky = y <= roi.height / 2 ? y : y - roi.height;
    if (Math.hypot(kx, ky) < 5) continue;
    const q = Math.hypot(kx / (roi.width * cal.x), ky / (roi.height * cal.y)), r = Math.round(q / df);
    if (r >= n || q > maxFrequency) continue;
    const i = y * stride + x, weight = packed2 && x !== 0 && !(roi.width % 2 === 0 && x === roi.width / 2) ? 2 : 1;
    power[r] += weight * (f2.re[i] ** 2 + f2.im[i] ** 2);
    count[r] += weight;
  }
  const density = Array.from(power, (p, i) => count[i] ? p / count[i] : 0);
  let peak = -1;
  for (let i = 6; i < n - 1; i++) if (density[i] > density[i - 1] && density[i] >= density[i + 1] && (peak < 0 || density[i] > density[peak])) peak = i;
  if (peak < 0 || !(density[peak] > 0)) return;
  const radius = Math.max(8, Math.ceil(peak * 0.3));
  const background = density.filter((_, i) => count[i] > 0 && i >= Math.max(5, peak - radius) && i <= Math.min(n - 1, peak + radius) && Math.abs(i - peak) > 3);
  if (background.length < 4) return;
  const contrast = density[peak] / Math.max(median5(background), density[peak] * 1e-15);
  if (contrast < 4) return;
  const left = Math.log(Math.max(density[peak - 1], Number.MIN_VALUE)), center = Math.log(density[peak]), right = Math.log(Math.max(density[peak + 1], Number.MIN_VALUE));
  const denominator = left - 2 * center + right;
  const offset = denominator < 0 ? Math.max(-0.5, Math.min(0.5, 0.5 * (left - right) / denominator)) : 0;
  return { d: 1 / ((peak + offset) * df), frequency: Array.from({ length: n }, (_, i) => i * df), power: density, peak, contrast };
}
function castanoCandidates(image, roi, calibration, transform, windowFFT) {
  const started = performance.now();
  validateROI(image, roi);
  validateCalibration(calibration);
  if (!calibration) throw new Error("\u8BF7\u5148\u8C03\u6574\u6807\u5B9A\uFF1B\u53D6\u5411\u6620\u5C04\u9700\u8981\u53EF\u9760\u7684\u50CF\u7D20\u5C3A\u5BF8\u3002");
  if (Math.min(roi.width, roi.height) < 64) throw new Error("\u8BC6\u522B\u533A\u57DF\u6BCF\u8FB9\u81F3\u5C11\u9700\u8981 64 \u4E2A\u539F\u59CB\u50CF\u7D20\u3002");
  const factor = calibration.unit === "\xB5m" ? 1e3 : 1, cal = { x: calibration.x * factor, y: calibration.y * factor, unit: "nm" };
  const fft = windowFFT ?? ((input, window2, options) => fftImage(input, window2, options, transform));
  const primary = primaryRepeat(image, roi, cal, fft);
  if (!primary) return { version: "castano-local-orientation-v1", roi: { ...roi }, calibrationNM: cal, tiles: 0, elapsedMs: performance.now() - started, candidates: [], regionsPending: false, regions: { xEdges: [roi.x, roi.x + roi.width], yEdges: [roi.y, roi.y + roi.height], windowWidth: roi.width, windowHeight: roi.height, candidateIds: [], bits: new Uint8Array(1), distances: new Float64Array() } };
  const result = recognizeLatticeSpacings(image, roi, calibration, transform, windowFFT, { frequencyBand: [1 / (primary.d * 1.1), 1 / (primary.d * 0.9)], skipRegions: true });
  return { ...result, version: "castano-local-orientation-v1", primaryD: primary.d, regionsPending: result.candidates.length > 0, elapsedMs: performance.now() - started };
}

// src/agentSkills/spectraflow/temLattice.ts
function temLatticeLimit(image) {
  if (Math.min(image.width, image.height) < 64) return "\u6676\u683C\u8BC6\u522B\u9700\u8981\u56FE\u50CF\u6BCF\u8FB9\u81F3\u5C11 64 \u4E2A\u50CF\u7D20\u3002";
  if (Math.max(image.width, image.height) > EM_MAX_FFT_SIDE || image.width * image.height > EM_MAX_FFT_PIXELS) {
    return "\u56FE\u50CF\u8D85\u51FA\u539F\u5C3A\u5BF8\u6574\u56FE FFT \u7684 4096 px \u8FB9\u957F\u4E0A\u9650\u3002";
  }
}
function angleDifference(a, b) {
  const d = Math.abs(a - b) % 180;
  return Math.min(d, 180 - d);
}
function locateFullPeak(spectrum, magnitude, calibrationNm, frequency) {
  const { width, height } = spectrum;
  const x = Math.floor(width / 2), y = Math.floor(height / 2);
  const seed = { x: x + frequency.gx * width * calibrationNm.x, y: y + frequency.gy * height * calibrationNm.y };
  if (seed.x < 2 || seed.x >= width - 2 || seed.y < 2 || seed.y >= height - 2) return;
  const point = refineSpectrumPeak(spectrum, seed);
  const value = magnitude.pixels[Math.round(point.y) * width + Math.round(point.x)];
  const radius = Math.hypot((point.x - x) / (width * calibrationNm.x), (point.y - y) / (height * calibrationNm.y));
  const ring = [];
  for (let i = 0; i < 64; i++) {
    const angle2 = i * Math.PI / 32;
    const px = Math.round(x + Math.cos(angle2) * radius * width * calibrationNm.x);
    const py = Math.round(y + Math.sin(angle2) * radius * height * calibrationNm.y);
    if (px >= 0 && px < width && py >= 0 && py < height) ring.push(magnitude.pixels[py * width + px]);
  }
  ring.sort((a, b) => a - b);
  if (ring.length < 12 || value - ring[Math.floor(ring.length / 2)] < 2.5) return;
  const { fx, fy, d } = frequencyAt(spectrum, point, calibrationNm);
  const angle = (Math.atan2(fy, fx) * 180 / Math.PI + 180) % 180;
  if (!d || Math.abs(d / frequency.d - 1) > 0.05 || angleDifference(angle, frequency.angle) > 8) return;
  return {
    point,
    opposite: { x: (2 * x - point.x + width) % width, y: (2 * y - point.y + height) % height },
    spacingNm: d,
    normalAngleDeg: angle
  };
}
function analyzeTemLattice(image, calibration, renderMagnitude) {
  const { width, height } = image;
  const roi = { x: 0, y: 0, width, height };
  const settings = { removeMean: true, hann: true };
  const spectrum = fftImage(image, roi, settings);
  const result = castanoCandidates(image, roi, calibration, void 0, (input, window2, options) => input === image && window2.width === width && window2.height === height && options.removeMean && options.hann ? spectrum : fftImage(input, window2, options));
  const magnitude = spectrumMagnitude(spectrum);
  const groups = result.candidates.map((candidate) => ({
    id: candidate.id,
    spacingNm: candidate.d,
    localFftSpacingNm: candidate.fftD,
    normalAngleDeg: candidate.angle,
    method: candidate.method,
    support: candidate.support,
    fullFftPeak: locateFullPeak(spectrum, magnitude, result.calibrationNM, candidate),
    profile: {
      a: candidate.a,
      b: candidate.b,
      points: candidate.profile,
      length: candidate.profile.at(-1)?.distance ?? 0,
      unit: "nm",
      widthPx: candidate.profileWidth,
      intervals: candidate.cycles,
      spacing: candidate.fringe ? candidate.d : null,
      peaks: candidate.fringe?.positions
    }
  }));
  return {
    scope: "full-image",
    algorithm: result.version,
    tiles: result.tiles,
    primarySpacingNm: result.primaryD ?? null,
    groups,
    fft: { ...settings, png: renderMagnitude(magnitude), width, height, center: { x: Math.floor(width / 2), y: Math.floor(height / 2) }, display: "log-amplitude" }
  };
}

// src/agentSkills/spectraflow/imaging.ts
var packed = (matrix) => gzipSync2(JSON.stringify(matrix)).toString("base64");
var pngCrcTable = Uint32Array.from({ length: 256 }, (_, index) => {
  let value = index;
  for (let bit = 0; bit < 8; bit++) value = value >>> 1 ^ (value & 1 ? 3988292384 : 0);
  return value;
});
function pngCrc(bytes) {
  let value = 4294967295;
  for (const byte of bytes) value = value >>> 8 ^ pngCrcTable[(value ^ byte) & 255];
  return (value ^ 4294967295) >>> 0;
}
function pngChunk(type, data) {
  const bytes = Buffer.alloc(data.length + 12);
  bytes.writeUInt32BE(data.length);
  bytes.write(type, 4, "ascii");
  data.copy(bytes, 8);
  bytes.writeUInt32BE(pngCrc(bytes.subarray(4, -4)), bytes.length - 4);
  return bytes;
}
function displayPng(width, height, channels, write) {
  const header = Buffer.alloc(13);
  header.writeUInt32BE(width);
  header.writeUInt32BE(height, 4);
  header[8] = 8;
  header[9] = channels === 3 ? 2 : 0;
  const stride = width * channels + 1;
  const raster = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raster[y * stride] = 1;
    for (let x = 0; x < width; x++) write(raster, y * stride + 1 + x * channels, x, y);
    const start = y * stride + 1;
    for (let at2 = start + stride - 2; at2 >= start + channels; at2--) raster[at2] -= raster[at2 - channels];
  }
  return "data:image/png;base64," + Buffer.concat([
    Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
    pngChunk("IHDR", header),
    pngChunk("IDAT", deflateSync(raster)),
    pngChunk("IEND", Buffer.alloc(0))
  ]).toString("base64");
}
function grayscalePng(image) {
  const { width, height } = image;
  const { min, max } = imageStats(image);
  const span = max - min || 1;
  return displayPng(width, height, 1, (buffer, offset, x, y) => {
    buffer[offset] = Math.round(255 * ((image.pixels[y * width + x] - min) / span));
  });
}
function checkRoi(width, height, roi) {
  if (roi && (roi.x < 0 || roi.y < 0 || roi.width < 1 || roi.height < 1 || roi.x + roi.width > width || roi.y + roi.height > height)) {
    throw new Error("\u9009\u533A\u5FC5\u987B\u4F4D\u4E8E\u539F\u56FE\u5185\uFF0C\u5BBD\u5EA6\u548C\u9AD8\u5EA6\u5FC5\u987B\u5927\u4E8E 0\u3002");
  }
}
function afmSample(input, options) {
  const native = isAFMNative(input.buffer) ? parseAFMNative(input.buffer) : void 0;
  const channel = native?.channels.find((candidate) => candidate.available && candidate.matrix);
  if (native && !channel) throw new Error("\u539F\u751F\u6587\u4EF6\u4E2D\u6CA1\u6709\u53EF\u7528\u7684\u9AD8\u5EA6\u901A\u9053\u3002");
  if (!native && !/\.(csv|tsv|txt)$/i.test(input.name)) throw new Error("\u8BF7\u9009\u62E9\u5DF2\u9A8C\u8BC1\u7684 AFM \u539F\u751F\u683C\u5F0F\u6216 CSV/TSV/TXT \u77E9\u9635\u3002");
  const raw = channel?.matrix ?? parseAFMMatrix(new TextDecoder("utf-8", { fatal: true }).decode(input.buffer), input.name).matrix;
  if (!raw.some((row) => row.some(Number.isFinite))) throw new Error("AFM \u77E9\u9635\u6CA1\u6709\u6709\u6548\u6570\u636E\u3002");
  const { matrix } = levelPlane(raw);
  const height = matrix.length, width = matrix[0].length;
  checkRoi(width, height, options.roi);
  const range = computeAFMDisplayRange(matrix, { mode: "full" });
  const scale = range.max - range.min || 1;
  const png = displayPng(width, height, 3, (buffer, offset, x, y) => {
    const color = Number.isFinite(matrix[y][x]) ? sampleAFMColor("afm-warm", (matrix[y][x] - range.min) / scale) : [238, 238, 238];
    buffer.set(color, offset);
  });
  const roi = options.roi;
  const roughness = surfaceRoughness(matrix, roi && { x0: roi.x, y0: roi.y, x1: roi.x + roi.width - 1, y1: roi.y + roi.height - 1 });
  const calibration = options.pixelSizeNm ? { x: options.pixelSizeNm[0], y: options.pixelSizeNm[1], unit: "nm", source: "\u663E\u5F0F\u8F93\u5165\u7684\u50CF\u7D20\u5C3A\u5EA6" } : channel?.scanSizeXNm && channel?.scanSizeYNm ? { x: channel.scanSizeXNm / width, y: channel.scanSizeYNm / height, unit: "nm", source: "\u539F\u751F\u626B\u63CF\u5C3A\u5BF8" } : void 0;
  return {
    module: "afm",
    name: input.name,
    width,
    height,
    format: native?.format ?? "AFM \u6587\u672C\u77E9\u9635",
    png,
    matrixGzip: packed(matrix),
    range,
    roughness,
    heightUnit: channel?.unit ?? (options.afmHeightNm ? "nm" : null),
    roi,
    calibration
  };
}
async function prepareImagingSample(module, input, options) {
  if (module === "afm") return afmSample(input, options);
  const image = await readEMArrayBuffer(input.buffer, input.name, false);
  const { width, height, format } = image;
  checkRoi(width, height, options.roi);
  const pitch = options.pixelSizeNm;
  const calibration = pitch ? { x: pitch[0], y: pitch[1], unit: "nm", source: "\u663E\u5F0F\u8F93\u5165\u7684\u50CF\u7D20\u5C3A\u5EA6" } : image.spatialCalibration ?? (module === "sem" ? image.semAcquisition?.calibration : void 0);
  const sample = { name: input.name, width, height, format, png: grayscalePng(image), calibration };
  if (module === "tem") {
    const latticeNotice = calibration ? temLatticeLimit(image) : "\u7F3A\u5C11\u53EF\u9760\u7684\u50CF\u7D20\u6807\u5B9A\uFF0C\u8865\u5145\u5C3A\u5EA6\u540E\u53EF\u4ECE\u6574\u56FE\u8BC6\u522B\u6676\u683C\u6761\u7EB9\u95F4\u8DDD\u3002";
    const lattice = calibration && !latticeNotice ? analyzeTemLattice(image, calibration, grayscalePng) : void 0;
    if (!options.profile) return { module, ...sample, lattice, latticeNotice };
    const [x1, y1, x2, y2] = options.profile;
    const a = { x: x1, y: y1 }, b = { x: x2, y: y2 };
    if (x1 === x2 && y1 === y2) throw new Error("TEM \u6D4B\u7EBF\u7684\u4E24\u4E2A\u7AEF\u70B9\u5FC5\u987B\u4E0D\u540C\u3002");
    const widthPx = options.profileWidth ?? 1;
    const points = lineProfile(image, a, b, calibration, { width: widthPx, aggregation: "mean" });
    const measurement = profileCursorMeasurement(points, [0, 1], profilePeriod(points));
    return { module, ...sample, lattice, latticeNotice, profile: {
      a,
      b,
      points,
      length: measurement.distance,
      unit: calibration?.unit ?? "px",
      spacing: measurement.meanSpacing,
      intervals: measurement.intervals,
      widthPx,
      peaks: measurement.peaks
    } };
  }
  if (!options.particles) return { module, ...sample };
  const footer = findSEMFooter(image);
  const roi = options.roi ?? image.semAcquisition?.scanROI ?? { x: 0, y: 0, width, height: footer ?? height };
  const { excludeBorder, ...settings } = options.particles;
  const result = analyzeSEMParticles(image, roi, { ...settings, excludeBorder: false }, calibration);
  const regions = result.regions.filter((region) => includeSEMRegion(region, excludeBorder));
  const diameters = semRegionDiameters(regions, calibration);
  return { module, ...sample, particles: {
    roi,
    ...settings,
    threshold: result.threshold,
    adaptive: result.adaptive,
    excludeBorder,
    edgeExcluded: result.regions.length - regions.length,
    regions,
    diameters: Array.from(diameters),
    median: diameters.length ? semDiameterPercentile(diameters, 0.5) : null,
    unit: result.unit,
    csv: await semParticleCSV(regions, calibration).text()
  } };
}
function imagingSummary(sample) {
  const { module, name, width, height, format, calibration } = sample;
  const common = { module, name, width, height, format, calibration: calibration ?? null };
  if (sample.module === "afm") return {
    ...common,
    heightUnit: sample.heightUnit,
    displayRange: sample.range,
    processing: "plane-flatten",
    roi: sample.roi ?? null,
    roughness: sample.heightUnit ? { ...sample.roughness, unit: sample.heightUnit } : null,
    variation: sample.heightUnit ? void 0 : { meanAbsoluteDeviation: sample.roughness.sa, rmsDeviation: sample.roughness.sq, unit: "input units" }
  };
  if (sample.module === "tem") {
    const profileSummary = (profile) => {
      const { a, b, points, length, unit, spacing, intervals, widthPx } = profile;
      return { a, b, points: points.length, length, unit, spacingCandidate: spacing, intervals, widthPx, aggregation: "mean" };
    };
    const lattice = sample.lattice && {
      scope: sample.lattice.scope,
      algorithm: sample.lattice.algorithm,
      tiles: sample.lattice.tiles,
      primarySpacingNm: sample.lattice.primarySpacingNm,
      fft: {
        width: sample.lattice.fft.width,
        height: sample.lattice.fft.height,
        center: sample.lattice.fft.center,
        display: sample.lattice.fft.display,
        removeMean: true,
        hann: true
      },
      groups: sample.lattice.groups.map((group) => ({ ...group, profile: profileSummary(group.profile) }))
    };
    return { ...common, lattice, latticeNotice: sample.latticeNotice, profile: sample.profile && profileSummary(sample.profile) };
  }
  if (sample.module === "sem" && sample.particles) {
    const { roi, threshold, adaptive, bright, minArea, excludeBorder, edgeExcluded, regions, diameters, median: median8, unit } = sample.particles;
    return { ...common, particles: {
      roi,
      threshold,
      adaptive,
      bright,
      minimumAreaPx2: minArea,
      excludeBorder,
      edgeExcluded,
      count: regions.length,
      diameter: { unit, median: median8, range: diameters.length ? [diameters[0], diameters.at(-1)] : null }
    } };
  }
  return common;
}

// src/agentSkills/spectraflow/imagingData.ts
var isImagingTechnique = (value) => value === "afm" || value === "tem" || value === "sem";

// src/modules/trpl/mapping.ts
var MAX_MAPPING_TEXT_BYTES = 256 * 1024 * 1024;
var MAX_MAPPING_PIXELS = 1024 * 1024;
var MAX_MAPPING_VALUES = 256 * 256 * 1024;

// src/modules/trpl/mappingAsc.ts
var MAPPING_ASC_HEADER = /^Number of pixels in line\s*:/i;

// src/modules/trpl/sdt.ts
var MAX_TRPL_SDT_BYTES = 32 * 1024 * 1024;
var MAX_BLOCKS = 32;
function invalid2(detail) {
  throw new Error(`\u65E0\u6CD5\u8BFB\u53D6 SDT\uFF1A${detail}\u3002\u8BF7\u4F7F\u7528\u539F\u5382\u8F6F\u4EF6\u5BFC\u51FA\u65F6\u95F4\uFF08ns\uFF09/\u8BA1\u6570\u4E24\u5217 ASC\u3001TXT \u6216 CSV\u3002`);
}
function readTRPLSdtHeader(buffer) {
  if (buffer.byteLength < 42) invalid2("\u6587\u4EF6\u5934\u4E0D\u5B8C\u6574");
  if (buffer.byteLength > MAX_TRPL_SDT_BYTES) invalid2("\u6587\u4EF6\u8D85\u8FC7 32 MiB \u9650\u5236");
  const view = new DataView(buffer);
  const u16 = (p) => view.getUint16(p, true);
  const i16 = (p) => view.getInt16(p, true);
  const u32 = (p) => view.getUint32(p, true);
  const i32 = (p) => view.getInt32(p, true);
  const f32 = (p) => view.getFloat32(p, true);
  const regions = [{ start: 0, end: 42 }];
  function region(start, size) {
    const end = start + size;
    if (!Number.isSafeInteger(start) || !Number.isSafeInteger(size) || start < 42 || size <= 0 || end > buffer.byteLength) invalid2("\u8BB0\u5F55\u8D8A\u754C\u6216\u88AB\u622A\u65AD");
    if (regions.some((r) => start < r.end && end > r.start)) invalid2("\u8BB0\u5F55\u533A\u95F4\u91CD\u53E0\u6216\u91CD\u590D");
    regions.push({ start, end });
  }
  const text2 = (start, size) => new TextDecoder("windows-1252").decode(new Uint8Array(buffer, start, size));
  if (u16(0) !== 751) invalid2("\u5F53\u524D\u4EC5\u652F\u6301\u5DF2\u9A8C\u8BC1\u7684 SPC-150N / SDT revision 15\uFF080x02ef\uFF09");
  let sum = 0;
  for (let p = 0; p < 42; p += 2) sum = sum + u16(p) & 65535;
  if (u16(32) !== 21845 || sum !== 21930) invalid2("\u6587\u4EF6\u5934\u6709\u6548\u6807\u8BB0\u6216\u6821\u9A8C\u548C\u9519\u8BEF");
  const infoOffset = i32(2), infoLength = i16(6);
  const setupOffset = i32(8), setupLength = u16(12);
  const firstBlock = i32(14), blockCount = i16(18);
  const measurementOffset = i32(24), measurementCount = i16(28), measurementSize = i16(30);
  if (blockCount < 1 || blockCount > MAX_BLOCKS || measurementCount < 1 || measurementCount > MAX_BLOCKS) invalid2("\u6570\u636E\u5757/\u6D4B\u91CF\u8BB0\u5F55\u6570\u91CF\u987B\u4E3A 1\u201332");
  if (measurementSize !== 2048) invalid2("\u672A\u77E5\u6D4B\u91CF\u8BB0\u5F55\u957F\u5EA6");
  region(infoOffset, infoLength);
  region(setupOffset, setupLength);
  region(measurementOffset, measurementCount * measurementSize);
  const info = text2(infoOffset, infoLength);
  const fileId = info.match(/^\s*ID\s*:\s*\x04(SPC Setup & Data File|SPC FCS Data File)\x04\s*$/m)?.[1];
  if (!info.startsWith("*IDENTIFICATION") || !info.trim().endsWith("*END") || !fileId) invalid2("\u4E0D\u662F\u5DF2\u8BC6\u522B\u7684 SPC \u6570\u636E\u6587\u4EF6");
  const setup = text2(setupOffset, setupLength);
  if (!setup.startsWith("*SETUP") || !setup.trim().endsWith("*END")) invalid2("\u4EEA\u5668\u8BBE\u7F6E\u8BB0\u5F55\u4E0D\u5B8C\u6574");
  return { view, u16, i16, u32, i32, f32, text: text2, region, fileId, setup, firstBlock, blockCount, measurementOffset, measurementCount, measurementSize };
}
function parseTRPLSdt(buffer, fileName) {
  const { view, u16, i16, u32, i32, f32, text: text2, region, fileId, firstBlock, blockCount, measurementOffset, measurementCount, measurementSize } = readTRPLSdtHeader(buffer);
  const samples = [];
  const warnings = [];
  let offset = firstBlock;
  for (let index = 0; index < blockCount; index++) {
    region(offset, 22);
    if (view.getUint8(offset) !== 0 || view.getUint8(offset + 1) !== 0) invalid2("\u4E0D\u652F\u6301 40 \u4F4D\u6269\u5C55\u5730\u5740");
    const dataOffset2 = u32(offset + 2), nextOffset = u32(offset + 6);
    const blockType = u16(offset + 10), measurementIndex = i16(offset + 12), length = u32(offset + 18);
    if (measurementIndex < 0 || measurementIndex >= measurementCount) invalid2("\u6570\u636E\u5757\u5F15\u7528\u4E86\u4E0D\u5B58\u5728\u7684\u6D4B\u91CF\u8BB0\u5F55");
    const m = measurementOffset + measurementIndex * measurementSize;
    const adc = i16(m + 82), mode = i16(m + 36), ncx = i16(m + 86);
    const is16 = blockType === 3 && adc === 1024 && mode === 0 && ncx === 1 && f32(m + 70) === 0;
    const is32 = blockType === 265 && adc === 4096 && mode === 11 && ncx === 16;
    if (!is16 && !is32) invalid2("\u672A\u77E5\u6570\u636E\u5757\u5E03\u5C40\uFF1B\u4EC5\u652F\u6301\u5DF2\u9A8C\u8BC1\u7684 1024 \u70B9 uint16 \u8870\u51CF\u548C 4096 \u70B9 uint32 FIFO \u8870\u51CF");
    if (fileId !== (is16 ? "SPC Setup & Data File" : "SPC FCS Data File")) invalid2("\u6587\u4EF6\u6807\u8BC6\u4E0E\u6570\u636E\u5757\u5E03\u5C40\u4E0D\u5339\u914D");
    if (text2(m + 117, 16).replace(/\0.*$/, "").trim() !== "SPC-150N" || i16(m + 88) !== 1 || u16(m + 90) !== 1 || i32(m + 203) !== 0) invalid2("\u672A\u77E5\u6A21\u5757\u3001\u5206\u9875\u6216 ADC \u7F29\u653E\u5E03\u5C40");
    const tacRange = f32(m + 64), tacGain = i16(m + 68);
    const stepSeconds = tacRange / (tacGain * adc);
    if (!Number.isFinite(stepSeconds) || stepSeconds <= 0 || tacGain <= 0) invalid2("TAC \u65F6\u95F4\u6807\u5B9A\u65E0\u6548");
    const width = is16 ? 2 : 4;
    if (length !== adc * width || u32(20) !== length) invalid2("\u6570\u636E\u957F\u5EA6\u4E0E\u5355\u6761\u8870\u51CF\u8BB0\u5F55\u4E0D\u4E00\u81F4\uFF08\u4E0D\u652F\u6301\u56FE\u50CF\u6216\u591A\u66F2\u7EBF\u62FC\u63A5\uFF09");
    region(dataOffset2, length);
    if (dataOffset2 !== offset + 22 || nextOffset !== dataOffset2 + length) invalid2("\u6570\u636E\u5757\u8FB9\u754C\u6216\u94FE\u8868\u4E0D\u5B8C\u6574");
    if (index === blockCount - 1 && nextOffset !== buffer.byteLength) invalid2("\u6587\u4EF6\u542B\u672A\u58F0\u660E\u8BB0\u5F55\u6216\u5C3E\u90E8\u88AB\u622A\u65AD");
    const points = Array.from({ length: adc }, (_, channel) => ({
      // First channel is zero, matching the vendor ASC export, including TAC offset != 0.
      time: channel * stepSeconds * 1e9,
      intensity: is16 ? u16(dataOffset2 + channel * width) : u32(dataOffset2 + channel * width)
    }));
    samples.push({ id: `trpl-sample-${index + 1}`, name: blockCount === 1 ? fileName.replace(/\.sdt$/i, "") : `Decay ${index + 1}`, rawPoints: points, processedPoints: points, fitResult: null, warnings: [] });
    if (is16 && !warnings.length) warnings.push("SDT 16 \u4F4D\u8870\u51CF\u8BD5\u8BFB\uFF1A\u8BE5\u5E03\u5C40\u5DF2\u4E0E\u72EC\u7ACB\u89E3\u6790\u5668\u5BF9\u7167\uFF0C\u5C1A\u7F3A\u540C\u8C31\u5382\u5546\u5BFC\u51FA\u6838\u9A8C\uFF1B\u6B63\u5F0F\u5B9A\u91CF\u524D\u8BF7\u6838\u9A8C\u65F6\u95F4\u4E0E\u8BA1\u6570\u3002");
    offset = nextOffset;
  }
  return { fileName, parsedAt: /* @__PURE__ */ new Date(), originalTimeUnit: "s", timeUnitLabel: "ns", intensityUnit: "counts", samples, warnings };
}

// src/modules/trpl/mappingSdt.ts
var TRPL_MAPPING_BLOCK_TYPE = 4201;

// src/modules/trpl/parser.ts
var UNIT_FACTORS_TO_NS = {
  ps: 1e-3,
  ns: 1,
  us: 1e3,
  ms: 1e6,
  s: 1e9
};
function splitLine2(line) {
  if (line.includes("	")) {
    return line.split("	").map((item) => item.trim());
  }
  if (line.includes(",")) {
    return line.split(",").map((item) => item.trim());
  }
  return line.trim().split(/\s+/).map((item) => item.trim());
}
function parseNumeric(value) {
  const normalized = value.trim().replace(/^\uFEFF/, "");
  if (!normalized) {
    return Number.NaN;
  }
  return Number(normalized);
}
function detectTimeUnit(header) {
  const text2 = header?.toLowerCase() ?? "";
  if (/\bps\b|picosecond/.test(text2)) return "ps";
  if (/\bns\b|nanosecond/.test(text2)) return "ns";
  if (/\bus\b|µs|μs|microsecond/.test(text2)) return "us";
  if (/\bms\b|millisecond/.test(text2)) return "ms";
  if (/\bs\b|second/.test(text2)) return "s";
  return null;
}
function averageDuplicateTimes(points) {
  const buckets = /* @__PURE__ */ new Map();
  points.forEach((point) => {
    const current = buckets.get(point.time) ?? { sum: 0, count: 0 };
    current.sum += point.intensity;
    current.count += 1;
    buckets.set(point.time, current);
  });
  return Array.from(buckets.entries()).map(([time, value]) => ({ time, intensity: value.sum / value.count })).sort((left, right) => left.time - right.time);
}
function makeSampleId(index) {
  return `trpl-sample-${index + 1}`;
}
function parseTRPLContent(content, fileName) {
  const rows2 = content.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#") && !line.startsWith("//")).map(splitLine2).filter((columns) => columns.length >= 2);
  if (rows2.length === 0) {
    throw new Error("\u65E0\u6CD5\u89E3\u6790 TRPL \u6570\u636E\uFF1A\u672A\u627E\u5230\u6709\u6548\u7684\u4E24\u5217\u6216\u5BBD\u8868\u6570\u636E\u3002");
  }
  const firstNumericIndex = rows2.findIndex((columns) => {
    const time = parseNumeric(columns[0]);
    const values = columns.slice(1).map(parseNumeric);
    return Number.isFinite(time) && values.some(Number.isFinite);
  });
  if (firstNumericIndex < 0) {
    throw new Error("\u65E0\u6CD5\u89E3\u6790 TRPL \u6570\u636E\uFF1A\u6CA1\u6709\u627E\u5230\u6709\u6548\u7684 time/intensity \u6570\u503C\u884C\u3002");
  }
  const header = firstNumericIndex > 0 ? rows2[firstNumericIndex - 1] : null;
  const detectedUnit = detectTimeUnit(header?.[0]);
  const unit = detectedUnit ?? "ns";
  const warnings = detectedUnit ? [] : ["\u672A\u8BC6\u522B\u65F6\u95F4\u5355\u4F4D\uFF0C\u5DF2\u6309 ns \u5904\u7406\u3002"];
  const factor = UNIT_FACTORS_TO_NS[unit];
  const valueColumnCount = Math.max(...rows2.slice(firstNumericIndex).map((columns) => Math.max(columns.length - 1, 0)));
  const sampleNames = Array.from({ length: valueColumnCount }, (_, index) => {
    const rawName = header?.[index + 1]?.trim();
    return rawName && Number.isNaN(parseNumeric(rawName)) ? rawName : `Sample ${index + 1}`;
  });
  const samplePoints = sampleNames.map(() => []);
  rows2.slice(firstNumericIndex).forEach((columns) => {
    const rawTime = parseNumeric(columns[0]);
    if (!Number.isFinite(rawTime)) {
      return;
    }
    columns.slice(1).forEach((value, columnIndex) => {
      const intensity = parseNumeric(value);
      if (Number.isFinite(intensity)) {
        samplePoints[columnIndex]?.push({ time: rawTime * factor, intensity });
      }
    });
  });
  const samples = samplePoints.map((points, index) => {
    const averaged = averageDuplicateTimes(points);
    return {
      id: makeSampleId(index),
      name: sampleNames[index],
      rawPoints: averaged,
      processedPoints: averaged,
      fitResult: null,
      warnings: averaged.length < points.length ? ["\u68C0\u6D4B\u5230\u91CD\u590D time \u70B9\uFF0C\u5DF2\u6309 intensity \u5E73\u5747\u5408\u5E76\u3002"] : []
    };
  }).filter((sample) => sample.rawPoints.length >= 6);
  if (samples.length === 0) {
    throw new Error("\u65E0\u6CD5\u89E3\u6790 TRPL \u6570\u636E\uFF1A\u6BCF\u6761\u6837\u54C1\u66F2\u7EBF\u7684\u6709\u6548\u70B9\u6570\u90FD\u5C11\u4E8E 6 \u4E2A\u3002");
  }
  return {
    fileName,
    parsedAt: /* @__PURE__ */ new Date(),
    originalTimeUnit: unit,
    timeUnitLabel: "ns",
    samples,
    warnings
  };
}

// src/modules/trpl/fileParser.ts
async function parseTRPLFile(file) {
  if (file.size > MAX_TRPL_SDT_BYTES) throw new Error("TRPL \u6587\u4EF6\u8D85\u8FC7 32 MiB \u8BFB\u53D6\u9650\u5236\u3002");
  const buffer = await file.arrayBuffer();
  const bytes = new Uint8Array(buffer);
  const sdtHeader = bytes.length >= 34 && bytes[32] === 85 && bytes[33] === 85;
  if (/\.sdt$/i.test(file.name) || sdtHeader) return parseTRPLSdt(buffer, file.name);
  if (bytes.includes(0)) throw new Error("\u5F53\u524D TRPL \u6A21\u5757\u65E0\u6CD5\u8BC6\u522B\u8BE5\u4E8C\u8FDB\u5236\u6587\u4EF6\uFF0C\u8BF7\u68C0\u67E5\u6587\u4EF6\u7C7B\u578B\u6216\u4F7F\u7528\u539F\u5382\u65F6\u95F4/\u5F3A\u5EA6\u6587\u672C\u5BFC\u51FA\u3002");
  return parseTRPLContent(new TextDecoder().decode(bytes), file.name);
}
async function classifyTRPLUpload(file, mappingMode = false) {
  const prefix = await file.slice(0, 512).arrayBuffer();
  const bytes = new Uint8Array(prefix);
  const header = new DataView(prefix);
  if (/\.sdt$/i.test(file.name) || bytes.length >= 34 && header.getUint16(32, true) === 21845) {
    if (bytes.length < 42 || header.getUint16(0, true) !== 751) return "curve";
    const offset = header.getInt32(14, true);
    if (offset < 42 || offset + 22 > file.size) return "curve";
    const block = new DataView(await file.slice(offset, offset + 22).arrayBuffer());
    return block.getUint16(10, true) === TRPL_MAPPING_BLOCK_TYPE ? "sdt" : "curve";
  }
  if (/\.(?:tiff?|bmp3?)$/i.test(file.name) || bytes[0] === 66 && bytes[1] === 77) {
    throw new Error("\u56FE\u50CF\u6216\u8272\u6807\u6587\u4EF6\u4E0D\u80FD\u63D0\u4F9B\u9010\u50CF\u7D20\u8BA1\u6570\uFF0C\u8BF7\u52A0\u8F7D SDT\u3001photons ASC \u6216 binned_raw_data ASC\u3002");
  }
  if (!bytes.includes(0)) {
    const firstLine = new TextDecoder().decode(bytes).split(/\r?\n/, 1)[0].trim();
    if (MAPPING_ASC_HEADER.test(firstLine) || /_(?:photons|binned_raw_data)\.asc$/i.test(file.name)) return "asc";
    if (mappingMode && /\.asc$/i.test(file.name) && /^\d+(?:[\t ]+\d+){2,}[\t ]/.test(firstLine + " ")) return "asc";
  }
  return "curve";
}

// src/modules/trpl/fitting.ts
var SQRT_TWO = Math.SQRT2;
var SQRT_PI = Math.sqrt(Math.PI);
var MAX_EXPONENT = 709;
function termsForModel(model) {
  return model === "single" ? 1 : model === "double" ? 2 : 3;
}
function modelNameForTerms(terms) {
  return terms === 1 ? "single" : terms === 2 ? "double" : "triple";
}
function solveLinearSystem2(matrix, vector) {
  const n = vector.length;
  const augmented = matrix.map((row, index) => [...row, vector[index]]);
  for (let pivot = 0; pivot < n; pivot += 1) {
    let maxRow = pivot;
    for (let row = pivot + 1; row < n; row += 1) {
      if (Math.abs(augmented[row][pivot]) > Math.abs(augmented[maxRow][pivot])) maxRow = row;
    }
    [augmented[pivot], augmented[maxRow]] = [augmented[maxRow], augmented[pivot]];
    const pivotValue = Math.abs(augmented[pivot][pivot]) < 1e-12 ? 1e-12 : augmented[pivot][pivot];
    for (let column = pivot; column <= n; column += 1) augmented[pivot][column] /= pivotValue;
    for (let row = 0; row < n; row += 1) {
      if (row === pivot) continue;
      const factor = augmented[row][pivot];
      for (let column = pivot; column <= n; column += 1) augmented[row][column] -= factor * augmented[pivot][column];
    }
  }
  return augmented.map((row) => row[n]);
}
function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}
function safeExp(value) {
  if (value <= -745) return 0;
  if (value >= MAX_EXPONENT) return Number.POSITIVE_INFINITY;
  return Math.exp(value);
}
function erfcApprox(value) {
  if (!Number.isFinite(value)) return value < 0 ? 2 : 0;
  if (value >= 27) return 0;
  if (value <= -27) return 2;
  const absolute = Math.abs(value);
  const t = 1 / (1 + absolute / 2);
  const tau = t * Math.exp(
    -absolute * absolute - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))
  );
  return clamp(value >= 0 ? tau : 2 - tau, 0, 2);
}
function expTimesErfc(exponent, erfcInput) {
  if (!Number.isFinite(exponent) || !Number.isFinite(erfcInput)) return 0;
  if (erfcInput > 6) {
    const z2 = erfcInput * erfcInput;
    const correction = Math.max(1 - 1 / (2 * z2) + 3 / (4 * z2 * z2), 1e-12);
    const logValue = exponent - z2 - Math.log(SQRT_PI * erfcInput) + Math.log(correction);
    return safeExp(logValue);
  }
  const erfcValue = erfcApprox(erfcInput);
  if (erfcValue === 0) return 0;
  const value = safeExp(exponent) * erfcValue;
  return Number.isFinite(value) ? value : Number.POSITIVE_INFINITY;
}
function median6(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
}
function periodicCorrection(period, tau) {
  return period && period > 0 ? 1 / Math.max(1 - safeExp(-period / tau), 0.01) : 1;
}
function evaluatePlainExponential(time, parameters2, terms, period) {
  const background = parameters2[terms * 2];
  if (time < 0) return background;
  let result = background;
  for (let index = 0; index < terms; index += 1) {
    const amplitude = Math.max(parameters2[index], 0);
    const tau = Math.max(parameters2[terms + index], 1e-9);
    result += amplitude * safeExp(-time / tau) * periodicCorrection(period, tau);
  }
  return Number.isFinite(result) ? result : Number.POSITIVE_INFINITY;
}
function evaluateGaussianConvolvedExponential(time, parameters2, terms, irfSigma, irfCenter, period) {
  if (irfSigma <= 0) return evaluatePlainExponential(time, parameters2, terms, period);
  const background = parameters2[terms * 2];
  let result = background;
  for (let index = 0; index < terms; index += 1) {
    const amplitude = Math.max(parameters2[index], 0);
    const tau = Math.max(parameters2[terms + index], 1e-9);
    const relativeTime = time - irfCenter;
    const exponent = irfSigma * irfSigma / (2 * tau * tau) - relativeTime / tau;
    const erfcInput = (irfSigma * irfSigma / tau - relativeTime) / (SQRT_TWO * irfSigma);
    result += amplitude / 2 * expTimesErfc(exponent, erfcInput) * periodicCorrection(period, tau);
  }
  return Number.isFinite(result) ? result : Number.POSITIVE_INFINITY;
}
function evaluateModel(time, parameters2, terms, irfSigma, irfCenter, period) {
  return irfSigma > 0 ? evaluateGaussianConvolvedExponential(time, parameters2, terms, irfSigma, irfCenter, period) : evaluatePlainExponential(time, parameters2, terms, period);
}
function estimateDecayTau(points, background, fallback) {
  const peakIndex = points.reduce((bestIndex, point, index) => point.intensity > points[bestIndex].intensity ? index : bestIndex, 0);
  const peak = points[peakIndex];
  const amplitude = peak.intensity - background;
  if (!Number.isFinite(amplitude) || amplitude <= 0) return fallback;
  const threshold = background + amplitude / Math.E;
  for (let index = peakIndex + 1; index < points.length; index += 1) {
    const current = points[index];
    if (current.intensity > threshold) continue;
    const previous = points[index - 1];
    const intensityDelta = current.intensity - previous.intensity;
    const fraction = Math.abs(intensityDelta) > 1e-12 ? (threshold - previous.intensity) / intensityDelta : 0;
    const thresholdTime = previous.time + (current.time - previous.time) * clamp(fraction, 0, 1);
    return Math.max(thresholdTime - peak.time, 1e-6);
  }
  return fallback;
}
function estimateBackgroundFromFitPoints(points) {
  const sorted = [...points].sort((left, right) => left.time - right.time);
  if (!sorted.length) return 0;
  const peakIndex = sorted.reduce((bestIndex, point, index) => point.intensity > sorted[bestIndex].intensity ? index : bestIndex, 0);
  const preEnd = Math.max(0, peakIndex - 10);
  const fallbackEnd = Math.max(3, Math.ceil(sorted.length / 50));
  const prePulse = preEnd > 5 ? sorted.slice(0, preEnd) : sorted.slice(0, fallbackEnd);
  const tail = sorted.slice(Math.max(0, sorted.length - Math.max(3, Math.ceil(sorted.length * 0.1))));
  const source = prePulse.length >= 3 && prePulse.some((point) => point.time < sorted[peakIndex].time) ? prePulse : tail;
  return Math.max(0, median6(source.map((point) => point.intensity).filter(Number.isFinite)));
}
function normalizeTauBounds(bounds, terms) {
  if (!bounds || bounds.length === 0) return void 0;
  if (bounds.length !== terms) {
    throw new Error(`\u5BFF\u547D\u8303\u56F4\u6570\u91CF\u9700\u8981\u4E0E\u6A21\u578B\u5206\u91CF\u6570\u4E00\u81F4\uFF1A\u5F53\u524D\u6A21\u578B\u9700\u8981 ${terms} \u7EC4\u3002`);
  }
  return bounds.map((bound) => {
    if (bound === null) return null;
    const left = Number(bound.min);
    const right = Number(bound.max);
    if (!Number.isFinite(left) || !Number.isFinite(right) || left <= 0 || right <= 0) {
      throw new Error("\u5BFF\u547D\u8303\u56F4\u8FB9\u754C\u5FC5\u987B\u4E3A\u6B63\u6570\u3002");
    }
    return { min: Math.min(left, right), max: Math.max(left, right) };
  });
}
function boundInitialTau(fallback, bound) {
  if (!bound) return fallback;
  return Math.sqrt(bound.min * bound.max);
}
function initialParameters(points, terms, background, tauBounds) {
  const first = points[0];
  const last = points[points.length - 1] ?? first;
  const span = Math.max(last.time - first.time, 1e-6);
  const peak = points.reduce((best, point) => point.intensity > best.intensity ? point : best, first);
  const tauEstimate = Math.min(Math.max(estimateDecayTau(points, background, span / 3), 1e-6), span * 10);
  const amplitude = Math.max(peak.intensity - background, 1e-6);
  if (terms === 1) {
    return [amplitude, boundInitialTau(tauEstimate, tauBounds?.[0]), background];
  }
  if (terms === 2) {
    return [
      amplitude * 0.6,
      amplitude * 0.4,
      boundInitialTau(Math.max(tauEstimate * 0.4, 1e-6), tauBounds?.[0]),
      boundInitialTau(Math.max(tauEstimate * 2.5, 1e-6), tauBounds?.[1]),
      background
    ];
  }
  return [
    amplitude * 0.5,
    amplitude * 0.3,
    amplitude * 0.2,
    boundInitialTau(Math.max(tauEstimate * 0.25, 1e-6), tauBounds?.[0]),
    boundInitialTau(tauEstimate, tauBounds?.[1]),
    boundInitialTau(Math.max(tauEstimate * 4, 1e-6), tauBounds?.[2]),
    background
  ];
}
function normalizeParameters(parameters2, terms, points, background, tauBounds) {
  const values = points.map((point) => point.intensity);
  const maxValue = Math.max(...values.map((value) => Math.abs(value)), 1);
  const timeSpan = Math.max(points[points.length - 1].time - points[0].time, 1e-6);
  const pairs = Array.from({ length: terms }, (_, index) => ({
    amplitude: Math.min(Math.max(parameters2[index], 0), maxValue * 1e3),
    tau: Math.min(
      Math.max(parameters2[terms + index], tauBounds?.[index]?.min ?? 1e-9),
      tauBounds?.[index]?.max ?? timeSpan * 50
    ),
    bound: tauBounds?.[index] ?? null
  })).sort((left, right) => left.tau - right.tau);
  const next = [...parameters2];
  pairs.forEach((pair, index) => {
    next[index] = pair.amplitude;
    next[terms + index] = pair.tau;
    if (tauBounds) tauBounds[index] = pair.bound;
  });
  next[terms * 2] = Math.max(background, 0);
  return next;
}
function poissonWeights(points) {
  return points.map((point) => 1 / Math.sqrt(Math.max(point.intensity, 1)));
}
function cappedPoissonWeights(points) {
  const positiveValues = points.map((point) => point.intensity).filter((value) => Number.isFinite(value) && value > 0).sort((left, right) => left - right);
  const medianPositive = positiveValues[Math.floor(positiveValues.length / 2)] || 1;
  const maxPositive = positiveValues[positiveValues.length - 1] || medianPositive;
  const floor = Math.max(medianPositive * 0.05, maxPositive * 1e-4, 1e-9);
  const ceiling = Math.max(maxPositive, floor);
  return points.map((point) => 1 / Math.sqrt(clamp(point.intensity, floor, ceiling)));
}
function resolveWeightMode(options) {
  if (options.weightMode) return options.weightMode;
  if (options.weighting === "capped-poisson") return "capped-poisson";
  if (options.weighting === "poisson") return "poisson";
  if (options.weighting === "unweighted") return "none";
  return "poisson";
}
function weightsForMode(points, weightMode) {
  if (weightMode === "poisson") return poissonWeights(points);
  if (weightMode === "capped-poisson") return cappedPoissonWeights(points);
  return points.map(() => 1);
}
function assertFiniteFitNumber(value, label) {
  if (!Number.isFinite(value)) {
    throw new Error(`TRPL \u62DF\u5408\u4EA7\u751F\u975E\u6709\u9650\u6570\u503C\uFF08${label}\uFF09\u3002\u8BF7\u8C03\u6574 IRF \u53C2\u6570\u6216\u7F29\u5C0F\u62DF\u5408\u533A\u57DF\u540E\u91CD\u8BD5\u3002`);
  }
}
function assertFinitePointSeries(points, label) {
  for (let index = 0; index < points.length; index += 1) {
    assertFiniteFitNumber(points[index].time, `${label} time ${index}`);
    assertFiniteFitNumber(points[index].intensity, `${label} intensity ${index}`);
  }
}
function fitCost(points, parameters2, terms, irfSigma, irfCenter, weights, period) {
  return points.map((point, index) => weights[index] * (point.intensity - evaluateModel(point.time, parameters2, terms, irfSigma, irfCenter, period))).reduce((sum, value) => sum + value * value, 0);
}
function runLevenbergMarquardt(points, terms, irfSigma, initial, irfCenter, background, weights, options, tauBounds) {
  let parameters2 = normalizeParameters(initial, terms, points, background, tauBounds);
  const maxValue = Math.max(...points.map((point) => Math.abs(point.intensity)), 1);
  const timeSpan = Math.max(points[points.length - 1].time - points[0].time, 1e-6);
  const maxTau = Math.max(timeSpan * 50, 1e-6);
  const toVariables = (values) => values.slice(0, terms * 2).map((value) => Math.log(Math.max(value, 1e-12)));
  const fromVariables = (variables2) => [
    ...variables2.slice(0, terms).map((value) => safeExp(value)),
    ...variables2.slice(terms, terms * 2).map((value) => safeExp(value)),
    background
  ].map((value, index) => {
    if (index < terms) return Math.min(Math.max(value, 0), maxValue * 1e3);
    if (index < terms * 2) {
      const bound = tauBounds?.[index - terms];
      return Math.min(Math.max(value, bound?.min ?? 1e-9), bound?.max ?? maxTau);
    }
    return Math.max(background, 0);
  });
  let variables = toVariables(parameters2);
  let lambda = 0.01;
  let previousError = Number.POSITIVE_INFINITY;
  let converged = false;
  const parameterCount = terms * 2;
  const maxIterations = options.maxIterations ?? 90;
  if (!Number.isInteger(maxIterations) || maxIterations < 1 || maxIterations > 1e3) throw new Error("\u62DF\u5408\u8FED\u4EE3\u4E0A\u9650\u5FC5\u987B\u4E3A 1\u20131000 \u7684\u6574\u6570\u3002");
  const signalEnergy = points.reduce((sum, point, index) => sum + (weights[index] * point.intensity) ** 2, 0);
  for (let iteration = 0; iteration < maxIterations; iteration += 1) {
    const residuals = points.map((point, index) => weights[index] * (point.intensity - evaluateModel(point.time, parameters2, terms, irfSigma, irfCenter, options.repetitionPeriod)));
    const error = residuals.reduce((sum, value) => sum + value * value, 0);
    if (error <= 1e-12 * Math.max(signalEnergy, 1e-12)) {
      converged = true;
      break;
    }
    const jacobian = points.map((point, pointIndex) => {
      const base = evaluateModel(point.time, parameters2, terms, irfSigma, irfCenter, options.repetitionPeriod);
      return Array.from({ length: parameterCount }, (_, parameterIndex) => {
        const shifted = [...variables];
        const currentValue = variables[parameterIndex];
        const delta2 = Math.abs(currentValue) * 1e-4 + 1e-5;
        shifted[parameterIndex] += delta2;
        return weights[pointIndex] * (evaluateModel(point.time, fromVariables(shifted), terms, irfSigma, irfCenter, options.repetitionPeriod) - base) / delta2;
      });
    });
    const jtj = Array.from({ length: parameterCount }, () => Array(parameterCount).fill(0));
    const jtr = Array(parameterCount).fill(0);
    for (let row = 0; row < points.length; row += 1) {
      for (let column = 0; column < parameterCount; column += 1) {
        jtr[column] += jacobian[row][column] * residuals[row];
        for (let inner = 0; inner < parameterCount; inner += 1) {
          jtj[column][inner] += jacobian[row][column] * jacobian[row][inner];
        }
      }
    }
    for (let index = 0; index < parameterCount; index += 1) jtj[index][index] += lambda;
    const delta = solveLinearSystem2(jtj, jtr);
    const candidateVariables = [...variables];
    delta.forEach((value, index) => {
      candidateVariables[index] += value;
    });
    const normalized = fromVariables(candidateVariables);
    const candidateError = fitCost(points, normalized, terms, irfSigma, irfCenter, weights, options.repetitionPeriod);
    if (Number.isFinite(candidateError) && candidateError < error) {
      parameters2 = normalized;
      variables = toVariables(parameters2);
      lambda *= 0.65;
      if (Math.abs(previousError - candidateError) / Math.max(candidateError, 1e-12) < 1e-7) {
        converged = true;
        break;
      }
      previousError = candidateError;
    } else {
      lambda *= 2.2;
    }
  }
  const cost = fitCost(points, parameters2, terms, irfSigma, irfCenter, weights, options.repetitionPeriod);
  return { parameters: parameters2, cost, converged };
}
function hasTerminalRise(points) {
  if (points.length < 12) return false;
  const peak = Math.max(...points.map((point) => point.intensity));
  if (!Number.isFinite(peak) || peak <= 0) return false;
  const tailCount = Math.min(points.length, Math.max(6, Math.ceil(points.length * 0.2)));
  const tail = points.slice(points.length - tailCount);
  const middle = Math.floor(tail.length / 2);
  const earlyMedian = median6(tail.slice(0, middle).map((point) => point.intensity));
  const lateMedian = median6(tail.slice(middle).map((point) => point.intensity));
  const rise = lateMedian - earlyMedian;
  const threshold = Math.max(peak * 5e-4, Math.abs(earlyMedian) * 0.25, 1e-9);
  if (Number.isFinite(rise) && lateMedian > earlyMedian * 1.2 && rise > threshold) return true;
  const lateWindow = points.slice(Math.floor(points.length * 0.45));
  const lateMinimum = lateWindow.reduce((best, point) => point.intensity < best.intensity ? point : best, lateWindow[0]);
  const afterMinimum = points.filter((point) => point.time >= lateMinimum.time);
  const finalMedian = median6(afterMinimum.map((point) => point.intensity));
  const localRise = Math.max(finalMedian, points[points.length - 1].intensity) - lateMinimum.intensity;
  const localThreshold = Math.max(peak * 5e-4, Math.abs(lateMinimum.intensity) * 0.25, 1e-9);
  return Number.isFinite(localRise) && Math.max(finalMedian, points[points.length - 1].intensity) > lateMinimum.intensity * 1.2 && localRise > localThreshold;
}
function fitTRPL(points, settings, sampleId2, options = {}) {
  if (points.length < 8) throw new Error("\u62DF\u5408\u533A\u57DF\u5185\u6709\u6548\u70B9\u8FC7\u5C11\u3002");
  if (settings.irf.mode === "measured") throw new Error("Measured IRF \u5DF2\u9884\u7559\uFF0C\u4F46\u7B2C\u4E00\u7248\u6682\u672A\u542F\u7528\u3002");
  const terms = termsForModel(settings.model);
  const tauBounds = normalizeTauBounds(settings.tauBounds, terms);
  const background = Math.max(options.backgroundFixedValue ?? estimateBackgroundFromFitPoints(points), 0);
  const irfSigma = settings.irf.mode === "gaussian" ? Math.max(settings.irf.gaussianFwhm, 0) / 2.354820045 : 0;
  const peak = points.reduce((best, point) => point.intensity > best.intensity ? point : best, points[0]);
  const fitOriginTime = irfSigma > 0 ? settings.irf.gaussianCenter : peak.time;
  const irfCenter = 0;
  const weightMode = resolveWeightMode(options);
  const shiftedPoints = points.map((point) => ({ time: point.time - fitOriginTime, intensity: point.intensity }));
  const weights = weightsForMode(shiftedPoints, weightMode);
  const initial = initialParameters(shiftedPoints, terms, background, tauBounds);
  const fitRun = runLevenbergMarquardt(shiftedPoints, terms, irfSigma, initial, irfCenter, background, weights, options, tauBounds);
  const { parameters: parameters2 } = fitRun;
  const fittedCurve = shiftedPoints.map((point, index) => ({
    time: points[index].time,
    intensity: evaluateModel(point.time, parameters2, terms, irfSigma, irfCenter, options.repetitionPeriod)
  }));
  const residuals = points.map((point, index) => ({ time: point.time, intensity: point.intensity - fittedCurve[index].intensity }));
  const weightedResiduals = residuals.map((point, index) => point.intensity * weights[index]);
  const mean2 = points.reduce((sum, point) => sum + point.intensity, 0) / points.length;
  const ssRes = residuals.reduce((sum, point) => sum + point.intensity * point.intensity, 0);
  const weightedSsRes = weightedResiduals.reduce((sum, value) => sum + value * value, 0);
  const freeParameterCount = terms * 2;
  const degreesOfFreedom = Math.max(points.length - freeParameterCount, 1);
  const reducedChiSquare = weightedSsRes / degreesOfFreedom;
  const logLikelihood = -0.5 * weightedSsRes - 0.5 * weights.reduce((sum, weight) => {
    const sigma = 1 / Math.max(weight, 1e-12);
    return sum + Math.log(2 * Math.PI * sigma * sigma);
  }, 0);
  const aic = 2 * freeParameterCount - 2 * logLikelihood;
  const bic = freeParameterCount * Math.log(points.length) - 2 * logLikelihood;
  const ssTot = points.reduce((sum, point) => sum + (point.intensity - mean2) ** 2, 0) || 1e-12;
  const amplitudes = parameters2.slice(0, terms);
  const taus = parameters2.slice(terms, terms * 2);
  const amplitudeSum = amplitudes.reduce((sum, value) => sum + value, 0) || 1e-12;
  const components = amplitudes.map((amplitude, index) => ({
    amplitude,
    tau: taus[index],
    amplitudeFraction: amplitude / amplitudeSum
  })).sort((left, right) => left.tau - right.tau);
  const componentCurves = components.map((component) => ({
    ...component,
    points: shiftedPoints.map((point, index) => ({
      time: points[index].time,
      intensity: evaluateModel(point.time, [component.amplitude, component.tau, 0], 1, irfSigma, irfCenter, options.repetitionPeriod)
    }))
  }));
  const warnings = [];
  const span = shiftedPoints[shiftedPoints.length - 1].time - shiftedPoints[0].time;
  if (components.some((component) => component.tau > span * 1.5)) warnings.push("\u5BFF\u547D \u03C4 \u8D85\u51FA\u5F53\u524D\u65F6\u95F4\u7A97\u53E3\uFF0C\u7ED3\u679C\u53EF\u4FE1\u5EA6\u8F83\u4F4E\u3002");
  if (terms > 1 && components.some((component, index) => index > 0 && component.tau / components[index - 1].tau < 1.3)) {
    warnings.push("\u5206\u91CF \u03C4 \u8FC7\u4E8E\u63A5\u8FD1\uFF0C\u62DF\u5408\u53EF\u80FD\u4E0D\u7A33\u5B9A\u3002");
  }
  if (irfSigma > 0) {
    warnings.push("Gaussian IRF \u4F7F\u7528 analytical Gaussian convolution\uFF1BFWHM \u548C IRF center \u4E3A\u56FA\u5B9A\u8F93\u5165\u503C\uFF0C\u4E0D\u62DF\u5408 IRF shift\u3002");
  }
  warnings.push(`\u80CC\u666F\u56FA\u5B9A\u4E3A ${background.toFixed(6)}\uFF0C\u6309 Python TRPL Fitter \u7684\u5CF0\u524D\u6697\u80CC\u666F\u7B56\u7565\u62DF\u5408\u3002`);
  if (!fitRun.converged) warnings.push("\u62DF\u5408\u672A\u8FBE\u5230\u6536\u655B\u6761\u4EF6\uFF0C\u5F53\u524D\u66F2\u7EBF\u4EC5\u4E3A\u6700\u540E\u4E00\u6B21\u8FED\u4EE3\u7ED3\u679C\uFF0C\u8BF7\u68C0\u67E5\u8303\u56F4\u3001\u6A21\u578B\u4E0E\u53C2\u6570\u3002\u4E0D\u80FD\u636E\u6B64\u786E\u8BA4\u5BFF\u547D\u3002");
  if (weightMode === "poisson") warnings.push("\u4F7F\u7528 Python TRPL Fitter \u517C\u5BB9\u7684 Poisson noise model: sigma = sqrt(max(I, 1)).");
  if (options.repetitionPeriod && options.repetitionPeriod > 0) warnings.push(`\u5DF2\u542F\u7528\u9AD8\u91CD\u9891\u5468\u671F\u4FEE\u6B63\uFF0Cperiod=${options.repetitionPeriod.toFixed(6)} ns\u3002`);
  if (irfSigma > 0 && hasTerminalRise(points)) warnings.push("Fit range may include next-period signal or late artifact; shorten fit end.");
  if (fittedCurve.some((point) => point.intensity <= 0)) warnings.push("fitted curve contains non-positive values, likely caused by unstable fit.");
  const rmse = Math.sqrt(ssRes / points.length);
  const rSquared = 1 - ssRes / ssTot;
  const amplitudeWeightedLifetime = components.reduce((sum, component) => sum + component.tau * component.amplitudeFraction, 0);
  const intensityWeightedLifetime = components.reduce((sum, component) => sum + component.amplitude * component.tau * component.tau, 0) / Math.max(components.reduce((sum, component) => sum + component.amplitude * component.tau, 0), 1e-12);
  assertFiniteFitNumber(fitRun.cost, "best cost");
  assertFiniteFitNumber(background, "background");
  assertFiniteFitNumber(rmse, "RMSE");
  assertFiniteFitNumber(rSquared, "R\xB2");
  assertFiniteFitNumber(reducedChiSquare, "reduced chi-square");
  assertFiniteFitNumber(aic, "AIC");
  assertFiniteFitNumber(bic, "BIC");
  assertFiniteFitNumber(amplitudeWeightedLifetime, "amplitude weighted lifetime");
  assertFiniteFitNumber(intensityWeightedLifetime, "intensity weighted lifetime");
  assertFiniteFitNumber(ssRes, "sum of squared residuals");
  assertFiniteFitNumber(weightedSsRes, "weighted sum of squared residuals");
  components.forEach((component, index) => {
    assertFiniteFitNumber(component.amplitude, `component ${index + 1} amplitude`);
    assertFiniteFitNumber(component.tau, `component ${index + 1} tau`);
    assertFiniteFitNumber(component.amplitudeFraction, `component ${index + 1} fraction`);
  });
  assertFinitePointSeries(fittedCurve, "fitted curve");
  assertFinitePointSeries(residuals, "residual");
  weightedResiduals.forEach((value, index) => assertFiniteFitNumber(value, `weighted residual ${index}`));
  componentCurves.forEach((component, index) => assertFinitePointSeries(component.points, `component curve ${index + 1}`));
  return {
    sampleId: sampleId2,
    model: modelNameForTerms(terms),
    irf: { mode: settings.irf.mode, gaussianFwhm: settings.irf.gaussianFwhm, gaussianCenter: settings.irf.gaussianCenter },
    tauBounds,
    components,
    componentCurves,
    background,
    fitDiagnostics: {
      numberOfStarts: 1,
      bestCost: fitRun.cost,
      converged: fitRun.converged,
      weightMode,
      backgroundMode: "fixed"
    },
    rmse,
    rSquared,
    reducedChiSquare,
    aic,
    bic,
    amplitudeWeightedLifetime,
    intensityWeightedLifetime,
    fittedCurve,
    residuals,
    weightedResiduals,
    warnings
  };
}

// src/modules/trpl/processing.ts
function mean(values) {
  return values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0;
}
function sortedByTime(points) {
  return [...points].sort((left, right) => left.time - right.time);
}
function normalizeRange2(range) {
  if (!range || !Number.isFinite(range[0]) || !Number.isFinite(range[1])) {
    return null;
  }
  return range[0] <= range[1] ? range : [range[1], range[0]];
}
function findPeakPoint(points) {
  return points.reduce((best, point) => point.intensity > best.intensity ? point : best, points[0]);
}
function getDefaultTRPLProcessingSettings(sample) {
  const points = sortedByTime(sample.rawPoints);
  const peak = findPeakPoint(points);
  return {
    backgroundEnabled: false,
    backgroundRange: [0, 0],
    timeZeroEnabled: true,
    timeZero: peak.time,
    normalizeEnabled: false
  };
}
function getDefaultTRPLFitRange(sample, processedPoints = sample.processedPoints) {
  const points = sortedByTime(processedPoints);
  if (!points.length) {
    return [0, 0];
  }
  const peak = findPeakPoint(points);
  const dataStart = points[0].time;
  const dataEnd = points[points.length - 1]?.time ?? peak.time;
  const span = Math.max(dataEnd - dataStart, 0);
  if (span <= 0) {
    return [peak.time, peak.time];
  }
  const padding = span * 0.1;
  const start = Math.min(Math.max(peak.time - padding, dataStart), dataEnd);
  const end = Math.min(Math.max(dataEnd - padding, dataStart), dataEnd);
  return [start, Math.max(start, end)];
}
function applyTRPLProcessing(sample, settings, cropRange = null) {
  const warnings = [];
  let points = sample.rawPoints.map((point) => ({ ...point }));
  if (settings.timeZeroEnabled) {
    points = points.map((point) => ({ ...point, time: point.time - settings.timeZero }));
  }
  const normalizedCropRange = normalizeRange2(cropRange);
  if (normalizedCropRange) {
    points = points.filter((point) => point.time >= normalizedCropRange[0] && point.time <= normalizedCropRange[1]);
    if (points.length < 4) {
      warnings.push("\u62DF\u5408\u533A\u57DF\u5185\u6709\u6548\u70B9\u8FC7\u5C11\uFF0C\u62DF\u5408\u53EF\u80FD\u4E0D\u7A33\u5B9A\u3002");
    }
  }
  if (settings.backgroundEnabled) {
    const [start, end] = settings.backgroundRange[0] <= settings.backgroundRange[1] ? settings.backgroundRange : [settings.backgroundRange[1], settings.backgroundRange[0]];
    const backgroundPoints = points.filter((point) => point.time >= start && point.time <= end);
    if (backgroundPoints.length < 3) {
      warnings.push("\u80CC\u666F\u8303\u56F4\u5185\u6709\u6548\u70B9\u8FC7\u5C11\uFF0C\u80CC\u666F\u6263\u9664\u53EF\u80FD\u4E0D\u7A33\u5B9A\u3002");
    }
    const background = mean(backgroundPoints.map((point) => point.intensity));
    points = points.map((point) => ({ ...point, intensity: point.intensity - background }));
  }
  if (settings.normalizeEnabled) {
    const maxAbs = Math.max(...points.map((point) => Math.abs(point.intensity)), 0);
    if (maxAbs > 0) {
      points = points.map((point) => ({ ...point, intensity: point.intensity / maxAbs }));
    }
  }
  const sortedPoints = sortedByTime(points);
  return {
    points: sortedPoints,
    displayPoints: sortedPoints,
    warnings
  };
}

// src/modules/trpl/state.ts
function buildInitialSampleState(sample) {
  const processing = getDefaultTRPLProcessingSettings(sample);
  const processed = applyTRPLProcessing(sample, processing).points;
  const cropDraftRange = getDefaultTRPLFitRange(sample, processed);
  return {
    processing,
    fitSettings: {
      model: "triple",
      fitRange: cropDraftRange,
      irf: {
        mode: "none",
        gaussianFwhm: 0.12,
        gaussianCenter: 0
      }
    },
    cropDraftRange,
    cropRange: cropDraftRange,
    fitResult: null,
    rawPreview: false
  };
}
function buildInitialTRPLSampleStates(samples) {
  return Object.fromEntries(samples.map((sample) => [sample.id, buildInitialSampleState(sample)]));
}
function createTRPLFileDataset(parsed2, id) {
  const firstSample = parsed2.samples[0];
  return {
    id,
    fileName: parsed2.fileName,
    parsed: parsed2,
    activeSampleId: firstSample.id,
    selectedSampleIds: [firstSample.id],
    sampleStates: buildInitialTRPLSampleStates(parsed2.samples),
    previewMode: "linear",
    status: "ready",
    error: null
  };
}
function getActiveTRPLSample(dataset) {
  return dataset.parsed.samples.find((sample) => sample.id === dataset.activeSampleId) ?? dataset.parsed.samples[0];
}
function getActiveTRPLSampleState(dataset) {
  const sample = getActiveTRPLSample(dataset);
  return dataset.sampleStates[sample.id];
}
function updateTRPLSampleState(dataset, sampleId2, patch) {
  return {
    ...dataset,
    sampleStates: {
      ...dataset.sampleStates,
      [sampleId2]: {
        ...dataset.sampleStates[sampleId2],
        ...patch
      }
    }
  };
}
function median7(values) {
  if (!values.length) return 0;
  const sorted = [...values].sort((left, right) => left - right);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[middle - 1] + sorted[middle]) / 2 : sorted[middle];
}
function fixedBackgroundFromPrePulse(sample, settings) {
  const sorted = [...sample.rawPoints].sort((left, right) => left.time - right.time);
  if (!sorted.length) return 0;
  const peakTime = settings.timeZeroEnabled ? settings.timeZero : sorted.reduce((best, point) => point.intensity > best.intensity ? point : best, sorted[0]).time;
  const peakIndex = sorted.findIndex((point) => point.time >= peakTime);
  const safePeakIndex = peakIndex >= 0 ? peakIndex : sorted.length - 1;
  const preEnd = Math.max(0, safePeakIndex - 10);
  const tailCount = Math.max(3, Math.ceil(sorted.length * 0.1));
  const backgroundPoints = (preEnd > 5 ? sorted.slice(0, preEnd) : sorted.slice(-tailCount)).map((point) => point.intensity).filter(Number.isFinite);
  return Math.max(0, median7(backgroundPoints));
}
function inferRepetitionPeriodFromFileName(fileName) {
  const match = fileName.match(/(\d+(?:\.\d+)?)\s*MHz/i);
  if (!match) return void 0;
  const repetitionRateMHz = Number(match[1]);
  return Number.isFinite(repetitionRateMHz) && repetitionRateMHz > 0 ? 1e3 / repetitionRateMHz : void 0;
}
function runTRPLFitForFileDataset(dataset, sampleId2 = dataset.activeSampleId, fixedBackgroundOverride) {
  const sample = dataset.parsed.samples.find((item) => item.id === sampleId2);
  const sampleState = sample ? dataset.sampleStates[sample.id] : null;
  if (!sample || !sampleState) {
    return { ...dataset, status: "error", error: "\u672A\u627E\u5230\u53EF\u62DF\u5408\u7684 TRPL \u6570\u636E\u3002" };
  }
  if (!sampleState.cropRange) {
    return { ...dataset, status: "error", error: "\u8BF7\u5148\u9009\u62E9\u62DF\u5408\u533A\u57DF\u3002" };
  }
  try {
    const processingForFit = {
      ...sampleState.processing,
      backgroundEnabled: false,
      normalizeEnabled: false
    };
    const processedForFit = applyTRPLProcessing(sample, processingForFit, sampleState.cropRange).points;
    if (fixedBackgroundOverride !== void 0 && (!Number.isFinite(fixedBackgroundOverride) || fixedBackgroundOverride < 0)) {
      throw new Error("\u80CC\u666F\u8BA1\u6570\u987B\u4E3A\u6709\u9650\u7684\u975E\u8D1F\u6570\u3002");
    }
    const fixedBackground = fixedBackgroundOverride ?? fixedBackgroundFromPrePulse(sample, sampleState.processing);
    const result = fitTRPL(processedForFit, { ...sampleState.fitSettings, fitRange: sampleState.cropRange }, sample.id, {
      backgroundFixed: true,
      backgroundFixedValue: fixedBackground,
      repetitionPeriod: inferRepetitionPeriodFromFileName(dataset.fileName)
    });
    const peakTime = sampleState.processing.timeZeroEnabled ? sampleState.processing.timeZero : sample.rawPoints.reduce((best, point) => point.intensity > best.intensity ? point : best).time;
    if (fixedBackgroundOverride === void 0 && sample.rawPoints.filter((point) => point.time < peakTime).length <= 15) {
      result.warnings = result.warnings.filter((warning) => !warning.includes("\u5CF0\u524D\u6697\u80CC\u666F"));
      result.warnings.push("\u672A\u627E\u5230\u8DB3\u591F\u7684\u8109\u51B2\u524D\u80CC\u666F\u70B9\uFF0C\u57FA\u7EBF\u7531\u6587\u4EF6\u5C3E\u6BB5\u4F30\u8BA1\u3002\u82E5\u5C3E\u6BB5\u5C1A\u672A\u8870\u51CF\u5230\u80CC\u666F\uFF0C\u5BFF\u547D\u7ED3\u679C\u53EF\u80FD\u6709\u504F\u5DEE\uFF0C\u8BF7\u68C0\u67E5\u91C7\u96C6\u7A97\u53E3\u3002");
    }
    return {
      ...updateTRPLSampleState(dataset, sample.id, { fitResult: result }),
      status: result.fitDiagnostics.converged ? "fitted" : "not_converged",
      error: result.fitDiagnostics.converged ? null : "\u62DF\u5408\u672A\u6536\u655B\uFF0C\u8BF7\u68C0\u67E5\u5F53\u524D\u7ED3\u679C\u4E0E\u62DF\u5408\u6761\u4EF6\u3002"
    };
  } catch (caught) {
    return {
      ...dataset,
      status: "error",
      error: caught instanceof Error ? caught.message : "TRPL \u62DF\u5408\u5931\u8D25\u3002"
    };
  }
}
function updateTRPLFitSettings(dataset, sampleId2, patch) {
  const sample = dataset.parsed.samples.find((item) => item.id === sampleId2);
  const sampleState = sample ? dataset.sampleStates[sample.id] : null;
  if (!sample || !sampleState || !sampleState.cropRange) return dataset;
  return {
    ...updateTRPLSampleState(dataset, sample.id, {
      fitSettings: { ...sampleState.fitSettings, ...patch },
      fitResult: null
    }),
    status: "ready",
    error: null
  };
}
function runTRPLDefaultFit(dataset, sampleId2 = dataset.activeSampleId) {
  const sample = dataset.parsed.samples.find((item) => item.id === sampleId2);
  const sampleState = sample ? dataset.sampleStates[sample.id] : null;
  if (!sample || !sampleState || !sampleState.cropRange || sampleState.fitResult) {
    return dataset;
  }
  return runTRPLFitForFileDataset(dataset, sample.id);
}

// workbench-modules/trpl/guard.ts
var MAPPING_ASC_HEADER2 = /^Number of pixels in line\s*:/i;
var MAPPING_ASC_NAME = /_(?:photons|binned_raw_data)\.asc$/i;
var IMAGE_EXT = /\.(?:tiff?|bmp3?)$/i;
function toBytes2(bytes) {
  if (typeof bytes === "string") return new TextEncoder().encode(bytes);
  if (bytes instanceof Uint8Array) return bytes;
  return new Uint8Array(bytes);
}
function splitLine3(line) {
  if (line.includes("	")) return line.split("	").map((item) => item.trim());
  if (line.includes(",")) return line.split(",").map((item) => item.trim());
  return line.trim().split(/\s+/).map((item) => item.trim());
}
function parseNumeric2(value) {
  const normalized = value.trim().replace(/^\uFEFF/, "");
  if (!normalized) return Number.NaN;
  return Number(normalized);
}
function detectTimeUnit2(header) {
  const text2 = header.toLowerCase();
  if (/\bps\b|picosecond/.test(text2)) return "ps";
  if (/\bns\b|nanosecond/.test(text2)) return "ns";
  if (/\bus\b|µs|μs|microsecond/.test(text2)) return "us";
  if (/\bms\b|millisecond/.test(text2)) return "ms";
  if (/\bs\b|second/.test(text2)) return "s";
  return null;
}
var NON_TIME_AXIS_PATTERNS = [
  { kind: "wavelength", unit: "nm", re: /wavelength|波长|\bnm\b|纳米|µ\s*m|μ\s*m|微米/ },
  { kind: "diffraction", unit: "2theta", re: /2\s*[-_]?\s*theta|2\s*θ|two\s*theta|diffraction|衍射角/ },
  { kind: "chemical-shift", unit: "ppm", re: /\bppm\b|chemical\s*shift|化学位移|\bδ\b/ },
  { kind: "wavenumber", unit: "cm\u207B\xB9", re: /wavenumber|wave\s*number|波数|cm\s*[-\u2212\u2013^]?\s*1|cm⁻¹|拉曼|raman/ },
  { kind: "absorbance", unit: "A", re: /absorbance|吸光度|\babs\b/ },
  { kind: "transmittance", unit: "%T", re: /transmittance|透射率|%\s*t\b/ },
  { kind: "energy", unit: "eV", re: /binding\s*energy|结合能|\bev\b|能量|energy/ },
  { kind: "mass", unit: "m/z", re: /\bm\/z\b|质荷/ },
  { kind: "potential", unit: "V", re: /potential|voltage|电位|电压/ },
  { kind: "intensity", unit: "intensity", re: /intensity|强度|\bcounts?\b|\bcps\b|\bsignal\b|信号/ },
  { kind: "angle", unit: "degree", re: /\btheta\b|θ|角度|\bangle\b|\bdegree\b|\bdeg\b/ },
  { kind: "temperature", unit: "temperature", re: /temperature|温度/ }
];
var TIME_WORD = /\btime\b|时间|\bdelay\b|\bdecay\b|\btcspc\b|\blifetime\b|衰减|寿命|\bt\b/;
var X_AXIS_METADATA = /^\s*(?:#|\/\/)\s*(?:x[-\s_]?axis|横轴|axis)\s*[:=：]\s*(.+?)\s*$/i;
function findXAxisMetadata(text2) {
  const lines = text2.split(/\r?\n/).slice(0, 40);
  for (const raw of lines) {
    const match = raw.match(X_AXIS_METADATA);
    if (match) return { line: raw.trim(), value: match[1].trim() };
  }
  return null;
}
function detectNonTimeAxis(label) {
  const probe = label.toLowerCase().replace(/[_\-.\\/]+/g, " ");
  for (const pattern of NON_TIME_AXIS_PATTERNS) {
    const match = probe.match(pattern.re) ?? label.match(pattern.re);
    if (match) return { kind: pattern.kind, unit: pattern.unit, match: match[0] };
  }
  return null;
}
function resultBase(input) {
  return {
    schema: "spectraflow-trpl-boundary/1.0",
    fileName: input.name,
    preserved: { originalBytes: true, modified: false },
    schemaNote: "Skill \u8FB9\u754C\u6821\u9A8C\u7ED3\u679C\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u5E76\u4EA4\u7ED9\u672A\u4FEE\u6539\u4E3B\u7AD9 3063f0e \u89E3\u6790\u5668\u3002"
  };
}
function classifyFile(name, bytes) {
  if (/\.sdt$/i.test(name) || bytes.length >= 34 && bytes[32] === 85 && bytes[33] === 85) {
    const basis = [/\.sdt$/i.test(name) ? "sdt-extension" : null, bytes.length >= 34 && bytes[32] === 85 && bytes[33] === 85 ? "sdt-signature-0x5555@32" : null].filter(Boolean);
    let isMapping = false;
    if (bytes.length >= 42) {
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      if (view.getUint16(0, true) === 751) {
        const offset = view.getInt32(14, true);
        if (offset >= 42 && offset + 22 <= bytes.length && view.getUint16(offset + 10, true) === 4201) isMapping = true;
      }
    }
    return { kind: isMapping ? "mapping-sdt" : "sdt", basis };
  }
  if (IMAGE_EXT.test(name) || bytes.length >= 2 && bytes[0] === 66 && bytes[1] === 77) {
    return { kind: "image", basis: [IMAGE_EXT.test(name) ? "image-extension" : "image-magic-BM"] };
  }
  if (bytes.includes(0)) {
    return { kind: "binary", basis: ["contains-NUL-byte"] };
  }
  const text2 = new TextDecoder().decode(bytes);
  const firstLine = text2.split(/\r?\n/, 1)[0].trim();
  if (MAPPING_ASC_HEADER2.test(firstLine)) {
    return { kind: "mapping-asc", basis: ["mapping-asc-header"], text: text2 };
  }
  if (MAPPING_ASC_NAME.test(name)) {
    return { kind: "mapping-asc", basis: ["mapping-asc-file-name"], text: text2 };
  }
  return { kind: "curve-text", basis: ["numeric-text-checked-by-production-parser"], text: text2 };
}
function accepted(input, fileKind, basis, fields3) {
  return {
    ...resultBase(input),
    status: "accepted",
    fileKind,
    classificationBasis: basis,
    xAxisHeader: null,
    detectedTimeUnit: null,
    ...fields3
  };
}
function validateTRPLFileBoundary(input, options = {}) {
  const bytes = input.bytes instanceof Uint8Array ? input.bytes : toBytes2(input.bytes);
  if (!bytes.length) {
    return accepted(input, "empty", ["zero-bytes"], {
      code: "trpl.boundary.empty-passthrough",
      message: "\u6587\u4EF6\u4E3A\u7A7A\uFF0C\u4EA4\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\u6309\u539F\u6709\u89C4\u5219\u5904\u7406\u3002",
      xAxisSemantics: "not-applicable"
    });
  }
  const classified = classifyFile(input.name, bytes);
  if (classified.kind === "mapping-asc") {
    return {
      ...resultOf(input, "accepted", "trpl.boundary.mapping-asc-passthrough", classified.kind, classified.basis),
      xAxisHeader: null,
      xAxisSemantics: "not-applicable",
      detectedTimeUnit: null,
      message: "\u8BC6\u522B\u4E3A Mapping ASC\uFF08\u7ED3\u6784/\u7B7E\u540D\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6821\u9A8C\u5E76\u51BB\u7ED3\uFF09\uFF0C\u8DF3\u8FC7\u66F2\u7EBF\u6A2A\u8F74\u8868\u5934\u6821\u9A8C\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002"
    };
  }
  if (classified.kind === "mapping-sdt" || classified.kind === "sdt") {
    return {
      ...resultOf(input, "accepted", classified.kind === "mapping-sdt" ? "trpl.boundary.mapping-sdt-passthrough" : "trpl.boundary.sdt-passthrough", classified.kind, classified.basis),
      xAxisHeader: null,
      xAxisSemantics: "not-applicable",
      detectedTimeUnit: null,
      message: `${classified.kind === "mapping-sdt" ? "\u6210\u50CF SDT" : "SDT"} \u7B7E\u540D/\u7ED3\u6784\u4FDD\u7559\uFF0C\u4EA4\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6821\u9A8C\uFF08\u672A\u77E5\u5E03\u5C40\u6216\u635F\u574F\u4ECD\u7531\u4E3B\u7AD9\u62D2\u7EDD\uFF09\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002`
    };
  }
  if (classified.kind === "image" || classified.kind === "binary") {
    return {
      ...resultOf(input, "accepted", "trpl.boundary.binary-passthrough", classified.kind, classified.basis),
      xAxisHeader: null,
      xAxisSemantics: "not-applicable",
      detectedTimeUnit: null,
      message: classified.kind === "image" ? "\u56FE\u50CF/\u8272\u6807\u6587\u4EF6\u4EA4\u7531\u4E3B\u7AD9\u539F\u89C4\u5219\u62D2\u7EDD\u5E76\u7ED9\u51FA\u63D0\u793A\u3002" : "\u4E8C\u8FDB\u5236\u6587\u4EF6\u4EA4\u7531\u4E3B\u7AD9\u539F\u89C4\u5219\u5904\u7406\uFF08SDT \u7B7E\u540D\u9664\u5916\uFF09\u3002"
    };
  }
  const text2 = classified.text ?? "";
  const metadata = findXAxisMetadata(text2);
  const rows2 = text2.split(/\r?\n/).map((line) => line.trim()).filter((line) => line && !line.startsWith("#") && !line.startsWith("//")).map(splitLine3).filter((columns) => columns.length >= 2);
  const firstNumericIndex = rows2.findIndex((columns) => {
    const time = parseNumeric2(columns[0]);
    return Number.isFinite(time) && columns.slice(1).some((value) => Number.isFinite(parseNumeric2(value)));
  });
  if (firstNumericIndex < 0) {
    return {
      ...accepted(input, "curve-text", classified.basis, {
        code: "trpl.boundary.no-data-passthrough",
        message: "\u672A\u627E\u5230\u6709\u6548\u4E24\u5217/\u5BBD\u8868\u6570\u503C\u884C\uFF0C\u4EA4\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u62A5\u9519\u3002",
        xAxisSemantics: "unknown"
      })
    };
  }
  const headerRow = firstNumericIndex > 0 ? rows2[firstNumericIndex - 1] : null;
  const xAxisHeader = headerRow?.[0]?.trim() ? headerRow[0].trim() : null;
  if (metadata) {
    const metadataHit = detectNonTimeAxis(metadata.value);
    if (metadataHit && !TIME_WORD.test(metadata.value.toLowerCase())) {
      const kind = `trpl.boundary.wrong_axis.${metadataHit.kind}`;
      return {
        ...resultOf(input, "rejected", kind, "curve-text", [...classified.basis, "x-axis-metadata"]),
        xAxisHeader,
        xAxisSemantics: "other-axis",
        detectedTimeUnit: null,
        message: `\u5DF2\u62D2\u7EDD\u4EE5 TRPL \u5BFC\u5165\uFF1A\u6587\u4EF6\u5143\u6570\u636E\u300C${metadata.line}\u300D\u58F0\u660E\u6A2A\u8F74\u4E3A ${metadataHit.kind}\uFF08\u5339\u914D\u300C${metadataHit.match}\u300D\uFF09\uFF0C\u4E0D\u662F\u8870\u51CF\u65F6\u95F4\u8F74\u3002\u8BF7\u6539\u9009\u5BF9\u5E94\u6A21\u5757\u6216\u5BFC\u51FA\u65F6\u95F4/\u5F3A\u5EA6\u6587\u672C\u3002`
      };
    }
  }
  if (!headerRow || !xAxisHeader) {
    return {
      ...resultOf(input, "accepted", "trpl.boundary.headerless-time-default", "curve-text", [...classified.basis, "no-header-row"]),
      xAxisHeader: null,
      xAxisSemantics: "absent",
      detectedTimeUnit: null,
      productionExpectation: {
        timeUnit: "ns",
        timeUnitSource: "default",
        warnsDefaultNs: true,
        intensityUnit: null,
        intensityUnitNote: "\u89E3\u6790\u5668\u4E0D\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF08intensityUnit \u672A\u8BBE\u7F6E\uFF09\uFF0C\u5BFC\u51FA\u7EB5\u8F74\u4E3A Intensity (file units)\uFF0C\u4E0D\u63A8\u5B9A\u4E3A counts\u3002",
        note: "\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u7EF4\u6301\u300C\u672A\u8BC6\u522B\u65F6\u95F4\u5355\u4F4D\uFF0C\u5DF2\u6309 ns \u5904\u7406\u3002\u300D\u8B66\u544A\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002"
      },
      message: "\u6587\u4EF6\u65E0\u65F6\u95F4\u8868\u5934\uFF1A\u7EF4\u6301\u4E3B\u7AD9\u8BED\u4E49\uFF0C\u6309 ns \u9ED8\u8BA4\u5E76\u4FDD\u7559\u5355\u4F4D\u8B66\u544A\uFF1B\u6587\u4EF6\u672A\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF0C\u4E0D\u81C6\u9020 counts\u3002"
    };
  }
  const hit = detectNonTimeAxis(xAxisHeader);
  const timeUnit = detectTimeUnit2(xAxisHeader);
  const timeWord = TIME_WORD.test(xAxisHeader.toLowerCase());
  if (hit && !timeWord) {
    return {
      ...resultOf(input, "rejected", `trpl.boundary.wrong_axis.${hit.kind}`, "curve-text", [...classified.basis, "first-column-header"]),
      xAxisHeader,
      xAxisSemantics: "other-axis",
      detectedTimeUnit: null,
      message: `\u5DF2\u62D2\u7EDD\u4EE5 TRPL \u5BFC\u5165\uFF1A\u7B2C\u4E00\u5217\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u6307\u5411 ${hit.kind}\uFF08\u5339\u914D\u300C${hit.match}\u300D\uFF09\uFF0C\u4E0D\u662F\u8870\u51CF\u65F6\u95F4\u8F74\u3002\u8BF7\u6539\u9009\u5BF9\u5E94\u6A21\u5757\uFF0C\u6216\u5BFC\u51FA\u7B2C\u4E00\u5217\u4E3A\u65F6\u95F4\u7684 TRPL \u6587\u672C\uFF1B\u539F\u59CB\u5B57\u8282\u672A\u6539\u52A8\u3002`
    };
  }
  if (timeUnit && !hit) {
    return {
      ...resultOf(input, "accepted", "trpl.boundary.time-with-unit", "curve-text", [...classified.basis, "first-column-header"]),
      xAxisHeader,
      xAxisSemantics: "time-with-unit",
      detectedTimeUnit: timeUnit,
      productionExpectation: {
        timeUnit,
        timeUnitSource: "header",
        warnsDefaultNs: false,
        intensityUnit: null,
        intensityUnitNote: "\u89E3\u6790\u5668\u4E0D\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF1B\u5BFC\u51FA\u7EB5\u8F74\u4E3A Intensity (file units)\u3002",
        note: `\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6309\u8868\u5934 ${timeUnit} \u6362\u7B97\u4E3A ns \u5E76\u8FDB\u5165\u9ED8\u8BA4\u62DF\u5408\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002`
      },
      message: `\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u4E3A\u5E26\u5355\u4F4D\u65F6\u95F4\u8F74\uFF08${timeUnit}\uFF09\uFF0C\u4EA4\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6362\u7B97\u4E3A ns\u3002`
    };
  }
  if (timeWord && !hit) {
    if (timeUnit) {
      return {
        ...resultOf(input, "accepted", "trpl.boundary.time-with-unit", "curve-text", [...classified.basis, "first-column-header"]),
        xAxisHeader,
        xAxisSemantics: "time-with-unit",
        detectedTimeUnit: timeUnit,
        productionExpectation: {
          timeUnit,
          timeUnitSource: "header",
          warnsDefaultNs: false,
          intensityUnit: null,
          intensityUnitNote: "\u89E3\u6790\u5668\u4E0D\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF1B\u5BFC\u51FA\u7EB5\u8F74\u4E3A Intensity (file units)\u3002",
          note: `\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6309\u8868\u5934 ${timeUnit} \u6362\u7B97\u4E3A ns\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002`
        },
        message: `\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u4E3A\u65F6\u95F4\u8F74\u5E76\u542B\u5355\u4F4D\uFF08${timeUnit}\uFF09\uFF0C\u4EA4\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6362\u7B97\u3002`
      };
    }
    return {
      ...resultOf(input, "accepted", "trpl.boundary.time-without-unit", "curve-text", [...classified.basis, "first-column-header"]),
      xAxisHeader,
      xAxisSemantics: "time",
      detectedTimeUnit: null,
      productionExpectation: {
        timeUnit: "ns",
        timeUnitSource: "default",
        warnsDefaultNs: true,
        intensityUnit: null,
        intensityUnitNote: "\u89E3\u6790\u5668\u4E0D\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF1B\u5BFC\u51FA\u7EB5\u8F74\u4E3A Intensity (file units)\u3002",
        note: "\u8868\u5934\u6307\u660E\u4E3A\u65F6\u95F4\u8F74\u4F46\u65E0\u5355\u4F4D\uFF0C\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6309 ns \u9ED8\u8BA4\u5E76\u53D1\u51FA\u5355\u4F4D\u8B66\u544A\uFF1B\u539F\u59CB\u5B57\u8282\u4E0D\u53D8\u3002"
      },
      message: `\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u662F\u65F6\u95F4\u8F74\u4F46\u672A\u5199\u5355\u4F4D\uFF0C\u7EF4\u6301\u4E3B\u7AD9\u6309 ns \u9ED8\u8BA4\u5E76\u4FDD\u7559\u8B66\u544A\u3002`
    };
  }
  const conflict = hit && timeWord;
  const prompt = {
    question: conflict ? `\u7B2C\u4E00\u5217\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u540C\u65F6\u542B\u65F6\u95F4\u4E0E ${hit.kind} \u7EBF\u7D22\uFF0C\u4E3B\u7AD9\u65E0\u6CD5\u81EA\u884C\u786E\u8BA4\u5355\u4F4D\u3002\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u662F\u5426\u4E3A\u65F6\u95F4\u8F74\uFF08\u786E\u8BA4\u540E\u4ECD\u6309\u4E3B\u7AD9\u9ED8\u8BA4 ns \u5904\u7406\uFF0C\u65E0\u6CD5\u6309\u8868\u5934\u6362\u7B97\u5176\u4ED6\u5355\u4F4D\uFF09\uFF1F` : `\u7B2C\u4E00\u5217\u6A2A\u8F74\u8868\u5934\u300C${xAxisHeader}\u300D\u8BED\u4E49\u672A\u77E5\uFF0C\u65E0\u6CD5\u5224\u65AD\u662F\u5426\u4E3A\u8870\u51CF\u65F6\u95F4\u8F74\u3002\u8BF7\u786E\u8BA4\u7B2C\u4E00\u5217\u662F\u65F6\u95F4\u8F74\u5417\uFF1F\u786E\u8BA4\u540E\u4ECD\u6309\u4E3B\u7AD9\u9ED8\u8BA4\uFF08ns\uFF09\u5904\u7406\u5E76\u4FDD\u7559\u5176\u5355\u4F4D\u8B66\u544A\uFF1B\u82E5\u5C5E\u4E8E\u5176\u4ED6\u5B9E\u9A8C\u8BF7\u6539\u9009\u6A21\u5757\u3002`,
    options: [
      { id: "confirm-time", label: "\u662F\uFF0C\u6309\u4E3B\u7AD9\u9ED8\u8BA4\uFF08ns\uFF09\u7EE7\u7EED" },
      { id: "cancel", label: "\u53D6\u6D88\u5BFC\u5165" }
    ],
    confirmation: { xAxisIsTime: true }
  };
  if (options.confirmation?.xAxisIsTime === false) {
    return {
      ...resultOf(input, "rejected", "trpl.boundary.confirmed-not-time", "curve-text", [...classified.basis, "user-confirmation"]),
      xAxisHeader,
      xAxisSemantics: "unknown",
      detectedTimeUnit: null,
      message: `\u7528\u6237\u786E\u8BA4\u300C${xAxisHeader}\u300D\u4E0D\u662F\u8870\u51CF\u65F6\u95F4\u8F74\uFF0C\u5DF2\u62D2\u7EDD\u4EE5 TRPL \u5BFC\u5165\uFF1B\u539F\u59CB\u5B57\u8282\u672A\u6539\u52A8\u3002`
    };
  }
  if (options.confirmation?.xAxisIsTime === true) {
    return {
      ...resultOf(input, "accepted", "trpl.boundary.confirmed-time-default", "curve-text", [...classified.basis, "user-confirmation"]),
      xAxisHeader,
      xAxisSemantics: "unknown",
      detectedTimeUnit: null,
      productionExpectation: {
        timeUnit: "ns",
        timeUnitSource: "default",
        warnsDefaultNs: true,
        intensityUnit: null,
        intensityUnitNote: "\u89E3\u6790\u5668\u4E0D\u58F0\u660E\u5F3A\u5EA6\u5355\u4F4D\uFF1B\u5BFC\u51FA\u7EB5\u8F74\u4E3A Intensity (file units)\u3002",
        note: "\u7528\u6237\u786E\u8BA4\u7B2C\u4E00\u5217\u4E3A\u65F6\u95F4\u8F74\u540E\uFF0C\u539F\u59CB\u5B57\u8282\u4ECD\u4EA4\u7531\u4E3B\u7AD9\u89E3\u6790\u5668\uFF0C\u6309\u5176\u9ED8\u8BA4 ns \u4E0E\u8B66\u544A\u5904\u7406\u3002"
      },
      message: `\u7528\u6237\u5DF2\u786E\u8BA4\u7B2C\u4E00\u5217\u300C${xAxisHeader}\u300D\u4E3A\u65F6\u95F4\u8F74\uFF1B\u4EA4\u7531\u4E3B\u7AD9\u539F\u89E3\u6790\u5668\u6309\u9ED8\u8BA4 ns \u5904\u7406\u5E76\u4FDD\u7559\u5355\u4F4D\u8B66\u544A\u3002`
    };
  }
  return {
    ...resultOf(input, "needs-confirmation", "trpl.boundary.needs_confirmation", "curve-text", [...classified.basis, "unrecognized-first-column-header"]),
    xAxisHeader,
    xAxisSemantics: "unknown",
    detectedTimeUnit: null,
    prompt,
    message: prompt.question
  };
}
function resultOf(input, status, code, fileKind, classificationBasis) {
  return {
    ...resultBase(input),
    status,
    code,
    fileKind,
    classificationBasis,
    xAxisHeader: null,
    xAxisSemantics: "not-applicable",
    detectedTimeUnit: null,
    message: ""
  };
}

// src/agentSkills/spectraflow/trpl.ts
var TRPL_WORKSPACE_URL = "https://www.spectraflow.cn/?module=trpl";
var MAX_TRPL_FILES = 32;
var MAX_TRPL_BYTES = 32 * 1024 * 1024;
var TRPL_REFIT_MODELS = ["single", "double", "triple"];
function bytesToBase64(bytes) {
  if (typeof Buffer !== "undefined") return Buffer.from(bytes).toString("base64");
  let binary2 = "";
  const chunk = 32768;
  for (let offset = 0; offset < bytes.length; offset += chunk) {
    binary2 += String.fromCharCode(...bytes.subarray(offset, offset + chunk));
  }
  return btoa(binary2);
}
function base64ToBytes(value) {
  if (typeof Buffer !== "undefined") return new Uint8Array(Buffer.from(value, "base64"));
  const binary2 = atob(value);
  const bytes = new Uint8Array(binary2.length);
  for (let index = 0; index < binary2.length; index += 1) bytes[index] = binary2.charCodeAt(index);
  return bytes;
}
async function prepareTrplFile(name, bytes, index, declaredCounts, model = "triple") {
  const file = new File([new Uint8Array(bytes)], name);
  if (await classifyTRPLUpload(file) !== "curve") throw new Error("\u68C0\u6D4B\u5230\u7A7A\u95F4 Mapping\uFF0C\u79BB\u7EBF\u5355 HTML \u9884\u89C8\u53EA\u652F\u6301\u5355\u70B9\u8870\u51CF\u66F2\u7EBF\uFF08\u8BF7\u5728 SpectraFlow \u4E3B\u7AD9 TRPL Mapping \u89C6\u56FE\u67E5\u770B\uFF09\u3002");
  const boundary = validateTRPLFileBoundary({ name, bytes });
  if (boundary.status !== "accepted") throw new Error(boundary.message);
  const parsed2 = await parseTRPLFile(file);
  if (declaredCounts) parsed2.intensityUnit = "counts";
  const unit = parsed2.intensityUnit ?? null;
  const curves = parsed2.samples.map((sample, sampleIndex) => {
    const points = sample.rawPoints;
    const peak = points.reduce((best, point) => point.intensity > best.intensity ? point : best);
    const target = peak.time + 1;
    const nearest = points.at(-1).time >= target ? points.reduce((best, point) => Math.abs(point.time - target) < Math.abs(best.time - target) ? point : best) : null;
    const id = `preview-${index + 1}-${sampleIndex + 1}`;
    const initial = createTRPLFileDataset({ ...parsed2, samples: [sample] }, id);
    const dataset = model === "triple" ? runTRPLDefaultFit(initial) : runTRPLFitForFileDataset(updateTRPLFitSettings(initial, sample.id, { model }), sample.id);
    const state = getActiveTRPLSampleState(dataset);
    return {
      dataset,
      summary: {
        name: sample.name,
        points: points.length,
        rangeNs: [points[0].time, points.at(-1).time],
        peak,
        oneNsAfterPeak: nearest,
        fitRangeNs: state.cropRange,
        fit: state.fitResult && {
          model: state.fitResult.model,
          components: state.fitResult.components,
          background: state.fitResult.background,
          rSquared: state.fitResult.rSquared,
          reducedChiSquare: state.fitResult.reducedChiSquare,
          rmse: state.fitResult.rmse,
          points: state.fitResult.fittedCurve.length,
          irfMode: state.fitResult.irf.mode,
          ...state.fitResult.fitDiagnostics
        }
      }
    };
  });
  return { unit, curves, warnings: [...parsed2.warnings, ...parsed2.samples.flatMap((sample) => sample.warnings)] };
}
async function prepareTrplPreview(entries) {
  const nameCounts = /* @__PURE__ */ new Map();
  for (const entry of entries) nameCounts.set(entry.name, (nameCounts.get(entry.name) ?? 0) + 1);
  const groups = /* @__PURE__ */ new Map();
  const records = [];
  for (const entry of entries) {
    const record = {
      name: entry.name,
      origin: entry.origin ?? "\u7528\u6237\u6587\u4EF6",
      ...entry.sha256 ? { sha256: entry.sha256 } : {},
      status: "unavailable"
    };
    records.push(record);
    if (entry.error !== void 0 || !entry.bytes) {
      record.reason = entry.error ?? "\u672A\u80FD\u8BFB\u53D6\u8F93\u5165\u6587\u4EF6\u3002";
      continue;
    }
    try {
      const { unit, curves, warnings } = await prepareTrplFile(entry.name, entry.bytes, entry.index, entry.declaredCounts);
      const key = unit ?? `unconfirmed-${entry.index}`;
      const group = groups.get(key) ?? { key, unit, inputs: [] };
      for (const [curveIndex, { dataset, summary }] of curves.entries()) {
        if (curves.length > 1 || (nameCounts.get(entry.name) ?? 0) > 1) {
          dataset.fileName = `\u6587\u4EF6 ${entry.index + 1} / \u66F2\u7EBF ${curveIndex + 1} \xB7 ${entry.name} \xB7 ${summary.name}`;
        }
      }
      group.inputs.push({
        name: entry.name,
        bytes: bytesToBase64(entry.bytes),
        index: entry.index,
        declaredCounts: entry.declaredCounts,
        labels: curves.map(({ dataset }) => dataset.fileName)
      });
      groups.set(key, group);
      Object.assign(record, {
        status: "plotted",
        unit,
        warnings,
        traces: curves.map(({ dataset, summary }) => ({ ...summary, label: dataset.fileName }))
      });
    } catch (error) {
      record.reason = error instanceof Error ? error.message : String(error);
    }
  }
  return { groups: [...groups.values()], records };
}
async function refitTrplGroups(groups, model, fileFilter) {
  const inputs = groups.flatMap((group) => group.inputs ?? []).filter((input) => !fileFilter || input.name === fileFilter);
  if (!inputs.length) throw new Error("\u539F\u9884\u89C8\u91CC\u6CA1\u6709\u5339\u914D\u7684\u6570\u636E\u6587\u4EF6\u3002");
  const fits = [];
  for (const input of inputs) {
    const { curves } = await prepareTrplFile(
      input.name,
      base64ToBytes(input.bytes),
      input.index,
      Boolean(input.declaredCounts),
      model
    );
    fits.push({
      file: input.name,
      curves: curves.map(({ dataset, summary }) => ({
        sample: summary.name,
        status: dataset.status,
        error: dataset.error,
        fitRangeNs: summary.fitRangeNs,
        fit: summary.fit
      }))
    });
  }
  return { model, fits };
}

// src/agentSkills/spectraflow/cli.ts
var PREVIEW_LIST = SINGLE_HTML_TECHNIQUES.join(" | ");
var help = `SpectraFlow \u79BB\u7EBF\u9884\u89C8\u4E0E\u6570\u636E\u5206\u6790\uFF08${PREVIEW_LIST}\uFF09
Usage: node scripts/spectraflow.mjs <file>... --technique <name> [options]
       node scripts/spectraflow.mjs --inspect <file|directory>... [--json]

Technique identification (no output files are written):
  --inspect                Print content/structure/signature evidence and read-only importability
                           preflight as JSON. Writes nothing; reads bounded content even with an
                           unknown file suffix. Multiple files are accepted for Bruker 1r+procs
                           (+ optional acqus/title/intrng) grouping by directory and content;
                           a directory is expanded read-only (bounded) for Bruker pdata groups.
                           Covers 11 modules: native DSW/SPA/FDS/WDF/WIP/L6S/L6M/UFS/SSP/Bruker Icon/
                           RASX/RAW/SDT/PNG/TIFF/JPEG signatures, TAS matrices, container hints, and ambiguous numeric
                           grids/images (AFM/TEM/SEM never auto-picked).
  --technique <name>       ${PREVIEW_LIST}
                           REQUIRED; confirm with the user first. Outputs an offline single-HTML
                           preview with analysis; no local workbench is bundled.
  --technique generic      \u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\uFF1A\u4EC5\u5728\u6570\u636E\u786E\u8BA4\u4E0D\u5C5E\u4E8E\u4EE5\u4E0A 11 \u4E2A\u6A21\u5757\u3001\u4F46\u53EF\u6309\u4E24\u5217\u6570\u503C\u4E00\u7EF4\u8C31
                           \u8BFB\u53D6\u65F6\u4F7F\u7528\u3002\u76F4\u63A5\u753B\u539F\u59CB\u6570\u503C\u5E76\u6807\u51FA\u5C40\u90E8\u6781\u5927\u4E0E\u6781\u5C0F\uFF08\u5CF0\u4E0E\u8C37\uFF09\uFF0C\u4E0D\u5957\u7528\u4EFB\u4F55\u6A21\u5757\u7684\u9ED8\u8BA4\u5904\u7406\u4E0E\u7ED3\u8BBA\u3002

Options:
  --out <dir>              Optional output directory override. By default the preview is written next to
                           the source data file (multiple inputs: next to the first input; split multi-scan
                           previews go into a "<base>-previews" subfolder beside the source).
  --overwrite              Replace an existing preview with the same name (ask the user before using).
  --from <x> --to <x>      Display/export window (nm for UV-Vis and PL; cm^-1 for Raman and FTIR; 2\u03B8 degrees for XRD; ppm for NMR).
  --wavelength-unit nm|um|angstrom         UV-Vis wavelength unit (confirmed only).
  --signal-unit absorbance|transmittance|percentTransmittance  UV-Vis signal unit (confirmed only; required for Cary DSW).
  --nmr-manifest <file>    Optional companion NMR metadata JSON (module="nmr", samples[]) for measured CSV files; applies nucleus/frequency/solvent, acquisition and integral region endpoints.
  --axis-unit raman-shift|wavelength-nm|wavenumber-cm-1        Raman x-axis unit (confirmed only).
  --laser-nm <number>      Laser wavelength for converting nm or absolute cm^-1 axis to Raman shift.
  --spectrum-index <n>     Select one spectrum from a multi-spectrum Raman file (default 0).
  --pixel-size-nm <x[,y]|native>  Confirmed AFM/TEM/SEM pixel spacing in nm. One value means square
                           pixels. Pass once to apply one confirmed calibration to the whole batch, or
                           once per input in argument order for per-image calibration (native defers to
                           embedded native metadata). Calibration is never borrowed from another input.
  --height-unit nm         Confirm the height unit of an AFM text matrix. Native heights use their metadata.
  --image-roi <x,y,w,h>    AFM roughness region or SEM particle region in source pixel coordinates.
  --tem-profile <x1,y1,x2,y2>  Optional TEM line in source-pixel coordinates. Calibrated TEM analyzes the full image by default.
  --tem-profile-width <px>    Transverse averaging width for an explicit TEM line (default 1).
  --sem-particles          Compute SEM particle results and contours with the main-site defaults.
  --sem-threshold <n>      Explicit smoothed-image threshold; implies --sem-particles.
  --sem-min-area <n>       Minimum area in square pixels (default 80); implies --sem-particles.
  --sem-dark-particles     Dark foreground; implies --sem-particles.
  --sem-include-edges      Retain regions touching the ROI edge; implies --sem-particles.
  --trpl-intensity-unit counts  Confirm that TRPL inputs without a declared intensity unit are counts
                           (never inferred from file names or headers).
  --trpl-refit <preview-file>  Recompute TRPL single/double/triple exponential fits from an existing
                           preview's embedded data; writes no files or new chart.
  --trpl-model single|double|triple  Fit model for --trpl-refit (default triple).
  --trpl-file <name>       Restrict --trpl-refit to one input file name embedded in the preview.

Reads spectra from UTF-8 CSV, TSV, TXT and verified native formats: UV-Vis two-column/multi-signal/paired text and Cary DSW (--signal-unit required; 4 scans stay together); FTIR two-column cm\u207B\xB9/SPA; PL FDS/L6S/CSV/TSV/TXT; Raman CSV/WIP/WDF/L6S/L6M/WITec MAT and HORIBA LabSpec mapping TXT; XRD RASX and unambiguous 2\u03B8 CSV/TSV/TXT; NMR ppm CSV/TSV and Bruker 1r+procs (+ acqus/title/intrng) files or one experiment directory; TAS text matrix CSV/TSV/TXT and Surface Xplorer Version2 UFS binary; TRPL SDT/ASC; AFM SSP/Bruker Icon; TEM/SEM TIFF/8-bit PNG/JPEG/text matrices.
Module capabilities come from one shared config: ${PREVIEW_LIST} support the offline single-HTML preview with analysis.
File suffixes are clues only: --inspect reads recognizable content even with an unknown suffix; processing applies each module's own parsing rules. Format lists in the capability table are verified examples, not an admission boundary.
Every processing run requires an explicit --technique. A clear conflict between the confirmed technique and file evidence is reported as an error; the Skill never silently re-judges or switches modules.
This Skill never calls or forwards main-site services (AI assistant, Raman/XRD identification, stats upload). Official site links are user-initiated only; no files are uploaded.
Single-HTML preview is saved next to the source data file by default (multiple inputs: next to the first input): "<data>-<technique> preview.html" for one input, or "<technique> data preview.html" when multiple files are passed (e.g. "raman data preview.html"); a separate multi-file batch of the same technique in the same folder receives "<technique> data 2 preview.html" so both survive. Unsupported containers (PDF/Office/images/other formats) can be extracted locally with host tools into temp CSV/TSV/PNG/TIFF and then processed; format lists are not admission gates. Raman mapping previews (L6M binary, LabSpec mapping TXT, WITec WIP) follow the main-site Raman platform workbench (no module header; single dataset has no \u6570\u636E sidebar; full default-processed intensity matrix; overview span map with editable color scale; flip + LabSpec display smoothing; Filter Viewer with the five LabSpec metrics; \u5BFB\u627E\u7EC4\u5206 with average/demix/\u56FE\u50CF\u6DF7\u8272 float; main-site \u5BFC\u51FA\u9884\u89C8 dialog); several mapping files passed together (L6M / LabSpec mapping TXT) each produce their own "<data>-raman preview.html" next to their source (JSON kind raman-mapping-multi); an oversized multi-scan WIP project is split into separate "<base>-previews/<base>-scanN-raman preview.html" files. Other modules reuse their validated parsers, default processing, peak marks and verified exports.
Writes a JSON result to stdout; no static image/inline figure is produced \u2014 the interactive preview HTML is the only deliverable. TAS signal detection uses the measured pre-zero baseline only when negative delays exist; otherwise it says the baseline is assumed zero. Only supply units or a laser wavelength confirmed by the user or reliable instrument metadata. FTIR boundary: explicit wrong-axis headers (ppm/wavelength/delay/diffraction) are blocked; mixed contradictory headers need explicit user confirmation (rejected here until confirmed); generic unlabelled headers proceed with a unit-confirmation warning.`;
var TEXT_EXTENSIONS = /* @__PURE__ */ new Set([".csv", ".tsv", ".txt"]);
function getUnit(value, allowed, flag) {
  if (value === void 0) return void 0;
  const matched = allowed.find((unit) => unit === value);
  if (!matched) throw new Error(`--${flag}: ${allowed.join(" | ")}`);
  return matched;
}
function numberOption(value, flag) {
  if (value === void 0) return void 0;
  const parsed2 = Number(value);
  if (!Number.isFinite(parsed2)) throw new Error(`--${flag} \u9700\u4E3A\u6709\u6548\u6570\u503C\u3002`);
  return parsed2;
}
async function readAnyInput(path2, limits = {}) {
  const extension = extname(path2).toLowerCase();
  const maxBytes = limits.maxBytes ?? MAX_RAMAN_BYTES;
  const textBytes = limits.textBytes ?? UVVIS_LIMITS.fileBytes;
  const handle = await open(path2, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile() || info.size > maxBytes) throw new Error(`\u8BF7\u9009\u62E9 ${Math.round(maxBytes / (1024 * 1024))} MB \u5185\u7684\u666E\u901A\u6587\u4EF6\u3002`);
    if (TEXT_EXTENSIONS.has(extension) && info.size > textBytes) {
      throw new Error(`\u8BF7\u9009\u62E9 ${Math.round(textBytes / (1024 * 1024))} MB \u5185\u7684\u666E\u901A\u6587\u672C\u6587\u4EF6\u3002`);
    }
    const buffer = await handle.readFile();
    const bytes = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    const arrayBuffer = buffer.buffer.slice(buffer.byteOffset, buffer.byteOffset + buffer.byteLength);
    const file = {
      name: basename(path2),
      size: bytes.byteLength,
      arrayBuffer: async () => arrayBuffer,
      text: async () => new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    };
    return { name: basename(path2), extension, bytes, arrayBuffer, file };
  } finally {
    await handle.close();
  }
}
var RAMAN_MAPPING_READ_LIMIT = 512 * 1024 * 1024;
function firstBytes(bytes, length) {
  return bytes.subarray(0, Math.min(bytes.length, length));
}
async function probeRamanInput(path2) {
  const ext = extname(path2).toLowerCase();
  const textExt = TEXT_EXTENSIONS.has(ext);
  const handle = await open(path2, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile()) return { mapping: false, wip: false, l6m: false, size: 0 };
    const probe = Buffer.allocUnsafe(Math.min(info.size, 16 * 1024));
    let read = 0;
    while (read < probe.length) {
      const { bytesRead } = await handle.read(probe, read, probe.length - read, read);
      if (bytesRead <= 0) break;
      read += bytesRead;
    }
    const bytes = new Uint8Array(probe.buffer, probe.byteOffset, read);
    const l6m = info.size >= 124 && isLabSpecMappingBinary(firstBytes(bytes, 124));
    const mapping = l6m || textExt && info.size > UVVIS_LIMITS.fileBytes && isLabSpecMappingText(bytes);
    const wip = info.size >= 8 && isWitecProjectPrefix(firstBytes(bytes, 8));
    return { mapping, wip, l6m, size: info.size };
  } finally {
    await handle.close();
  }
}
function slicedInputFile(loaded) {
  const { bytes } = loaded;
  return {
    name: loaded.name,
    size: bytes.byteLength,
    slice(start = 0, end = bytes.byteLength) {
      const from = Math.max(0, Math.min(bytes.byteLength, Math.trunc(start)));
      const to = Math.max(from, Math.min(bytes.byteLength, Math.trunc(end)));
      const sub = bytes.subarray(from, to);
      return { arrayBuffer: async () => sub.buffer.slice(sub.byteOffset, sub.byteOffset + sub.byteLength) };
    }
  };
}
function contents_preview(html, data) {
  return html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(data).replace(/</g, "\\u003c"));
}
function commonAncestorDirectory(paths) {
  if (!paths.length) return process.cwd();
  const dirs = paths.map((path2) => dirname(path2).split(sep));
  let length = dirs[0].length;
  for (const dir of dirs.slice(1)) {
    let index = 0;
    while (index < length && index < dir.length && dir[index] === dirs[0][index]) index += 1;
    length = index;
  }
  return dirs[0].slice(0, length).join(sep) || sep;
}
var INSPECT_TEXT_LIMIT = 32 * 1024 * 1024;
var INSPECT_TEXT_PREFIX = 2 * 1024 * 1024;
var INSPECT_BINARY_LIMIT = 128 * 1024 * 1024;
var INSPECT_WIP_BINARY_LIMIT = 512 * 1024 * 1024;
var INSPECT_WIP_PREFIX = 512 * 1024;
var INSPECT_PROBE_BYTES = 64 * 1024;
async function readInspectInput(path2) {
  const handle = await open(path2, "r");
  try {
    const info = await handle.stat();
    if (!info.isFile()) throw new Error("\u8BF7\u9009\u62E9\u666E\u901A\u6587\u4EF6\uFF08\u4E0D\u652F\u6301\u76EE\u5F55\u3001\u8BBE\u5907\u6216\u7BA1\u9053\uFF09\u3002");
    const size = info.size;
    const prefixLength = Math.min(size, INSPECT_PROBE_BYTES);
    const prefix = Buffer.allocUnsafe(Math.max(1, prefixLength));
    let prefixRead = 0;
    while (prefixRead < prefixLength) {
      const { bytesRead } = await handle.read(prefix, prefixRead, prefixLength - prefixRead, prefixRead);
      if (bytesRead <= 0) break;
      prefixRead += bytesRead;
    }
    const prefixBytes = prefix.subarray(0, prefixRead);
    const binaryProbe = prefixBytes.includes(0) || hasBinaryHeaderSignature(prefixBytes);
    const witecProject = binaryProbe && isWitecProjectPrefix(firstBytes(prefixBytes, 8));
    const labSpecMapping = binaryProbe && isLabSpecMappingBinary(firstBytes(prefixBytes, 124));
    const binaryLimit = witecProject || labSpecMapping ? INSPECT_WIP_BINARY_LIMIT : INSPECT_BINARY_LIMIT;
    if (binaryProbe && size > binaryLimit) {
      throw new Error(`\u8BC6\u522B\u9636\u6BB5${witecProject ? "WITec \u9762\u626B" : labSpecMapping ? "LabSpec L6M \u9762\u626B" : "\u4E8C\u8FDB\u5236"}\u5355\u6587\u4EF6\u4E0A\u9650 ${binaryLimit} \u5B57\u8282\uFF0C\u5F53\u524D ${size} \u5B57\u8282\uFF1B\u672A\u8BFB\u53D6\u5185\u5BB9\u3002`);
    }
    const limit = binaryProbe ? witecProject || labSpecMapping ? INSPECT_WIP_PREFIX : INSPECT_BINARY_LIMIT : size > INSPECT_TEXT_LIMIT ? INSPECT_TEXT_PREFIX : INSPECT_TEXT_LIMIT;
    const effectiveLimit = labSpecMapping && size <= INSPECT_BINARY_LIMIT ? Math.min(size, INSPECT_BINARY_LIMIT) : limit;
    const toRead = Math.min(size, effectiveLimit);
    let buffer;
    if (toRead <= prefixRead) {
      buffer = Buffer.from(prefixBytes.subarray(0, toRead));
    } else {
      buffer = Buffer.allocUnsafe(toRead);
      prefixBytes.copy(buffer, 0, 0, prefixRead);
      let total = prefixRead;
      while (total < toRead) {
        const { bytesRead } = await handle.read(buffer, total, toRead - total, total);
        if (bytesRead <= 0) break;
        total += bytesRead;
      }
      buffer = buffer.subarray(0, total);
    }
    const bytes = new Uint8Array(buffer.buffer, buffer.byteOffset, buffer.byteLength);
    let text2;
    if (!bytes.includes(0) && !hasBinaryHeaderSignature(bytes)) {
      try {
        text2 = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
      } catch {
        text2 = void 0;
      }
    }
    return { path: resolve(path2), name: basename(path2), bytes, text: text2, declaredBytes: size, truncated: size > bytes.byteLength };
  } finally {
    await handle.close();
  }
}
function inspectionFromInput(input) {
  let result;
  const declaredBytes = input.declaredBytes ?? input.bytes.byteLength;
  if (input.text !== void 0) {
    result = inspectSpectrumText(input.text, input.name, declaredBytes);
  } else if (input.bytes.includes(0) || hasBinaryHeaderSignature(input.bytes)) {
    result = inspectBinaryFile(input.bytes, input.name, declaredBytes);
  } else {
    try {
      const text2 = new TextDecoder("utf-8", { fatal: true }).decode(input.bytes);
      result = inspectSpectrumText(text2, input.name, declaredBytes);
    } catch {
      if (input.bytes.byteLength <= INSPECT_TEXT_LIMIT) {
        result = inspectSpectrumText(new TextDecoder("utf-8").decode(input.bytes), input.name, declaredBytes);
      } else {
        result = inspectBinaryFile(input.bytes, input.name, declaredBytes);
      }
    }
  }
  if (input.truncated) {
    const limitText = `\u8BC6\u522B\u9636\u6BB5\u6709\u754C\u8BFB\u53D6\uFF1A\u6587\u4EF6\u5171 ${input.declaredBytes ?? "?"} \u5B57\u8282\uFF0C\u4EC5\u8BFB\u53D6\u524D ${input.bytes.byteLength} \u5B57\u8282\u7528\u4E8E\u7ED3\u6784\u5224\u65AD\uFF0C\u672A\u5904\u7406\u4E5F\u672A\u5199\u51FA\u4EFB\u4F55\u6587\u4EF6\u3002`;
    result = { ...result, note: `${result.note ?? ""}${result.note ? " " : ""}${limitText}` };
  }
  return result;
}
async function inspectPaths(paths) {
  const inputs = await Promise.all(paths.map((path2) => readInspectInput(path2)));
  if (inputs.length === 1) return inspectionFromInput(inputs[0]);
  let result = inspectGroupInputs(inputs);
  if (inputs.some((input) => input.truncated)) {
    const limitText = `\u8BC6\u522B\u9636\u6BB5\u6709\u754C\u8BFB\u53D6\uFF1A\u90E8\u5206\u6587\u4EF6\u8F83\u5927\uFF0C\u4EC5\u8BFB\u53D6\u6709\u9650\u524D\u7F00\u7528\u4E8E\u7ED3\u6784\u5224\u65AD\uFF0C\u672A\u5904\u7406\u4E5F\u672A\u5199\u51FA\u4EFB\u4F55\u6587\u4EF6\u3002`;
    result = { ...result, note: `${result.note ?? ""}${result.note ? " " : ""}${limitText}` };
  }
  return result;
}
function decodeTextInput(input) {
  if (input.bytes.byteLength > UVVIS_LIMITS.fileBytes) throw new Error("\u8BF7\u9009\u62E9 32 MB \u5185\u7684\u666E\u901A\u6587\u672C\u6587\u4EF6\u3002");
  if (input.bytes.includes(0)) throw new Error("\u6587\u4EF6\u8D85\u8FC7 32 MB \u6216\u5305\u542B\u4E8C\u8FDB\u5236\u5185\u5BB9\u3002");
  return new TextDecoder("utf-8", { fatal: true }).decode(input.bytes);
}
function inspectInput(input) {
  if (input.bytes.includes(0) || hasBinaryHeaderSignature(input.bytes)) {
    return inspectBinaryFile(input.bytes, input.name, input.bytes.byteLength);
  }
  try {
    const text2 = new TextDecoder("utf-8", { fatal: true }).decode(input.bytes);
    return inspectSpectrumText(text2, input.name, input.bytes.byteLength);
  } catch {
    return inspectBinaryFile(input.bytes, input.name, input.bytes.byteLength);
  }
}
function previewDocumentTitle(name, html) {
  if (!/\.html?$/i.test(name)) return html;
  const title = name.replace(/\.html?$/i, "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
}
async function writeNewOutput(directory, contents, options = {}) {
  const overwrite = options.overwrite === true;
  await mkdir(dirname(directory), { recursive: true });
  let directoryCreated = false;
  try {
    await mkdir(directory);
    directoryCreated = true;
  } catch (error) {
    if (error?.code !== "EEXIST") throw error;
    const info = await stat(directory);
    if (!info.isDirectory()) throw new Error(`\u8F93\u51FA\u8DEF\u5F84\u4E0D\u662F\u6587\u4EF6\u5939\uFF1A${directory}`);
  }
  const created = [];
  try {
    for (const [name, rawValue] of Object.entries(contents)) {
      const value = previewDocumentTitle(name, rawValue);
      const path2 = resolve(directory, name);
      if (overwrite) {
        await writeFile(path2, value, "utf8");
        continue;
      }
      let handle;
      try {
        handle = await open(path2, "wx");
      } catch (error) {
        if (error?.code === "EEXIST") {
          throw new Error(`\u76EE\u6807 preview \u5DF2\u5B58\u5728\uFF1A${path2}\u3002\u8BF7\u5148\u5411\u7528\u6237\u786E\u8BA4\u662F\u5426\u8986\u76D6\uFF1B\u7528\u6237\u786E\u8BA4\u540E\u91CD\u65B0\u8FD0\u884C\u5E76\u52A0\u4E0A --overwrite\u3002`);
        }
        throw error;
      }
      created.push(path2);
      try {
        await handle.writeFile(value, "utf8");
      } finally {
        await handle.close();
      }
    }
  } catch (error) {
    await Promise.allSettled(created.map((path2) => unlink(path2)));
    if (directoryCreated) await rmdir(directory).catch(() => {
    });
    throw error;
  }
}
async function defaultPreviewDirectory(inputs) {
  const first = resolve(inputs[0]);
  try {
    const info = await stat(first);
    if (info.isDirectory()) return dirname(first);
  } catch {
  }
  return dirname(first);
}
function previewFileName(inputs, technique) {
  if (inputs.length > 1) return `${technique} data preview.html`;
  const source = inputs[0];
  const base = source ? basename(source, extname(source)).replace(/[^\w\u4e00-\u9fa5.-]+/g, "-").slice(0, 60) : "spectrum";
  return `${base || "spectrum"}-${technique} preview.html`;
}
function previewSourceKey(inputs) {
  return createHash2("sha256").update(JSON.stringify(inputs.map((input) => resolve(input)))).digest("hex").slice(0, 16);
}
function tagPreviewSources(html, sourceKey) {
  if (html.includes('name="spectraflow-sources"')) return html;
  const tag = `<meta name="spectraflow-sources" content="sf-${sourceKey}">`;
  return html.includes('<meta charset="utf-8">') ? html.replace('<meta charset="utf-8">', `<meta charset="utf-8">
${tag}`) : `${tag}
${html}`;
}
async function fileExists(path2) {
  try {
    return (await stat(path2)).isFile();
  } catch (error) {
    if (error?.code === "ENOENT") return false;
    throw error;
  }
}
async function existingPreviewSource(path2) {
  let handle;
  try {
    handle = await open(path2, "r");
    const buffer = Buffer.alloc(64 * 1024);
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    const text2 = buffer.subarray(0, bytesRead).toString("utf8");
    const match = /<meta name="spectraflow-sources" content="sf-([0-9a-f]+)">/.exec(text2);
    return match ? match[1] : null;
  } catch {
    return null;
  } finally {
    if (handle) await handle.close().catch(() => {
    });
  }
}
async function existingPreviewKind(path2) {
  let handle;
  try {
    handle = await open(path2, "r");
    const buffer = Buffer.alloc(512 * 1024);
    const { bytesRead } = await handle.read(buffer, 0, buffer.length, 0);
    const text2 = buffer.subarray(0, bytesRead).toString("utf8");
    const marker = text2.indexOf('id="spectraflow-data"');
    if (marker < 0) return null;
    const start = text2.indexOf(">", marker);
    if (start < 0) return null;
    const match = /"kind"\s*:\s*"([^"]+)"/.exec(text2.slice(start + 1, start + 400));
    return match ? match[1] : null;
  } catch {
    return null;
  } finally {
    if (handle) await handle.close().catch(() => {
    });
  }
}
var RAMAN_MAPPING_SPLIT_THRESHOLD_BYTES = 20 * 1024 * 1024;
function splitScanPreviewLayout(deliveryFileName, count) {
  const suffix = "-raman preview.html";
  const stem = deliveryFileName.endsWith(suffix) ? deliveryFileName.slice(0, -suffix.length) : deliveryFileName.replace(/\.html$/, "");
  return {
    folder: `${stem}-previews`,
    names: Array.from({ length: count }, (_, index) => `${stem}-scan${index + 1}${suffix}`)
  };
}
function estimateFullRamanMappingBytes(previews, previewBaseBytes) {
  let values = 0;
  for (const preview of previews) values += preview.pixelCount * preview.shift.length;
  return previewBaseBytes + Math.ceil(values * 1.25) + 1024 * 1024;
}
async function expandDirectoryFiles(directory, maxFiles, options = {}) {
  const files = [];
  const walk = async (dir) => {
    const entries = await readdir(dir, { withFileTypes: true });
    entries.sort((left, right) => left.name.localeCompare(right.name));
    for (const entry of entries) {
      if (entry.name === ".DS_Store") continue;
      const full = join(dir, entry.name);
      if (entry.isSymbolicLink()) continue;
      if (entry.isDirectory()) {
        if (options.skipPreviewArtifacts && /-previews$/i.test(entry.name)) continue;
        await walk(full);
      } else if (entry.isFile()) {
        if (options.skipPreviewArtifacts && / preview\.html$/i.test(entry.name)) continue;
        files.push(full);
        if (files.length > maxFiles) {
          throw new Error(`\u76EE\u5F55 ${basename(directory)} \u5185\u666E\u901A\u6587\u4EF6\u8D85\u8FC7\u672C\u6A21\u5757\u4E0A\u9650 ${maxFiles} \u4E2A\uFF1B\u8BF7\u7F29\u5C0F\u8F93\u5165\u76EE\u5F55\u6216\u660E\u786E\u9009\u62E9\u6587\u4EF6\u3002`);
        }
      }
    }
  };
  await walk(directory);
  if (!files.length) throw new Error(`\u76EE\u5F55 ${basename(directory)} \u5185\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u666E\u901A\u6587\u4EF6\u3002`);
  return files;
}
async function resolveInputPositionals(positionals, options) {
  const resolved = [];
  for (const input of positionals) {
    let info;
    try {
      info = await stat(input);
    } catch (error) {
      throw new Error(`\u65E0\u6CD5\u8BFB\u53D6\u8F93\u5165\u8DEF\u5F84\uFF1A${input}\uFF08${error instanceof Error ? error.message : String(error)}\uFF09\u3002\u8BF7\u68C0\u67E5\u8DEF\u5F84\u662F\u5426\u5B58\u5728\u4E14\u53EF\u8BFB\u3002`);
    }
    if (info.isDirectory()) {
      if (!options.allowDirectories) {
        throw new Error(`\u8F93\u5165 ${input} \u662F\u76EE\u5F55\uFF1A\u4EC5 NMR \u652F\u6301\u6309\u76EE\u5F55\u8BFB\u53D6\uFF08\u4FDD\u7559 acqus / pdata/N/1r / pdata/N/procs \u76F8\u5BF9\u8DEF\u5F84\u5206\u7EC4\uFF09\uFF1B\u5176\u4ED6\u6A21\u5757\u8BF7\u63D0\u4F9B\u666E\u901A\u6587\u4EF6\u3002`);
      }
      const expanded = await expandDirectoryFiles(input, options.maxFiles, { skipPreviewArtifacts: options.skipPreviewArtifacts });
      for (const file of expanded) {
        resolved.push(file);
        if (resolved.length > options.maxFiles) {
          throw new Error(`\u8F93\u5165\u6587\u4EF6\u603B\u6570\u8D85\u8FC7\u4E0A\u9650 ${options.maxFiles} \u4E2A\uFF1B\u8BF7\u7F29\u5C0F\u76EE\u5F55\u6216\u660E\u786E\u9009\u62E9\u6587\u4EF6\u3002`);
        }
      }
    } else if (info.isFile()) {
      resolved.push(input);
    } else {
      throw new Error(`\u8F93\u5165 ${input} \u4E0D\u662F\u666E\u901A\u6587\u4EF6\uFF08\u4E0D\u652F\u6301\u8BBE\u5907\u6216\u7BA1\u9053\uFF09\u3002`);
    }
  }
  return resolved;
}
function coordinateOption(value, count, flag) {
  const values = value.split(",");
  if (values.length !== count || values.some((item) => !item.trim() || !Number.isFinite(Number(item)))) {
    throw new Error(`--${flag} \u9700\u8981 ${count} \u4E2A\u7528\u9017\u53F7\u5206\u9694\u7684\u6709\u9650\u6570\u503C\u3002`);
  }
  return values.map(Number);
}
async function run() {
  const { positionals, values } = parseArgs({
    options: {
      out: { type: "string" },
      from: { type: "string" },
      to: { type: "string" },
      "wavelength-unit": { type: "string" },
      "signal-unit": { type: "string" },
      technique: { type: "string" },
      "axis-unit": { type: "string" },
      "laser-nm": { type: "string" },
      "spectrum-index": { type: "string" },
      "nmr-manifest": { type: "string" },
      role: { type: "string", multiple: true },
      inspect: { type: "boolean" },
      workbench: { type: "boolean" },
      "pixel-size-nm": { type: "string", multiple: true },
      "height-unit": { type: "string" },
      "image-roi": { type: "string" },
      "tem-profile": { type: "string" },
      "tem-profile-width": { type: "string" },
      "sem-particles": { type: "boolean" },
      "sem-threshold": { type: "string" },
      "sem-min-area": { type: "string" },
      "sem-dark-particles": { type: "boolean" },
      "sem-include-edges": { type: "boolean" },
      "trpl-intensity-unit": { type: "string" },
      "trpl-refit": { type: "string" },
      "trpl-model": { type: "string" },
      "trpl-file": { type: "string" },
      overwrite: { type: "boolean" },
      json: { type: "boolean" },
      help: { type: "boolean", short: "h" }
    },
    allowPositionals: true
  });
  if (values.help) {
    console.log(help);
    return;
  }
  if (values["trpl-refit"] !== void 0) {
    if (values.workbench || values.inspect || values.out !== void 0 || positionals.length) {
      throw new Error("--trpl-refit \u53EA\u8BFB\u53D6\u4E00\u4E2A\u5DF2\u751F\u6210\u7684 TRPL \u9884\u89C8 HTML \u5E76\u8F93\u51FA\u62DF\u5408 JSON\uFF0C\u4E0D\u5199\u6587\u4EF6\uFF1B\u4E0D\u8981\u540C\u65F6\u63D0\u4F9B --out\u3001--inspect \u6216\u6570\u636E\u8F93\u5165\u3002");
    }
    const model = values["trpl-model"] ?? "triple";
    if (!TRPL_REFIT_MODELS.includes(model)) {
      throw new Error("--trpl-model \u652F\u6301 single | double | triple\u3002");
    }
    const loaded2 = await readAnyInput(values["trpl-refit"], { maxBytes: 128 * 1024 * 1024, textBytes: 128 * 1024 * 1024 });
    let htmlText;
    try {
      htmlText = new TextDecoder("utf-8", { fatal: true }).decode(loaded2.bytes);
    } catch {
      throw new Error(`${loaded2.name}\uFF1A\u4E0D\u662F\u6709\u6548\u7684 UTF-8 TRPL \u9884\u89C8 HTML\u3002`);
    }
    const body = htmlText.match(/<script id="preview-data" type="application\/json">([^<]+)<\/script>/)?.[1];
    if (!body) throw new Error("\u627E\u4E0D\u5230\u539F\u9884\u89C8\u4E2D\u5D4C\u5165\u7684 TRPL \u6570\u636E\uFF08preview-data\uFF09\u3002");
    let groups;
    try {
      groups = JSON.parse(body);
    } catch {
      throw new Error("\u539F\u9884\u89C8\u5185\u5D4C\u7684 TRPL \u6570\u636E\u65E0\u6CD5\u89E3\u6790\u3002");
    }
    const refit = await refitTrplGroups(groups, model, values["trpl-file"]);
    console.log(JSON.stringify({ kind: "trpl-refit", source: resolve(values["trpl-refit"]), ...refit }, null, 2));
    return;
  }
  const semOptions = values["sem-particles"] || values["sem-threshold"] !== void 0 || values["sem-min-area"] !== void 0 || values["sem-dark-particles"] || values["sem-include-edges"];
  const imagingOptions = semOptions || (values["pixel-size-nm"]?.length ?? 0) > 0 || values["height-unit"] !== void 0 || values["image-roi"] !== void 0 || values["tem-profile"] !== void 0 || values["tem-profile-width"] !== void 0;
  if (imagingOptions && (values.workbench || values.inspect || !isImagingTechnique(values.technique ?? ""))) {
    throw new Error("\u6210\u50CF\u6D4B\u91CF\u53C2\u6570\u4EC5\u7528\u4E8E\u5DF2\u786E\u8BA4 AFM\u3001TEM \u6216 SEM \u7684\u72EC\u7ACB\u9884\u89C8\u3002");
  }
  if (values.workbench) {
    throw new Error("\u5F53\u524D\u7248\u672C\u4E0D\u63D0\u4F9B\u672C\u5730\u5DE5\u4F5C\u53F0\u3002SpectraFlow Skill \u53EA\u63D0\u4F9B\u79BB\u7EBF\u9884\u89C8\u4E0E\u6570\u636E\u5206\u6790\uFF0C\u8BF7\u4F7F\u7528 <file> --technique <name>\u3002");
  }
  if (values.inspect) {
    if (positionals.length < 1) throw new Error("--inspect \u9700\u8981\u81F3\u5C11\u4E00\u4E2A\u8F93\u5165\u8DEF\u5F84\uFF08\u6587\u4EF6\u6216\u76EE\u5F55\uFF09\u3002");
    const expanded = await resolveInputPositionals(positionals, { allowDirectories: true, maxFiles: 2e3, skipPreviewArtifacts: true });
    if (!expanded.length) throw new Error("--inspect \u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u666E\u901A\u6587\u4EF6\u3002");
    const inspection2 = await inspectPaths(expanded);
    console.log(JSON.stringify(inspection2, null, 2));
    return;
  }
  const multiPositionalTechnique = values.technique === "ftir" || values.technique === "pl" || values.technique === "trpl" || values.technique === "xrd" || values.technique === "nmr" || values.technique === "tem" || values.technique === "sem" || values.technique === "raman" || values.technique === "uvvis";
  if (!multiPositionalTechnique && positionals.length !== 1) {
    if (positionals.length > 1 && values.technique === "tas") {
      throw new Error(`TAS \u79BB\u7EBF\u9884\u89C8\u4E00\u6B21\u53EA\u63A5\u53D7 1 \u4E2A\u6CE2\u957F\xD7\u65F6\u95F4\u77E9\u9635\u6587\u4EF6\uFF08CSV/TSV/TXT\uFF09\uFF1B\u5F53\u524D\u6536\u5230 ${positionals.length} \u4E2A\u6587\u4EF6\uFF0C\u8BF7\u5206\u522B\u5904\u7406\u3002`);
    }
    if (positionals.length > 1 && values.technique === "afm") {
      throw new Error(`AFM \u79BB\u7EBF\u9884\u89C8\u4E00\u6B21\u53EA\u63A5\u53D7 1 \u4E2A\u9AD8\u5EA6\u77E9\u9635\u6587\u4EF6\uFF08\u80CC\u666F\u6263\u9664\u9700\u5728 SpectraFlow \u4E3B\u7AD9\u5DE5\u4F5C\u53F0\u5B8C\u6210\uFF09\uFF1B\u5F53\u524D\u6536\u5230 ${positionals.length} \u4E2A\u6587\u4EF6\uFF0C\u8BF7\u5206\u522B\u5904\u7406\u3002`);
    }
    if (positionals.length > 1 && values.technique === "generic") {
      throw new Error(`\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u4E00\u6B21\u53EA\u63A5\u53D7 1 \u4E2A\u8F93\u5165\u6587\u4EF6\uFF1B\u5F53\u524D\u6536\u5230 ${positionals.length} \u4E2A\u6587\u4EF6\uFF0C\u8BF7\u5206\u522B\u5904\u7406\u3002`);
    }
    throw new Error(help);
  }
  if (!values.out && !positionals.length) throw new Error(help);
  const requestedTechnique = values.technique;
  if (requestedTechnique !== void 0 && requestedTechnique !== "generic" && !SINGLE_HTML_TECHNIQUES.includes(requestedTechnique)) {
    throw new Error(`--technique: ${PREVIEW_LIST}`);
  }
  if (!requestedTechnique) {
    throw new Error(`\u672A\u6307\u5B9A --technique\uFF1A\u5B9E\u9645\u5904\u7406\u5FC5\u987B\u663E\u5F0F\u6307\u5B9A ${PREVIEW_LIST}\u3002\u82E5\u7528\u6237\u5DF2\u8BF4\u660E\u6570\u636E\u7C7B\u578B\uFF0C\u76F4\u63A5\u6309\u7528\u6237\u6240\u8FF0\u52A0 --technique \u5904\u7406\uFF1B\u672A\u8BF4\u660E\u65F6\u5148\u7528 --inspect \u6838\u5BF9\u5E76\u8BF7\u7528\u6237\u786E\u8BA4\u7C7B\u578B\u3002`);
  }
  const directory = values.out ? resolve(values.out) : await defaultPreviewDirectory(positionals);
  const overwrite = values.overwrite === true;
  const sourceKey = previewSourceKey(positionals);
  let deliveryFileName = previewFileName(positionals, requestedTechnique);
  if (positionals.length > 1 && !overwrite) {
    const existingKey = await existingPreviewSource(resolve(directory, deliveryFileName));
    if (existingKey && existingKey !== sourceKey) {
      const stem = deliveryFileName.replace(/ preview\.html$/, "");
      for (let index = 2; index < 100; index += 1) {
        const candidate = `${stem} ${index} preview.html`;
        if (!await fileExists(resolve(directory, candidate))) {
          deliveryFileName = candidate;
          break;
        }
      }
    }
  }
  const writeOut = (targetDirectory, contents2) => writeNewOutput(
    targetDirectory,
    Object.fromEntries(Object.entries(contents2).map(([name, html2]) => [name, tagPreviewSources(html2, sourceKey)])),
    { overwrite }
  );
  if (isImagingTechnique(requestedTechnique)) {
    const module = requestedTechnique;
    const maxFiles = module === "afm" ? 1 : MODULE_CAPABILITIES[module].workbenchMaxFiles;
    if (!positionals.length || positionals.length > maxFiles) {
      throw new Error(module === "afm" ? "AFM \u79BB\u7EBF\u9884\u89C8\u4E00\u6B21\u53EA\u63A5\u53D7 1 \u4E2A\u9AD8\u5EA6\u77E9\u9635\u6587\u4EF6\uFF08\u80CC\u666F\u6263\u9664\u9700\u5728 SpectraFlow \u4E3B\u7AD9\u5DE5\u4F5C\u53F0\u5B8C\u6210\uFF09\u3002" : `\u6210\u50CF\u9884\u89C8\u652F\u6301 1\u2013${maxFiles} \u5F20\u6570\u636E\u3002`);
    }
    if (values.role?.length) throw new Error("\u79BB\u7EBF\u6210\u50CF\u9884\u89C8\u4E0D\u652F\u6301 --role\uFF08AFM \u80CC\u666F\u6263\u9664\u9700\u5728 SpectraFlow \u4E3B\u7AD9\u5DE5\u4F5C\u53F0\u5B8C\u6210\uFF09\u3002");
    if (values.from !== void 0 || values.to !== void 0) throw new Error("\u6210\u50CF\u9884\u89C8\u4F7F\u7528\u50CF\u7D20\u5750\u6807\u6307\u5B9A\u9009\u533A\u548C\u6D4B\u7EBF\u3002");
    if (semOptions && module !== "sem") throw new Error("\u9897\u7C92\u7EDF\u8BA1\u53C2\u6570\u4EC5\u9002\u7528\u4E8E SEM\u3002");
    if ((values["tem-profile"] !== void 0 || values["tem-profile-width"] !== void 0) && module !== "tem") throw new Error("\u6D4B\u7EBF\u53C2\u6570\u4EC5\u9002\u7528\u4E8E TEM\u3002");
    if (values["height-unit"] !== void 0 && (module !== "afm" || values["height-unit"] !== "nm")) {
      throw new Error("--height-unit nm \u4EC5\u7528\u4E8E\u786E\u8BA4 AFM \u6587\u672C\u77E9\u9635\u7684\u9AD8\u5EA6\u5355\u4F4D\u3002");
    }
    if (values["image-roi"] !== void 0 && (module === "tem" || module === "sem" && !semOptions)) {
      throw new Error("--image-roi \u9002\u7528\u4E8E AFM \u7C97\u7CD9\u5EA6\u6216\u542F\u7528\u4E86\u9897\u7C92\u7EDF\u8BA1\u7684 SEM\u3002");
    }
    const settings = { afmHeightNm: values["height-unit"] === "nm" };
    const parsePixelSize = (raw) => {
      const token = raw.trim();
      if (/^(?:native|metadata)$/i.test(token)) return void 0;
      const [x, y = x] = coordinateOption(token, token.includes(",") ? 2 : 1, "pixel-size-nm");
      if (!(x > 0 && y > 0)) throw new Error("\u50CF\u7D20\u5C3A\u5EA6\u5FC5\u987B\u5927\u4E8E 0\u3002");
      return [x, y];
    };
    const pixelValues = values["pixel-size-nm"] === void 0 ? void 0 : [...values["pixel-size-nm"]];
    let sharedPixelSizeNm;
    let perImagePixelSizeNm;
    if (pixelValues?.length) {
      if (pixelValues.length === 1) {
        sharedPixelSizeNm = parsePixelSize(pixelValues[0]);
        if (sharedPixelSizeNm) settings.pixelSizeNm = sharedPixelSizeNm;
      } else {
        if (pixelValues.length !== positionals.length) {
          throw new Error(`--pixel-size-nm \u51FA\u73B0 ${pixelValues.length} \u6B21\uFF0C\u987B\u4E0E\u8F93\u5165\u56FE\u7247\u6570 ${positionals.length} \u4E00\u81F4\uFF1B\u53EA\u63D0\u4F9B\u4E00\u6B21\u5219\u4F5C\u4E3A\u6574\u6279\u7EDF\u4E00\u6807\u5B9A\u3002`);
        }
        perImagePixelSizeNm = pixelValues.map(parsePixelSize);
      }
    }
    if (values["image-roi"] !== void 0) {
      const [x, y, width, height] = coordinateOption(values["image-roi"], 4, "image-roi");
      if (![x, y, width, height].every(Number.isSafeInteger)) throw new Error("\u9009\u533A\u5750\u6807\u4E0E\u5C3A\u5BF8\u987B\u4E3A\u6574\u6570\u50CF\u7D20\u3002");
      settings.roi = { x, y, width, height };
    }
    if (values["tem-profile"] !== void 0) {
      const [x1, y1, x2, y2] = coordinateOption(values["tem-profile"], 4, "tem-profile");
      settings.profile = [x1, y1, x2, y2];
    }
    if (values["tem-profile-width"] !== void 0) {
      if (!settings.profile) throw new Error("--tem-profile-width \u9700\u8981\u540C\u65F6\u63D0\u4F9B --tem-profile\u3002");
      const width = numberOption(values["tem-profile-width"], "tem-profile-width");
      if (!width || !Number.isSafeInteger(width) || width > 256) throw new Error("TEM \u5256\u9762\u5E73\u5747\u5BBD\u5EA6\u987B\u4E3A 1\u2013256 px \u7684\u6574\u6570\u3002");
      settings.profileWidth = width;
    }
    if (semOptions) {
      settings.particles = {
        threshold: numberOption(values["sem-threshold"], "sem-threshold"),
        minArea: numberOption(values["sem-min-area"], "sem-min-area") ?? 80,
        bright: !values["sem-dark-particles"],
        excludeBorder: !values["sem-include-edges"]
      };
    }
    const limit = module === "afm" ? 16 * 1024 * 1024 : EM_MAX_FILE_BYTES;
    const samples = [];
    const failures = [];
    let encodedBytes = 0;
    for (const [index, path2] of positionals.entries()) {
      const name = basename(path2);
      try {
        const input2 = await readAnyInput(path2, { maxBytes: limit, textBytes: limit });
        const imageSettings = perImagePixelSizeNm ? { ...settings, pixelSizeNm: perImagePixelSizeNm[index] } : settings;
        if (imageSettings.pixelSizeNm === void 0) delete imageSettings.pixelSizeNm;
        const sample = await prepareImagingSample(module, { name: input2.name, buffer: input2.arrayBuffer }, imageSettings);
        encodedBytes += Buffer.byteLength(JSON.stringify(sample));
        if (encodedBytes > 128 * 1024 * 1024) throw new Error("\u6210\u50CF\u9884\u89C8\u6570\u636E\u8D85\u8FC7 128 MB\uFF0C\u8BF7\u5206\u6279\u9884\u89C8\u3002");
        samples.push(sample);
      } catch (error) {
        failures.push({ module, name, status: "error", error: error instanceof Error ? error.message : String(error) });
      }
    }
    if (!samples.length) {
      throw new Error(failures.map((item) => `${item.name}\uFF1A${item.error}`).join("\uFF1B") || "\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u6210\u50CF\u6570\u636E\u3002");
    }
    const template = await readFile(new URL("../assets/imaging.html", import.meta.url), "utf8");
    await writeOut(directory, { [deliveryFileName]: contents_preview(template, { module, samples }) });
    const result2 = { kind: "imaging", technique: module, samples: samples.map(imagingSummary) };
    if (failures.length) result2.failures = failures;
    result2.files = [join(directory, deliveryFileName)];
    console.log(JSON.stringify(result2, null, 2));
    return;
  }
  const templatePath = fileURLToPath(new URL("../assets/viewer.html", import.meta.url));
  const html = await readFile(templatePath, "utf8");
  if (requestedTechnique === "ftir") {
    if (positionals.length < 1) throw new Error(`FTIR \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u6700\u591A ${MAX_FTIR_FILES} \u4E2A\uFF09\u3002`);
    if (positionals.length > MAX_FTIR_FILES) {
      throw new Error(`FTIR \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_FTIR_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    }
    const ftirRange = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
    if (ftirRange && (!Number.isFinite(ftirRange[0]) || !Number.isFinite(ftirRange[1]) || ftirRange[0] >= ftirRange[1])) {
      throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08cm\u207B\xB9\uFF09\u3002");
    }
    const ftirInputs = [];
    const ftirWarnings = [];
    for (const inputPath of positionals) {
      const loaded2 = await readAnyInput(inputPath);
      if (loaded2.bytes.byteLength > 32 * 1024 * 1024) throw new Error(`${loaded2.name}\uFF1A\u6587\u4EF6\u8D85\u8FC732MB\u3002`);
      const boundary = validateFTIRFile({ name: loaded2.name, bytes: loaded2.bytes });
      if (boundary.blocker) {
        throw new Error(`${loaded2.name}\uFF1A${boundary.reason}`);
      }
      if (!boundary.ok && boundary.needsConfirmation) {
        throw new Error(`${loaded2.name}\uFF1A${boundary.reason} \u8BF7\u6838\u5BF9\u5E76\u786E\u8BA4\u5217/\u5355\u4F4D\u540E\u91CD\u8BD5\uFF1B\u4E0D\u4F1A\u81EA\u52A8\u6539\u5224\u6216\u5207\u6362\u6A21\u5757\u3002`);
      }
      if (boundary.needsConfirmation) {
        ftirWarnings.push(`${loaded2.name}\uFF1A${boundary.reason}`);
      }
      const inspection2 = inspectInput(loaded2);
      const conflict2 = detectTechniqueConflict(inspection2, "ftir", "preview");
      if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
      ftirInputs.push({ name: loaded2.name, bytes: loaded2.bytes });
    }
    const { preview, summary } = prepareFtirPreviews(ftirInputs, { range: ftirRange });
    const warnings2 = [...ftirWarnings, ...summary.warnings];
    const previewWithNotes = { ...preview, notes: [...ftirWarnings, ...preview.notes] };
    const contents2 = {
      [deliveryFileName]: html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(previewWithNotes).replace(/</g, "\\u003c"))
    };
    const result2 = { ...summary, warnings: warnings2 };
    if (summary.spectra.length === 1) {
      const only = summary.spectra[0];
      result2.points = only.points;
      result2.xRange = only.range;
      result2.viewRange = summary.initialRange ?? summary.fullRange;
      result2.signalMode = only.signalMode;
      result2.displayMode = only.displayMode;
      result2.yLabel = only.processedLabel;
      result2.settings = only.settings;
      result2.peaks = only.peaks;
      result2.peakCount = only.peakCount;
    }
    await writeOut(directory, contents2);
    console.log(JSON.stringify({ ...result2, files: Object.keys(contents2).map((name) => resolve(directory, name)) }, null, 2));
    return;
  }
  if (requestedTechnique === "pl") {
    if (positionals.length < 1) throw new Error(`PL \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u6700\u591A ${MAX_PL_FILES} \u4E2A\uFF09\u3002`);
    if (positionals.length > MAX_PL_FILES) {
      throw new Error(`PL \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_PL_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    }
    const plRange = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
    if (plRange && (!Number.isFinite(plRange[0]) || !Number.isFinite(plRange[1]) || plRange[0] >= plRange[1])) {
      throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08nm\uFF09\u3002");
    }
    const plInputs = [];
    for (const inputPath of positionals) {
      const loaded2 = await readAnyInput(inputPath);
      if (loaded2.bytes.byteLength > MAX_PL_BYTES) throw new Error(`${loaded2.name}\uFF1A\u6587\u4EF6\u8D85\u8FC7 32MB\u3002`);
      const inspection2 = inspectInput(loaded2);
      const conflict2 = detectTechniqueConflict(inspection2, "pl", "preview");
      if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
      plInputs.push({ name: loaded2.name, bytes: loaded2.bytes });
    }
    const { preview, summary } = preparePLPreviews(plInputs, { range: plRange });
    const warnings2 = summary.warnings;
    const contents2 = {
      [deliveryFileName]: html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(preview).replace(/</g, "\\u003c"))
    };
    const result2 = { ...summary, warnings: warnings2 };
    if (summary.spectra.length === 1) {
      const only = summary.spectra[0];
      result2.points = only.points;
      result2.xRange = only.xRange;
      result2.viewRange = summary.initialRange ?? summary.fullRange;
      result2.spectrumKind = only.kind;
      result2.signalUnit = only.unit;
      result2.fixedNm = only.fixedNm;
      result2.wavelengthUnconfirmed = only.wavelengthUnconfirmed;
      result2.needsConfirmation = only.needsConfirmation;
      result2.peakCount = only.peakCount;
      result2.peakPositions = only.peakPositions;
      result2.peaks = only.peaks;
    }
    await writeOut(directory, contents2);
    console.log(JSON.stringify({ ...result2, files: Object.keys(contents2).map((name) => resolve(directory, name)) }, null, 2));
    return;
  }
  if (requestedTechnique === "trpl") {
    if (positionals.length < 1) throw new Error(`TRPL \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u6700\u591A ${MAX_TRPL_FILES} \u4E2A\uFF09\u3002`);
    if (positionals.length > MAX_TRPL_FILES) {
      throw new Error(`TRPL \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_TRPL_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    }
    if (values.from !== void 0 || values.to !== void 0) {
      throw new Error("TRPL \u9884\u89C8\u4E0D\u4F7F\u7528 --from/--to\uFF1B\u8BF7\u5728\u9884\u89C8\u4E2D\u7F29\u653E/\u67E5\u770B\u3002");
    }
    const intensityUnit = values["trpl-intensity-unit"];
    if (intensityUnit !== void 0 && intensityUnit !== "counts") {
      throw new Error("--trpl-intensity-unit \u4EC5\u652F\u6301 counts\uFF08\u4EC5\u5728\u5DF2\u786E\u8BA4\u6765\u6E90\u540E\u4F7F\u7528\uFF0C\u4E0D\u81EA\u52A8\u63A8\u65AD\uFF09\u3002");
    }
    const declaredCounts = intensityUnit === "counts";
    const entries = [];
    for (const [index, path2] of positionals.entries()) {
      const name = basename(path2);
      try {
        const loaded2 = await readAnyInput(path2, { maxBytes: MAX_TRPL_BYTES, textBytes: MAX_TRPL_BYTES });
        const entry = {
          name: loaded2.name,
          bytes: loaded2.bytes,
          index,
          declaredCounts,
          sha256: createHash2("sha256").update(loaded2.bytes).digest("hex")
        };
        const inspection2 = inspectInput(loaded2);
        const conflict2 = detectTechniqueConflict(inspection2, "trpl", "preview");
        entries.push(conflict2.conflict ? { ...entry, error: conflict2.message } : entry);
      } catch (error) {
        entries.push({ name, index, declaredCounts, error: error instanceof Error ? error.message : String(error) });
      }
    }
    const { groups, records } = await prepareTrplPreview(entries);
    if (!groups.length) {
      throw new Error(`\u6CA1\u6709\u53EF\u9884\u89C8\u7684 TRPL \u8870\u51CF\u66F2\u7EBF\uFF1A${records.map((record) => `${record.name}\uFF1A${record.reason ?? "\u65E0\u6CD5\u8BFB\u53D6"}`).join("\uFF1B")}`);
    }
    const template = await readFile(new URL("../assets/trpl.html", import.meta.url), "utf8");
    await writeOut(directory, { [deliveryFileName]: contents_preview(template, groups) });
    const warnings2 = records.flatMap((record) => record.status === "plotted" ? record.warnings ?? [] : [`${record.name}\uFF1A${record.reason ?? "\u65E0\u6CD5\u8BFB\u53D6"}`]);
    console.log(JSON.stringify({
      kind: "trpl",
      technique: "trpl",
      workspaceUrl: TRPL_WORKSPACE_URL,
      spectrumCount: groups.reduce((sum, group) => sum + group.inputs.length, 0),
      records,
      warnings: warnings2,
      files: [resolve(directory, deliveryFileName)]
    }, null, 2));
    return;
  }
  if (requestedTechnique === "xrd") {
    if (positionals.length < 1) throw new Error("XRD \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u3002");
    if (positionals.length > MAX_XRD_FILES) throw new Error(`XRD \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_XRD_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    const xrdRange = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
    if (xrdRange && (!Number.isFinite(xrdRange[0]) || !Number.isFinite(xrdRange[1]) || xrdRange[0] >= xrdRange[1])) {
      throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF082\u03B8\uFF0C\xB0\uFF09\u3002");
    }
    const xrdInputs = [];
    for (const inputPath of positionals) {
      const loaded2 = await readAnyInput(inputPath, { maxBytes: MAX_XRD_BYTES });
      if (loaded2.bytes.byteLength > MAX_XRD_BYTES) throw new Error(`${loaded2.name}\uFF1A\u6587\u4EF6\u8D85\u8FC7 20 MB\uFF0C\u8BF7\u88C1\u51CF\u540E\u5BFC\u5165\u3002`);
      const inspection2 = inspectInput(loaded2);
      const conflict2 = detectTechniqueConflict(inspection2, "xrd", "preview");
      if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
      xrdInputs.push({ name: loaded2.name, bytes: loaded2.bytes });
    }
    const { preview, summary } = await prepareXrdPreviews(xrdInputs, { range: xrdRange });
    const warnings2 = [...summary.warnings, ...preview.notes];
    const result2 = { ...summary, warnings: warnings2 };
    await writeOut(directory, { [deliveryFileName]: contents_preview(html, preview) });
    console.log(JSON.stringify({ ...result2, warnings: warnings2, files: [resolve(directory, deliveryFileName)] }, null, 2));
    return;
  }
  if (requestedTechnique === "nmr") {
    const expanded = await resolveInputPositionals(positionals, { allowDirectories: true, maxFiles: MAX_NMR_FILES });
    if (expanded.length < 1) throw new Error("NMR \u9884\u89C8\u81F3\u5C11\u9700\u8981 1 \u4E2A\u8F93\u5165\u6587\u4EF6\u6216\u4E00\u4E2A Bruker \u5B9E\u9A8C\u76EE\u5F55\u3002");
    if (expanded.length > MAX_NMR_FILES) throw new Error(`NMR \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_NMR_FILES} \u4E2A\u6587\u4EF6\uFF08\u5F53\u524D ${expanded.length} \u4E2A\uFF09\u3002`);
    const absolute = expanded.map((path2) => resolve(path2));
    const base = commonAncestorDirectory(absolute);
    const nmrInputs = [];
    for (const path2 of absolute) {
      const loaded2 = await readAnyInput(path2, { maxBytes: MAX_NMR_BYTES, textBytes: MAX_NMR_BYTES });
      const relPath = absolute.length === 1 ? basename(path2) : relative(base, path2).split(sep).join("/");
      nmrInputs.push({ path: relPath, name: loaded2.name, bytes: loaded2.bytes });
    }
    let manifest = null;
    if (values["nmr-manifest"]) {
      const loaded2 = await readAnyInput(values["nmr-manifest"], { maxBytes: MAX_NMR_BYTES, textBytes: MAX_NMR_BYTES });
      manifest = { name: loaded2.name, bytes: loaded2.bytes };
    }
    let nmrRange = null;
    if (values.from !== void 0 || values.to !== void 0) {
      const low = Number(values.from), high = Number(values.to);
      if (!Number.isFinite(low) || !Number.isFinite(high) || low >= high) throw new Error("\u663E\u793A\u8303\u56F4\u9700\u4E3A\u4E24\u4E2A\u6709\u6548\u6570\u503C\uFF0C\u4E14\u4E0B\u9650\u5C0F\u4E8E\u4E0A\u9650\uFF08ppm\uFF09\u3002");
      nmrRange = [low, high];
    }
    const { preview, summary, warnings: importWarnings } = await prepareNmrPreviews(nmrInputs, { manifest, range: nmrRange });
    const warnings2 = [.../* @__PURE__ */ new Set([...summary.warnings, ...importWarnings, ...preview.notes])];
    const result2 = { ...summary, warnings: warnings2 };
    await writeOut(directory, { [deliveryFileName]: contents_preview(html, serializeNmrPreview(preview)) });
    console.log(JSON.stringify({ ...result2, warnings: warnings2, files: [resolve(directory, deliveryFileName)] }, null, 2));
    return;
  }
  if (requestedTechnique === "generic") {
    if (positionals.length !== 1) throw new Error("\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u4E00\u6B21\u53EA\u63A5\u53D7 1 \u4E2A\u6587\u672C\u6570\u636E\u6587\u4EF6\u3002");
    if (values.from !== void 0 || values.to !== void 0) throw new Error("\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u4E0D\u4F7F\u7528 --from/--to\uFF1B\u8BF7\u5728\u9884\u89C8\u4E2D\u6846\u9009\u6216\u7F29\u653E\u3002");
    const input2 = positionals[0];
    const loaded2 = await readAnyInput(input2);
    if (loaded2.bytes.includes(0) || hasBinaryHeaderSignature(loaded2.bytes)) {
      throw new Error("\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u53EA\u8BFB\u53D6\u6587\u672C\u6570\u503C\u8C31\uFF08CSV/TSV/TXT \u4E24\u5217 x\u2013y\uFF09\uFF1B\u5F53\u524D\u6587\u4EF6\u662F\u4E8C\u8FDB\u5236\u6216\u7ED3\u6784\u4E0D\u652F\u6301\uFF0C\u65E0\u6CD5\u751F\u6210\u9884\u89C8\u3002");
    }
    let text2;
    try {
      text2 = new TextDecoder("utf-8", { fatal: true }).decode(loaded2.bytes);
    } catch {
      throw new Error("\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\u53EA\u8BFB\u53D6 UTF-8 \u6587\u672C\u6570\u503C\u8C31\uFF1B\u5F53\u524D\u6587\u4EF6\u4E0D\u662F\u53EF\u8BFB\u53D6\u7684\u6587\u672C\u3002");
    }
    const { preview, summary } = prepareGeneric1D(loaded2.name, text2);
    const genericWarnings = [];
    const genericContents = { [deliveryFileName]: contents_preview(html, preview) };
    const genericResult = {
      kind: "generic",
      technique: "generic",
      points: summary.points,
      xLabel: summary.xLabel,
      yLabel: summary.yLabel,
      xRange: summary.xRange,
      yRange: summary.yRange,
      peakCount: summary.peakCount,
      peaks: summary.peaks,
      troughCount: summary.troughCount,
      troughs: summary.troughs,
      warnings: genericWarnings,
      note: "\u901A\u7528\u4E00\u7EF4\u8C31\u9884\u89C8\uFF1A\u6570\u636E\u4E0D\u5C5E\u4E8E\u5DF2\u652F\u6301\u7684 11 \u4E2A\u6A21\u5757\uFF0C\u4EC5\u7531\u539F\u59CB\u6570\u503C\u76F4\u63A5\u7ED8\u56FE\u5E76\u6807\u51FA\u5C40\u90E8\u6781\u5927\uFF08peaks\uFF09\u4E0E\u5C40\u90E8\u6781\u5C0F\uFF08troughs\uFF0C\u8D1F\u5411\u91CF\u503C\uFF09\uFF1B\u672A\u5957\u7528\u4EFB\u4F55\u6A21\u5757\u7684\u9ED8\u8BA4\u5904\u7406\u3001\u5CF0\u6807\u89C4\u5219\u6216\u7ED3\u8BBA\u3002"
    };
    await writeOut(directory, genericContents);
    console.log(JSON.stringify({ ...genericResult, files: Object.keys(genericContents).map((name) => resolve(directory, name)) }, null, 2));
    return;
  }
  if (requestedTechnique === "raman" && positionals.length > 1) {
    if (positionals.length > MAX_RAMAN_FILES) {
      throw new Error(`Raman \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${MAX_RAMAN_FILES} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    }
    const axisUnit = getUnit(values["axis-unit"], ["raman-shift", "wavelength-nm", "wavenumber-cm-1"], "axis-unit");
    const laserNm = numberOption(values["laser-nm"], "laser-nm");
    if (laserNm !== void 0 && !(laserNm > 0)) throw new Error("--laser-nm \u9700\u4E3A\u6B63\u6570\uFF08nm\uFF09\u3002");
    if (values["spectrum-index"] !== void 0) throw new Error("\u591A\u6587\u4EF6\u62C9\u66FC\u9884\u89C8\u4F1A\u5BFC\u5165\u6BCF\u4E2A\u6587\u4EF6\u7684\u5168\u90E8\u5149\u8C31\uFF0C\u4E0D\u63A5\u53D7 --spectrum-index\u3002");
    const ramanRange = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
    const probes = [];
    for (const inputPath of positionals) probes.push(await probeRamanInput(inputPath));
    const mappingInputs = probes.filter((probe) => probe.mapping || probe.wip || probe.l6m).length;
    if (mappingInputs > 0) {
      if (mappingInputs !== positionals.length) {
        throw new Error("\u9762\u626B\u6587\u4EF6\u4E0D\u80FD\u4E0E\u5355\u70B9\u8C31\u5408\u5E76\u5230\u540C\u4E00\u4E2A\u591A\u8C31\u9884\u89C8\uFF0C\u8BF7\u5206\u522B\u5904\u7406\u3002");
      }
      if (probes.some((probe) => probe.wip)) {
        throw new Error("WITec WIP \u5DE5\u7A0B\uFF08\u53EF\u80FD\u542B\u591A\u4E2A scan\uFF09\u8BF7\u5355\u72EC\u5904\u7406\uFF1BL6M / LabSpec mapping TXT \u53EF\u4E00\u6B21\u4F20\u5165\u591A\u4E2A\u6587\u4EF6\uFF0C\u5404\u81EA\u751F\u6210\u9884\u89C8\u3002");
      }
      const previewEntries = [];
      const multiWarnings = [];
      const writtenFiles2 = [];
      const byDirectory = /* @__PURE__ */ new Map();
      for (const inputPath of positionals) {
        const loaded2 = await readAnyInput(inputPath, { maxBytes: RAMAN_MAPPING_READ_LIMIT, textBytes: RAMAN_MAPPING_READ_LIMIT });
        const inspection2 = inspectInput(loaded2);
        const conflict2 = detectTechniqueConflict(inspection2, "raman", "preview");
        if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
        let prepared;
        if (isLabSpecMappingBinary(loaded2.bytes)) {
          prepared = await prepareRamanMappingBinaryFile(slicedInputFile(loaded2), { range: ramanRange });
        } else if (isLabSpecMappingText(loaded2.bytes)) {
          prepared = prepareRamanMappingFile({ name: loaded2.name, size: loaded2.bytes.byteLength, bytes: loaded2.bytes }, { range: ramanRange });
        } else {
          throw new Error(`${loaded2.name}\uFF1A\u672A\u80FD\u6309\u62C9\u66FC\u9762\u626B\u6587\u4EF6\u89E3\u6790\uFF1B\u8BF7\u786E\u8BA4\u6587\u4EF6\u5185\u5BB9\u540E\u91CD\u8BD5\u3002`);
        }
        const targetDirectory = values.out ? resolve(values.out) : await defaultPreviewDirectory([inputPath]);
        const fileName = previewFileName([inputPath], "raman");
        const bucket = byDirectory.get(targetDirectory) ?? {};
        if (bucket[fileName]) throw new Error(`${loaded2.name}\uFF1A\u591A\u4E2A\u9762\u626B\u8F93\u5165\u4F1A\u751F\u6210\u540C\u540D\u9884\u89C8 ${fileName}\uFF0C\u8BF7\u5206\u522B\u653E\u5230\u4E0D\u540C\u6587\u4EF6\u5939\u6216\u7528 --out \u6307\u5B9A\u4F4D\u7F6E\u3002`);
        bucket[fileName] = contents_preview(html, prepared.preview);
        byDirectory.set(targetDirectory, bucket);
        previewEntries.push({ sourceFile: loaded2.name, previewFile: fileName, ...prepared.summary });
        multiWarnings.push(...prepared.summary.warnings);
        writtenFiles2.push(resolve(targetDirectory, fileName));
      }
      for (const [targetDirectory, bucket] of byDirectory) await writeOut(targetDirectory, bucket);
      const multiResult = {
        kind: "raman-mapping-multi",
        technique: "raman",
        workspaceUrl: RAMAN_WORKSPACE_URL,
        count: previewEntries.length,
        previews: previewEntries,
        warnings: multiWarnings
      };
      console.log(JSON.stringify({ ...multiResult, files: writtenFiles2 }, null, 2));
      return;
    }
    const samples = [];
    const batchWarnings = [];
    for (const inputPath of positionals) {
      const loaded2 = await readAnyInput(inputPath);
      const inspection2 = inspectInput(loaded2);
      const conflict2 = detectTechniqueConflict(inspection2, "raman", "preview");
      if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
      if (isLabSpecMappingText(loaded2.bytes)) throw new Error(`${loaded2.name}\uFF1A\u9762\u626B\u6587\u4EF6\u4E0D\u80FD\u4E0E\u5355\u70B9\u8C31\u5408\u5E76\u5230\u540C\u4E00\u4E2A\u591A\u8C31\u9884\u89C8\uFF0C\u8BF7\u5355\u72EC\u5904\u7406\u3002`);
      const result2 = await prepareRamanFileAll(loaded2.file, { axisUnit, laserNm, range: ramanRange });
      samples.push(...result2.previews);
      batchWarnings.push(...result2.warnings);
    }
    if (!samples.length) throw new Error("\u6CA1\u6709\u53EF\u9884\u89C8\u7684\u62C9\u66FC\u5149\u8C31\u3002");
    const rawAxisMode = samples.every((sample) => sample.rawAxis === true);
    const mixedAxisMode = samples.some((sample) => sample.rawAxis === true) && !rawAxisMode;
    if (mixedAxisMode) {
      for (const sample of samples) if (!sample.notes.includes(RAMAN_MIXED_AXIS_NOTE)) sample.notes.push(RAMAN_MIXED_AXIS_NOTE);
      if (!batchWarnings.includes(RAMAN_MIXED_AXIS_NOTE)) batchWarnings.push(RAMAN_MIXED_AXIS_NOTE);
    }
    const payload = { kind: "raman-batch", samples };
    const batchContents = {};
    batchContents[deliveryFileName] = contents_preview(html, payload);
    const first = samples[0];
    const batchResult = {
      kind: "raman-batch",
      technique: "raman",
      workspaceUrl: RAMAN_WORKSPACE_URL,
      warnings: [...new Set(batchWarnings)],
      sampleCount: samples.length,
      points: samples.map((sample) => sample.x.length),
      xAxisLabel: first.xLabel,
      signalLabel: first.yLabel,
      xAxisUnit: rawAxisMode ? null : "cm-1",
      viewRange: first.initialRange,
      repairedSamples: samples.reduce((sum, sample) => sum + sample.repaired, 0),
      baselineCorrected: !rawAxisMode,
      ...rawAxisMode ? { rawAxis: true } : {},
      ...mixedAxisMode ? { mixedAxis: true } : {},
      peaks: rawAxisMode ? [] : samples.map((sample) => {
        const peakPositions = ramanPreviewPeakPositions(sample);
        return { name: sample.name, sourceFile: sample.sourceFile, peakCount: peakPositions.length, peakPositions };
      }),
      format: first.format ?? null
    };
    await writeOut(directory, batchContents);
    console.log(JSON.stringify({ ...batchResult, files: Object.keys(batchContents).map((name) => resolve(directory, name)) }, null, 2));
    return;
  }
  if (requestedTechnique === "uvvis" && positionals.length > 1) {
    if (positionals.length > UVVIS_LIMITS.samples) {
      throw new Error(`UV-Vis \u9884\u89C8\u4E00\u6B21\u6700\u591A\u63A5\u53D7 ${UVVIS_LIMITS.samples} \u4E2A\u8F93\u5165\u6587\u4EF6\uFF08\u5408\u5E76\u4E3A\u591A\u6837\u54C1\u5BF9\u6BD4\u9884\u89C8\uFF1B\u5F53\u524D ${positionals.length} \u4E2A\uFF09\u3002`);
    }
    const units = {
      wavelengthUnit: getUnit(values["wavelength-unit"], UVVIS_WAVELENGTH_UNITS, "wavelength-unit"),
      signalUnit: getUnit(values["signal-unit"], UVVIS_SIGNAL_UNITS, "signal-unit")
    };
    const uvvisRange = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
    validateUVVisRange(uvvisRange);
    const inputs = [];
    for (const inputPath of positionals) {
      const loaded2 = await readAnyInput(inputPath);
      const inspection2 = inspectInput(loaded2);
      const conflict2 = detectTechniqueConflict(inspection2, "uvvis", "preview");
      if (conflict2.conflict) throw new Error(`${loaded2.name}\uFF1A${conflict2.message}`);
      inputs.push({ name: loaded2.name, bytes: loaded2.bytes });
    }
    const { preview: data, summary } = prepareUvvisMultiPreview(inputs, {
      wavelengthUnit: units.wavelengthUnit,
      signalUnit: units.signalUnit,
      range: uvvisRange
    });
    const contents2 = { [deliveryFileName]: html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(data).replace(/</g, "<")) };
    const warnings2 = [...summary.warnings ?? []];
    const sample = data.state.samples[0];
    const activeSummary = summary.spectra.find((item) => item.id === sample.id);
    const multiResult = {
      ...summary,
      warnings: warnings2,
      points: sample.raw.points.length,
      wavelengthUnit: "nm",
      signalUnit: sample.display.unit,
      viewRange: sample.display.range,
      peakCount: activeSummary?.peakCount ?? 0,
      peakPositions: activeSummary?.peakPositions ?? []
    };
    await writeOut(directory, contents2);
    console.log(JSON.stringify({ ...multiResult, files: [resolve(directory, deliveryFileName)] }, null, 2));
    return;
  }
  const [input] = positionals;
  const ramanProbe = requestedTechnique === "raman" ? await probeRamanInput(input) : { mapping: false, wip: false, l6m: false, size: 0 };
  const loaded = await readAnyInput(input, ramanProbe.mapping || ramanProbe.wip || ramanProbe.l6m ? { maxBytes: RAMAN_MAPPING_READ_LIMIT, textBytes: RAMAN_MAPPING_READ_LIMIT } : void 0);
  const inspection = inspectInput(loaded);
  const conflict = detectTechniqueConflict(inspection, requestedTechnique, "preview");
  if (conflict.conflict) throw new Error(conflict.message);
  const technique = requestedTechnique;
  const contents = {};
  const warnings = [];
  let result;
  let splitOutput = null;
  const range = values.from === void 0 && values.to === void 0 ? null : [Number(values.from), Number(values.to)];
  if (technique === "uvvis") {
    const units = {
      wavelengthUnit: getUnit(values["wavelength-unit"], UVVIS_WAVELENGTH_UNITS, "wavelength-unit"),
      signalUnit: getUnit(values["signal-unit"], UVVIS_SIGNAL_UNITS, "signal-unit")
    };
    const uvvisRange = range;
    validateUVVisRange(uvvisRange);
    const { preview: data, summary } = prepareUvvisPreview({ name: loaded.name, bytes: loaded.bytes }, {
      wavelengthUnit: units.wavelengthUnit,
      signalUnit: units.signalUnit,
      range: uvvisRange
    });
    contents[deliveryFileName] = html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(data).replace(/</g, "\\u003c"));
    result = { kind: data.kind, technique: "uvvis", workspaceUrl, warnings };
    if (data.kind === "uvvis") {
      const sample = data.state.samples.find((item) => item.id === data.state.activeId) ?? data.state.samples[0];
      const comparing = data.state.samples.length > 1;
      const scope = initialExportScope(data.state, { comparing });
      const summaryWarnings = summary?.warnings ?? [];
      warnings.push(...summaryWarnings);
      const activeSummary = summary?.spectra.find((item) => item.id === sample.id);
      result = {
        ...summary ?? {},
        warnings,
        points: sample.raw.points.length,
        wavelengthUnit: "nm",
        signalUnit: sample.display.unit,
        viewRange: sample.display.range,
        peakCount: activeSummary?.peakCount ?? 0,
        peakPositions: activeSummary?.peakPositions ?? []
      };
    } else {
      result.points = data.x.length;
      warnings.push("\u5355\u4F4D\u5F85\u786E\u8BA4\uFF0C\u6309\u539F\u5750\u6807\u9884\u89C8\u3002");
      if (uvvisRange) warnings.push("\u539F\u5750\u6807\u9884\u89C8\u6682\u672A\u5E94\u7528\u4EE5 nm \u6307\u5B9A\u7684\u663E\u793A\u8303\u56F4\u3002");
    }
  } else if (technique === "tas") {
    if (range) throw new Error("TAS \u9884\u89C8\u4E0D\u4F7F\u7528 --from/--to\uFF1B\u8BF7\u5728\u9884\u89C8\u9875\u7528\u6E38\u6807\u67E5\u770B\u4EFB\u610F\u6CE2\u957F\u4E0E\u65F6\u95F4\u3002");
    let tasText;
    const ufsFormat = inspection.format?.startsWith("Surface Xplorer") === true;
    if (ufsFormat) {
      if (!inspection.importable) {
        throw new Error(`TAS UFS \u89E3\u6790\u5931\u8D25\uFF1A${inspection.ufs?.error ?? inspection.note ?? "UFS \u7ED3\u6784\u6821\u9A8C\u6216\u6E05\u6D17\u9884\u68C0\u672A\u901A\u8FC7\u3002"}`);
      }
      const decoded = decodeUfsMatrix(loaded.bytes);
      if (!decoded.ok) throw new Error(`TAS UFS \u89E3\u6790\u5931\u8D25\uFF1A${decoded.error}`);
      const data = decoded.data;
      const cell = (value) => value === null ? "NaN" : String(Number(value.toPrecision(15)));
      const lines = [`0,${data.timeAxisPs.map(cell).join(",")}`];
      for (let row = 0; row < data.wavelengthAxis.length; row += 1) {
        lines.push(`${cell(data.wavelengthAxis[row])},${data.matrix[row].map(cell).join(",")}`);
      }
      tasText = lines.join("\n") + "\n";
      warnings.push(`\u5DF2\u6309 Surface Xplorer Version2 UFS \u539F\u751F\u7ED3\u6784\u76F4\u63A5\u89E3\u7801\uFF08\u539F\u59CB\u65F6\u95F4\u5355\u4F4D ${data.originalTimeUnit} \u2192 ps\uFF0C${data.wavelengthAxis.length} \u6CE2\u957F \xD7 ${data.timeAxisPs.length} \u65F6\u95F4\u70B9\uFF0C\u4FE1\u53F7 ${data.signalLabel}${data.signalUnit ? `/${data.signalUnit}` : ""}\uFF09\u3002`);
      if (data.notes.trim()) warnings.push(`UFS \u5907\u6CE8\uFF1A${data.notes.trim().slice(0, 200)}`);
    } else {
      tasText = decodeTextInput(loaded);
    }
    const { preview, summary, analysis } = prepareTasText(tasText, loaded.name);
    contents[deliveryFileName] = html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(preview).replace(/</g, "\\u003c"));
    warnings.push(...summary.warnings);
    const focus = tasSignalFocus(analysis, preview.wavelengthAxis, preview.timeAxis);
    result = {
      kind: "tas",
      technique: "tas",
      workspaceUrl: TAS_WORKSPACE_URL,
      warnings,
      wavelengthPoints: summary.wavelengthPoints,
      timePoints: summary.timePoints,
      wavelengthRange: summary.wavelengthRange,
      timeRange: summary.timeRange,
      signalRange: summary.signalRange,
      initialWavelength: summary.initialWavelength,
      initialTime: summary.initialTime,
      signalFocus: focus ? {
        bandRangeNm: focus.band.rangeNm,
        displayRangeNm: focus.displayRangeNm,
        peakWavelengthNm: focus.band.peakWavelengthNm,
        peakTimePs: focus.band.peakTimePs,
        peakSignedMiliOD: focus.band.peakSignedMiliOD,
        signalType: focus.band.signalType,
        reliable: focus.band.kinetics?.reliable === true,
        cursorWavelengthNm: focus.sampleWavelengthNm,
        cursorTimePs: focus.sampleTimePs
      } : null,
      analysis
    };
  } else {
    const axisUnit = getUnit(values["axis-unit"], ["raman-shift", "wavelength-nm", "wavenumber-cm-1"], "axis-unit");
    const laserNm = numberOption(values["laser-nm"], "laser-nm");
    if (laserNm !== void 0 && !(laserNm > 0)) throw new Error("--laser-nm \u9700\u4E3A\u6B63\u6570\uFF08nm\uFF09\u3002");
    const spectrumIndex = numberOption(values["spectrum-index"], "spectrum-index");
    const ramanRange = range;
    const wipMapping = ramanProbe.wip ? await prepareWitecMappingPreviews(slicedInputFile(loaded), { range: ramanRange }) : null;
    if (wipMapping) {
      if (spectrumIndex !== void 0 && spectrumIndex !== 0) throw new Error("\u9762\u626B\u6587\u4EF6\u4E0D\u652F\u6301 --spectrum-index\uFF1B\u8BF7\u5728\u9884\u89C8\u9875\u79FB\u52A8\u5149\u6807\u6216\u70B9\u51FB\u50CF\u7D20\u67E5\u770B\u5355\u70B9\u8C31\u3002");
      warnings.push(...wipMapping.warnings);
      if (wipMapping.previews.length === 1) {
        contents[deliveryFileName] = contents_preview(html, wipMapping.previews[0]);
        result = { ...wipMapping.summaries[0], warnings };
      } else {
        const payload = {
          kind: "raman-mapping-batch",
          technique: "raman",
          name: loaded.name,
          sourceFile: loaded.name,
          maps: wipMapping.previews
        };
        const previewBaseBytes = Buffer.byteLength(html) - Buffer.byteLength("__SPECTRAFLOW_DATA__");
        const estimatedFullBytes = estimateFullRamanMappingBytes(wipMapping.previews, previewBaseBytes);
        if (estimatedFullBytes <= RAMAN_MAPPING_SPLIT_THRESHOLD_BYTES) {
          contents[deliveryFileName] = contents_preview(html, payload);
          const summary = {
            kind: "raman-mapping-batch",
            technique: "raman",
            workspaceUrl: RAMAN_WORKSPACE_URL,
            format: "WITec WIP",
            sourceFile: loaded.name,
            scanCount: wipMapping.summaries.length,
            scans: wipMapping.summaries,
            warnings
          };
          result = summary;
        } else {
          const layout = splitScanPreviewLayout(deliveryFileName, wipMapping.previews.length);
          const splitContents = {};
          wipMapping.previews.forEach((preview, index) => {
            splitContents[layout.names[index]] = contents_preview(html, preview);
          });
          splitOutput = { directory: join(directory, layout.folder), contents: splitContents };
          const limitMb = Math.round(RAMAN_MAPPING_SPLIT_THRESHOLD_BYTES / 1024 / 1024);
          const split = {
            kind: "raman-mapping-split",
            technique: "raman",
            workspaceUrl: RAMAN_WORKSPACE_URL,
            format: "WITec WIP",
            sourceFile: loaded.name,
            scanCount: wipMapping.summaries.length,
            split: true,
            splitReason: `\u591A scan \u5408\u5E76\u9884\u89C8\u7EA6 ${Math.round(estimatedFullBytes / 1024 / 1024)} MB\uFF08\u8D85\u8FC7 ${limitMb} MB \u62C6\u5206\u9608\u503C\uFF09\uFF0C\u5DF2\u6309\u9762\u626B\u62C6\u6210 ${wipMapping.previews.length} \u4E2A preview`,
            previewsDirectory: layout.folder,
            scans: wipMapping.summaries.map((summary, index) => ({ ...summary, previewFile: layout.names[index] })),
            warnings
          };
          result = split;
        }
      }
    } else if (ramanProbe.l6m || isLabSpecMappingBinary(loaded.bytes)) {
      if (spectrumIndex !== void 0 && spectrumIndex !== 0) throw new Error("\u9762\u626B\u6587\u4EF6\u4E0D\u652F\u6301 --spectrum-index\uFF1B\u8BF7\u5728\u9884\u89C8\u9875\u79FB\u52A8\u5149\u6807\u6216\u70B9\u51FB\u50CF\u7D20\u67E5\u770B\u5355\u70B9\u8C31\u3002");
      const mapping = await prepareRamanMappingBinaryFile(slicedInputFile(loaded), { range: ramanRange });
      contents[deliveryFileName] = html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(mapping.preview).replace(/</g, "<"));
      warnings.push(...mapping.summary.warnings);
      result = { ...mapping.summary, warnings };
    } else if (isLabSpecMappingText(loaded.bytes)) {
      if (spectrumIndex !== void 0 && spectrumIndex !== 0) throw new Error("\u9762\u626B\u6587\u4EF6\u4E0D\u652F\u6301 --spectrum-index\uFF1B\u8BF7\u5728\u9884\u89C8\u9875\u79FB\u52A8\u5149\u6807\u6216\u70B9\u51FB\u50CF\u7D20\u67E5\u770B\u5355\u70B9\u8C31\u3002");
      const mapping = prepareRamanMappingFile({ name: loaded.name, size: loaded.bytes.byteLength, bytes: loaded.bytes }, { range: ramanRange });
      contents[deliveryFileName] = html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(mapping.preview).replace(/</g, "\\u003c"));
      warnings.push(...mapping.summary.warnings);
      result = { ...mapping.summary, warnings };
    } else {
      const { preview, summary } = await prepareRamanFile(loaded.file, { axisUnit, laserNm, spectrumIndex, range: ramanRange });
      contents[deliveryFileName] = html.replace("__SPECTRAFLOW_DATA__", () => JSON.stringify(preview).replace(/</g, "\\u003c"));
      warnings.push(...summary.warnings);
      if (preview.kind === "raw") {
        result = {
          kind: "raw",
          technique: "raman",
          workspaceUrl: RAMAN_WORKSPACE_URL,
          warnings,
          points: summary.points,
          xAxisLabel: summary.xLabel,
          signalLabel: summary.signalLabel,
          format: summary.format ?? null
        };
      } else {
        result = {
          kind: "raman",
          technique: "raman",
          workspaceUrl: RAMAN_WORKSPACE_URL,
          warnings,
          points: preview.x.length,
          xAxisLabel: preview.xLabel,
          signalLabel: preview.yLabel,
          xAxisUnit: "cm-1",
          viewRange: preview.initialRange,
          repairedSamples: preview.repaired,
          baselineCorrected: true,
          peakCount: summary.peakCount ?? 0,
          peakPositions: summary.peakPositions ?? [],
          format: preview.format ?? null
        };
      }
    }
  }
  let outputDirectory = directory;
  let outputContents = contents;
  if (splitOutput) {
    outputDirectory = splitOutput.directory;
    outputContents = splitOutput.contents;
  } else if (requestedTechnique === "raman" && typeof result.kind === "string" && deliveryFileName.endsWith("-raman preview.html")) {
    const kind = result.kind;
    const suffix = kind === "raman" || kind === "raw" ? "spectrum" : kind.startsWith("raman-mapping") ? "mapping" : null;
    if (suffix) {
      const target = resolve(directory, deliveryFileName);
      let targetExists = true;
      try {
        await stat(target);
      } catch (error) {
        if (error?.code === "ENOENT") targetExists = false;
        else throw error;
      }
      if (targetExists) {
        const existingKind = await existingPreviewKind(target);
        if (existingKind && existingKind !== kind) {
          const alternative = deliveryFileName.replace(/-raman preview\.html$/, `-raman-${suffix} preview.html`);
          outputContents = { [alternative]: contents[deliveryFileName] };
          result = { ...result, previewFile: alternative };
        }
      }
    }
  }
  await writeOut(outputDirectory, outputContents);
  const writtenFiles = Object.keys(outputContents).map((name) => resolve(outputDirectory, name));
  console.log(JSON.stringify({ ...result, files: writtenFiles }, null, 2));
}
run().catch((error) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
