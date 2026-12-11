// Lightweight pure-JS QR Code matrix generator (Model 2, ECC Low/Medium, Byte mode)
(function (global) {
  function QR8bitByte(data) {
    this.mode = 4;
    this.data = data;
    this.parsedData = [];
    for (let i = 0; i < data.length; i++) {
      const code = data.charCodeAt(i);
      if (code > 0x7f) {
        const enc = unescape(encodeURIComponent(data[i]));
        for (let j = 0; j < enc.length; j++) this.parsedData.push(enc.charCodeAt(j));
      } else {
        this.parsedData.push(code);
      }
    }
  }
  QR8bitByte.prototype.getLength = function () { return this.parsedData.length; };
  QR8bitByte.prototype.write = function (buffer) {
    for (let i = 0; i < this.parsedData.length; i++) buffer.put(this.parsedData[i], 8);
  };

  function BitBuffer() { this.buffer = []; this.length = 0; }
  BitBuffer.prototype.get = function (index) {
    const bufIndex = Math.floor(index / 8);
    return ((this.buffer[bufIndex] >>> (7 - (index % 8))) & 1) === 1;
  };
  BitBuffer.prototype.put = function (num, length) {
    for (let i = 0; i < length; i++) this.putBit(((num >>> (length - i - 1)) & 1) === 1);
  };
  BitBuffer.prototype.putBit = function (bit) {
    const bufIndex = Math.floor(this.length / 8);
    if (this.buffer.length <= bufIndex) this.buffer.push(0);
    if (bit) this.buffer[bufIndex] |= 0x80 >>> (this.length % 8);
    this.length++;
  };

  const EXP_TABLE = new Array(256);
  const LOG_TABLE = new Array(256);
  for (let i = 0; i < 8; i++) EXP_TABLE[i] = 1 << i;
  for (let i = 8; i < 256; i++) {
    EXP_TABLE[i] = EXP_TABLE[i - 4] ^ EXP_TABLE[i - 5] ^ EXP_TABLE[i - 6] ^ EXP_TABLE[i - 8];
  }
  for (let i = 0; i < 255; i++) LOG_TABLE[EXP_TABLE[i]] = i;

  function glog(n) {
    if (n < 1) throw new Error("glog(" + n + ")");
    return LOG_TABLE[n];
  }
  function gexp(n) {
    while (n < 0) n += 255;
    while (n >= 256) n -= 255;
    return EXP_TABLE[n];
  }

  function Polynomial(num, shift) {
    let offset = 0;
    while (offset < num.length && num[offset] === 0) offset++;
    this.num = new Array(num.length - offset + shift);
    for (let i = 0; i < num.length - offset; i++) this.num[i] = num[i + offset];
  }
  Polynomial.prototype.get = function (index) { return this.num[index]; };
  Polynomial.prototype.getLength = function () { return this.num.length; };
  Polynomial.prototype.multiply = function (e) {
    const num = new Array(this.getLength() + e.getLength() - 1).fill(0);
    for (let i = 0; i < this.getLength(); i++) {
      for (let j = 0; j < e.getLength(); j++) {
        num[i + j] ^= gexp(glog(this.get(i)) + glog(e.get(j)));
      }
    }
    return new Polynomial(num, 0);
  };
  Polynomial.prototype.mod = function (e) {
    if (this.getLength() - e.getLength() < 0) return this;
    const ratio = glog(this.get(0)) - glog(e.get(0));
    const num = this.num.slice();
    for (let i = 0; i < e.getLength(); i++) num[i] ^= gexp(glog(e.get(i)) + ratio);
    return new Polynomial(num, 0).mod(e);
  };

  function getErrorCorrectPolynomial(errorCorrectLength) {
    let a = new Polynomial([1], 0);
    for (let i = 0; i < errorCorrectLength; i++) {
      a = a.multiply(new Polynomial([1, gexp(i)], 0));
    }
    return a;
  }

  // RS block tables for ECC L (1) across versions 1..6
  const RS_BLOCKS_L = {
    1: [[1, 26, 19]],
    2: [[1, 44, 34]],
    3: [[1, 70, 55]],
    4: [[1, 100, 80]],
    5: [[1, 134, 108]],
    6: [[2, 86, 68]]
  };

  const PATTERN_POSITION_TABLE = [
    [],
    [6, 18],
    [6, 22],
    [6, 26],
    [6, 30],
    [6, 34]
  ];

  function getBCHTypeInfo(data) {
    let d = data << 10;
    while (getBCHDigit(d) - getBCHDigit(0x537) >= 0) {
      d ^= 0x537 << (getBCHDigit(d) - getBCHDigit(0x537));
    }
    return ((data << 10) | d) ^ 0x5412;
  }
  function getBCHDigit(data) {
    let digit = 0;
    while (data !== 0) { digit++; data >>>= 1; }
    return digit;
  }

  function makeQRMatrix(text) {
    const dataObj = new QR8bitByte(text || "https://www.avisionhome.com");
    let typeNumber = 1;
    for (let v = 1; v <= 6; v++) {
      const blocks = RS_BLOCKS_L[v];
      let totalData = 0;
      blocks.forEach(b => { totalData += b[0] * b[2]; });
      if (dataObj.getLength() + 3 <= totalData) { typeNumber = v; break; }
      typeNumber = 6;
    }

    const moduleCount = typeNumber * 4 + 17;
    const modules = Array.from({ length: moduleCount }, () => new Array(moduleCount).fill(null));

    function setupPositionProbePattern(row, col) {
      for (let r = -1; r <= 7; r++) {
        if (row + r <= -1 || moduleCount <= row + r) continue;
        for (let c = -1; c <= 7; c++) {
          if (col + c <= -1 || moduleCount <= col + c) continue;
          if ((0 <= r && r <= 6 && (c === 0 || c === 6)) ||
              (0 <= c && c <= 6 && (r === 0 || r === 6)) ||
              (2 <= r && r <= 4 && 2 <= c && c <= 4)) {
            modules[row + r][col + c] = true;
          } else {
            modules[row + r][col + c] = false;
          }
        }
      }
    }

    setupPositionProbePattern(0, 0);
    setupPositionProbePattern(moduleCount - 7, 0);
    setupPositionProbePattern(0, moduleCount - 7);

    // Alignment patterns
    const pos = PATTERN_POSITION_TABLE[typeNumber - 1] || [];
    for (let i = 0; i < pos.length; i++) {
      for (let j = 0; j < pos.length; j++) {
        const row = pos[i], col = pos[j];
        if (modules[row][col] !== null) continue;
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            modules[row + r][col + c] = (r === -2 || r === 2 || c === -2 || c === 2 || (r === 0 && c === 0));
          }
        }
      }
    }

    // Timing patterns
    for (let r = 8; r < moduleCount - 8; r++) {
      if (modules[r][6] === null) modules[r][6] = (r % 2 === 0);
    }
    for (let c = 8; c < moduleCount - 8; c++) {
      if (modules[6][c] === null) modules[6][c] = (c % 2 === 0);
    }

    // Dark module & type info (mask pattern 0, ECC L = 1)
    modules[moduleCount - 8][8] = true;
    const bits = getBCHTypeInfo((1 << 3) | 0);
    for (let i = 0; i < 15; i++) {
      const mod = ((bits >> i) & 1) === 1;
      if (i < 6) modules[i][8] = mod;
      else if (i < 8) modules[i + 1][8] = mod;
      else modules[moduleCount - 15 + i][8] = mod;

      if (i < 8) modules[8][moduleCount - i - 1] = mod;
      else if (i < 9) modules[8][15 - i - 1 + 1] = mod;
      else modules[8][15 - i - 1] = mod;
    }

    // Build data bytes
    const rsBlocks = RS_BLOCKS_L[typeNumber];
    const buffer = new BitBuffer();
    buffer.put(4, 4);
    buffer.put(dataObj.getLength(), 8);
    dataObj.write(buffer);
    let totalDataCount = 0;
    const list = [];
    rsBlocks.forEach(b => {
      for (let i = 0; i < b[0]; i++) {
        list.push({ totalCount: b[1], dataCount: b[2] });
        totalDataCount += b[2];
      }
    });
    if (buffer.length + 4 <= totalDataCount * 8) buffer.put(0, 4);
    while (buffer.length % 8 !== 0) buffer.putBit(false);
    while (buffer.length < totalDataCount * 8) {
      buffer.put(0xec, 8);
      if (buffer.length >= totalDataCount * 8) break;
      buffer.put(0x11, 8);
    }

    let offset = 0;
    let maxDcCount = 0;
    let maxEcCount = 0;
    const dcdata = [];
    const ecdata = [];
    for (let r = 0; r < list.length; r++) {
      const dcCount = list[r].dataCount;
      const ecCount = list[r].totalCount - dcCount;
      maxDcCount = Math.max(maxDcCount, dcCount);
      maxEcCount = Math.max(maxEcCount, ecCount);
      dcdata[r] = new Array(dcCount);
      for (let i = 0; i < dcCount; i++) dcdata[r][i] = 0xff & buffer.buffer[i + offset];
      offset += dcCount;
      const rsPoly = getErrorCorrectPolynomial(ecCount);
      const rawPoly = new Polynomial(dcdata[r], rsPoly.getLength() - 1);
      const modPoly = rawPoly.mod(rsPoly);
      ecdata[r] = new Array(rsPoly.getLength() - 1);
      for (let i = 0; i < ecdata[r].length; i++) {
        const modIndex = i + modPoly.getLength() - ecdata[r].length;
        ecdata[r][i] = modIndex >= 0 ? modPoly.get(modIndex) : 0;
      }
    }

    const data = [];
    for (let i = 0; i < maxDcCount; i++) {
      for (let r = 0; r < list.length; r++) if (i < dcdata[r].length) data.push(dcdata[r][i]);
    }
    for (let i = 0; i < maxEcCount; i++) {
      for (let r = 0; r < list.length; r++) if (i < ecdata[r].length) data.push(ecdata[r][i]);
    }

    // Map data with mask pattern 0 ((row + col) % 2 === 0)
    let inc = -1;
    let row = moduleCount - 1;
    let bitIndex = 7;
    let byteIndex = 0;
    for (let col = moduleCount - 1; col > 0; col -= 2) {
      if (col === 6) col--;
      while (true) {
        for (let c = 0; c < 2; c++) {
          if (modules[row][col - c] === null) {
            let dark = false;
            if (byteIndex < data.length) dark = ((data[byteIndex] >>> bitIndex) & 1) === 1;
            if ((row + (col - c)) % 2 === 0) dark = !dark;
            modules[row][col - c] = dark;
            bitIndex--;
            if (bitIndex === -1) { byteIndex++; bitIndex = 7; }
          }
        }
        row += inc;
        if (row < 0 || moduleCount <= row) {
          row -= inc;
          inc = -inc;
          break;
        }
      }
    }
    return modules;
  }

  global.generateQRMatrix = makeQRMatrix;
})(window);
