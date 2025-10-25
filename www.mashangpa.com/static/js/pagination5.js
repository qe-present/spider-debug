const h = g;
function g(e, a) {
  const f = b();
  g = function (d, e) {
    d = d - 197;
    let b = f[d];
    return b;
  };
  return g(e, a);
}
(function (b, f) {
  const c = g;
  const d = b();
  while (true) {
    try {
      const b = parseInt(c(202)) / 1 + -parseInt(c(212)) / 2 * (-parseInt(c(213)) / 3) + parseInt(c(200)) / 4 + -parseInt(c(204)) / 5 * (-parseInt(c(208)) / 6) + -parseInt(c(211)) / 7 + -parseInt(c(205)) / 8 + -parseInt(c(207)) / 9;
      if (b === f) {
        break;
      } else {
        d.push(d.shift());
      }
    } catch (b) {
      d.push(d.shift());
    }
  }
})(b, 563124);
dd = {
  a: CryptoJS
};
let a = dd.a[h(214)][h(199)][h(201)](h(206));
let c = dd.a[h(214)].Utf8[h(201)]("0123456789ABCDEF");
function b() {
  const c = ["2440720SaQcQw", "jo8j9wGw%6HbxfFn", "9735516pjwmiO", "68862pbatqQ", "mode", "AES", "1923264HnviQd", "36906bPsIrd", "12hEJHOd", "enc", "pad", "encrypt", "Hex", "Utf8", "689460JbShaf", "parse", "957060HmuxSn", "toString", "445UZKyxv"];
  b = function () {
    return c;
  };
  return b();
}
function encrypt(d) {
  const b = h;
  let e = dd.a[b(214)].Utf8.parse(d);
  let f = dd.a[b(210)][b(197)](e, a, {
    mode: dd.a[b(209)].CBC,
    padding: dd.a[b(215)].Pkcs7,
    iv: c
  });
  return f.ciphertext[b(203)](CryptoJS[b(214)][b(198)]);
}
function loadPage(pageNumber) {
    var csrfTokenInput = document.querySelector('input[name="csrfmiddlewaretoken"]');
    const timestamp = new Date().getTime();
    const params = {
        page: pageNumber,
        _ts: timestamp,
    };
    const jsonString = JSON.stringify(params);
    let encryptedQuery = encrypt(jsonString);
    fetch(`/api/problem-detail/${problemId}/data/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({xl: encryptedQuery})
    })
        .then(response => response.json())
        .then(data => updatePageContent(data))
        .catch(error => console.error('Error fetching problem details:', error));
}