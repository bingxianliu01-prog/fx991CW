(() => {
  var Bo = Object.create;
  var Vt = Object.defineProperty;
  var Oo = Object.getOwnPropertyDescriptor;
  var _o = Object.getOwnPropertyNames;
  var Ho = Object.getPrototypeOf,
    Vo = Object.prototype.hasOwnProperty;
  var G = (n, e) => () => {
    try {
      return e || n((e = { exports: {} }).exports, e), e.exports;
    } catch (r) {
      throw ((e = 0), r);
    }
  };
  var Uo = (n, e, r, o) => {
    if ((e && typeof e == "object") || typeof e == "function")
      for (let a of _o(e))
        !Vo.call(n, a) &&
          a !== r &&
          Vt(n, a, { get: () => e[a], enumerable: !(o = Oo(e, a)) || o.enumerable });
    return n;
  };
  var Ut = (n, e, r) => (
    (r = n != null ? Bo(Ho(n)) : {}),
    Uo(e || !n || !n.__esModule ? Vt(r, "default", { value: n, enumerable: !0 }) : r, n)
  );
  var li = G((rt, ai) => {
    (function (n, e) {
      typeof rt == "object"
        ? (ai.exports = e())
        : typeof define == "function" && define.amd
          ? define(e)
          : (n.jStat = e());
    })(rt, function () {
      var n = (function (e, r) {
        var o = Array.prototype.concat,
          a = Array.prototype.slice,
          l = Object.prototype.toString;
        function c(v, g) {
          var w = v > g ? v : g;
          return e.pow(10, 17 - ~~(e.log(w > 0 ? w : -w) * e.LOG10E));
        }
        var s =
          Array.isArray ||
          function (g) {
            return l.call(g) === "[object Array]";
          };
        function t(v) {
          return l.call(v) === "[object Function]";
        }
        function i(v) {
          return typeof v == "number" ? v - v === 0 : !1;
        }
        function u(v) {
          return o.apply([], v);
        }
        function f() {
          return new f._init(arguments);
        }
        (f.fn = f.prototype),
          (f._init = function (g) {
            if (s(g[0]))
              if (s(g[0][0])) {
                t(g[1]) && (g[0] = f.map(g[0], g[1]));
                for (var w = 0; w < g[0].length; w++) this[w] = g[0][w];
                this.length = g[0].length;
              } else (this[0] = t(g[1]) ? f.map(g[0], g[1]) : g[0]), (this.length = 1);
            else if (i(g[0])) (this[0] = f.seq.apply(null, g)), (this.length = 1);
            else {
              if (g[0] instanceof f) return f(g[0].toArray());
              (this[0] = []), (this.length = 1);
            }
            return this;
          }),
          (f._init.prototype = f.prototype),
          (f._init.constructor = f),
          (f.utils = { calcRdx: c, isArray: s, isFunction: t, isNumber: i, toVector: u }),
          (f._random_fn = e.random),
          (f.setRandom = function (g) {
            if (typeof g != "function") throw new TypeError("fn is not a function");
            f._random_fn = g;
          }),
          (f.extend = function (g) {
            var w, y;
            if (arguments.length === 1) {
              for (y in g) f[y] = g[y];
              return this;
            }
            for (w = 1; w < arguments.length; w++) for (y in arguments[w]) g[y] = arguments[w][y];
            return g;
          }),
          (f.rows = function (g) {
            return g.length || 1;
          }),
          (f.cols = function (g) {
            return g[0].length || 1;
          }),
          (f.dimensions = function (g) {
            return { rows: f.rows(g), cols: f.cols(g) };
          }),
          (f.row = function (g, w) {
            return s(w)
              ? w.map(function (y) {
                  return f.row(g, y);
                })
              : g[w];
          }),
          (f.rowa = function (g, w) {
            return f.row(g, w);
          }),
          (f.col = function (g, w) {
            if (s(w)) {
              var y = f.arange(g.length).map(function () {
                return new Array(w.length);
              });
              return (
                w.forEach(function (N, C) {
                  f.arange(g.length).forEach(function (k) {
                    y[k][C] = g[k][N];
                  });
                }),
                y
              );
            }
            for (var b = new Array(g.length), E = 0; E < g.length; E++) b[E] = [g[E][w]];
            return b;
          }),
          (f.cola = function (g, w) {
            return f.col(g, w).map(function (y) {
              return y[0];
            });
          }),
          (f.diag = function (g) {
            for (var w = f.rows(g), y = new Array(w), b = 0; b < w; b++) y[b] = [g[b][b]];
            return y;
          }),
          (f.antidiag = function (g) {
            for (var w = f.rows(g) - 1, y = new Array(w), b = 0; w >= 0; w--, b++) y[b] = [g[b][w]];
            return y;
          }),
          (f.transpose = function (g) {
            var w = [],
              y,
              b,
              E,
              N,
              C;
            for (s(g[0]) || (g = [g]), b = g.length, E = g[0].length, C = 0; C < E; C++) {
              for (y = new Array(b), N = 0; N < b; N++) y[N] = g[N][C];
              w.push(y);
            }
            return w.length === 1 ? w[0] : w;
          }),
          (f.map = function (g, w, y) {
            var b, E, N, C, k;
            for (
              s(g[0]) || (g = [g]), E = g.length, N = g[0].length, C = y ? g : new Array(E), b = 0;
              b < E;
              b++
            )
              for (C[b] || (C[b] = new Array(N)), k = 0; k < N; k++) C[b][k] = w(g[b][k], b, k);
            return C.length === 1 ? C[0] : C;
          }),
          (f.cumreduce = function (g, w, y) {
            var b, E, N, C, k;
            for (
              s(g[0]) || (g = [g]), E = g.length, N = g[0].length, C = y ? g : new Array(E), b = 0;
              b < E;
              b++
            )
              for (C[b] || (C[b] = new Array(N)), N > 0 && (C[b][0] = g[b][0]), k = 1; k < N; k++)
                C[b][k] = w(C[b][k - 1], g[b][k]);
            return C.length === 1 ? C[0] : C;
          }),
          (f.alter = function (g, w) {
            return f.map(g, w, !0);
          }),
          (f.create = function (g, w, y) {
            var b = new Array(g),
              E,
              N;
            for (t(w) && ((y = w), (w = g)), E = 0; E < g; E++)
              for (b[E] = new Array(w), N = 0; N < w; N++) b[E][N] = y(E, N);
            return b;
          });
        function d() {
          return 0;
        }
        f.zeros = function (g, w) {
          return i(w) || (w = g), f.create(g, w, d);
        };
        function m() {
          return 1;
        }
        (f.ones = function (g, w) {
          return i(w) || (w = g), f.create(g, w, m);
        }),
          (f.rand = function (g, w) {
            return i(w) || (w = g), f.create(g, w, f._random_fn);
          });
        function h(v, g) {
          return v === g ? 1 : 0;
        }
        (f.identity = function (g, w) {
          return i(w) || (w = g), f.create(g, w, h);
        }),
          (f.symmetric = function (g) {
            var w = g.length,
              y,
              b;
            if (g.length !== g[0].length) return !1;
            for (y = 0; y < w; y++) for (b = 0; b < w; b++) if (g[b][y] !== g[y][b]) return !1;
            return !0;
          }),
          (f.clear = function (g) {
            return f.alter(g, d);
          }),
          (f.seq = function (g, w, y, b) {
            t(b) || (b = !1);
            var E = [],
              N = c(g, w),
              C = (w * N - g * N) / ((y - 1) * N),
              k = g,
              B;
            for (B = 0; k <= w && B < y; B++, k = (g * N + C * N * B) / N) E.push(b ? b(k, B) : k);
            return E;
          }),
          (f.arange = function (g, w, y) {
            var b = [],
              E;
            if (((y = y || 1), w === r && ((w = g), (g = 0)), g === w || y === 0)) return [];
            if (g < w && y < 0) return [];
            if (g > w && y > 0) return [];
            if (y > 0) for (E = g; E < w; E += y) b.push(E);
            else for (E = g; E > w; E += y) b.push(E);
            return b;
          }),
          (f.slice = (function () {
            function v(w, y, b, E) {
              var N,
                C = [],
                k = w.length;
              if (y === r && b === r && E === r) return f.copy(w);
              if (
                ((y = y || 0),
                (b = b || w.length),
                (y = y >= 0 ? y : k + y),
                (b = b >= 0 ? b : k + b),
                (E = E || 1),
                y === b || E === 0)
              )
                return [];
              if (y < b && E < 0) return [];
              if (y > b && E > 0) return [];
              if (E > 0) for (N = y; N < b; N += E) C.push(w[N]);
              else for (N = y; N > b; N += E) C.push(w[N]);
              return C;
            }
            function g(w, y) {
              var b, E;
              if (((y = y || {}), i(y.row))) {
                if (i(y.col)) return w[y.row][y.col];
                var N = f.rowa(w, y.row);
                return (b = y.col || {}), v(N, b.start, b.end, b.step);
              }
              if (i(y.col)) {
                var C = f.cola(w, y.col);
                return (E = y.row || {}), v(C, E.start, E.end, E.step);
              }
              (E = y.row || {}), (b = y.col || {});
              var k = v(w, E.start, E.end, E.step);
              return k.map(function (B) {
                return v(B, b.start, b.end, b.step);
              });
            }
            return g;
          })()),
          (f.sliceAssign = function (g, w, y) {
            var b, E;
            if (i(w.row)) {
              if (i(w.col)) return (g[w.row][w.col] = y);
              (w.col = w.col || {}),
                (w.col.start = w.col.start || 0),
                (w.col.end = w.col.end || g[0].length),
                (w.col.step = w.col.step || 1),
                (b = f.arange(w.col.start, e.min(g.length, w.col.end), w.col.step));
              var N = w.row;
              return (
                b.forEach(function (k, B) {
                  g[N][k] = y[B];
                }),
                g
              );
            }
            if (i(w.col)) {
              (w.row = w.row || {}),
                (w.row.start = w.row.start || 0),
                (w.row.end = w.row.end || g.length),
                (w.row.step = w.row.step || 1),
                (E = f.arange(w.row.start, e.min(g[0].length, w.row.end), w.row.step));
              var C = w.col;
              return (
                E.forEach(function (k, B) {
                  g[k][C] = y[B];
                }),
                g
              );
            }
            return (
              y[0].length === r && (y = [y]),
              (w.row.start = w.row.start || 0),
              (w.row.end = w.row.end || g.length),
              (w.row.step = w.row.step || 1),
              (w.col.start = w.col.start || 0),
              (w.col.end = w.col.end || g[0].length),
              (w.col.step = w.col.step || 1),
              (E = f.arange(w.row.start, e.min(g.length, w.row.end), w.row.step)),
              (b = f.arange(w.col.start, e.min(g[0].length, w.col.end), w.col.step)),
              E.forEach(function (k, B) {
                b.forEach(function (se, V) {
                  g[k][se] = y[B][V];
                });
              }),
              g
            );
          }),
          (f.diagonal = function (g) {
            var w = f.zeros(g.length, g.length);
            return (
              g.forEach(function (y, b) {
                w[b][b] = y;
              }),
              w
            );
          }),
          (f.copy = function (g) {
            return g.map(function (w) {
              return i(w)
                ? w
                : w.map(function (y) {
                    return y;
                  });
            });
          });
        var p = f.prototype;
        return (
          (p.length = 0),
          (p.push = Array.prototype.push),
          (p.sort = Array.prototype.sort),
          (p.splice = Array.prototype.splice),
          (p.slice = Array.prototype.slice),
          (p.toArray = function () {
            return this.length > 1 ? a.call(this) : a.call(this)[0];
          }),
          (p.map = function (g, w) {
            return f(f.map(this, g, w));
          }),
          (p.cumreduce = function (g, w) {
            return f(f.cumreduce(this, g, w));
          }),
          (p.alter = function (g) {
            return f.alter(this, g), this;
          }),
          (function (v) {
            for (var g = 0; g < v.length; g++)
              (function (w) {
                p[w] = function (y) {
                  var b = this,
                    E;
                  return y
                    ? (setTimeout(function () {
                        y.call(b, p[w].call(b));
                      }),
                      this)
                    : ((E = f[w](this)), s(E) ? f(E) : E);
                };
              })(v[g]);
          })("transpose clear symmetric rows cols dimensions diag antidiag".split(" ")),
          (function (v) {
            for (var g = 0; g < v.length; g++)
              (function (w) {
                p[w] = function (y, b) {
                  var E = this;
                  return b
                    ? (setTimeout(function () {
                        b.call(E, p[w].call(E, y));
                      }),
                      this)
                    : f(f[w](this, y));
                };
              })(v[g]);
          })("row col".split(" ")),
          (function (v) {
            for (var g = 0; g < v.length; g++)
              (function (w) {
                p[w] = function () {
                  return f(f[w].apply(null, arguments));
                };
              })(v[g]);
          })("create zeros ones rand identity".split(" ")),
          f
        );
      })(Math);
      return (
        (function (e, r) {
          var o = e.utils.isFunction;
          function a(s, t) {
            return s - t;
          }
          function l(s, t, i) {
            return r.max(t, r.min(s, i));
          }
          (e.sum = function (t) {
            for (var i = 0, u = t.length; --u >= 0; ) i += t[u];
            return i;
          }),
            (e.sumsqrd = function (t) {
              for (var i = 0, u = t.length; --u >= 0; ) i += t[u] * t[u];
              return i;
            }),
            (e.sumsqerr = function (t) {
              for (var i = e.mean(t), u = 0, f = t.length, d; --f >= 0; ) (d = t[f] - i), (u += d * d);
              return u;
            }),
            (e.sumrow = function (t) {
              for (var i = 0, u = t.length; --u >= 0; ) i += t[u];
              return i;
            }),
            (e.product = function (t) {
              for (var i = 1, u = t.length; --u >= 0; ) i *= t[u];
              return i;
            }),
            (e.min = function (t) {
              for (var i = t[0], u = 0; ++u < t.length; ) t[u] < i && (i = t[u]);
              return i;
            }),
            (e.max = function (t) {
              for (var i = t[0], u = 0; ++u < t.length; ) t[u] > i && (i = t[u]);
              return i;
            }),
            (e.unique = function (t) {
              for (var i = {}, u = [], f = 0; f < t.length; f++) i[t[f]] || ((i[t[f]] = !0), u.push(t[f]));
              return u;
            }),
            (e.mean = function (t) {
              return e.sum(t) / t.length;
            }),
            (e.meansqerr = function (t) {
              return e.sumsqerr(t) / t.length;
            }),
            (e.geomean = function (t) {
              var i = t.map(r.log),
                u = e.mean(i);
              return r.exp(u);
            }),
            (e.median = function (t) {
              var i = t.length,
                u = t.slice().sort(a);
              return i & 1 ? u[(i / 2) | 0] : (u[i / 2 - 1] + u[i / 2]) / 2;
            }),
            (e.cumsum = function (t) {
              return e.cumreduce(t, function (i, u) {
                return i + u;
              });
            }),
            (e.cumprod = function (t) {
              return e.cumreduce(t, function (i, u) {
                return i * u;
              });
            }),
            (e.diff = function (t) {
              var i = [],
                u = t.length,
                f;
              for (f = 1; f < u; f++) i.push(t[f] - t[f - 1]);
              return i;
            }),
            (e.rank = function (s) {
              var t,
                i = [],
                u = {};
              for (t = 0; t < s.length; t++) {
                var f = s[t];
                u[f] ? u[f]++ : ((u[f] = 1), i.push(f));
              }
              var d = i.sort(a),
                m = {},
                h = 1;
              for (t = 0; t < d.length; t++) {
                var f = d[t],
                  p = u[f],
                  v = h,
                  g = h + p - 1,
                  w = (v + g) / 2;
                (m[f] = w), (h += p);
              }
              return s.map(function (y) {
                return m[y];
              });
            }),
            (e.mode = function (t) {
              var i = t.length,
                u = t.slice().sort(a),
                f = 1,
                d = 0,
                m = 0,
                h = [],
                p;
              for (p = 0; p < i; p++)
                u[p] === u[p + 1]
                  ? f++
                  : (f > d ? ((h = [u[p]]), (d = f), (m = 0)) : f === d && (h.push(u[p]), m++), (f = 1));
              return m === 0 ? h[0] : h;
            }),
            (e.range = function (t) {
              return e.max(t) - e.min(t);
            }),
            (e.variance = function (t, i) {
              return e.sumsqerr(t) / (t.length - (i ? 1 : 0));
            }),
            (e.pooledvariance = function (t) {
              var i = t.reduce(function (f, d) {
                  return f + e.sumsqerr(d);
                }, 0),
                u = t.reduce(function (f, d) {
                  return f + d.length;
                }, 0);
              return i / (u - t.length);
            }),
            (e.deviation = function (s) {
              for (var t = e.mean(s), i = s.length, u = new Array(i), f = 0; f < i; f++) u[f] = s[f] - t;
              return u;
            }),
            (e.stdev = function (t, i) {
              return r.sqrt(e.variance(t, i));
            }),
            (e.pooledstdev = function (t) {
              return r.sqrt(e.pooledvariance(t));
            }),
            (e.meandev = function (t) {
              for (var i = e.mean(t), u = [], f = t.length - 1; f >= 0; f--) u.push(r.abs(t[f] - i));
              return e.mean(u);
            }),
            (e.meddev = function (t) {
              for (var i = e.median(t), u = [], f = t.length - 1; f >= 0; f--) u.push(r.abs(t[f] - i));
              return e.median(u);
            }),
            (e.coeffvar = function (t) {
              return e.stdev(t) / e.mean(t);
            }),
            (e.quartiles = function (t) {
              var i = t.length,
                u = t.slice().sort(a);
              return [u[r.round(i / 4) - 1], u[r.round(i / 2) - 1], u[r.round((i * 3) / 4) - 1]];
            }),
            (e.quantiles = function (t, i, u, f) {
              var d = t.slice().sort(a),
                m = [i.length],
                h = t.length,
                p,
                v,
                g,
                w,
                y,
                b;
              for (typeof u > "u" && (u = 3 / 8), typeof f > "u" && (f = 3 / 8), p = 0; p < i.length; p++)
                (v = i[p]),
                  (g = u + v * (1 - u - f)),
                  (w = h * v + g),
                  (y = r.floor(l(w, 1, h - 1))),
                  (b = l(w - y, 0, 1)),
                  (m[p] = (1 - b) * d[y - 1] + b * d[y]);
              return m;
            }),
            (e.percentile = function (t, i, u) {
              var f = t.slice().sort(a),
                d = i * (f.length + (u ? 1 : -1)) + (u ? 0 : 1),
                m = parseInt(d),
                h = d - m;
              return m + 1 < f.length ? f[m - 1] + h * (f[m] - f[m - 1]) : f[m - 1];
            }),
            (e.percentileOfScore = function (t, i, u) {
              var f = 0,
                d = t.length,
                m = !1,
                h,
                p;
              for (u === "strict" && (m = !0), p = 0; p < d; p++)
                (h = t[p]), ((m && h < i) || (!m && h <= i)) && f++;
              return f / d;
            }),
            (e.histogram = function (t, i) {
              i = i || 4;
              var u = e.min(t),
                f = (e.max(t) - u) / i,
                d = t.length,
                m = [],
                h;
              for (h = 0; h < i; h++) m[h] = 0;
              for (h = 0; h < d; h++) m[r.min(r.floor((t[h] - u) / f), i - 1)] += 1;
              return m;
            }),
            (e.covariance = function (t, i) {
              var u = e.mean(t),
                f = e.mean(i),
                d = t.length,
                m = new Array(d),
                h;
              for (h = 0; h < d; h++) m[h] = (t[h] - u) * (i[h] - f);
              return e.sum(m) / (d - 1);
            }),
            (e.corrcoeff = function (t, i) {
              return e.covariance(t, i) / e.stdev(t, 1) / e.stdev(i, 1);
            }),
            (e.spearmancoeff = function (s, t) {
              return (s = e.rank(s)), (t = e.rank(t)), e.corrcoeff(s, t);
            }),
            (e.stanMoment = function (t, i) {
              for (var u = e.mean(t), f = e.stdev(t), d = t.length, m = 0, h = 0; h < d; h++)
                m += r.pow((t[h] - u) / f, i);
              return m / t.length;
            }),
            (e.skewness = function (t) {
              return e.stanMoment(t, 3);
            }),
            (e.kurtosis = function (t) {
              return e.stanMoment(t, 4) - 3;
            });
          var c = e.prototype;
          (function (s) {
            for (var t = 0; t < s.length; t++)
              (function (i) {
                c[i] = function (u, f) {
                  var d = [],
                    m = 0,
                    h = this;
                  if ((o(u) && ((f = u), (u = !1)), f))
                    return (
                      setTimeout(function () {
                        f.call(h, c[i].call(h, u));
                      }),
                      this
                    );
                  if (this.length > 1) {
                    for (h = u === !0 ? this : this.transpose(); m < h.length; m++) d[m] = e[i](h[m]);
                    return d;
                  }
                  return e[i](this[0], u);
                };
              })(s[t]);
          })("cumsum cumprod".split(" ")),
            (function (s) {
              for (var t = 0; t < s.length; t++)
                (function (i) {
                  c[i] = function (u, f) {
                    var d = [],
                      m = 0,
                      h = this;
                    if ((o(u) && ((f = u), (u = !1)), f))
                      return (
                        setTimeout(function () {
                          f.call(h, c[i].call(h, u));
                        }),
                        this
                      );
                    if (this.length > 1) {
                      for (i !== "sumrow" && (h = u === !0 ? this : this.transpose()); m < h.length; m++)
                        d[m] = e[i](h[m]);
                      return u === !0 ? e[i](e.utils.toVector(d)) : d;
                    }
                    return e[i](this[0], u);
                  };
                })(s[t]);
            })(
              "sum sumsqrd sumsqerr sumrow product min max unique mean meansqerr geomean median diff rank mode range variance deviation stdev meandev meddev coeffvar quartiles histogram skewness kurtosis".split(
                " ",
              ),
            ),
            (function (s) {
              for (var t = 0; t < s.length; t++)
                (function (i) {
                  c[i] = function () {
                    var u = [],
                      f = 0,
                      d = this,
                      m = Array.prototype.slice.call(arguments),
                      h;
                    if (o(m[m.length - 1])) {
                      h = m[m.length - 1];
                      var p = m.slice(0, m.length - 1);
                      return (
                        setTimeout(function () {
                          h.call(d, c[i].apply(d, p));
                        }),
                        this
                      );
                    } else {
                      h = void 0;
                      var v = function (w) {
                        return e[i].apply(d, [w].concat(m));
                      };
                    }
                    if (this.length > 1) {
                      for (d = d.transpose(); f < d.length; f++) u[f] = v(d[f]);
                      return u;
                    }
                    return v(this[0]);
                  };
                })(s[t]);
            })("quantiles percentileOfScore".split(" "));
        })(n, Math),
        (function (e, r) {
          (e.gammaln = function (a) {
            var l = 0,
              c = [
                76.18009172947146, -86.50532032941678, 24.01409824083091, -1.231739572450155,
                0.001208650973866179, -5395239384953e-18,
              ],
              s = 1.000000000190015,
              t,
              i,
              u;
            for (u = (i = t = a) + 5.5, u -= (t + 0.5) * r.log(u); l < 6; l++) s += c[l] / ++i;
            return r.log((2.5066282746310007 * s) / t) - u;
          }),
            (e.loggam = function (a) {
              var l,
                c,
                s,
                t,
                i,
                u,
                f,
                d = [
                  0.08333333333333333, -0.002777777777777778, 0.0007936507936507937, -0.0005952380952380952,
                  0.0008417508417508418, -0.001917526917526918, 0.00641025641025641, -0.02955065359477124,
                  0.1796443723688307, -1.3924322169059,
                ];
              if (((l = a), (f = 0), a == 1 || a == 2)) return 0;
              for (
                a <= 7 && ((f = r.floor(7 - a)), (l = a + f)),
                  c = 1 / (l * l),
                  s = 2 * r.PI,
                  i = d[9],
                  u = 8;
                u >= 0;
                u--
              )
                (i *= c), (i += d[u]);
              if (((t = i / l + 0.5 * r.log(s) + (l - 0.5) * r.log(l) - l), a <= 7))
                for (u = 1; u <= f; u++) (t -= r.log(l - 1)), (l -= 1);
              return t;
            }),
            (e.gammafn = function (a) {
              var l = [
                  -1.716185138865495, 24.76565080557592, -379.80425647094563, 629.3311553128184,
                  866.9662027904133, -31451.272968848367, -36144.413418691176, 66456.14382024054,
                ],
                c = [
                  -30.8402300119739, 315.35062697960416, -1015.1563674902192, -3107.771671572311,
                  22538.11842098015, 4755.846277527881, -134659.9598649693, -115132.2596755535,
                ],
                s = !1,
                t = 0,
                i = 0,
                u = 0,
                f = a,
                d,
                m,
                h,
                p;
              if (a > 171.6243769536076) return 1 / 0;
              if (f <= 0)
                if (((p = (f % 1) + 36e-17), p))
                  (s = ((f & 1 ? -1 : 1) * r.PI) / r.sin(r.PI * p)), (f = 1 - f);
                else return 1 / 0;
              for (h = f, f < 1 ? (m = f++) : (m = (f -= t = (f | 0) - 1) - 1), d = 0; d < 8; ++d)
                (u = (u + l[d]) * m), (i = i * m + c[d]);
              if (((p = u / i + 1), h < f)) p /= h;
              else if (h > f) for (d = 0; d < t; ++d) (p *= f), f++;
              return s && (p = s / p), p;
            }),
            (e.gammap = function (a, l) {
              return e.lowRegGamma(a, l) * e.gammafn(a);
            }),
            (e.lowRegGamma = function (a, l) {
              var c = e.gammaln(a),
                s = a,
                t = 1 / a,
                i = t,
                u = l + 1 - a,
                f = 1 / 1e-30,
                d = 1 / u,
                m = d,
                h = 1,
                p = -~(r.log(a >= 1 ? a : 1 / a) * 8.5 + a * 0.4 + 17),
                v;
              if (l < 0 || a <= 0) return NaN;
              if (l < a + 1) {
                for (; h <= p; h++) t += i *= l / ++s;
                return t * r.exp(-l + a * r.log(l) - c);
              }
              for (; h <= p; h++)
                (v = -h * (h - a)), (u += 2), (d = v * d + u), (f = u + v / f), (d = 1 / d), (m *= d * f);
              return 1 - m * r.exp(-l + a * r.log(l) - c);
            }),
            (e.factorialln = function (a) {
              return a < 0 ? NaN : e.gammaln(a + 1);
            }),
            (e.factorial = function (a) {
              return a < 0 ? NaN : e.gammafn(a + 1);
            }),
            (e.combination = function (a, l) {
              return a > 170 || l > 170
                ? r.exp(e.combinationln(a, l))
                : e.factorial(a) / e.factorial(l) / e.factorial(a - l);
            }),
            (e.combinationln = function (a, l) {
              return e.factorialln(a) - e.factorialln(l) - e.factorialln(a - l);
            }),
            (e.permutation = function (a, l) {
              return e.factorial(a) / e.factorial(a - l);
            }),
            (e.betafn = function (a, l) {
              if (!(a <= 0 || l <= 0))
                return a + l > 170
                  ? r.exp(e.betaln(a, l))
                  : (e.gammafn(a) * e.gammafn(l)) / e.gammafn(a + l);
            }),
            (e.betaln = function (a, l) {
              return e.gammaln(a) + e.gammaln(l) - e.gammaln(a + l);
            }),
            (e.betacf = function (a, l, c) {
              var s = 1e-30,
                t = 1,
                i = l + c,
                u = l + 1,
                f = l - 1,
                d = 1,
                m = 1 - (i * a) / u,
                h,
                p,
                v,
                g;
              for (
                r.abs(m) < s && (m = s), m = 1 / m, g = m;
                t <= 100 &&
                ((h = 2 * t),
                (p = (t * (c - t) * a) / ((f + h) * (l + h))),
                (m = 1 + p * m),
                r.abs(m) < s && (m = s),
                (d = 1 + p / d),
                r.abs(d) < s && (d = s),
                (m = 1 / m),
                (g *= m * d),
                (p = (-(l + t) * (i + t) * a) / ((l + h) * (u + h))),
                (m = 1 + p * m),
                r.abs(m) < s && (m = s),
                (d = 1 + p / d),
                r.abs(d) < s && (d = s),
                (m = 1 / m),
                (v = m * d),
                (g *= v),
                !(r.abs(v - 1) < 3e-7));
                t++
              );
              return g;
            }),
            (e.gammapinv = function (a, l) {
              var c = 0,
                s = l - 1,
                t = 1e-8,
                i = e.gammaln(l),
                u,
                f,
                d,
                m,
                h,
                p,
                v;
              if (a >= 1) return r.max(100, l + 100 * r.sqrt(l));
              if (a <= 0) return 0;
              for (
                l > 1
                  ? ((p = r.log(s)),
                    (v = r.exp(s * (p - 1) - i)),
                    (h = a < 0.5 ? a : 1 - a),
                    (d = r.sqrt(-2 * r.log(h))),
                    (u = (2.30753 + d * 0.27061) / (1 + d * (0.99229 + d * 0.04481)) - d),
                    a < 0.5 && (u = -u),
                    (u = r.max(0.001, l * r.pow(1 - 1 / (9 * l) - u / (3 * r.sqrt(l)), 3))))
                  : ((d = 1 - l * (0.253 + l * 0.12)),
                    a < d ? (u = r.pow(a / d, 1 / l)) : (u = 1 - r.log(1 - (a - d) / (1 - d))));
                c < 12;
                c++
              ) {
                if (u <= 0) return 0;
                if (
                  ((f = e.lowRegGamma(l, u) - a),
                  l > 1
                    ? (d = v * r.exp(-(u - s) + s * (r.log(u) - p)))
                    : (d = r.exp(-u + s * r.log(u) - i)),
                  (m = f / d),
                  (u -= d = m / (1 - 0.5 * r.min(1, m * ((l - 1) / u - 1)))),
                  u <= 0 && (u = 0.5 * (u + d)),
                  r.abs(d) < t * u)
                )
                  break;
              }
              return u;
            }),
            (e.erf = function (a) {
              var l = [
                  -1.3026537197817094, 0.6419697923564902, 0.019476473204185836, -0.00956151478680863,
                  -0.000946595344482036, 0.000366839497852761, 42523324806907e-18, -20278578112534e-18,
                  -1624290004647e-18, 130365583558e-17, 15626441722e-18, -85238095915e-18, 6529054439e-18,
                  5059343495e-18, -991364156e-18, -227365122e-18, 96467911e-18, 2394038e-18, -6886027e-18,
                  894487e-18, 313092e-18, -112708e-18, 381e-18, 7106e-18, -1523e-18, -94e-18, 121e-18,
                  -28e-18,
                ],
                c = l.length - 1,
                s = !1,
                t = 0,
                i = 0,
                u,
                f,
                d,
                m;
              for (a < 0 && ((a = -a), (s = !0)), u = 2 / (2 + a), f = 4 * u - 2; c > 0; c--)
                (d = t), (t = f * t - i + l[c]), (i = d);
              return (m = u * r.exp(-a * a + 0.5 * (l[0] + f * t) - i)), s ? m - 1 : 1 - m;
            }),
            (e.erfc = function (a) {
              return 1 - e.erf(a);
            }),
            (e.erfcinv = function (a) {
              var l = 0,
                c,
                s,
                t,
                i;
              if (a >= 2) return -100;
              if (a <= 0) return 100;
              for (
                i = a < 1 ? a : 2 - a,
                  t = r.sqrt(-2 * r.log(i / 2)),
                  c = -0.70711 * ((2.30753 + t * 0.27061) / (1 + t * (0.99229 + t * 0.04481)) - t);
                l < 2;
                l++
              )
                (s = e.erfc(c) - i), (c += s / (1.1283791670955126 * r.exp(-c * c) - c * s));
              return a < 1 ? c : -c;
            }),
            (e.ibetainv = function (a, l, c) {
              var s = 1e-8,
                t = l - 1,
                i = c - 1,
                u = 0,
                f,
                d,
                m,
                h,
                p,
                v,
                g,
                w,
                y,
                b,
                E;
              if (a <= 0) return 0;
              if (a >= 1) return 1;
              for (
                l >= 1 && c >= 1
                  ? ((m = a < 0.5 ? a : 1 - a),
                    (h = r.sqrt(-2 * r.log(m))),
                    (g = (2.30753 + h * 0.27061) / (1 + h * (0.99229 + h * 0.04481)) - h),
                    a < 0.5 && (g = -g),
                    (w = (g * g - 3) / 6),
                    (y = 2 / (1 / (2 * l - 1) + 1 / (2 * c - 1))),
                    (b =
                      (g * r.sqrt(w + y)) / y -
                      (1 / (2 * c - 1) - 1 / (2 * l - 1)) * (w + 5 / 6 - 2 / (3 * y))),
                    (g = l / (l + c * r.exp(2 * b))))
                  : ((f = r.log(l / (l + c))),
                    (d = r.log(c / (l + c))),
                    (h = r.exp(l * f) / l),
                    (p = r.exp(c * d) / c),
                    (b = h + p),
                    a < h / b ? (g = r.pow(l * b * a, 1 / l)) : (g = 1 - r.pow(c * b * (1 - a), 1 / c))),
                  E = -e.gammaln(l) - e.gammaln(c) + e.gammaln(l + c);
                u < 10;
                u++
              ) {
                if (g === 0 || g === 1) return g;
                if (
                  ((v = e.ibeta(g, l, c) - a),
                  (h = r.exp(t * r.log(g) + i * r.log(1 - g) + E)),
                  (p = v / h),
                  (g -= h = p / (1 - 0.5 * r.min(1, p * (t / g - i / (1 - g))))),
                  g <= 0 && (g = 0.5 * (g + h)),
                  g >= 1 && (g = 0.5 * (g + h + 1)),
                  r.abs(h) < s * g && u > 0)
                )
                  break;
              }
              return g;
            }),
            (e.ibeta = function (a, l, c) {
              var s =
                a === 0 || a === 1
                  ? 0
                  : r.exp(e.gammaln(l + c) - e.gammaln(l) - e.gammaln(c) + l * r.log(a) + c * r.log(1 - a));
              return a < 0 || a > 1
                ? !1
                : a < (l + 1) / (l + c + 2)
                  ? (s * e.betacf(a, l, c)) / l
                  : 1 - (s * e.betacf(1 - a, c, l)) / c;
            }),
            (e.randn = function (a, l) {
              var c, s, t, i, u;
              if ((l || (l = a), a))
                return e.create(a, l, function () {
                  return e.randn();
                });
              do
                (c = e._random_fn()),
                  (s = 1.7156 * (e._random_fn() - 0.5)),
                  (t = c - 0.449871),
                  (i = r.abs(s) + 0.386595),
                  (u = t * t + i * (0.196 * i - 0.25472 * t));
              while (u > 0.27597 && (u > 0.27846 || s * s > -4 * r.log(c) * c * c));
              return s / c;
            }),
            (e.randg = function (a, l, c) {
              var s = a,
                t,
                i,
                u,
                f,
                d,
                m;
              if ((c || (c = l), a || (a = 1), l))
                return (
                  (m = e.zeros(l, c)),
                  m.alter(function () {
                    return e.randg(a);
                  }),
                  m
                );
              a < 1 && (a += 1), (t = a - 1 / 3), (i = 1 / r.sqrt(9 * t));
              do {
                do (d = e.randn()), (f = 1 + i * d);
                while (f <= 0);
                (f = f * f * f), (u = e._random_fn());
              } while (u > 1 - 0.331 * r.pow(d, 4) && r.log(u) > 0.5 * d * d + t * (1 - f + r.log(f)));
              if (a == s) return t * f;
              do u = e._random_fn();
              while (u === 0);
              return r.pow(u, 1 / s) * t * f;
            }),
            (function (o) {
              for (var a = 0; a < o.length; a++)
                (function (l) {
                  e.fn[l] = function () {
                    return e(
                      e.map(this, function (c) {
                        return e[l](c);
                      }),
                    );
                  };
                })(o[a]);
            })("gammaln gammafn factorial factorialln".split(" ")),
            (function (o) {
              for (var a = 0; a < o.length; a++)
                (function (l) {
                  e.fn[l] = function () {
                    return e(e[l].apply(null, arguments));
                  };
                })(o[a]);
            })("randn".split(" "));
        })(n, Math),
        (function (e, r) {
          (function (s) {
            for (var t = 0; t < s.length; t++)
              (function (i) {
                (e[i] = function u(f, d, m) {
                  return this instanceof u
                    ? ((this._a = f), (this._b = d), (this._c = m), this)
                    : new u(f, d, m);
                }),
                  (e.fn[i] = function (u, f, d) {
                    var m = e[i](u, f, d);
                    return (m.data = this), m;
                  }),
                  (e[i].prototype.sample = function (u) {
                    var f = this._a,
                      d = this._b,
                      m = this._c;
                    return u
                      ? e.alter(u, function () {
                          return e[i].sample(f, d, m);
                        })
                      : e[i].sample(f, d, m);
                  }),
                  (function (u) {
                    for (var f = 0; f < u.length; f++)
                      (function (d) {
                        e[i].prototype[d] = function (m) {
                          var h = this._a,
                            p = this._b,
                            v = this._c;
                          return (
                            !m && m !== 0 && (m = this.data),
                            typeof m != "number"
                              ? e.fn.map.call(m, function (g) {
                                  return e[i][d](g, h, p, v);
                                })
                              : e[i][d](m, h, p, v)
                          );
                        };
                      })(u[f]);
                  })("pdf cdf inv".split(" ")),
                  (function (u) {
                    for (var f = 0; f < u.length; f++)
                      (function (d) {
                        e[i].prototype[d] = function () {
                          return e[i][d](this._a, this._b, this._c);
                        };
                      })(u[f]);
                  })("mean median mode variance".split(" "));
              })(s[t]);
          })(
            "beta centralF cauchy chisquare exponential gamma invgamma kumaraswamy laplace lognormal noncentralt normal pareto studentt weibull uniform binomial negbin hypgeom poisson triangular tukey arcsine".split(
              " ",
            ),
          ),
            e.extend(e.beta, {
              pdf: function (t, i, u) {
                return t > 1 || t < 0
                  ? 0
                  : i == 1 && u == 1
                    ? 1
                    : i < 512 && u < 512
                      ? (r.pow(t, i - 1) * r.pow(1 - t, u - 1)) / e.betafn(i, u)
                      : r.exp((i - 1) * r.log(t) + (u - 1) * r.log(1 - t) - e.betaln(i, u));
              },
              cdf: function (t, i, u) {
                return t > 1 || t < 0 ? (t > 1) * 1 : e.ibeta(t, i, u);
              },
              inv: function (t, i, u) {
                return e.ibetainv(t, i, u);
              },
              mean: function (t, i) {
                return t / (t + i);
              },
              median: function (t, i) {
                return e.ibetainv(0.5, t, i);
              },
              mode: function (t, i) {
                return (t - 1) / (t + i - 2);
              },
              sample: function (t, i) {
                var u = e.randg(t);
                return u / (u + e.randg(i));
              },
              variance: function (t, i) {
                return (t * i) / (r.pow(t + i, 2) * (t + i + 1));
              },
            }),
            e.extend(e.centralF, {
              pdf: function (t, i, u) {
                var f, d, m;
                return t < 0
                  ? 0
                  : i <= 2
                    ? t === 0 && i < 2
                      ? 1 / 0
                      : t === 0 && i === 2
                        ? 1
                        : (1 / e.betafn(i / 2, u / 2)) *
                          r.pow(i / u, i / 2) *
                          r.pow(t, i / 2 - 1) *
                          r.pow(1 + (i / u) * t, -(i + u) / 2)
                    : ((f = (i * t) / (u + t * i)),
                      (d = u / (u + t * i)),
                      (m = (i * d) / 2),
                      m * e.binomial.pdf((i - 2) / 2, (i + u - 2) / 2, f));
              },
              cdf: function (t, i, u) {
                return t < 0 ? 0 : e.ibeta((i * t) / (i * t + u), i / 2, u / 2);
              },
              inv: function (t, i, u) {
                return u / (i * (1 / e.ibetainv(t, i / 2, u / 2) - 1));
              },
              mean: function (t, i) {
                return i > 2 ? i / (i - 2) : void 0;
              },
              mode: function (t, i) {
                return t > 2 ? (i * (t - 2)) / (t * (i + 2)) : void 0;
              },
              sample: function (t, i) {
                var u = e.randg(t / 2) * 2,
                  f = e.randg(i / 2) * 2;
                return u / t / (f / i);
              },
              variance: function (t, i) {
                if (!(i <= 4)) return (2 * i * i * (t + i - 2)) / (t * (i - 2) * (i - 2) * (i - 4));
              },
            }),
            e.extend(e.cauchy, {
              pdf: function (t, i, u) {
                return u < 0 ? 0 : u / (r.pow(t - i, 2) + r.pow(u, 2)) / r.PI;
              },
              cdf: function (t, i, u) {
                return r.atan((t - i) / u) / r.PI + 0.5;
              },
              inv: function (s, t, i) {
                return t + i * r.tan(r.PI * (s - 0.5));
              },
              median: function (t) {
                return t;
              },
              mode: function (t) {
                return t;
              },
              sample: function (t, i) {
                return e.randn() * r.sqrt(1 / (2 * e.randg(0.5))) * i + t;
              },
            }),
            e.extend(e.chisquare, {
              pdf: function (t, i) {
                return t < 0
                  ? 0
                  : t === 0 && i === 2
                    ? 0.5
                    : r.exp((i / 2 - 1) * r.log(t) - t / 2 - (i / 2) * r.log(2) - e.gammaln(i / 2));
              },
              cdf: function (t, i) {
                return t < 0 ? 0 : e.lowRegGamma(i / 2, t / 2);
              },
              inv: function (s, t) {
                return 2 * e.gammapinv(s, 0.5 * t);
              },
              mean: function (s) {
                return s;
              },
              median: function (t) {
                return t * r.pow(1 - 2 / (9 * t), 3);
              },
              mode: function (t) {
                return t - 2 > 0 ? t - 2 : 0;
              },
              sample: function (t) {
                return e.randg(t / 2) * 2;
              },
              variance: function (t) {
                return 2 * t;
              },
            }),
            e.extend(e.exponential, {
              pdf: function (t, i) {
                return t < 0 ? 0 : i * r.exp(-i * t);
              },
              cdf: function (t, i) {
                return t < 0 ? 0 : 1 - r.exp(-i * t);
              },
              inv: function (s, t) {
                return -r.log(1 - s) / t;
              },
              mean: function (s) {
                return 1 / s;
              },
              median: function (s) {
                return (1 / s) * r.log(2);
              },
              mode: function () {
                return 0;
              },
              sample: function (t) {
                return (-1 / t) * r.log(e._random_fn());
              },
              variance: function (s) {
                return r.pow(s, -2);
              },
            }),
            e.extend(e.gamma, {
              pdf: function (t, i, u) {
                return t < 0
                  ? 0
                  : t === 0 && i === 1
                    ? 1 / u
                    : r.exp((i - 1) * r.log(t) - t / u - e.gammaln(i) - i * r.log(u));
              },
              cdf: function (t, i, u) {
                return t < 0 ? 0 : e.lowRegGamma(i, t / u);
              },
              inv: function (s, t, i) {
                return e.gammapinv(s, t) * i;
              },
              mean: function (s, t) {
                return s * t;
              },
              mode: function (t, i) {
                if (t > 1) return (t - 1) * i;
              },
              sample: function (t, i) {
                return e.randg(t) * i;
              },
              variance: function (t, i) {
                return t * i * i;
              },
            }),
            e.extend(e.invgamma, {
              pdf: function (t, i, u) {
                return t <= 0 ? 0 : r.exp(-(i + 1) * r.log(t) - u / t - e.gammaln(i) + i * r.log(u));
              },
              cdf: function (t, i, u) {
                return t <= 0 ? 0 : 1 - e.lowRegGamma(i, u / t);
              },
              inv: function (s, t, i) {
                return i / e.gammapinv(1 - s, t);
              },
              mean: function (s, t) {
                return s > 1 ? t / (s - 1) : void 0;
              },
              mode: function (t, i) {
                return i / (t + 1);
              },
              sample: function (t, i) {
                return i / e.randg(t);
              },
              variance: function (t, i) {
                if (!(t <= 2)) return (i * i) / ((t - 1) * (t - 1) * (t - 2));
              },
            }),
            e.extend(e.kumaraswamy, {
              pdf: function (t, i, u) {
                return t === 0 && i === 1
                  ? u
                  : t === 1 && u === 1
                    ? i
                    : r.exp(r.log(i) + r.log(u) + (i - 1) * r.log(t) + (u - 1) * r.log(1 - r.pow(t, i)));
              },
              cdf: function (t, i, u) {
                return t < 0 ? 0 : t > 1 ? 1 : 1 - r.pow(1 - r.pow(t, i), u);
              },
              inv: function (t, i, u) {
                return r.pow(1 - r.pow(1 - t, 1 / u), 1 / i);
              },
              mean: function (s, t) {
                return (t * e.gammafn(1 + 1 / s) * e.gammafn(t)) / e.gammafn(1 + 1 / s + t);
              },
              median: function (t, i) {
                return r.pow(1 - r.pow(2, -1 / i), 1 / t);
              },
              mode: function (t, i) {
                if (t >= 1 && i >= 1 && t !== 1 && i !== 1) return r.pow((t - 1) / (t * i - 1), 1 / t);
              },
              variance: function () {
                throw new Error("variance not yet implemented");
              },
            }),
            e.extend(e.lognormal, {
              pdf: function (t, i, u) {
                return t <= 0
                  ? 0
                  : r.exp(
                      -r.log(t) - 0.5 * r.log(2 * r.PI) - r.log(u) - r.pow(r.log(t) - i, 2) / (2 * u * u),
                    );
              },
              cdf: function (t, i, u) {
                return t < 0 ? 0 : 0.5 + 0.5 * e.erf((r.log(t) - i) / r.sqrt(2 * u * u));
              },
              inv: function (s, t, i) {
                return r.exp(-1.4142135623730951 * i * e.erfcinv(2 * s) + t);
              },
              mean: function (t, i) {
                return r.exp(t + (i * i) / 2);
              },
              median: function (t) {
                return r.exp(t);
              },
              mode: function (t, i) {
                return r.exp(t - i * i);
              },
              sample: function (t, i) {
                return r.exp(e.randn() * i + t);
              },
              variance: function (t, i) {
                return (r.exp(i * i) - 1) * r.exp(2 * t + i * i);
              },
            }),
            e.extend(e.noncentralt, {
              pdf: function (t, i, u) {
                var f = 1e-14;
                return r.abs(u) < f
                  ? e.studentt.pdf(t, i)
                  : r.abs(t) < f
                    ? r.exp(e.gammaln((i + 1) / 2) - (u * u) / 2 - 0.5 * r.log(r.PI * i) - e.gammaln(i / 2))
                    : (i / t) *
                      (e.noncentralt.cdf(t * r.sqrt(1 + 2 / i), i + 2, u) - e.noncentralt.cdf(t, i, u));
              },
              cdf: function (t, i, u) {
                var f = 1e-14,
                  d = 200;
                if (r.abs(u) < f) return e.studentt.cdf(t, i);
                var m = !1;
                t < 0 && ((m = !0), (u = -u));
                for (
                  var h = e.normal.cdf(-u, 0, 1),
                    p = f + 1,
                    v = p,
                    g = (t * t) / (t * t + i),
                    w = 0,
                    y = r.exp((-u * u) / 2),
                    b = r.exp((-u * u) / 2 - 0.5 * r.log(2) - e.gammaln(3 / 2)) * u;
                  w < d || v > f || p > f;

                )
                  (v = p),
                    w > 0 && ((y *= (u * u) / (2 * w)), (b *= (u * u) / (2 * (w + 1 / 2)))),
                    (p = y * e.beta.cdf(g, w + 0.5, i / 2) + b * e.beta.cdf(g, w + 1, i / 2)),
                    (h += 0.5 * p),
                    w++;
                return m ? 1 - h : h;
              },
            }),
            e.extend(e.normal, {
              pdf: function (t, i, u) {
                return r.exp(-0.5 * r.log(2 * r.PI) - r.log(u) - r.pow(t - i, 2) / (2 * u * u));
              },
              cdf: function (t, i, u) {
                return 0.5 * (1 + e.erf((t - i) / r.sqrt(2 * u * u)));
              },
              inv: function (s, t, i) {
                return -1.4142135623730951 * i * e.erfcinv(2 * s) + t;
              },
              mean: function (s) {
                return s;
              },
              median: function (t) {
                return t;
              },
              mode: function (s) {
                return s;
              },
              sample: function (t, i) {
                return e.randn() * i + t;
              },
              variance: function (s, t) {
                return t * t;
              },
            }),
            e.extend(e.pareto, {
              pdf: function (t, i, u) {
                return t < i ? 0 : (u * r.pow(i, u)) / r.pow(t, u + 1);
              },
              cdf: function (t, i, u) {
                return t < i ? 0 : 1 - r.pow(i / t, u);
              },
              inv: function (t, i, u) {
                return i / r.pow(1 - t, 1 / u);
              },
              mean: function (t, i) {
                if (!(i <= 1)) return (i * r.pow(t, i)) / (i - 1);
              },
              median: function (t, i) {
                return t * (i * r.SQRT2);
              },
              mode: function (t) {
                return t;
              },
              variance: function (s, t) {
                if (!(t <= 2)) return (s * s * t) / (r.pow(t - 1, 2) * (t - 2));
              },
            }),
            e.extend(e.studentt, {
              pdf: function (t, i) {
                return (
                  (i = i > 1e100 ? 1e100 : i),
                  (1 / (r.sqrt(i) * e.betafn(0.5, i / 2))) * r.pow(1 + (t * t) / i, -((i + 1) / 2))
                );
              },
              cdf: function (t, i) {
                var u = i / 2;
                return e.ibeta((t + r.sqrt(t * t + i)) / (2 * r.sqrt(t * t + i)), u, u);
              },
              inv: function (s, t) {
                var i = e.ibetainv(2 * r.min(s, 1 - s), 0.5 * t, 0.5);
                return (i = r.sqrt((t * (1 - i)) / i)), s > 0.5 ? i : -i;
              },
              mean: function (t) {
                return t > 1 ? 0 : void 0;
              },
              median: function () {
                return 0;
              },
              mode: function () {
                return 0;
              },
              sample: function (t) {
                return e.randn() * r.sqrt(t / (2 * e.randg(t / 2)));
              },
              variance: function (t) {
                return t > 2 ? t / (t - 2) : t > 1 ? 1 / 0 : void 0;
              },
            }),
            e.extend(e.weibull, {
              pdf: function (t, i, u) {
                return t < 0 || i < 0 || u < 0
                  ? 0
                  : (u / i) * r.pow(t / i, u - 1) * r.exp(-r.pow(t / i, u));
              },
              cdf: function (t, i, u) {
                return t < 0 ? 0 : 1 - r.exp(-r.pow(t / i, u));
              },
              inv: function (s, t, i) {
                return t * r.pow(-r.log(1 - s), 1 / i);
              },
              mean: function (s, t) {
                return s * e.gammafn(1 + 1 / t);
              },
              median: function (t, i) {
                return t * r.pow(r.log(2), 1 / i);
              },
              mode: function (t, i) {
                return i <= 1 ? 0 : t * r.pow((i - 1) / i, 1 / i);
              },
              sample: function (t, i) {
                return t * r.pow(-r.log(e._random_fn()), 1 / i);
              },
              variance: function (t, i) {
                return t * t * e.gammafn(1 + 2 / i) - r.pow(e.weibull.mean(t, i), 2);
              },
            }),
            e.extend(e.uniform, {
              pdf: function (t, i, u) {
                return t < i || t > u ? 0 : 1 / (u - i);
              },
              cdf: function (t, i, u) {
                return t < i ? 0 : t < u ? (t - i) / (u - i) : 1;
              },
              inv: function (s, t, i) {
                return t + s * (i - t);
              },
              mean: function (t, i) {
                return 0.5 * (t + i);
              },
              median: function (t, i) {
                return e.mean(t, i);
              },
              mode: function () {
                throw new Error("mode is not yet implemented");
              },
              sample: function (t, i) {
                return t / 2 + i / 2 + (i / 2 - t / 2) * (2 * e._random_fn() - 1);
              },
              variance: function (t, i) {
                return r.pow(i - t, 2) / 12;
              },
            });
          function o(s, t, i, u) {
            for (var f = 0, d = 1, m = 1, h = 1, p = 0, v = 0, g; r.abs((m - v) / m) > u; )
              (v = m),
                (g = (-(t + p) * (t + i + p) * s) / (t + 2 * p) / (t + 2 * p + 1)),
                (f = m + g * f),
                (d = h + g * d),
                (p = p + 1),
                (g = (p * (i - p) * s) / (t + 2 * p - 1) / (t + 2 * p)),
                (m = f + g * m),
                (h = d + g * h),
                (f = f / h),
                (d = d / h),
                (m = m / h),
                (h = 1);
            return m / t;
          }
          e.extend(e.binomial, {
            pdf: function (t, i, u) {
              return u === 0 || u === 1
                ? i * u === t
                  ? 1
                  : 0
                : e.combination(i, t) * r.pow(u, t) * r.pow(1 - u, i - t);
            },
            cdf: function (t, i, u) {
              var f,
                d = 1e-10;
              if (t < 0) return 0;
              if (t >= i) return 1;
              if (u < 0 || u > 1 || i <= 0) return NaN;
              t = r.floor(t);
              var m = u,
                h = t + 1,
                p = i - t,
                v = h + p,
                g = r.exp(e.gammaln(v) - e.gammaln(p) - e.gammaln(h) + h * r.log(m) + p * r.log(1 - m));
              return (
                m < (h + 1) / (v + 2) ? (f = g * o(m, h, p, d)) : (f = 1 - g * o(1 - m, p, h, d)),
                r.round((1 - f) * (1 / d)) / (1 / d)
              );
            },
          }),
            e.extend(e.negbin, {
              pdf: function (t, i, u) {
                return t !== t >>> 0
                  ? !1
                  : t < 0
                    ? 0
                    : e.combination(t + i - 1, i - 1) * r.pow(1 - u, t) * r.pow(u, i);
              },
              cdf: function (t, i, u) {
                var f = 0,
                  d = 0;
                if (t < 0) return 0;
                for (; d <= t; d++) f += e.negbin.pdf(d, i, u);
                return f;
              },
            }),
            e.extend(e.hypgeom, {
              pdf: function (t, i, u, f) {
                if ((t !== t) | 0) return !1;
                if (t < 0 || t < u - (i - f)) return 0;
                if (t > f || t > u) return 0;
                if (u * 2 > i)
                  return f * 2 > i
                    ? e.hypgeom.pdf(i - u - f + t, i, i - u, i - f)
                    : e.hypgeom.pdf(f - t, i, i - u, f);
                if (f * 2 > i) return e.hypgeom.pdf(u - t, i, u, i - f);
                if (u < f) return e.hypgeom.pdf(t, i, f, u);
                for (var d = 1, m = 0, h = 0; h < t; h++) {
                  for (; d > 1 && m < f; ) (d *= 1 - u / (i - m)), m++;
                  d *= ((f - h) * (u - h)) / ((h + 1) * (i - u - f + h + 1));
                }
                for (; m < f; m++) d *= 1 - u / (i - m);
                return r.min(1, r.max(0, d));
              },
              cdf: function (t, i, u, f) {
                if (t < 0 || t < u - (i - f)) return 0;
                if (t >= f || t >= u) return 1;
                if (u * 2 > i)
                  return f * 2 > i
                    ? e.hypgeom.cdf(i - u - f + t, i, i - u, i - f)
                    : 1 - e.hypgeom.cdf(f - t - 1, i, i - u, f);
                if (f * 2 > i) return 1 - e.hypgeom.cdf(u - t - 1, i, u, i - f);
                if (u < f) return e.hypgeom.cdf(t, i, f, u);
                for (var d = 1, m = 1, h = 0, p = 0; p < t; p++) {
                  for (; d > 1 && h < f; ) {
                    var v = 1 - u / (i - h);
                    (m *= v), (d *= v), h++;
                  }
                  (m *= ((f - p) * (u - p)) / ((p + 1) * (i - u - f + p + 1))), (d += m);
                }
                for (; h < f; h++) d *= 1 - u / (i - h);
                return r.min(1, r.max(0, d));
              },
            }),
            e.extend(e.poisson, {
              pdf: function (t, i) {
                return i < 0 || t % 1 !== 0 || t < 0 ? 0 : (r.pow(i, t) * r.exp(-i)) / e.factorial(t);
              },
              cdf: function (t, i) {
                var u = [],
                  f = 0;
                if (t < 0) return 0;
                for (; f <= t; f++) u.push(e.poisson.pdf(f, i));
                return e.sum(u);
              },
              mean: function (s) {
                return s;
              },
              variance: function (s) {
                return s;
              },
              sampleSmall: function (t) {
                var i = 1,
                  u = 0,
                  f = r.exp(-t);
                do u++, (i *= e._random_fn());
                while (i > f);
                return u - 1;
              },
              sampleLarge: function (t) {
                var i = t,
                  u,
                  f,
                  d,
                  m,
                  h,
                  p,
                  v,
                  g,
                  w,
                  y;
                for (
                  m = r.sqrt(i),
                    h = r.log(i),
                    v = 0.931 + 2.53 * m,
                    p = -0.059 + 0.02483 * v,
                    g = 1.1239 + 1.1328 / (v - 3.4),
                    w = 0.9277 - 3.6224 / (v - 2);
                  ;

                ) {
                  if (
                    ((f = r.random() - 0.5),
                    (d = r.random()),
                    (y = 0.5 - r.abs(f)),
                    (u = r.floor(((2 * p) / y + v) * f + i + 0.43)),
                    y >= 0.07 && d <= w)
                  )
                    return u;
                  if (
                    !(u < 0 || (y < 0.013 && d > y)) &&
                    r.log(d) + r.log(g) - r.log(p / (y * y) + v) <= -i + u * h - e.loggam(u + 1)
                  )
                    return u;
                }
              },
              sample: function (t) {
                return t < 10 ? this.sampleSmall(t) : this.sampleLarge(t);
              },
            }),
            e.extend(e.triangular, {
              pdf: function (t, i, u, f) {
                return u <= i || f < i || f > u
                  ? NaN
                  : t < i || t > u
                    ? 0
                    : t < f
                      ? (2 * (t - i)) / ((u - i) * (f - i))
                      : t === f
                        ? 2 / (u - i)
                        : (2 * (u - t)) / ((u - i) * (u - f));
              },
              cdf: function (t, i, u, f) {
                return u <= i || f < i || f > u
                  ? NaN
                  : t <= i
                    ? 0
                    : t >= u
                      ? 1
                      : t <= f
                        ? r.pow(t - i, 2) / ((u - i) * (f - i))
                        : 1 - r.pow(u - t, 2) / ((u - i) * (u - f));
              },
              inv: function (t, i, u, f) {
                return u <= i || f < i || f > u
                  ? NaN
                  : t <= (f - i) / (u - i)
                    ? i + (u - i) * r.sqrt(t * ((f - i) / (u - i)))
                    : i + (u - i) * (1 - r.sqrt((1 - t) * (1 - (f - i) / (u - i))));
              },
              mean: function (t, i, u) {
                return (t + i + u) / 3;
              },
              median: function (t, i, u) {
                if (u <= (t + i) / 2) return i - r.sqrt((i - t) * (i - u)) / r.sqrt(2);
                if (u > (t + i) / 2) return t + r.sqrt((i - t) * (u - t)) / r.sqrt(2);
              },
              mode: function (t, i, u) {
                return u;
              },
              sample: function (t, i, u) {
                var f = e._random_fn();
                return f < (u - t) / (i - t)
                  ? t + r.sqrt(f * (i - t) * (u - t))
                  : i - r.sqrt((1 - f) * (i - t) * (i - u));
              },
              variance: function (t, i, u) {
                return (t * t + i * i + u * u - t * i - t * u - i * u) / 18;
              },
            }),
            e.extend(e.arcsine, {
              pdf: function (t, i, u) {
                return u <= i
                  ? NaN
                  : t <= i || t >= u
                    ? 0
                    : (2 / r.PI) * r.pow(r.pow(u - i, 2) - r.pow(2 * t - i - u, 2), -0.5);
              },
              cdf: function (t, i, u) {
                return t < i ? 0 : t < u ? (2 / r.PI) * r.asin(r.sqrt((t - i) / (u - i))) : 1;
              },
              inv: function (s, t, i) {
                return t + (0.5 - 0.5 * r.cos(r.PI * s)) * (i - t);
              },
              mean: function (t, i) {
                return i <= t ? NaN : (t + i) / 2;
              },
              median: function (t, i) {
                return i <= t ? NaN : (t + i) / 2;
              },
              mode: function () {
                throw new Error("mode is not yet implemented");
              },
              sample: function (t, i) {
                return (t + i) / 2 + ((i - t) / 2) * r.sin(2 * r.PI * e.uniform.sample(0, 1));
              },
              variance: function (t, i) {
                return i <= t ? NaN : r.pow(i - t, 2) / 8;
              },
            });
          function a(s) {
            return s / r.abs(s);
          }
          e.extend(e.laplace, {
            pdf: function (t, i, u) {
              return u <= 0 ? 0 : r.exp(-r.abs(t - i) / u) / (2 * u);
            },
            cdf: function (t, i, u) {
              return u <= 0 ? 0 : t < i ? 0.5 * r.exp((t - i) / u) : 1 - 0.5 * r.exp(-(t - i) / u);
            },
            mean: function (s) {
              return s;
            },
            median: function (s) {
              return s;
            },
            mode: function (s) {
              return s;
            },
            variance: function (s, t) {
              return 2 * t * t;
            },
            sample: function (t, i) {
              var u = e._random_fn() - 0.5;
              return t - i * a(u) * r.log(1 - 2 * r.abs(u));
            },
          });
          function l(s, t, i) {
            var u = 12,
              f = 6,
              d = -30,
              m = -50,
              h = 60,
              p = 8,
              v = 3,
              g = 2,
              w = 3,
              y = [
                0.9815606342467192, 0.9041172563704749, 0.7699026741943047, 0.5873179542866175,
                0.3678314989981802, 0.1252334085114689,
              ],
              b = [
                0.04717533638651183, 0.10693932599531843, 0.16007832854334622, 0.20316742672306592,
                0.2334925365383548, 0.24914704581340277,
              ],
              E = s * 0.5;
            if (E >= p) return 1;
            var N = 2 * e.normal.cdf(E, 0, 1, 1, 0) - 1;
            N >= r.exp(m / i) ? (N = r.pow(N, i)) : (N = 0);
            var C;
            s > v ? (C = g) : (C = w);
            for (var k = E, B = (p - E) / C, se = k + B, V = 0, J = i - 1, de = 1; de <= C; de++) {
              for (var Ie = 0, H = 0.5 * (se + k), O = 0.5 * (se - k), qe = 1; qe <= u; qe++) {
                var ke, Pe;
                f < qe ? ((ke = u - qe + 1), (Pe = y[ke - 1])) : ((ke = qe), (Pe = -y[ke - 1]));
                var Je = O * Pe,
                  ae = H + Je,
                  fn = ae * ae;
                if (fn > h) break;
                var Un = 2 * e.normal.cdf(ae, 0, 1, 1, 0),
                  Wr = 2 * e.normal.cdf(ae, s, 1, 1, 0),
                  En = Un * 0.5 - Wr * 0.5;
                En >= r.exp(d / J) && ((En = b[ke - 1] * r.exp(-(0.5 * fn)) * r.pow(En, J)), (Ie += En));
              }
              (Ie *= (2 * O * i) / r.sqrt(2 * r.PI)), (V += Ie), (k = se), (se += B);
            }
            return (N += V), N <= r.exp(d / t) ? 0 : ((N = r.pow(N, t)), N >= 1 ? 1 : N);
          }
          function c(s, t, i) {
            var u = 0.322232421088,
              f = 0.099348462606,
              d = -1,
              m = 0.588581570495,
              h = -0.342242088547,
              p = 0.531103462366,
              v = -0.204231210125,
              g = 0.10353775285,
              w = -453642210148e-16,
              y = 0.0038560700634,
              b = 0.8832,
              E = 0.2368,
              N = 1.214,
              C = 1.208,
              k = 1.4142,
              B = 120,
              se = 0.5 - 0.5 * s,
              V = r.sqrt(r.log(1 / (se * se))),
              J = V + ((((V * w + v) * V + h) * V + d) * V + u) / ((((V * y + g) * V + p) * V + m) * V + f);
            i < B && (J += (J * J * J + J) / i / 4);
            var de = b - E * J;
            return i < B && (de += -N / i + (C * J) / i), J * (de * r.log(t - 1) + k);
          }
          e.extend(e.tukey, {
            cdf: function (t, i, u) {
              var f = 1,
                d = i,
                m = 16,
                h = 8,
                p = -30,
                v = 1e-14,
                g = 100,
                w = 800,
                y = 5e3,
                b = 25e3,
                E = 1,
                N = 0.5,
                C = 0.25,
                k = 0.125,
                B = [
                  0.9894009349916499, 0.9445750230732326, 0.8656312023878318, 0.755404408355003,
                  0.6178762444026438, 0.45801677765722737, 0.2816035507792589, 0.09501250983763744,
                ],
                se = [
                  0.027152459411754096, 0.062253523938647894, 0.09515851168249279, 0.12462897125553388,
                  0.14959598881657674, 0.16915651939500254, 0.18260341504492358, 0.1894506104550685,
                ];
              if (t <= 0) return 0;
              if (u < 2 || f < 1 || d < 2) return NaN;
              if (!Number.isFinite(t)) return 1;
              if (u > b) return l(t, f, d);
              var V = u * 0.5,
                J = V * r.log(u) - u * r.log(2) - e.gammaln(V),
                de = V - 1,
                Ie = u * 0.25,
                H;
              u <= g ? (H = E) : u <= w ? (H = N) : u <= y ? (H = C) : (H = k), (J += r.log(H));
              for (var O = 0, qe = 1; qe <= 50; qe++) {
                for (var ke = 0, Pe = (2 * qe - 1) * H, Je = 1; Je <= m; Je++) {
                  var ae, fn;
                  h < Je
                    ? ((ae = Je - h - 1), (fn = J + de * r.log(Pe + B[ae] * H) - (B[ae] * H + Pe) * Ie))
                    : ((ae = Je - 1), (fn = J + de * r.log(Pe - B[ae] * H) + (B[ae] * H - Pe) * Ie));
                  var Un;
                  if (fn >= p) {
                    h < Je
                      ? (Un = t * r.sqrt((B[ae] * H + Pe) * 0.5))
                      : (Un = t * r.sqrt((-(B[ae] * H) + Pe) * 0.5));
                    var Wr = l(Un, f, d),
                      En = Wr * se[ae] * r.exp(fn);
                    ke += En;
                  }
                }
                if (qe * H >= 1 && ke <= v) break;
                O += ke;
              }
              if (ke > v) throw new Error("tukey.cdf failed to converge");
              return O > 1 && (O = 1), O;
            },
            inv: function (s, t, i) {
              var u = 1,
                f = t,
                d = 1e-4,
                m = 50;
              if (i < 2 || u < 1 || f < 2) return NaN;
              if (s < 0 || s > 1) return NaN;
              if (s === 0) return 0;
              if (s === 1) return 1 / 0;
              var h = c(s, f, i),
                p = e.tukey.cdf(h, t, i) - s,
                v;
              p > 0 ? (v = r.max(0, h - 1)) : (v = h + 1);
              for (var g = e.tukey.cdf(v, t, i) - s, w, y = 1; y < m; y++) {
                (w = v - (g * (v - h)) / (g - p)),
                  (p = g),
                  (h = v),
                  w < 0 && ((w = 0), (g = -s)),
                  (g = e.tukey.cdf(w, t, i) - s),
                  (v = w);
                var b = r.abs(v - h);
                if (b < d) return w;
              }
              throw new Error("tukey.inv failed to converge");
            },
          });
        })(n, Math),
        (function (e, r) {
          var o = Array.prototype.push,
            a = e.utils.isArray;
          function l(c) {
            return a(c) || c instanceof e;
          }
          e.extend({
            add: function (s, t) {
              return l(t)
                ? (l(t[0]) || (t = [t]),
                  e.map(s, function (i, u, f) {
                    return i + t[u][f];
                  }))
                : e.map(s, function (i) {
                    return i + t;
                  });
            },
            subtract: function (s, t) {
              return l(t)
                ? (l(t[0]) || (t = [t]),
                  e.map(s, function (i, u, f) {
                    return i - t[u][f] || 0;
                  }))
                : e.map(s, function (i) {
                    return i - t;
                  });
            },
            divide: function (s, t) {
              return l(t)
                ? (l(t[0]) || (t = [t]), e.multiply(s, e.inv(t)))
                : e.map(s, function (i) {
                    return i / t;
                  });
            },
            multiply: function (s, t) {
              var i, u, f, d, m, h, p, v;
              if (s.length === void 0 && t.length === void 0) return s * t;
              if (
                ((m = s.length),
                (h = s[0].length),
                (p = e.zeros(m, (f = l(t) ? t[0].length : h))),
                (v = 0),
                l(t))
              ) {
                for (; v < f; v++)
                  for (i = 0; i < m; i++) {
                    for (d = 0, u = 0; u < h; u++) d += s[i][u] * t[u][v];
                    p[i][v] = d;
                  }
                return m === 1 && v === 1 ? p[0][0] : p;
              }
              return e.map(s, function (g) {
                return g * t;
              });
            },
            outer: function (s, t) {
              return e.multiply(
                s.map(function (i) {
                  return [i];
                }),
                [t],
              );
            },
            dot: function (s, t) {
              l(s[0]) || (s = [s]), l(t[0]) || (t = [t]);
              for (
                var i = s[0].length === 1 && s.length !== 1 ? e.transpose(s) : s,
                  u = t[0].length === 1 && t.length !== 1 ? e.transpose(t) : t,
                  f = [],
                  d = 0,
                  m = i.length,
                  h = i[0].length,
                  p,
                  v;
                d < m;
                d++
              ) {
                for (f[d] = [], p = 0, v = 0; v < h; v++) p += i[d][v] * u[d][v];
                f[d] = p;
              }
              return f.length === 1 ? f[0] : f;
            },
            pow: function (s, t) {
              return e.map(s, function (i) {
                return r.pow(i, t);
              });
            },
            exp: function (s) {
              return e.map(s, function (t) {
                return r.exp(t);
              });
            },
            log: function (s) {
              return e.map(s, function (t) {
                return r.log(t);
              });
            },
            abs: function (s) {
              return e.map(s, function (t) {
                return r.abs(t);
              });
            },
            norm: function (s, t) {
              var i = 0,
                u = 0;
              for (isNaN(t) && (t = 2), l(s[0]) && (s = s[0]); u < s.length; u++)
                i += r.pow(r.abs(s[u]), t);
              return r.pow(i, 1 / t);
            },
            angle: function (s, t) {
              return r.acos(e.dot(s, t) / (e.norm(s) * e.norm(t)));
            },
            aug: function (s, t) {
              var i = [],
                u;
              for (u = 0; u < s.length; u++) i.push(s[u].slice());
              for (u = 0; u < i.length; u++) o.apply(i[u], t[u]);
              return i;
            },
            inv: function (s) {
              for (
                var t = s.length,
                  i = s[0].length,
                  u = e.identity(t, i),
                  f = e.gauss_jordan(s, u),
                  d = [],
                  m = 0,
                  h;
                m < t;
                m++
              )
                for (d[m] = [], h = i; h < f[0].length; h++) d[m][h - i] = f[m][h];
              return d;
            },
            det: function c(s) {
              if (s.length === 2) return s[0][0] * s[1][1] - s[0][1] * s[1][0];
              for (var t = 0, i = 0; i < s.length; i++) {
                for (var u = [], f = 1; f < s.length; f++) {
                  u[f - 1] = [];
                  for (var d = 0; d < s.length; d++)
                    d < i ? (u[f - 1][d] = s[f][d]) : d > i && (u[f - 1][d - 1] = s[f][d]);
                }
                var m = i % 2 ? -1 : 1;
                t += c(u) * s[0][i] * m;
              }
              return t;
            },
            gauss_elimination: function (s, t) {
              var i = 0,
                u = 0,
                f = s.length,
                d = s[0].length,
                m = 1,
                h = 0,
                p = [],
                v,
                g,
                w,
                y;
              for (s = e.aug(s, t), v = s[0].length, i = 0; i < f; i++) {
                for (g = s[i][i], u = i, y = i + 1; y < d; y++)
                  g < r.abs(s[y][i]) && ((g = s[y][i]), (u = y));
                if (u != i) for (y = 0; y < v; y++) (w = s[i][y]), (s[i][y] = s[u][y]), (s[u][y] = w);
                for (u = i + 1; u < f; u++)
                  for (m = s[u][i] / s[i][i], y = i; y < v; y++) s[u][y] = s[u][y] - m * s[i][y];
              }
              for (i = f - 1; i >= 0; i--) {
                for (h = 0, u = i + 1; u <= f - 1; u++) h = h + p[u] * s[i][u];
                p[i] = (s[i][v - 1] - h) / s[i][i];
              }
              return p;
            },
            gauss_jordan: function (s, t) {
              var i = e.aug(s, t),
                u = i.length,
                f = i[0].length,
                d = 0,
                m,
                h,
                p;
              for (h = 0; h < u; h++) {
                var v = h;
                for (p = h + 1; p < u; p++) r.abs(i[p][h]) > r.abs(i[v][h]) && (v = p);
                var g = i[h];
                for (i[h] = i[v], i[v] = g, p = h + 1; p < u; p++)
                  for (d = i[p][h] / i[h][h], m = h; m < f; m++) i[p][m] -= i[h][m] * d;
              }
              for (h = u - 1; h >= 0; h--) {
                for (d = i[h][h], p = 0; p < h; p++)
                  for (m = f - 1; m > h - 1; m--) i[p][m] -= (i[h][m] * i[p][h]) / d;
                for (i[h][h] /= d, m = u; m < f; m++) i[h][m] /= d;
              }
              return i;
            },
            triaUpSolve: function (s, t) {
              var i = s[0].length,
                u = e.zeros(1, i)[0],
                f,
                d = !1;
              return (
                t[0].length != null &&
                  ((t = t.map(function (m) {
                    return m[0];
                  })),
                  (d = !0)),
                e.arange(i - 1, -1, -1).forEach(function (m) {
                  (f = e.arange(m + 1, i).map(function (h) {
                    return u[h] * s[m][h];
                  })),
                    (u[m] = (t[m] - e.sum(f)) / s[m][m]);
                }),
                d
                  ? u.map(function (m) {
                      return [m];
                    })
                  : u
              );
            },
            triaLowSolve: function (s, t) {
              var i = s[0].length,
                u = e.zeros(1, i)[0],
                f,
                d = !1;
              return (
                t[0].length != null &&
                  ((t = t.map(function (m) {
                    return m[0];
                  })),
                  (d = !0)),
                e.arange(i).forEach(function (m) {
                  (f = e.arange(m).map(function (h) {
                    return s[m][h] * u[h];
                  })),
                    (u[m] = (t[m] - e.sum(f)) / s[m][m]);
                }),
                d
                  ? u.map(function (m) {
                      return [m];
                    })
                  : u
              );
            },
            lu: function (s) {
              var t = s.length,
                i = e.identity(t),
                u = e.zeros(s.length, s[0].length),
                f;
              return (
                e.arange(t).forEach(function (d) {
                  u[0][d] = s[0][d];
                }),
                e.arange(1, t).forEach(function (d) {
                  e.arange(d).forEach(function (m) {
                    (f = e.arange(m).map(function (h) {
                      return i[d][h] * u[h][m];
                    })),
                      (i[d][m] = (s[d][m] - e.sum(f)) / u[m][m]);
                  }),
                    e.arange(d, t).forEach(function (m) {
                      (f = e.arange(d).map(function (h) {
                        return i[d][h] * u[h][m];
                      })),
                        (u[d][m] = s[f.length][m] - e.sum(f));
                    });
                }),
                [i, u]
              );
            },
            cholesky: function (s) {
              var t = s.length,
                i = e.zeros(s.length, s[0].length),
                u;
              return (
                e.arange(t).forEach(function (f) {
                  (u = e.arange(f).map(function (d) {
                    return r.pow(i[f][d], 2);
                  })),
                    (i[f][f] = r.sqrt(s[f][f] - e.sum(u))),
                    e.arange(f + 1, t).forEach(function (d) {
                      (u = e.arange(f).map(function (m) {
                        return i[f][m] * i[d][m];
                      })),
                        (i[d][f] = (s[f][d] - e.sum(u)) / i[f][f]);
                    });
                }),
                i
              );
            },
            gauss_jacobi: function (s, t, i, u) {
              for (var f = 0, d = 0, m = s.length, h = [], p = [], v = [], g, w, y, b; f < m; f++)
                for (h[f] = [], p[f] = [], v[f] = [], d = 0; d < m; d++)
                  f > d
                    ? ((h[f][d] = s[f][d]), (p[f][d] = v[f][d] = 0))
                    : f < d
                      ? ((p[f][d] = s[f][d]), (h[f][d] = v[f][d] = 0))
                      : ((v[f][d] = s[f][d]), (h[f][d] = p[f][d] = 0));
              for (
                y = e.multiply(e.multiply(e.inv(v), e.add(h, p)), -1),
                  w = e.multiply(e.inv(v), t),
                  g = i,
                  b = e.add(e.multiply(y, i), w),
                  f = 2;
                r.abs(e.norm(e.subtract(b, g))) > u;

              )
                (g = b), (b = e.add(e.multiply(y, g), w)), f++;
              return b;
            },
            gauss_seidel: function (s, t, i, u) {
              for (var f = 0, d = s.length, m = [], h = [], p = [], v, g, w, y, b; f < d; f++)
                for (m[f] = [], h[f] = [], p[f] = [], v = 0; v < d; v++)
                  f > v
                    ? ((m[f][v] = s[f][v]), (h[f][v] = p[f][v] = 0))
                    : f < v
                      ? ((h[f][v] = s[f][v]), (m[f][v] = p[f][v] = 0))
                      : ((p[f][v] = s[f][v]), (m[f][v] = h[f][v] = 0));
              for (
                y = e.multiply(e.multiply(e.inv(e.add(p, m)), h), -1),
                  w = e.multiply(e.inv(e.add(p, m)), t),
                  g = i,
                  b = e.add(e.multiply(y, i), w),
                  f = 2;
                r.abs(e.norm(e.subtract(b, g))) > u;

              )
                (g = b), (b = e.add(e.multiply(y, g), w)), (f = f + 1);
              return b;
            },
            SOR: function (s, t, i, u, f) {
              for (var d = 0, m = s.length, h = [], p = [], v = [], g, w, y, b, E; d < m; d++)
                for (h[d] = [], p[d] = [], v[d] = [], g = 0; g < m; g++)
                  d > g
                    ? ((h[d][g] = s[d][g]), (p[d][g] = v[d][g] = 0))
                    : d < g
                      ? ((p[d][g] = s[d][g]), (h[d][g] = v[d][g] = 0))
                      : ((v[d][g] = s[d][g]), (h[d][g] = p[d][g] = 0));
              for (
                b = e.multiply(
                  e.inv(e.add(v, e.multiply(h, f))),
                  e.subtract(e.multiply(v, 1 - f), e.multiply(p, f)),
                ),
                  y = e.multiply(e.multiply(e.inv(e.add(v, e.multiply(h, f))), t), f),
                  w = i,
                  E = e.add(e.multiply(b, i), y),
                  d = 2;
                r.abs(e.norm(e.subtract(E, w))) > u;

              )
                (w = E), (E = e.add(e.multiply(b, w), y)), d++;
              return E;
            },
            householder: function (s) {
              for (
                var t = s.length, i = s[0].length, u = 0, f = [], d = [], m, h, p, v, g;
                u < t - 1;
                u++
              ) {
                for (m = 0, v = u + 1; v < i; v++) m += s[v][u] * s[v][u];
                for (
                  g = s[u + 1][u] > 0 ? -1 : 1,
                    m = g * r.sqrt(m),
                    h = r.sqrt((m * m - s[u + 1][u] * m) / 2),
                    f = e.zeros(t, 1),
                    f[u + 1][0] = (s[u + 1][u] - m) / (2 * h),
                    p = u + 2;
                  p < t;
                  p++
                )
                  f[p][0] = s[p][u] / (2 * h);
                (d = e.subtract(e.identity(t, i), e.multiply(e.multiply(f, e.transpose(f)), 2))),
                  (s = e.multiply(d, e.multiply(s, d)));
              }
              return s;
            },
            QR: (function () {
              var c = e.sum,
                s = e.arange;
              function t(i) {
                var u = i.length,
                  f = i[0].length,
                  d = e.zeros(f, f);
                i = e.copy(i);
                var m, h, p;
                for (h = 0; h < f; h++) {
                  for (
                    d[h][h] = r.sqrt(
                      c(
                        s(u).map(function (v) {
                          return i[v][h] * i[v][h];
                        }),
                      ),
                    ),
                      m = 0;
                    m < u;
                    m++
                  )
                    i[m][h] = i[m][h] / d[h][h];
                  for (p = h + 1; p < f; p++)
                    for (
                      d[h][p] = c(
                        s(u).map(function (v) {
                          return i[v][h] * i[v][p];
                        }),
                      ),
                        m = 0;
                      m < u;
                      m++
                    )
                      i[m][p] = i[m][p] - i[m][h] * d[h][p];
                }
                return [i, d];
              }
              return t;
            })(),
            lstsq: (function () {
              function c(t) {
                t = e.copy(t);
                var i = t.length,
                  u = e.identity(i);
                return (
                  e.arange(i - 1, -1, -1).forEach(function (f) {
                    e.sliceAssign(u, { row: f }, e.divide(e.slice(u, { row: f }), t[f][f])),
                      e.sliceAssign(t, { row: f }, e.divide(e.slice(t, { row: f }), t[f][f])),
                      e.arange(f).forEach(function (d) {
                        var m = e.multiply(t[d][f], -1),
                          h = e.slice(t, { row: d }),
                          p = e.multiply(e.slice(t, { row: f }), m);
                        e.sliceAssign(t, { row: d }, e.add(h, p));
                        var v = e.slice(u, { row: d }),
                          g = e.multiply(e.slice(u, { row: f }), m);
                        e.sliceAssign(u, { row: d }, e.add(v, g));
                      });
                  }),
                  u
                );
              }
              function s(t, i) {
                var u = !1;
                i[0].length === void 0 &&
                  ((i = i.map(function (b) {
                    return [b];
                  })),
                  (u = !0));
                var f = e.QR(t),
                  d = f[0],
                  m = f[1],
                  h = t[0].length,
                  p = e.slice(d, { col: { end: h } }),
                  v = e.slice(m, { row: { end: h } }),
                  g = c(v),
                  w = e.transpose(p);
                w[0].length === void 0 && (w = [w]);
                var y = e.multiply(e.multiply(g, w), i);
                return (
                  y.length === void 0 && (y = [[y]]),
                  u
                    ? y.map(function (b) {
                        return b[0];
                      })
                    : y
                );
              }
              return s;
            })(),
            jacobi: function (s) {
              for (
                var t = 1, i = s.length, u = e.identity(i, i), f = [], d, m, h, p, v, g, w, y;
                t === 1;

              ) {
                for (g = s[0][1], p = 0, v = 1, m = 0; m < i; m++)
                  for (h = 0; h < i; h++)
                    m != h && g < r.abs(s[m][h]) && ((g = r.abs(s[m][h])), (p = m), (v = h));
                for (
                  s[p][p] === s[v][v]
                    ? (w = s[p][v] > 0 ? r.PI / 4 : -r.PI / 4)
                    : (w = r.atan((2 * s[p][v]) / (s[p][p] - s[v][v])) / 2),
                    y = e.identity(i, i),
                    y[p][p] = r.cos(w),
                    y[p][v] = -r.sin(w),
                    y[v][p] = r.sin(w),
                    y[v][v] = r.cos(w),
                    u = e.multiply(u, y),
                    d = e.multiply(e.multiply(e.inv(y), s), y),
                    s = d,
                    t = 0,
                    m = 1;
                  m < i;
                  m++
                )
                  for (h = 1; h < i; h++) m != h && r.abs(s[m][h]) > 0.001 && (t = 1);
              }
              for (m = 0; m < i; m++) f.push(s[m][m]);
              return [u, f];
            },
            rungekutta: function (s, t, i, u, f, d) {
              var m, h, p, v, g;
              if (d === 2)
                for (; u <= i; )
                  (m = t * s(u, f)), (h = t * s(u + t, f + m)), (p = f + (m + h) / 2), (f = p), (u = u + t);
              if (d === 4)
                for (; u <= i; )
                  (m = t * s(u, f)),
                    (h = t * s(u + t / 2, f + m / 2)),
                    (v = t * s(u + t / 2, f + h / 2)),
                    (g = t * s(u + t, f + v)),
                    (p = f + (m + 2 * h + 2 * v + g) / 6),
                    (f = p),
                    (u = u + t);
              return f;
            },
            romberg: function (s, t, i, u) {
              for (var f = 0, d = (i - t) / 2, m = [], h = [], p = [], v, g, w, y, b; f < u / 2; ) {
                for (b = s(t), w = t, y = 0; w <= i; w = w + d, y++) m[y] = w;
                for (v = m.length, w = 1; w < v - 1; w++) b += (w % 2 !== 0 ? 4 : 2) * s(m[w]);
                (b = (d / 3) * (b + s(i))), (p[f] = b), (d /= 2), f++;
              }
              for (g = p.length, v = 1; g !== 1; ) {
                for (w = 0; w < g - 1; w++) h[w] = (r.pow(4, v) * p[w + 1] - p[w]) / (r.pow(4, v) - 1);
                (g = h.length), (p = h), (h = []), v++;
              }
              return p;
            },
            richardson: function (s, t, i, u) {
              function f(E, N) {
                for (var C = 0, k = E.length, B; C < k; C++) E[C] === N && (B = C);
                return B;
              }
              for (var d = r.abs(i - s[f(s, i) + 1]), m = 0, h = [], p = [], v, g, w, y, b; u >= d; )
                (v = f(s, i + u)),
                  (g = f(s, i)),
                  (h[m] = (t[v] - 2 * t[g] + t[2 * g - v]) / (u * u)),
                  (u /= 2),
                  m++;
              for (y = h.length, w = 1; y != 1; ) {
                for (b = 0; b < y - 1; b++) p[b] = (r.pow(4, w) * h[b + 1] - h[b]) / (r.pow(4, w) - 1);
                (y = p.length), (h = p), (p = []), w++;
              }
              return h;
            },
            simpson: function (s, t, i, u) {
              for (var f = (i - t) / u, d = s(t), m = [], h = t, p = 0, v = 1, g; h <= i; h = h + f, p++)
                m[p] = h;
              for (g = m.length; v < g - 1; v++) d += (v % 2 !== 0 ? 4 : 2) * s(m[v]);
              return (f / 3) * (d + s(i));
            },
            hermite: function (s, t, i, u) {
              for (var f = s.length, d = 0, m = 0, h = [], p = [], v = [], g = [], w; m < f; m++) {
                for (h[m] = 1, w = 0; w < f; w++) m != w && (h[m] *= (u - s[w]) / (s[m] - s[w]));
                for (p[m] = 0, w = 0; w < f; w++) m != w && (p[m] += 1 / (s[m] - s[w]));
                (v[m] = (1 - 2 * (u - s[m]) * p[m]) * (h[m] * h[m])),
                  (g[m] = (u - s[m]) * (h[m] * h[m])),
                  (d += v[m] * t[m] + g[m] * i[m]);
              }
              return d;
            },
            lagrange: function (s, t, i) {
              for (var u = 0, f = 0, d, m, h = s.length; f < h; f++) {
                for (m = t[f], d = 0; d < h; d++) f != d && (m *= (i - s[d]) / (s[f] - s[d]));
                u += m;
              }
              return u;
            },
            cubic_spline: function (s, t, i) {
              for (
                var u = s.length, f = 0, d, m = [], h = [], p = [], v = [], g = [], w = [], y = [];
                f < u - 1;
                f++
              )
                g[f] = s[f + 1] - s[f];
              for (p[0] = 0, f = 1; f < u - 1; f++)
                p[f] = (3 / g[f]) * (t[f + 1] - t[f]) - (3 / g[f - 1]) * (t[f] - t[f - 1]);
              for (f = 1; f < u - 1; f++)
                (m[f] = []),
                  (h[f] = []),
                  (m[f][f - 1] = g[f - 1]),
                  (m[f][f] = 2 * (g[f - 1] + g[f])),
                  (m[f][f + 1] = g[f]),
                  (h[f][0] = p[f]);
              for (v = e.multiply(e.inv(m), h), d = 0; d < u - 1; d++)
                (w[d] = (t[d + 1] - t[d]) / g[d] - (g[d] * (v[d + 1][0] + 2 * v[d][0])) / 3),
                  (y[d] = (v[d + 1][0] - v[d][0]) / (3 * g[d]));
              for (d = 0; d < u && !(s[d] > i); d++);
              return (
                (d -= 1),
                t[d] + (i - s[d]) * w[d] + e.sq(i - s[d]) * v[d] + (i - s[d]) * e.sq(i - s[d]) * y[d]
              );
            },
            gauss_quadrature: function () {
              throw new Error("gauss_quadrature not yet implemented");
            },
            PCA: function (s) {
              var t = s.length,
                i = s[0].length,
                u = 0,
                f,
                d,
                m = [],
                h = [],
                p = [],
                v = [],
                g = [],
                w = [],
                y = [],
                b = [],
                E = [],
                N = [];
              for (u = 0; u < t; u++) m[u] = e.sum(s[u]) / i;
              for (u = 0; u < i; u++) for (y[u] = [], f = 0; f < t; f++) y[u][f] = s[f][u] - m[f];
              for (y = e.transpose(y), u = 0; u < t; u++)
                for (b[u] = [], f = 0; f < t; f++) b[u][f] = e.dot([y[u]], [y[f]]) / (i - 1);
              for (p = e.jacobi(b), E = p[0], h = p[1], N = e.transpose(E), u = 0; u < h.length; u++)
                for (f = u; f < h.length; f++)
                  h[u] < h[f] &&
                    ((d = h[u]), (h[u] = h[f]), (h[f] = d), (v = N[u]), (N[u] = N[f]), (N[f] = v));
              for (w = e.transpose(y), u = 0; u < t; u++)
                for (g[u] = [], f = 0; f < w.length; f++) g[u][f] = e.dot([N[u]], [w[f]]);
              return [s, h, N, g];
            },
          }),
            (function (c) {
              for (var s = 0; s < c.length; s++)
                (function (t) {
                  e.fn[t] = function (i, u) {
                    var f = this;
                    return u
                      ? (setTimeout(function () {
                          u.call(f, e.fn[t].call(f, i));
                        }, 15),
                        this)
                      : typeof e[t](this, i) == "number"
                        ? e[t](this, i)
                        : e(e[t](this, i));
                  };
                })(c[s]);
            })("add divide multiply subtract dot pow exp log abs norm angle".split(" "));
        })(n, Math),
        (function (e, r) {
          var o = [].slice,
            a = e.utils.isNumber,
            l = e.utils.isArray;
          e.extend({
            zscore: function () {
              var t = o.call(arguments);
              return a(t[1]) ? (t[0] - t[1]) / t[2] : (t[0] - e.mean(t[1])) / e.stdev(t[1], t[2]);
            },
            ztest: function () {
              var t = o.call(arguments),
                i;
              return l(t[1])
                ? ((i = e.zscore(t[0], t[1], t[3])),
                  t[2] === 1 ? e.normal.cdf(-r.abs(i), 0, 1) : e.normal.cdf(-r.abs(i), 0, 1) * 2)
                : t.length > 2
                  ? ((i = e.zscore(t[0], t[1], t[2])),
                    t[3] === 1 ? e.normal.cdf(-r.abs(i), 0, 1) : e.normal.cdf(-r.abs(i), 0, 1) * 2)
                  : ((i = t[0]),
                    t[1] === 1 ? e.normal.cdf(-r.abs(i), 0, 1) : e.normal.cdf(-r.abs(i), 0, 1) * 2);
            },
          }),
            e.extend(e.fn, {
              zscore: function (t, i) {
                return (t - this.mean()) / this.stdev(i);
              },
              ztest: function (t, i, u) {
                var f = r.abs(this.zscore(t, u));
                return i === 1 ? e.normal.cdf(-f, 0, 1) : e.normal.cdf(-f, 0, 1) * 2;
              },
            }),
            e.extend({
              tscore: function () {
                var t = o.call(arguments);
                return t.length === 4
                  ? (t[0] - t[1]) / (t[2] / r.sqrt(t[3]))
                  : (t[0] - e.mean(t[1])) / (e.stdev(t[1], !0) / r.sqrt(t[1].length));
              },
              ttest: function () {
                var t = o.call(arguments),
                  i;
                return t.length === 5
                  ? ((i = r.abs(e.tscore(t[0], t[1], t[2], t[3]))),
                    t[4] === 1 ? e.studentt.cdf(-i, t[3] - 1) : e.studentt.cdf(-i, t[3] - 1) * 2)
                  : a(t[1])
                    ? ((i = r.abs(t[0])),
                      t[2] == 1 ? e.studentt.cdf(-i, t[1] - 1) : e.studentt.cdf(-i, t[1] - 1) * 2)
                    : ((i = r.abs(e.tscore(t[0], t[1]))),
                      t[2] == 1
                        ? e.studentt.cdf(-i, t[1].length - 1)
                        : e.studentt.cdf(-i, t[1].length - 1) * 2);
              },
            }),
            e.extend(e.fn, {
              tscore: function (t) {
                return (t - this.mean()) / (this.stdev(!0) / r.sqrt(this.cols()));
              },
              ttest: function (t, i) {
                return i === 1
                  ? 1 - e.studentt.cdf(r.abs(this.tscore(t)), this.cols() - 1)
                  : e.studentt.cdf(-r.abs(this.tscore(t)), this.cols() - 1) * 2;
              },
            }),
            e.extend({
              anovafscore: function () {
                var t = o.call(arguments),
                  i,
                  u,
                  f,
                  d,
                  m,
                  h,
                  p,
                  v;
                if (t.length === 1) {
                  for (m = new Array(t[0].length), p = 0; p < t[0].length; p++) m[p] = t[0][p];
                  t = m;
                }
                for (u = new Array(), p = 0; p < t.length; p++) u = u.concat(t[p]);
                for (f = e.mean(u), i = 0, p = 0; p < t.length; p++)
                  i = i + t[p].length * r.pow(e.mean(t[p]) - f, 2);
                for (i /= t.length - 1, h = 0, p = 0; p < t.length; p++)
                  for (d = e.mean(t[p]), v = 0; v < t[p].length; v++) h += r.pow(t[p][v] - d, 2);
                return (h /= u.length - t.length), i / h;
              },
              anovaftest: function () {
                var t = o.call(arguments),
                  i,
                  u,
                  f,
                  d;
                if (a(t[0])) return 1 - e.centralF.cdf(t[0], t[1], t[2]);
                var m = e.anovafscore(t);
                for (i = t.length - 1, f = 0, d = 0; d < t.length; d++) f = f + t[d].length;
                return (u = f - i - 1), 1 - e.centralF.cdf(m, i, u);
              },
              ftest: function (t, i, u) {
                return 1 - e.centralF.cdf(t, i, u);
              },
            }),
            e.extend(e.fn, {
              anovafscore: function () {
                return e.anovafscore(this.toArray());
              },
              anovaftes: function () {
                var t = 0,
                  i;
                for (i = 0; i < this.length; i++) t = t + this[i].length;
                return e.ftest(this.anovafscore(), this.length - 1, t - this.length);
              },
            }),
            e.extend({
              qscore: function () {
                var t = o.call(arguments),
                  i,
                  u,
                  f,
                  d,
                  m;
                return (
                  a(t[0])
                    ? ((i = t[0]), (u = t[1]), (f = t[2]), (d = t[3]), (m = t[4]))
                    : ((i = e.mean(t[0])),
                      (u = e.mean(t[1])),
                      (f = t[0].length),
                      (d = t[1].length),
                      (m = t[2])),
                  r.abs(i - u) / (m * r.sqrt((1 / f + 1 / d) / 2))
                );
              },
              qtest: function () {
                var t = o.call(arguments),
                  i;
                t.length === 3
                  ? ((i = t[0]), (t = t.slice(1)))
                  : t.length === 7
                    ? ((i = e.qscore(t[0], t[1], t[2], t[3], t[4])), (t = t.slice(5)))
                    : ((i = e.qscore(t[0], t[1], t[2])), (t = t.slice(3)));
                var u = t[0],
                  f = t[1];
                return 1 - e.tukey.cdf(i, f, u - f);
              },
              tukeyhsd: function (t) {
                for (
                  var i = e.pooledstdev(t),
                    u = t.map(function (v) {
                      return e.mean(v);
                    }),
                    f = t.reduce(function (v, g) {
                      return v + g.length;
                    }, 0),
                    d = [],
                    m = 0;
                  m < t.length;
                  ++m
                )
                  for (var h = m + 1; h < t.length; ++h) {
                    var p = e.qtest(u[m], u[h], t[m].length, t[h].length, i, f, t.length);
                    d.push([[m, h], p]);
                  }
                return d;
              },
            }),
            e.extend({
              normalci: function () {
                var t = o.call(arguments),
                  i = new Array(2),
                  u;
                return (
                  t.length === 4
                    ? (u = r.abs((e.normal.inv(t[1] / 2, 0, 1) * t[2]) / r.sqrt(t[3])))
                    : (u = r.abs((e.normal.inv(t[1] / 2, 0, 1) * e.stdev(t[2])) / r.sqrt(t[2].length))),
                  (i[0] = t[0] - u),
                  (i[1] = t[0] + u),
                  i
                );
              },
              tci: function () {
                var t = o.call(arguments),
                  i = new Array(2),
                  u;
                return (
                  t.length === 4
                    ? (u = r.abs((e.studentt.inv(t[1] / 2, t[3] - 1) * t[2]) / r.sqrt(t[3])))
                    : (u = r.abs(
                        (e.studentt.inv(t[1] / 2, t[2].length - 1) * e.stdev(t[2], !0)) /
                          r.sqrt(t[2].length),
                      )),
                  (i[0] = t[0] - u),
                  (i[1] = t[0] + u),
                  i
                );
              },
              significant: function (t, i) {
                return t < i;
              },
            }),
            e.extend(e.fn, {
              normalci: function (t, i) {
                return e.normalci(t, i, this.toArray());
              },
              tci: function (t, i) {
                return e.tci(t, i, this.toArray());
              },
            });
          function c(s, t, i, u) {
            if (s > 1 || i > 1 || s <= 0 || i <= 0)
              throw new Error("Proportions should be greater than 0 and less than 1");
            var f = (s * t + i * u) / (t + u),
              d = r.sqrt(f * (1 - f) * (1 / t + 1 / u));
            return (s - i) / d;
          }
          e.extend(e.fn, {
            oneSidedDifferenceOfProportions: function (t, i, u, f) {
              var d = c(t, i, u, f);
              return e.ztest(d, 1);
            },
            twoSidedDifferenceOfProportions: function (t, i, u, f) {
              var d = c(t, i, u, f);
              return e.ztest(d, 2);
            },
          });
        })(n, Math),
        (n.models = (function () {
          function e(c) {
            var s = c[0].length,
              t = n.arange(s).map(function (i) {
                var u = n.arange(s).filter(function (f) {
                  return f !== i;
                });
                return r(
                  n.col(c, i).map(function (f) {
                    return f[0];
                  }),
                  n.col(c, u),
                );
              });
            return t;
          }
          function r(c, s) {
            var t = c.length,
              i = s[0].length - 1,
              u = t - i - 1,
              f = n.lstsq(s, c),
              d = n
                .multiply(
                  s,
                  f.map(function (y) {
                    return [y];
                  }),
                )
                .map(function (y) {
                  return y[0];
                }),
              m = n.subtract(c, d),
              h = n.mean(c),
              p = n.sum(
                d.map(function (y) {
                  return Math.pow(y - h, 2);
                }),
              ),
              v = n.sum(
                c.map(function (y, b) {
                  return Math.pow(y - d[b], 2);
                }),
              ),
              g = p + v,
              w = p / g;
            return {
              exog: s,
              endog: c,
              nobs: t,
              df_model: i,
              df_resid: u,
              coef: f,
              predict: d,
              resid: m,
              ybar: h,
              SST: g,
              SSE: p,
              SSR: v,
              R2: w,
            };
          }
          function o(c) {
            var s = e(c.exog),
              t = Math.sqrt(c.SSR / c.df_resid),
              i = s.map(function (h) {
                var p = h.SST,
                  v = h.R2;
                return t / Math.sqrt(p * (1 - v));
              }),
              u = c.coef.map(function (h, p) {
                return (h - 0) / i[p];
              }),
              f = u.map(function (h) {
                var p = n.studentt.cdf(h, c.df_resid);
                return (p > 0.5 ? 1 - p : p) * 2;
              }),
              d = n.studentt.inv(0.975, c.df_resid),
              m = c.coef.map(function (h, p) {
                var v = d * i[p];
                return [h - v, h + v];
              });
            return { se: i, t: u, p: f, sigmaHat: t, interval95: m };
          }
          function a(c) {
            var s = c.R2 / c.df_model / ((1 - c.R2) / c.df_resid),
              t = function (u, f, d) {
                return n.beta.cdf(u / (d / f + u), f / 2, d / 2);
              },
              i = 1 - t(s, c.df_model, c.df_resid);
            return { F_statistic: s, pvalue: i };
          }
          function l(c, s) {
            var t = r(c, s),
              i = o(t),
              u = a(t),
              f = 1 - (1 - t.R2) * ((t.nobs - 1) / t.df_resid);
            return (t.t = i), (t.f = u), (t.adjust_R2 = f), t;
          }
          return { ols: l };
        })()),
        n.extend({
          buildxmatrix: function () {
            for (var r = new Array(arguments.length), o = 0; o < arguments.length; o++) {
              var a = [1];
              r[o] = a.concat(arguments[o]);
            }
            return n(r);
          },
          builddxmatrix: function () {
            for (var r = new Array(arguments[0].length), o = 0; o < arguments[0].length; o++) {
              var a = [1];
              r[o] = a.concat(arguments[0][o]);
            }
            return n(r);
          },
          buildjxmatrix: function (r) {
            for (var o = new Array(r.length), a = 0; a < r.length; a++) o[a] = r[a];
            return n.builddxmatrix(o);
          },
          buildymatrix: function (r) {
            return n(r).transpose();
          },
          buildjymatrix: function (r) {
            return r.transpose();
          },
          matrixmult: function (r, o) {
            var a, l, c, s, t;
            if (r.cols() == o.rows()) {
              if (o.rows() > 1) {
                for (s = [], a = 0; a < r.rows(); a++)
                  for (s[a] = [], l = 0; l < o.cols(); l++) {
                    for (t = 0, c = 0; c < r.cols(); c++) t += r.toArray()[a][c] * o.toArray()[c][l];
                    s[a][l] = t;
                  }
                return n(s);
              }
              for (s = [], a = 0; a < r.rows(); a++)
                for (s[a] = [], l = 0; l < o.cols(); l++) {
                  for (t = 0, c = 0; c < r.cols(); c++) t += r.toArray()[a][c] * o.toArray()[l];
                  s[a][l] = t;
                }
              return n(s);
            }
          },
          regress: function (r, o) {
            var a = n.xtranspxinv(r),
              l = r.transpose(),
              c = n.matrixmult(n(a), l);
            return n.matrixmult(c, o);
          },
          regresst: function (r, o, a) {
            var l = n.regress(r, o),
              c = {};
            c.anova = {};
            var s = n.jMatYBar(r, l);
            c.yBar = s;
            var t = o.mean();
            (c.anova.residuals = n.residuals(o, s)),
              (c.anova.ssr = n.ssr(s, t)),
              (c.anova.msr = c.anova.ssr / (r[0].length - 1)),
              (c.anova.sse = n.sse(o, s)),
              (c.anova.mse = c.anova.sse / (o.length - (r[0].length - 1) - 1)),
              (c.anova.sst = n.sst(o, t)),
              (c.anova.mst = c.anova.sst / (o.length - 1)),
              (c.anova.r2 = 1 - c.anova.sse / c.anova.sst),
              c.anova.r2 < 0 && (c.anova.r2 = 0),
              (c.anova.fratio = c.anova.msr / c.anova.mse),
              (c.anova.pvalue = n.anovaftest(
                c.anova.fratio,
                r[0].length - 1,
                o.length - (r[0].length - 1) - 1,
              )),
              (c.anova.rmse = Math.sqrt(c.anova.mse)),
              (c.anova.r2adj = 1 - c.anova.mse / c.anova.mst),
              c.anova.r2adj < 0 && (c.anova.r2adj = 0),
              (c.stats = new Array(r[0].length));
            for (var i = n.xtranspxinv(r), u, f, d, m = 0; m < l.length; m++)
              (u = Math.sqrt(c.anova.mse * Math.abs(i[m][m]))),
                (f = Math.abs(l[m] / u)),
                (d = n.ttest(f, o.length - r[0].length - 1, a)),
                (c.stats[m] = [l[m], u, f, d]);
            return (c.regress = l), c;
          },
          xtranspx: function (r) {
            return n.matrixmult(r.transpose(), r);
          },
          xtranspxinv: function (r) {
            var o = n.matrixmult(r.transpose(), r),
              a = n.inv(o);
            return a;
          },
          jMatYBar: function (r, o) {
            var a = n.matrixmult(r, o);
            return new n(a);
          },
          residuals: function (r, o) {
            return n.matrixsubtract(r, o);
          },
          ssr: function (r, o) {
            for (var a = 0, l = 0; l < r.length; l++) a += Math.pow(r[l] - o, 2);
            return a;
          },
          sse: function (r, o) {
            for (var a = 0, l = 0; l < r.length; l++) a += Math.pow(r[l] - o[l], 2);
            return a;
          },
          sst: function (r, o) {
            for (var a = 0, l = 0; l < r.length; l++) a += Math.pow(r[l] - o, 2);
            return a;
          },
          matrixsubtract: function (r, o) {
            for (var a = new Array(r.length), l = 0; l < r.length; l++) {
              a[l] = new Array(r[l].length);
              for (var c = 0; c < r[l].length; c++) a[l][c] = r[l][c] - o[l][c];
            }
            return n(a);
          },
        }),
        (n.jStat = n),
        n
      );
    });
  });
  var en = G((gn) => {
    var gt,
      ru = [
        0, 26, 44, 70, 100, 134, 172, 196, 242, 292, 346, 404, 466, 532, 581, 655, 733, 815, 901, 991, 1085,
        1156, 1258, 1364, 1474, 1588, 1706, 1828, 1921, 2051, 2185, 2323, 2465, 2611, 2761, 2876, 3034,
        3196, 3362, 3532, 3706,
      ];
    gn.getSymbolSize = function (e) {
      if (!e) throw new Error('"version" cannot be null or undefined');
      if (e < 1 || e > 40) throw new Error('"version" should be in range from 1 to 40');
      return e * 4 + 17;
    };
    gn.getSymbolTotalCodewords = function (e) {
      return ru[e];
    };
    gn.getBCHDigit = function (n) {
      let e = 0;
      for (; n !== 0; ) e++, (n >>>= 1);
      return e;
    };
    gn.setToSJISFunction = function (e) {
      if (typeof e != "function") throw new Error('"toSJISFunc" is not a valid function.');
      gt = e;
    };
    gn.isKanjiModeEnabled = function () {
      return typeof gt < "u";
    };
    gn.toSJIS = function (e) {
      return gt(e);
    };
  });
  var kr = G((he) => {
    he.L = { bit: 1 };
    he.M = { bit: 0 };
    he.Q = { bit: 3 };
    he.H = { bit: 2 };
    function tu(n) {
      if (typeof n != "string") throw new Error("Param is not a string");
      switch (n.toLowerCase()) {
        case "l":
        case "low":
          return he.L;
        case "m":
        case "medium":
          return he.M;
        case "q":
        case "quartile":
          return he.Q;
        case "h":
        case "high":
          return he.H;
        default:
          throw new Error("Unknown EC Level: " + n);
      }
    }
    he.isValid = function (e) {
      return e && typeof e.bit < "u" && e.bit >= 0 && e.bit < 4;
    };
    he.from = function (e, r) {
      if (he.isValid(e)) return e;
      try {
        return tu(e);
      } catch {
        return r;
      }
    };
  });
  var Ni = G((Ma, Ri) => {
    function Ei() {
      (this.buffer = []), (this.length = 0);
    }
    Ei.prototype = {
      get: function (n) {
        let e = Math.floor(n / 8);
        return ((this.buffer[e] >>> (7 - (n % 8))) & 1) === 1;
      },
      put: function (n, e) {
        for (let r = 0; r < e; r++) this.putBit(((n >>> (e - r - 1)) & 1) === 1);
      },
      getLengthInBits: function () {
        return this.length;
      },
      putBit: function (n) {
        let e = Math.floor(this.length / 8);
        this.buffer.length <= e && this.buffer.push(0),
          n && (this.buffer[e] |= 128 >>> this.length % 8),
          this.length++;
      },
    };
    Ri.exports = Ei;
  });
  var Ci = G((Da, Ai) => {
    function jn(n) {
      if (!n || n < 1) throw new Error("BitMatrix size must be defined and greater than 0");
      (this.size = n), (this.data = new Uint8Array(n * n)), (this.reservedBit = new Uint8Array(n * n));
    }
    jn.prototype.set = function (n, e, r, o) {
      let a = n * this.size + e;
      (this.data[a] = r), o && (this.reservedBit[a] = !0);
    };
    jn.prototype.get = function (n, e) {
      return this.data[n * this.size + e];
    };
    jn.prototype.xor = function (n, e, r) {
      this.data[n * this.size + e] ^= r;
    };
    jn.prototype.isReserved = function (n, e) {
      return this.reservedBit[n * this.size + e];
    };
    Ai.exports = jn;
  });
  var Ii = G((Pr) => {
    var iu = en().getSymbolSize;
    Pr.getRowColCoords = function (e) {
      if (e === 1) return [];
      let r = Math.floor(e / 7) + 2,
        o = iu(e),
        a = o === 145 ? 26 : Math.ceil((o - 13) / (2 * r - 2)) * 2,
        l = [o - 7];
      for (let c = 1; c < r - 1; c++) l[c] = l[c - 1] - a;
      return l.push(6), l.reverse();
    };
    Pr.getPositions = function (e) {
      let r = [],
        o = Pr.getRowColCoords(e),
        a = o.length;
      for (let l = 0; l < a; l++)
        for (let c = 0; c < a; c++)
          (l === 0 && c === 0) ||
            (l === 0 && c === a - 1) ||
            (l === a - 1 && c === 0) ||
            r.push([o[l], o[c]]);
      return r;
    };
  });
  var Pi = G((ki) => {
    var ou = en().getSymbolSize,
      qi = 7;
    ki.getPositions = function (e) {
      let r = ou(e);
      return [
        [0, 0],
        [r - qi, 0],
        [0, r - qi],
      ];
    };
  });
  var Ti = G((Z) => {
    Z.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7,
    };
    var pn = { N1: 3, N2: 3, N3: 40, N4: 10 };
    Z.isValid = function (e) {
      return e != null && e !== "" && !isNaN(e) && e >= 0 && e <= 7;
    };
    Z.from = function (e) {
      return Z.isValid(e) ? parseInt(e, 10) : void 0;
    };
    Z.getPenaltyN1 = function (e) {
      let r = e.size,
        o = 0,
        a = 0,
        l = 0,
        c = null,
        s = null;
      for (let t = 0; t < r; t++) {
        (a = l = 0), (c = s = null);
        for (let i = 0; i < r; i++) {
          let u = e.get(t, i);
          u === c ? a++ : (a >= 5 && (o += pn.N1 + (a - 5)), (c = u), (a = 1)),
            (u = e.get(i, t)),
            u === s ? l++ : (l >= 5 && (o += pn.N1 + (l - 5)), (s = u), (l = 1));
        }
        a >= 5 && (o += pn.N1 + (a - 5)), l >= 5 && (o += pn.N1 + (l - 5));
      }
      return o;
    };
    Z.getPenaltyN2 = function (e) {
      let r = e.size,
        o = 0;
      for (let a = 0; a < r - 1; a++)
        for (let l = 0; l < r - 1; l++) {
          let c = e.get(a, l) + e.get(a, l + 1) + e.get(a + 1, l) + e.get(a + 1, l + 1);
          (c === 4 || c === 0) && o++;
        }
      return o * pn.N2;
    };
    Z.getPenaltyN3 = function (e) {
      let r = e.size,
        o = 0,
        a = 0,
        l = 0;
      for (let c = 0; c < r; c++) {
        a = l = 0;
        for (let s = 0; s < r; s++)
          (a = ((a << 1) & 2047) | e.get(c, s)),
            s >= 10 && (a === 1488 || a === 93) && o++,
            (l = ((l << 1) & 2047) | e.get(s, c)),
            s >= 10 && (l === 1488 || l === 93) && o++;
      }
      return o * pn.N3;
    };
    Z.getPenaltyN4 = function (e) {
      let r = 0,
        o = e.data.length;
      for (let l = 0; l < o; l++) r += e.data[l];
      return Math.abs(Math.ceil((r * 100) / o / 5) - 10) * pn.N4;
    };
    function su(n, e, r) {
      switch (n) {
        case Z.Patterns.PATTERN000:
          return (e + r) % 2 === 0;
        case Z.Patterns.PATTERN001:
          return e % 2 === 0;
        case Z.Patterns.PATTERN010:
          return r % 3 === 0;
        case Z.Patterns.PATTERN011:
          return (e + r) % 3 === 0;
        case Z.Patterns.PATTERN100:
          return (Math.floor(e / 2) + Math.floor(r / 3)) % 2 === 0;
        case Z.Patterns.PATTERN101:
          return ((e * r) % 2) + ((e * r) % 3) === 0;
        case Z.Patterns.PATTERN110:
          return (((e * r) % 2) + ((e * r) % 3)) % 2 === 0;
        case Z.Patterns.PATTERN111:
          return (((e * r) % 3) + ((e + r) % 2)) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + n);
      }
    }
    Z.applyMask = function (e, r) {
      let o = r.size;
      for (let a = 0; a < o; a++)
        for (let l = 0; l < o; l++) r.isReserved(l, a) || r.xor(l, a, su(e, l, a));
    };
    Z.getBestMask = function (e, r) {
      let o = Object.keys(Z.Patterns).length,
        a = 0,
        l = 1 / 0;
      for (let c = 0; c < o; c++) {
        r(c), Z.applyMask(c, e);
        let s = Z.getPenaltyN1(e) + Z.getPenaltyN2(e) + Z.getPenaltyN3(e) + Z.getPenaltyN4(e);
        Z.applyMask(c, e), s < l && ((l = s), (a = c));
      }
      return a;
    };
  });
  var vt = G((pt) => {
    var nn = kr(),
      Tr = [
        1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2, 2, 1, 2, 2, 4, 1, 2, 4, 4, 2, 4, 4, 4, 2, 4, 6, 5, 2, 4, 6, 6, 2,
        5, 8, 8, 4, 5, 8, 8, 4, 5, 8, 11, 4, 8, 10, 11, 4, 9, 12, 16, 4, 9, 16, 16, 6, 10, 12, 18, 6, 10,
        17, 16, 6, 11, 16, 19, 6, 13, 18, 21, 7, 14, 21, 25, 8, 16, 20, 25, 8, 17, 23, 25, 9, 17, 23, 34, 9,
        18, 25, 30, 10, 20, 27, 32, 12, 21, 29, 35, 12, 23, 34, 37, 12, 25, 34, 40, 13, 26, 35, 42, 14, 28,
        38, 45, 15, 29, 40, 48, 16, 31, 43, 51, 17, 33, 45, 54, 18, 35, 48, 57, 19, 37, 51, 60, 19, 38, 53,
        63, 20, 40, 56, 66, 21, 43, 59, 70, 22, 45, 62, 74, 24, 47, 65, 77, 25, 49, 68, 81,
      ],
      Fr = [
        7, 10, 13, 17, 10, 16, 22, 28, 15, 26, 36, 44, 20, 36, 52, 64, 26, 48, 72, 88, 36, 64, 96, 112, 40,
        72, 108, 130, 48, 88, 132, 156, 60, 110, 160, 192, 72, 130, 192, 224, 80, 150, 224, 264, 96, 176,
        260, 308, 104, 198, 288, 352, 120, 216, 320, 384, 132, 240, 360, 432, 144, 280, 408, 480, 168, 308,
        448, 532, 180, 338, 504, 588, 196, 364, 546, 650, 224, 416, 600, 700, 224, 442, 644, 750, 252, 476,
        690, 816, 270, 504, 750, 900, 300, 560, 810, 960, 312, 588, 870, 1050, 336, 644, 952, 1110, 360,
        700, 1020, 1200, 390, 728, 1050, 1260, 420, 784, 1140, 1350, 450, 812, 1200, 1440, 480, 868, 1290,
        1530, 510, 924, 1350, 1620, 540, 980, 1440, 1710, 570, 1036, 1530, 1800, 570, 1064, 1590, 1890, 600,
        1120, 1680, 1980, 630, 1204, 1770, 2100, 660, 1260, 1860, 2220, 720, 1316, 1950, 2310, 750, 1372,
        2040, 2430,
      ];
    pt.getBlocksCount = function (e, r) {
      switch (r) {
        case nn.L:
          return Tr[(e - 1) * 4 + 0];
        case nn.M:
          return Tr[(e - 1) * 4 + 1];
        case nn.Q:
          return Tr[(e - 1) * 4 + 2];
        case nn.H:
          return Tr[(e - 1) * 4 + 3];
        default:
          return;
      }
    };
    pt.getTotalCodewordsCount = function (e, r) {
      switch (r) {
        case nn.L:
          return Fr[(e - 1) * 4 + 0];
        case nn.M:
          return Fr[(e - 1) * 4 + 1];
        case nn.Q:
          return Fr[(e - 1) * 4 + 2];
        case nn.H:
          return Fr[(e - 1) * 4 + 3];
        default:
          return;
      }
    };
  });
  var Fi = G((Mr) => {
    var er = new Uint8Array(512),
      Lr = new Uint8Array(256);
    (function () {
      let e = 1;
      for (let r = 0; r < 255; r++) (er[r] = e), (Lr[e] = r), (e <<= 1), e & 256 && (e ^= 285);
      for (let r = 255; r < 512; r++) er[r] = er[r - 255];
    })();
    Mr.log = function (e) {
      if (e < 1) throw new Error("log(" + e + ")");
      return Lr[e];
    };
    Mr.exp = function (e) {
      return er[e];
    };
    Mr.mul = function (e, r) {
      return e === 0 || r === 0 ? 0 : er[Lr[e] + Lr[r]];
    };
  });
  var Li = G((nr) => {
    var wt = Fi();
    nr.mul = function (e, r) {
      let o = new Uint8Array(e.length + r.length - 1);
      for (let a = 0; a < e.length; a++) for (let l = 0; l < r.length; l++) o[a + l] ^= wt.mul(e[a], r[l]);
      return o;
    };
    nr.mod = function (e, r) {
      let o = new Uint8Array(e);
      for (; o.length - r.length >= 0; ) {
        let a = o[0];
        for (let c = 0; c < r.length; c++) o[c] ^= wt.mul(r[c], a);
        let l = 0;
        for (; l < o.length && o[l] === 0; ) l++;
        o = o.slice(l);
      }
      return o;
    };
    nr.generateECPolynomial = function (e) {
      let r = new Uint8Array([1]);
      for (let o = 0; o < e; o++) r = nr.mul(r, new Uint8Array([1, wt.exp(o)]));
      return r;
    };
  });
  var Bi = G(($a, Di) => {
    var Mi = Li();
    function yt(n) {
      (this.genPoly = void 0), (this.degree = n), this.degree && this.initialize(this.degree);
    }
    yt.prototype.initialize = function (e) {
      (this.degree = e), (this.genPoly = Mi.generateECPolynomial(this.degree));
    };
    yt.prototype.encode = function (e) {
      if (!this.genPoly) throw new Error("Encoder not initialized");
      let r = new Uint8Array(e.length + this.degree);
      r.set(e);
      let o = Mi.mod(r, this.genPoly),
        a = this.degree - o.length;
      if (a > 0) {
        let l = new Uint8Array(this.degree);
        return l.set(o, a), l;
      }
      return o;
    };
    Di.exports = yt;
  });
  var bt = G((Oi) => {
    Oi.isValid = function (e) {
      return !isNaN(e) && e >= 1 && e <= 40;
    };
  });
  var xt = G((Ke) => {
    var _i = "[0-9]+",
      uu = "[A-Z $%*+\\-./:]+",
      rr =
        "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    rr = rr.replace(/u/g, "\\u");
    var au =
      "(?:(?![A-Z0-9 $%*+\\-./:]|" +
      rr +
      `)(?:.|[\r
]))+`;
    Ke.KANJI = new RegExp(rr, "g");
    Ke.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    Ke.BYTE = new RegExp(au, "g");
    Ke.NUMERIC = new RegExp(_i, "g");
    Ke.ALPHANUMERIC = new RegExp(uu, "g");
    var lu = new RegExp("^" + rr + "$"),
      fu = new RegExp("^" + _i + "$"),
      cu = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    Ke.testKanji = function (e) {
      return lu.test(e);
    };
    Ke.testNumeric = function (e) {
      return fu.test(e);
    };
    Ke.testAlphanumeric = function (e) {
      return cu.test(e);
    };
  });
  var rn = G((Y) => {
    var du = bt(),
      Et = xt();
    Y.NUMERIC = { id: "Numeric", bit: 1, ccBits: [10, 12, 14] };
    Y.ALPHANUMERIC = { id: "Alphanumeric", bit: 2, ccBits: [9, 11, 13] };
    Y.BYTE = { id: "Byte", bit: 4, ccBits: [8, 16, 16] };
    Y.KANJI = { id: "Kanji", bit: 8, ccBits: [8, 10, 12] };
    Y.MIXED = { bit: -1 };
    Y.getCharCountIndicator = function (e, r) {
      if (!e.ccBits) throw new Error("Invalid mode: " + e);
      if (!du.isValid(r)) throw new Error("Invalid version: " + r);
      return r >= 1 && r < 10 ? e.ccBits[0] : r < 27 ? e.ccBits[1] : e.ccBits[2];
    };
    Y.getBestModeForData = function (e) {
      return Et.testNumeric(e)
        ? Y.NUMERIC
        : Et.testAlphanumeric(e)
          ? Y.ALPHANUMERIC
          : Et.testKanji(e)
            ? Y.KANJI
            : Y.BYTE;
    };
    Y.toString = function (e) {
      if (e && e.id) return e.id;
      throw new Error("Invalid mode");
    };
    Y.isValid = function (e) {
      return e && e.bit && e.ccBits;
    };
    function mu(n) {
      if (typeof n != "string") throw new Error("Param is not a string");
      switch (n.toLowerCase()) {
        case "numeric":
          return Y.NUMERIC;
        case "alphanumeric":
          return Y.ALPHANUMERIC;
        case "kanji":
          return Y.KANJI;
        case "byte":
          return Y.BYTE;
        default:
          throw new Error("Unknown mode: " + n);
      }
    }
    Y.from = function (e, r) {
      if (Y.isValid(e)) return e;
      try {
        return mu(e);
      } catch {
        return r;
      }
    };
  });
  var zi = G((vn) => {
    var Dr = en(),
      hu = vt(),
      Hi = kr(),
      tn = rn(),
      Rt = bt(),
      Ui = 7973,
      Vi = Dr.getBCHDigit(Ui);
    function gu(n, e, r) {
      for (let o = 1; o <= 40; o++) if (e <= vn.getCapacity(o, r, n)) return o;
    }
    function $i(n, e) {
      return tn.getCharCountIndicator(n, e) + 4;
    }
    function pu(n, e) {
      let r = 0;
      return (
        n.forEach(function (o) {
          let a = $i(o.mode, e);
          r += a + o.getBitsLength();
        }),
        r
      );
    }
    function vu(n, e) {
      for (let r = 1; r <= 40; r++) if (pu(n, r) <= vn.getCapacity(r, e, tn.MIXED)) return r;
    }
    vn.from = function (e, r) {
      return Rt.isValid(e) ? parseInt(e, 10) : r;
    };
    vn.getCapacity = function (e, r, o) {
      if (!Rt.isValid(e)) throw new Error("Invalid QR Code version");
      typeof o > "u" && (o = tn.BYTE);
      let a = Dr.getSymbolTotalCodewords(e),
        l = hu.getTotalCodewordsCount(e, r),
        c = (a - l) * 8;
      if (o === tn.MIXED) return c;
      let s = c - $i(o, e);
      switch (o) {
        case tn.NUMERIC:
          return Math.floor((s / 10) * 3);
        case tn.ALPHANUMERIC:
          return Math.floor((s / 11) * 2);
        case tn.KANJI:
          return Math.floor(s / 13);
        case tn.BYTE:
        default:
          return Math.floor(s / 8);
      }
    };
    vn.getBestVersionForData = function (e, r) {
      let o,
        a = Hi.from(r, Hi.M);
      if (Array.isArray(e)) {
        if (e.length > 1) return vu(e, a);
        if (e.length === 0) return 1;
        o = e[0];
      } else o = e;
      return gu(o.mode, o.getLength(), a);
    };
    vn.getEncodedBits = function (e) {
      if (!Rt.isValid(e) || e < 7) throw new Error("Invalid QR Code version");
      let r = e << 12;
      for (; Dr.getBCHDigit(r) - Vi >= 0; ) r ^= Ui << (Dr.getBCHDigit(r) - Vi);
      return (e << 12) | r;
    };
  });
  var Ji = G((Ki) => {
    var Nt = en(),
      Gi = 1335,
      wu = 21522,
      Zi = Nt.getBCHDigit(Gi);
    Ki.getEncodedBits = function (e, r) {
      let o = (e.bit << 3) | r,
        a = o << 10;
      for (; Nt.getBCHDigit(a) - Zi >= 0; ) a ^= Gi << (Nt.getBCHDigit(a) - Zi);
      return ((o << 10) | a) ^ wu;
    };
  });
  var Qi = G((Wa, Wi) => {
    var yu = rn();
    function Tn(n) {
      (this.mode = yu.NUMERIC), (this.data = n.toString());
    }
    Tn.getBitsLength = function (e) {
      return 10 * Math.floor(e / 3) + (e % 3 ? (e % 3) * 3 + 1 : 0);
    };
    Tn.prototype.getLength = function () {
      return this.data.length;
    };
    Tn.prototype.getBitsLength = function () {
      return Tn.getBitsLength(this.data.length);
    };
    Tn.prototype.write = function (e) {
      let r, o, a;
      for (r = 0; r + 3 <= this.data.length; r += 3)
        (o = this.data.substr(r, 3)), (a = parseInt(o, 10)), e.put(a, 10);
      let l = this.data.length - r;
      l > 0 && ((o = this.data.substr(r)), (a = parseInt(o, 10)), e.put(a, l * 3 + 1));
    };
    Wi.exports = Tn;
  });
  var Xi = G((Qa, Yi) => {
    var bu = rn(),
      At = [
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "A",
        "B",
        "C",
        "D",
        "E",
        "F",
        "G",
        "H",
        "I",
        "J",
        "K",
        "L",
        "M",
        "N",
        "O",
        "P",
        "Q",
        "R",
        "S",
        "T",
        "U",
        "V",
        "W",
        "X",
        "Y",
        "Z",
        " ",
        "$",
        "%",
        "*",
        "+",
        "-",
        ".",
        "/",
        ":",
      ];
    function Fn(n) {
      (this.mode = bu.ALPHANUMERIC), (this.data = n);
    }
    Fn.getBitsLength = function (e) {
      return 11 * Math.floor(e / 2) + 6 * (e % 2);
    };
    Fn.prototype.getLength = function () {
      return this.data.length;
    };
    Fn.prototype.getBitsLength = function () {
      return Fn.getBitsLength(this.data.length);
    };
    Fn.prototype.write = function (e) {
      let r;
      for (r = 0; r + 2 <= this.data.length; r += 2) {
        let o = At.indexOf(this.data[r]) * 45;
        (o += At.indexOf(this.data[r + 1])), e.put(o, 11);
      }
      this.data.length % 2 && e.put(At.indexOf(this.data[r]), 6);
    };
    Yi.exports = Fn;
  });
  var ji = G((Ya, Si) => {
    var xu = rn();
    function Ln(n) {
      (this.mode = xu.BYTE),
        typeof n == "string" ? (this.data = new TextEncoder().encode(n)) : (this.data = new Uint8Array(n));
    }
    Ln.getBitsLength = function (e) {
      return e * 8;
    };
    Ln.prototype.getLength = function () {
      return this.data.length;
    };
    Ln.prototype.getBitsLength = function () {
      return Ln.getBitsLength(this.data.length);
    };
    Ln.prototype.write = function (n) {
      for (let e = 0, r = this.data.length; e < r; e++) n.put(this.data[e], 8);
    };
    Si.exports = Ln;
  });
  var no = G((Xa, eo) => {
    var Eu = rn(),
      Ru = en();
    function Mn(n) {
      (this.mode = Eu.KANJI), (this.data = n);
    }
    Mn.getBitsLength = function (e) {
      return e * 13;
    };
    Mn.prototype.getLength = function () {
      return this.data.length;
    };
    Mn.prototype.getBitsLength = function () {
      return Mn.getBitsLength(this.data.length);
    };
    Mn.prototype.write = function (n) {
      let e;
      for (e = 0; e < this.data.length; e++) {
        let r = Ru.toSJIS(this.data[e]);
        if (r >= 33088 && r <= 40956) r -= 33088;
        else if (r >= 57408 && r <= 60351) r -= 49472;
        else
          throw new Error(
            "Invalid SJIS character: " +
              this.data[e] +
              `
Make sure your charset is UTF-8`,
          );
        (r = ((r >>> 8) & 255) * 192 + (r & 255)), n.put(r, 13);
      }
    };
    eo.exports = Mn;
  });
  var ro = G((Sa, Ct) => {
    "use strict";
    var tr = {
      single_source_shortest_paths: function (n, e, r) {
        var o = {},
          a = {};
        a[e] = 0;
        var l = tr.PriorityQueue.make();
        l.push(e, 0);
        for (var c, s, t, i, u, f, d, m, h; !l.empty(); ) {
          (c = l.pop()), (s = c.value), (i = c.cost), (u = n[s] || {});
          for (t in u)
            u.hasOwnProperty(t) &&
              ((f = u[t]),
              (d = i + f),
              (m = a[t]),
              (h = typeof a[t] > "u"),
              (h || m > d) && ((a[t] = d), l.push(t, d), (o[t] = s)));
        }
        if (typeof r < "u" && typeof a[r] > "u") {
          var p = ["Could not find a path from ", e, " to ", r, "."].join("");
          throw new Error(p);
        }
        return o;
      },
      extract_shortest_path_from_predecessor_list: function (n, e) {
        for (var r = [], o = e, a; o; ) r.push(o), (a = n[o]), (o = n[o]);
        return r.reverse(), r;
      },
      find_path: function (n, e, r) {
        var o = tr.single_source_shortest_paths(n, e, r);
        return tr.extract_shortest_path_from_predecessor_list(o, r);
      },
      PriorityQueue: {
        make: function (n) {
          var e = tr.PriorityQueue,
            r = {},
            o;
          n = n || {};
          for (o in e) e.hasOwnProperty(o) && (r[o] = e[o]);
          return (r.queue = []), (r.sorter = n.sorter || e.default_sorter), r;
        },
        default_sorter: function (n, e) {
          return n.cost - e.cost;
        },
        push: function (n, e) {
          var r = { value: n, cost: e };
          this.queue.push(r), this.queue.sort(this.sorter);
        },
        pop: function () {
          return this.queue.shift();
        },
        empty: function () {
          return this.queue.length === 0;
        },
      },
    };
    typeof Ct < "u" && (Ct.exports = tr);
  });
  var fo = G((Dn) => {
    var U = rn(),
      oo = Qi(),
      so = Xi(),
      uo = ji(),
      ao = no(),
      ir = xt(),
      Br = en(),
      Nu = ro();
    function to(n) {
      return unescape(encodeURIComponent(n)).length;
    }
    function or(n, e, r) {
      let o = [],
        a;
      for (; (a = n.exec(r)) !== null; )
        o.push({ data: a[0], index: a.index, mode: e, length: a[0].length });
      return o;
    }
    function lo(n) {
      let e = or(ir.NUMERIC, U.NUMERIC, n),
        r = or(ir.ALPHANUMERIC, U.ALPHANUMERIC, n),
        o,
        a;
      return (
        Br.isKanjiModeEnabled()
          ? ((o = or(ir.BYTE, U.BYTE, n)), (a = or(ir.KANJI, U.KANJI, n)))
          : ((o = or(ir.BYTE_KANJI, U.BYTE, n)), (a = [])),
        e
          .concat(r, o, a)
          .sort(function (c, s) {
            return c.index - s.index;
          })
          .map(function (c) {
            return { data: c.data, mode: c.mode, length: c.length };
          })
      );
    }
    function It(n, e) {
      switch (e) {
        case U.NUMERIC:
          return oo.getBitsLength(n);
        case U.ALPHANUMERIC:
          return so.getBitsLength(n);
        case U.KANJI:
          return ao.getBitsLength(n);
        case U.BYTE:
          return uo.getBitsLength(n);
      }
    }
    function Au(n) {
      return n.reduce(function (e, r) {
        let o = e.length - 1 >= 0 ? e[e.length - 1] : null;
        return o && o.mode === r.mode ? ((e[e.length - 1].data += r.data), e) : (e.push(r), e);
      }, []);
    }
    function Cu(n) {
      let e = [];
      for (let r = 0; r < n.length; r++) {
        let o = n[r];
        switch (o.mode) {
          case U.NUMERIC:
            e.push([
              o,
              { data: o.data, mode: U.ALPHANUMERIC, length: o.length },
              { data: o.data, mode: U.BYTE, length: o.length },
            ]);
            break;
          case U.ALPHANUMERIC:
            e.push([o, { data: o.data, mode: U.BYTE, length: o.length }]);
            break;
          case U.KANJI:
            e.push([o, { data: o.data, mode: U.BYTE, length: to(o.data) }]);
            break;
          case U.BYTE:
            e.push([{ data: o.data, mode: U.BYTE, length: to(o.data) }]);
        }
      }
      return e;
    }
    function Iu(n, e) {
      let r = {},
        o = { start: {} },
        a = ["start"];
      for (let l = 0; l < n.length; l++) {
        let c = n[l],
          s = [];
        for (let t = 0; t < c.length; t++) {
          let i = c[t],
            u = "" + l + t;
          s.push(u), (r[u] = { node: i, lastCount: 0 }), (o[u] = {});
          for (let f = 0; f < a.length; f++) {
            let d = a[f];
            r[d] && r[d].node.mode === i.mode
              ? ((o[d][u] = It(r[d].lastCount + i.length, i.mode) - It(r[d].lastCount, i.mode)),
                (r[d].lastCount += i.length))
              : (r[d] && (r[d].lastCount = i.length),
                (o[d][u] = It(i.length, i.mode) + 4 + U.getCharCountIndicator(i.mode, e)));
          }
        }
        a = s;
      }
      for (let l = 0; l < a.length; l++) o[a[l]].end = 0;
      return { map: o, table: r };
    }
    function io(n, e) {
      let r,
        o = U.getBestModeForData(n);
      if (((r = U.from(e, o)), r !== U.BYTE && r.bit < o.bit))
        throw new Error(
          '"' +
            n +
            '" cannot be encoded with mode ' +
            U.toString(r) +
            `.
 Suggested mode is: ` +
            U.toString(o),
        );
      switch ((r === U.KANJI && !Br.isKanjiModeEnabled() && (r = U.BYTE), r)) {
        case U.NUMERIC:
          return new oo(n);
        case U.ALPHANUMERIC:
          return new so(n);
        case U.KANJI:
          return new ao(n);
        case U.BYTE:
          return new uo(n);
      }
    }
    Dn.fromArray = function (e) {
      return e.reduce(function (r, o) {
        return typeof o == "string" ? r.push(io(o, null)) : o.data && r.push(io(o.data, o.mode)), r;
      }, []);
    };
    Dn.fromString = function (e, r) {
      let o = lo(e, Br.isKanjiModeEnabled()),
        a = Cu(o),
        l = Iu(a, r),
        c = Nu.find_path(l.map, "start", "end"),
        s = [];
      for (let t = 1; t < c.length - 1; t++) s.push(l.table[c[t]].node);
      return Dn.fromArray(Au(s));
    };
    Dn.rawSplit = function (e) {
      return Dn.fromArray(lo(e, Br.isKanjiModeEnabled()));
    };
  });
  var mo = G((co) => {
    var _r = en(),
      qt = kr(),
      qu = Ni(),
      ku = Ci(),
      Pu = Ii(),
      Tu = Pi(),
      Tt = Ti(),
      Ft = vt(),
      Fu = Bi(),
      Or = zi(),
      Lu = Ji(),
      Mu = rn(),
      kt = fo();
    function Du(n, e) {
      let r = n.size,
        o = Tu.getPositions(e);
      for (let a = 0; a < o.length; a++) {
        let l = o[a][0],
          c = o[a][1];
        for (let s = -1; s <= 7; s++)
          if (!(l + s <= -1 || r <= l + s))
            for (let t = -1; t <= 7; t++)
              c + t <= -1 ||
                r <= c + t ||
                ((s >= 0 && s <= 6 && (t === 0 || t === 6)) ||
                (t >= 0 && t <= 6 && (s === 0 || s === 6)) ||
                (s >= 2 && s <= 4 && t >= 2 && t <= 4)
                  ? n.set(l + s, c + t, !0, !0)
                  : n.set(l + s, c + t, !1, !0));
      }
    }
    function Bu(n) {
      let e = n.size;
      for (let r = 8; r < e - 8; r++) {
        let o = r % 2 === 0;
        n.set(r, 6, o, !0), n.set(6, r, o, !0);
      }
    }
    function Ou(n, e) {
      let r = Pu.getPositions(e);
      for (let o = 0; o < r.length; o++) {
        let a = r[o][0],
          l = r[o][1];
        for (let c = -2; c <= 2; c++)
          for (let s = -2; s <= 2; s++)
            c === -2 || c === 2 || s === -2 || s === 2 || (c === 0 && s === 0)
              ? n.set(a + c, l + s, !0, !0)
              : n.set(a + c, l + s, !1, !0);
      }
    }
    function _u(n, e) {
      let r = n.size,
        o = Or.getEncodedBits(e),
        a,
        l,
        c;
      for (let s = 0; s < 18; s++)
        (a = Math.floor(s / 3)),
          (l = (s % 3) + r - 8 - 3),
          (c = ((o >> s) & 1) === 1),
          n.set(a, l, c, !0),
          n.set(l, a, c, !0);
    }
    function Pt(n, e, r) {
      let o = n.size,
        a = Lu.getEncodedBits(e, r),
        l,
        c;
      for (l = 0; l < 15; l++)
        (c = ((a >> l) & 1) === 1),
          l < 6 ? n.set(l, 8, c, !0) : l < 8 ? n.set(l + 1, 8, c, !0) : n.set(o - 15 + l, 8, c, !0),
          l < 8
            ? n.set(8, o - l - 1, c, !0)
            : l < 9
              ? n.set(8, 15 - l - 1 + 1, c, !0)
              : n.set(8, 15 - l - 1, c, !0);
      n.set(o - 8, 8, 1, !0);
    }
    function Hu(n, e) {
      let r = n.size,
        o = -1,
        a = r - 1,
        l = 7,
        c = 0;
      for (let s = r - 1; s > 0; s -= 2)
        for (s === 6 && s--; ; ) {
          for (let t = 0; t < 2; t++)
            if (!n.isReserved(a, s - t)) {
              let i = !1;
              c < e.length && (i = ((e[c] >>> l) & 1) === 1),
                n.set(a, s - t, i),
                l--,
                l === -1 && (c++, (l = 7));
            }
          if (((a += o), a < 0 || r <= a)) {
            (a -= o), (o = -o);
            break;
          }
        }
    }
    function Vu(n, e, r) {
      let o = new qu();
      r.forEach(function (t) {
        o.put(t.mode.bit, 4), o.put(t.getLength(), Mu.getCharCountIndicator(t.mode, n)), t.write(o);
      });
      let a = _r.getSymbolTotalCodewords(n),
        l = Ft.getTotalCodewordsCount(n, e),
        c = (a - l) * 8;
      for (o.getLengthInBits() + 4 <= c && o.put(0, 4); o.getLengthInBits() % 8 !== 0; ) o.putBit(0);
      let s = (c - o.getLengthInBits()) / 8;
      for (let t = 0; t < s; t++) o.put(t % 2 ? 17 : 236, 8);
      return Uu(o, n, e);
    }
    function Uu(n, e, r) {
      let o = _r.getSymbolTotalCodewords(e),
        a = Ft.getTotalCodewordsCount(e, r),
        l = o - a,
        c = Ft.getBlocksCount(e, r),
        s = o % c,
        t = c - s,
        i = Math.floor(o / c),
        u = Math.floor(l / c),
        f = u + 1,
        d = i - u,
        m = new Fu(d),
        h = 0,
        p = new Array(c),
        v = new Array(c),
        g = 0,
        w = new Uint8Array(n.buffer);
      for (let C = 0; C < c; C++) {
        let k = C < t ? u : f;
        (p[C] = w.slice(h, h + k)), (v[C] = m.encode(p[C])), (h += k), (g = Math.max(g, k));
      }
      let y = new Uint8Array(o),
        b = 0,
        E,
        N;
      for (E = 0; E < g; E++) for (N = 0; N < c; N++) E < p[N].length && (y[b++] = p[N][E]);
      for (E = 0; E < d; E++) for (N = 0; N < c; N++) y[b++] = v[N][E];
      return y;
    }
    function $u(n, e, r, o) {
      let a;
      if (Array.isArray(n)) a = kt.fromArray(n);
      else if (typeof n == "string") {
        let i = e;
        if (!i) {
          let u = kt.rawSplit(n);
          i = Or.getBestVersionForData(u, r);
        }
        a = kt.fromString(n, i || 40);
      } else throw new Error("Invalid data");
      let l = Or.getBestVersionForData(a, r);
      if (!l) throw new Error("The amount of data is too big to be stored in a QR Code");
      if (!e) e = l;
      else if (e < l)
        throw new Error(
          `
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: ` +
            l +
            `.
`,
        );
      let c = Vu(e, r, a),
        s = _r.getSymbolSize(e),
        t = new ku(s);
      return (
        Du(t, e),
        Bu(t),
        Ou(t, e),
        Pt(t, r, 0),
        e >= 7 && _u(t, e),
        Hu(t, c),
        isNaN(o) && (o = Tt.getBestMask(t, Pt.bind(null, t, r))),
        Tt.applyMask(o, t),
        Pt(t, r, o),
        { modules: t, version: e, errorCorrectionLevel: r, maskPattern: o, segments: a }
      );
    }
    co.create = function (e, r) {
      if (typeof e > "u" || e === "") throw new Error("No input text");
      let o = qt.M,
        a,
        l;
      return (
        typeof r < "u" &&
          ((o = qt.from(r.errorCorrectionLevel, qt.M)),
          (a = Or.from(r.version)),
          (l = Tt.from(r.maskPattern)),
          r.toSJISFunc && _r.setToSJISFunction(r.toSJISFunc)),
        $u(e, a, o, l)
      );
    };
  });
  var W = (n, e, r) =>
      `<svg width="${n}" height="${e}" viewBox="0 0 ${n} ${e}" fill="currentColor" aria-hidden="true">${r}</svg>`,
    Te = (n, e = 4) =>
      `<path d="${n}" fill="none" stroke="currentColor" stroke-width="${e}" stroke-linecap="round" stroke-linejoin="round"/>`,
    mr = (n) => W(36, 36, `<g transform="rotate(${n} 18 18)">${Te("M8 25L18 10L28 25", 5)}</g>`),
    $t = (n) =>
      W(38, 40, `<g transform="rotate(${n} 19 20)">${Te("M7 17l12-12 12 12M7 33l12-12 12 12", 5)}</g>`),
    $o = {
      on: W(44, 44, Te("M22 3v10", 7)),
      home: W(36, 36, Te("M5 16L18 5L31 16V29H5Z", 4.6)),
      settings: W(
        36,
        36,
        Te("M4 8H32M4 18H32M4 28H32", 4) +
          '<circle cx="23" cy="8" r="4"/><circle cx="12" cy="18" r="4"/><circle cx="20" cy="28" r="4"/>',
      ),
      back: W(38, 36, Te("M15 7l-8 6 8 6 M9 13H23A8 8 0 0 1 23 29H8", 5)),
      up: mr(0),
      down: mr(180),
      left: mr(-90),
      right: mr(90),
      pgup: $t(0),
      pgdown: $t(180),
      shift: W(34, 40, Te("M17 3L31 20H24V35H10V20H3Z", 2.2)),
      variable: W(
        46,
        36,
        Te("M18 7h22v22H18M3 13h12m-4-4 4 4-4 4M15 23H3m4-4-4 4 4 4", 2) +
          '<text x="20" y="24" font-family="serif" font-size="26" font-style="italic">x</text>',
      ),
      func: 'f<span class="small">(<i class="mathvar" style="font-size:1.13em">x</i>)</span>',
      catalog: W(40, 36, Te("M20 30L4 24V8L20 14L36 8V24L20 30V14", 3)),
      tools: W(
        44,
        26,
        [9, 22, 35]
          .map(
            (n) =>
              `<circle cx="${n}" cy="13" r="4.3" stroke-width="2.8" stroke="currentColor" fill="none"/>`,
          )
          .join(""),
      ),
      x: '<i class="mathvar">x</i>',
      frac: W(34, 34, '<path d="M8 4H26V12H8ZM3 15H31V19H3ZM8 22H26V30H8Z"/>'),
      sqrt: W(40, 34, '<path d="M1 13H8L12 23L17 5H39V8H20L14 29H10L5 16H1ZM21 15H34V28H21Z"/>'),
      pow: W(34, 34, '<path fill-rule="evenodd" d="M5 13h17v17H5ZM24 3H33V12H24ZM26 5V10H31V5Z"/>'),
      sq: W(37, 36, '<path d="M6 14H24V32H6Z"/><text x="24" y="16" font-size="18">2</text>'),
      log:
        '<span class="mini">log' +
        W(18, 20, '<path fill-rule="evenodd" d="M1 12H8V19H1ZM9 2H18V19H9ZM11 4V17H16V4Z"/>') +
        "</span>",
      del: W(
        47,
        35,
        '<path d="M13 3H45V32H13L1 17.5Z"/><path d="M21 10L35 25M35 10L21 25" stroke="#434446" stroke-width="5"/>',
      ),
      exp: '<span class="ten">\xD710' + W(11, 33, '<path d="M2 0h8v8H2Z"/>') + "</span>",
      format: W(
        66,
        60,
        Te("M15 13q17-16 36 0h-9M51 13V5M51 47q-17 16-36 0h9M15 47v8", 2.5) +
          '<text x="33" y="39" font-size="24" text-anchor="middle" textLength="62" lengthAdjust="spacingAndGlyphs">FORMAT</text>',
      ),
      exe: '<span class="exe">EXE</span>',
      ".": '<span class="dot">.</span>',
    },
    zo = {
      x: "QR",
      frac: W(
        33,
        20,
        '<path fill-rule="evenodd" d="M1 7H11V14H1ZM15 1H29V7H15ZM17 3V5H27V3ZM12 9H32V11H12ZM15 13H29V19H15ZM17 15V17H27V15Z"/>',
      ),
      sqrt: W(25, 18, '<path d="M0 1H8V8H0ZM7 11H10L12 15L14 5H24V7H16L14 18H11Z M17 10H24V17H17Z"/>'),
      pow: '<span style="font-size:14px">\u25A0</span><sup>\u22121</sup>',
      sq: "log",
      log: "ln",
      sin: "sin<sup>\u22121</sup>",
      cos: "cos<sup>\u22121</sup>",
      tan: "tan<sup>\u22121</sup>",
      "(": "=",
      ")": ",",
      7: "\u03C0",
      8: "e",
      9: "i",
      del: "INS",
      AC: "OFF",
      4: "A",
      5: "B",
      6: "C",
      1: "D",
      2: "E",
      3: "F",
      "+": "\xB0 \u2032 \u2033",
      "\u2212": "(\u2212)",
      0: "x",
      ".": "y",
      exp: "z",
      exe: "\u2248",
    },
    zt = {
      on: "ON",
      ok: "OK",
      func: "FUNCTION",
      pgdown: "Page down",
      pgup: "Page up",
      frac: "Fraction",
      sqrt: "\u221A",
      pow: "Power",
      sq: "x\xB2",
      log: "Logarithm",
      del: "DEL",
      exp: "\xD710^",
      exe: "EXE",
    };
  function be(n, e, r, o, a = "", l = "", c = o) {
    let s = document.createElement("button"),
      t = o > 68 ? 98 : 83,
      i = o > 68 ? 87 : 76;
    (s.style.cssText = `left:${e - t / 2}px;top:${r - i / 2}px;width:${t}px;height:${i}px;--d:${o}px;--h:${c}px`),
      (s.className = "hit " + a),
      (s.dataset.key = n),
      s.setAttribute("aria-label", zt[n] || l || n);
    if (r >= 735) {
      const y = r < 897 ? 94 + ((r - 735) * 96) / 76 : 294 + Math.round((r - 897) / 89.6) * 100;
      s.style.setProperty("--wide-offset", `translate(564px, ${y - r}px)`);
    }
    let u = zo[n];
    (s.innerHTML =
      (l ? `<span class="legend ${n === "shift" ? "gold" : ""}">${l}</span>` : "") +
      (u
        ? `<span class="alt ${["x", "y", "z", "\u03C0", "e", "i"].includes(u) ? "var" : ""}">${u}</span>`
        : "") +
      `<span class="key"><span style="display:flex;align-items:center">${$o[n] || zt[n] || n}</span></span>`),
      document.querySelector("#keys").append(s);
  }
  // Keep all 48 physical buttons (including data-key="Ans") and their event
  // handlers in place. Only exchange the printed face and accessible labels.
  const originalKeys = new WeakMap();
  const cnLegends = {
    on: "开机", home: "主屏幕", settings: "设置", variable: "变量",
    func: "函数", catalog: "目录", tools: "工具",
  };
  const cnShiftPrint = {
    x: W(35, 15, '<circle cx="5" cy="6" r="3.4" stroke="currentColor" stroke-width="2.4" fill="none"/>' +
      Te("M18 3l-2 6M27 3l-2 6M33 3l-2 6", 2.9)),
    Ans: "e", 8: "∠", del: "插入", AC: "关机", "+": "nPr", "−": "nCr", exe: "Ans",
    catalog: W(18, 14, Te("M1 2h1m3 0h12M1 7h1m3 0h12M1 12h1m3 0h12", 1.7)),
    "×": W(37, 22, Te("M2 20q5 1 6-7l1-5q1-7 5-6", 2.3) +
      '<path d="M15 1h5v5h-5zM11 16h5v5h-5z" stroke="currentColor" stroke-width="1.5" fill="none"/><path d="M22 7h14v8H22z"/>'),
    "÷": W(34, 24, '<path d="M1 11h17v1.5H1zM22 8h11v8H22z"/>' +
      '<g font-family="serif" font-weight="bold" font-size="13" text-anchor="middle"><text x="10" y="10">d</text><text x="10" y="23">dx</text></g>'),
    format: W(21, 21, Te("M2 9A9 9 0 0 1 18 5m0-4v5h-5M19 12A9 9 0 0 1 3 16m0 4v-5h5", 2)),
  };
  const cnKeyPrint = {
    Ans: "(−)",
    back: W(36, 36, '<path d="M3 11 16 3v6h5a11 11 0 0 1 0 22H6v-5h15a6 6 0 0 0 0-12h-5v5z"/>'),
    format: W(52, 56,
      Te("M8 12Q25 -4 44 12m-8 0h8V4M44 44Q27 60 8 44m8 0H8v8", 2.6) +
      '<text x="26" y="35" text-anchor="middle" font-size="20" font-weight="500" letter-spacing="2">转换</text>'),
  };
  const cnKeyNames = {
    ...cnLegends, back: "返回", up: "向上", down: "向下", left: "向左", right: "向右",
    pgup: "上翻页", pgdown: "下翻页", ok: "确认", shift: "SHIFT", Ans: "负号",
    frac: "分数", sqrt: "平方根", sq: "平方", log: "对数", pow: "幂",
    format: "转换", exe: "执行", del: "删除", AC: "清除", exp: "乘以十的幂",
  };
  function refreshCase() {
    const model = cnII ? "fx-999CN CW II" : "fx-991CW";
    document.documentElement.classList.toggle("cn-ii", cnII);
    document.querySelector("#model").textContent = model;
    document.querySelector("main").setAttribute("aria-label", model + " 科学计算器模拟器");
    for (const button of document.querySelectorAll("#keys .hit")) {
      const name = button.dataset.key;
      if (!originalKeys.has(button))
        originalKeys.set(button, { html: button.innerHTML, label: button.getAttribute("aria-label") });
      const original = originalKeys.get(button);
      button.innerHTML = original.html;
      button.setAttribute("aria-label", cnII ? cnKeyNames[name] || original.label : original.label);
      if (!cnII) continue;
      if (cnLegends[name]) button.querySelector(".legend").textContent = cnLegends[name];
      if (cnKeyPrint[name]) button.querySelector(".key > span").innerHTML = cnKeyPrint[name];
      if (cnShiftPrint[name]) {
        let alt = button.querySelector(".alt");
        if (!alt) {
          alt = document.createElement("span");
          button.insertBefore(alt, button.querySelector(".key"));
        }
        alt.className = name === "Ans" ? "alt var" : "alt";
        alt.innerHTML = cnShiftPrint[name];
      }
    }
  }
  // The original face is 596 × 1250. Keep its coordinates for pointer and keyboard input.
  function Zt() {
    const main = document.querySelector("main");
    const frame = document.querySelector("#frame");
    const css = getComputedStyle(main);
    const w = main.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight);
    const h = innerHeight - parseFloat(css.paddingTop) - parseFloat(css.paddingBottom);
    const wide = w > 1.2 * h && h < 720;
    const width = wide ? 1160 : 596,
      height = wide ? 656 : 1250;
    const scale = Math.max(
      0.1,
      Math.min(
        (w - (w < 480 || wide ? 12 : 30)) / width,
        Math.max((h - (wide ? 14 : h < 880 ? 34 : 48)) / height, 0.38),
        1,
      ),
    );
    frame.classList.toggle("wide", wide);
    frame.style.width = width * scale + "px";
    frame.style.height = height * scale + "px";
    document.documentElement.style.setProperty("--scale", scale);
  }
  function Gt() {
    let n = document.createElement("canvas");
    n.width = n.height = 150;
    let e = n.getContext("2d"),
      r = e.createImageData(150, 150);
    for (let o = 0; o < r.data.length; o += 4)
      (r.data[o] = r.data[o + 1] = r.data[o + 2] = Math.random() * 256), (r.data[o + 3] = 255);
    e.putImageData(r, 0, 0),
      document.documentElement.style.setProperty("--grain", "url(" + n.toDataURL() + ")"),
      be("on", 79, 483, 46, "nav", "ON"),
      be("home", 167, 489, 56, "nav", "HOME"),
      be("settings", 79, 566, 56, "nav", "SETTINGS"),
      be("back", 167, 566, 56, "nav"),
      be("up", 341, 489, 56, "nav"),
      be("down", 341, 643, 56, "nav"),
      ["left", "ok", "right"].forEach((o, a) => be(o, 254 + a * 87.5, 566, 56, "nav")),
      ["pgup", "pgdown"].forEach((o, a) => {
        be(o, 517, 495 + a * 64, 56, "nav page");
        let l = document.querySelector("#keys").lastChild;
        (l.style.height = "69px"),
          (l.style.top = 461 + a * 68 + "px"),
          (l.querySelector(".key").style.cssText = a
            ? "height:66px;border-radius:0 0 36px 36px;box-shadow:none;background:none"
            : "height:132px;position:absolute;top:1px;align-items:start;padding-top:14px");
      }),
      [
        ["shift", "SHIFT"],
        ["variable", "VARIABLE"],
        ["func", "FUNCTION"],
        ["catalog", "CATALOG"],
        ["tools", "TOOLS"],
      ].forEach(([o, a], l) => be(o, [79, 167, 254, 429, 517][l], 658, 56, o, a)),
      ["x", "frac", "sqrt", "pow", "sq", "log", "Ans", "sin", "cos", "tan", "(", ")"].forEach((o, a) =>
        be(o, 79 + (a % 6) * 87.55, 735 + 76 * Math.floor(a / 6), 56),
      ),
      [
        "7",
        "8",
        "9",
        "del",
        "AC",
        "4",
        "5",
        "6",
        "\xD7",
        "\xF7",
        "1",
        "2",
        "3",
        "+",
        "\u2212",
        "0",
        ".",
        "exp",
        "format",
        "exe",
      ].forEach((o, a) =>
        be(
          o,
          84 + (a % 5) * 107.15,
          897 + 89.6 * Math.floor(a / 5),
          73,
          "num " + (a % 5 >= 3 ? (a < 5 ? "action" : "sign") : ""),
        ),
      ),
      Zt(),
      window.addEventListener("resize", Zt);
    window.visualViewport?.addEventListener("resize", Zt);
    window.addEventListener("pageshow", Zt);
  }
  var hr = [
      "Calculate",
      "Statistics",
      "Distribution",
      "Spreadsheet",
      "Table",
      "Equation",
      "Inequality",
      "Complex",
      "Base-N",
      "Matrix",
      "Vector",
      "Ratio",
      "Math Box",
    ],
    Zo = {
      A: "0e1111111f1111",
      B: "1e11111e11111e",
      C: "0e11101010110e",
      D: "1e11111111111e",
      E: "1f10101e10101f",
      F: "1f10101e101010",
      G: "0e11101711110f",
      H: "1111111f111111",
      I: "0e04040404040e",
      M: "111b1515111111",
      N: "11191915131311",
      R: "1e11111e141211",
      S: "0f10100e01011e",
      T: "1f040404040404",
      V: "111111110a0a04",
      a: "00000e010f110f",
      b: "10101e1111111e",
      c: "00000f1010100f",
      d: "01010f1111110f",
      e: "00000e111f100f",
      f: "0304040e040404",
      g: "00000f11110f010e",
      h: "10101619111111",
      i: "04000c0404040e",
      l: "0c04040404040e",
      m: "00001a15151515",
      n: "00001619111111",
      o: "00000e1111110e",
      p: "00001e11111e1010",
      q: "00000f11110f0101",
      r: "00001619101010",
      s: "00000f100e011e",
      t: "04041f04040403",
      u: "0000111111110f",
      v: "00001111110a04",
      x: "0000110a040a11",
      y: "00001111110f010e",
      z: "00001f0204081f",
      "-": "0000001f000000",
    };
  function Go(n, e, r, o, a) {
    let l = e.length >= 11,
      c = (t) => (l ? ("ilt".includes(t) ? 4 : "rs".includes(t) ? 5 : 6) : 6),
      s = r - Math.floor((Array.from(e).reduce((t, i) => t + c(i), 0) - 1) / 2);
    n.fillStyle = a;
    for (let t of e) {
      let u =
        (l && { t: "08081c08080804", r: "00001618101010", s: "00000e100c021c", i: "04000c0404040e" }[t]) ||
        Zo[t] ||
        "";
      [0, 1, 1, 2, 3, 3, 4, 5, 5, 6, 7].forEach((d, m) => {
        let h = parseInt(u.slice(d * 2, d * 2 + 2), 16);
        for (let p = 0; p < 5; p++)
          (h >> (4 - p)) & 1 && n.fillRect(s + p - (l && "il".includes(t) ? 1 : 0), o + m, 1, 1);
      }),
        (s += c(t));
    }
  }
  function Ko(n, e, r, o, a, l) {
    n.save(), n.translate(r - 14, o);
    let c = (u, f, d, m, h = a) => {
        (n.fillStyle = h), n.fillRect(u, f, d, m);
      },
      s = "#77867f";
    function t(u, f) {
      for (let d = 0; d < 6; d++) c(u + d, f + d, 2, 1), c(u + 5 - d, f + d, 2, 1);
    }
    let i = () => {
      t(0, 3);
      for (let u = 0; u < 6; u++) c(8 + (u > 2 ? 5 - u : u), 3 + u, 2, 1);
      c(12, 3, 2, 3), c(17, 4, 6, 2), c(17, 7, 6, 1), c(24, 3, 6, 7), c(26, 4, 2, 5, l), c(0, 10, 31, 2, s);
    };
    switch (e) {
      case 0:
        t(4, 0),
          c(14, 3, 8, 1),
          c(17, 0, 2, 2),
          c(17, 5, 2, 2),
          c(9, 7, 2, 6),
          c(6, 9, 8, 2),
          c(17, 9, 8, 2);
        break;
      case 1:
        c(2, 0, 1, 13),
          c(2, 12, 25, 1),
          [5, 10, 8, 3].forEach((u, f) => {
            c(5 + 5 * f, 11 - u, 4, u + 1), c(6 + 5 * f, 12 - u, 2, u - 1, s);
          });
        break;
      case 2:
        c(0, 12, 28, 1);
        for (let u = 0; u < 24; u++) {
          let f = Math.round(10 * Math.exp(-((u - 11) ** 2) / 28));
          c(u + 2, 10 - f, 1, f + 1, u === 11 ? a : s), c(u + 2, 10 - f, 1, 2);
        }
        break;
      case 3:
      case 4:
        if ((c(3, 0, 22, 13), c(5, 2, 18, 2, s), c(5, 5, 18, 6, l), e === 3))
          c(5, 5, 3, 6, s),
            c(8, 5, 15, 1, s),
            [10, 15, 20].forEach((u) => {
              c(u, 6, 3, 2), c(u, 9, 3, 2);
            });
        else {
          c(13, 5, 2, 6);
          for (let u of [6, 16]) c(u, 6, 5, 1), c(u, 8, 5, 2);
        }
        break;
      case 5:
        i();
        break;
      case 6:
        i(), c(16, 3, 8, 7, l), [0, 1, 2, 3, 2, 1, 0].forEach((u, f) => c(17 + u, 3 + f, 2, 1));
        break;
      case 7:
        c(1, 0, 26, 13),
          c(3, 2, 11, 9, l),
          c(8, 3, 2, 2),
          c(7, 6, 3, 1),
          c(8, 7, 2, 3),
          c(7, 10, 4, 1),
          c(15, 2, 10, 9, s);
        for (let u = 0; u < 6; u++) c(16 + u, 9 - u, 2, 1, l);
        c(16, 10, 8, 1, l);
        break;
      case 8:
        // Draw the tiny base labels on the pixel grid, independent of OS fonts.
        for (const [label, left, top] of [["2", 1, 8], ["8", 7, 6], ["10", 13, 3], ["16", 22, 0]]) {
          const glyphs = { 0: "75557", 1: "26227", 2: "71747", 6: "74757", 8: "75757" };
          Array.from(label).forEach((digit, j) => {
            Array.from(glyphs[digit]).forEach((bits, y) => {
              for (let x = 0; x < 3; x++) if (Number(bits) & (4 >> x)) c(left + j * 4 + x, top + y, 1, 1);
            });
          });
        }
        break;
      case 9:
        for (let u of [2, 23]) c(u, 0, 4, 2, s), c(u, 12, 4, 2, s), c(u > 10 ? u + 2 : u, 1, 2, 11, s);
        for (let u of [1, 8]) for (let f of [8, 15]) c(f, u, 6, 6), c(f + 2, u + 2, 2, 2, l);
        break;
      case 10:
        c(8, 2, 2, 11, s), c(8, 11, 13, 2, s);
        for (let u = 0; u < 4; u++) c(8 - u, u, 2 + u * 2, 1, s), c(21 - u, 11 - u, 1, 2 * u + 2, s);
        for (let u = 0; u < 11; u++) c(10 + u, 11 - u, 2, 2);
        c(16, 1, 6, 2), c(20, 1, 2, 5);
        break;
      case 11:
        c(0, 11, 28, 2, s);
        for (let u of [2, 17]) c(u, 2, 10, 10), c(u + 2, 4, 6, 6, l);
        c(13, 4, 2, 2), c(13, 8, 2, 2);
        break;
      case 12:
        c(0, 1, 12, 12, s), c(2, 3, 8, 8, l), c(7, 4, 2, 2), c(3, 8, 2, 2);
        for (let u = -6; u <= 6; u++) {
          let f = 7 - Math.abs(u);
          c(21 - f, 7 + u, 2 * f, 1, s), f > 2 && c(23 - f, 7 + u, 2 * f - 4, 1, l);
        }
        for (let [u, f] of [
          [20, 3],
          [17, 6],
          [23, 6],
          [20, 9],
        ])
          c(u, f, 2, 2);
        break;
    }
    n.restore();
  }
  // The Chinese model has a 192 × 63 application area. All coordinates
  // below are LCD dots. The DOM buttons scale with the same canvas.
  const homeShades = ["#070c08", "#657169", "#aab6ae", "#e5ede6"];
  // One 12-bit row per three hex digits. Fixed-width glyphs keep the thin
  // strokes in small Chinese labels distinct at phone resolutions.
  const homeGlyphs = {
    不: "000fff0100200400d0148244442841040040",
    等: "2107df9240407fe040fff008fff208108038",
    式: "014012010fff0107d01081081241c5e03001",
    复: "2007febfc2043fc2043fc1003fc488070f8f",
    进: "4442440440fee442442ff2442442845008ff",
    制: "5015097e9909fe91097e9529529561101107",
    矩: "47f440f4047e442f4244247e64094087f040",
    阵: "f08908a7fa10c28a4897e908eff808808808",
    向: "0801007ff4014f94894894894f9401401407",
    量: "3fc2043fc000fff3fc2443fc0407fe040fff",
    比: "0204204224247a84304204204204a172141e",
    例: "2012f9445445cf5495555425425441481507",
    计: "408208008008eff208208208288308208008",
    算: "2107df9243fc2043fc2043fc108fff108208",
    统: "20827f510924e7e401924f24024125e45087",
    分: "110108208204402bfd08408410410420441c",
    布: "080080fff1001102105fe912112116010010",
    数: "208a8871ff92722a92212fcc48c312492861",
    据: "27f241f4127f24834867fa4825f25129f691",
    表: "0407fe0403fc040fff0a019228cc880b60c1",
    格: "21021efa42542087146a2a3e22222223e222",
    函: "7fe010060841a45949859945a418c1fff801",
    方: "040020fff0800800fe08210210220240481c",
    程: "17f64124127ff8027f708688a3e20820827f",
  };
  function cnHomeCaption(ctx, text, cx, top, selected) {
    const chars = Array.from(text);
    if (chars.length && chars.every((key) => homeGlyphs[key])) {
      ctx.fillStyle = homeShades[selected ? 3 : 0];
      const left = cx - Math.floor(chars.length * 13 / 2);
      chars.forEach((key, index) => {
        const glyph = homeGlyphs[key];
        for (let y = 0; y < 12; y++) {
          const bits = parseInt(glyph.slice(y * 3, y * 3 + 3), 16);
          for (let x = 0; x < 12; x++)
            if (bits & (2048 >> x)) ctx.fillRect(left + index * 13 + x, top + y + 1, 1, 1);
        }
      });
      return;
    }
    if (/^[a-z -]+$/i.test(text)) {
      Go(ctx, text, cx, top + 1, homeShades[selected ? 3 : 0]);
      return;
    }
    ctx.fillStyle = homeShades[selected ? 3 : 0];
    ctx.font = "12px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(text, cx, top + 11, 58);
  }
  const cnNumberDots = {
    "+": "0004041f040400", "−": "0000001f000000", "×": "00110a040a1100", "÷": "0004001f000400",
    0: "0e11131519110e", 1: "040c0404040404", 2: "0e11010204081f", 3: "0e11010601110e",
    4: "02060a121f0202", 5: "1f101e0101110e", 6: "0708101e11110e", 7: "1f010204080808",
    8: "0e11110e11110e", 9: "0e11110f01021c", ".": "00000000000606",
  };
  function cnHomeNumber(ctx, label, x, y, ink, paper) {
    if (label == null || label === "") return;
    const mask = cnNumberDots[label] || Zo[label];
    ctx.fillStyle = ink;
    [5, 7, 9, 9, 9, 9, 9, 7, 5].forEach((w, i) => ctx.fillRect(x - (w - 1) / 2, y + i, w, 1));
    ctx.fillStyle = paper;
    if (mask) {
      for (let i = 0; i < 7; i++) {
        const bits = parseInt(mask.slice(2 * i, 2 * i + 2), 16);
        for (let j = 0; j < 5; j++) if (bits & (16 >> j)) ctx.fillRect(x + j - 2, y + i + 1, 1, 1);
      }
    } else {
      ctx.font = "bold 8px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText(label, x + .5, y + 7, 7);
    }
  }
  function cnHomeIcon(ctx, index, cx, y, ink, paper) {
    const mid = homeShades[1], pale = homeShades[2];
    function dot(left, top, width, height, shade = ink) {
      ctx.fillStyle = shade;
      ctx.fillRect(cx + left, y + top, width, height);
    }
    switch (index) {
      case 0:
        for (let i = 0; i < 7; i++) {
          dot(-12 + i, i, 2, 1);
          dot(-6 - i, i, 2, 1);
        }
        dot(-1, 3, 8, 2); dot(2, 0, 2, 2); dot(2, 6, 2, 2);
        dot(-7, 10, 8, 2); dot(-4, 7, 2, 8); dot(5, 10, 8, 2);
        break;
      case 1:
        dot(-11, 0, 2, 14, mid);
        [8, 13, 10, 6].forEach((h, i) => {
          dot(-7 + i * 4, 13 - h, 6, h);
          dot(-5 + i * 4, 15 - h, 2, h - 2, i % 2 ? pale : paper);
        });
        dot(-11, 12, 22, 2, mid);
        break;
      case 2:
        for (let i = -11; i <= 11; i++) {
          const top = 10 - Math.round(10 * Math.exp(-i * i / 34));
          if (i <= 0) dot(i, top, 1, 13 - top, i === 0 ? mid : pale);
          dot(i, top, 1, 2);
        }
        dot(-14, 12, 28, 2, mid);
        break;
      case 3:
      case 4:
        dot(-11, 0, 22, 14, mid);
        dot(-9, 2, 18, 10, paper);
        if (index === 3) {
          dot(-6, 2, 2, 10); dot(-9, 4, 18, 2);
          dot(-4, 8, 13, 2, mid); dot(-1, 6, 2, 6, mid); dot(4, 6, 2, 6, mid);
        } else {
          dot(-1, 2, 2, 10, mid); dot(-9, 4, 18, 1, mid);
          for (const left of [-7, 3]) { dot(left, 6, 4, 2); dot(left, 9, 4, 2); }
        }
        break;
      default:
        Ko(ctx, index, cx, y, ink, paper);
    }
  }
  function cnHome(screen, selected, row, translate, open) {
    const grid = document.createElement("div"), canvas = document.createElement("canvas");
    grid.className = "cn-home";
    canvas.width = 192;
    canvas.height = 63;
    canvas.setAttribute("aria-hidden", "true");
    grid.append(canvas);
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = homeShades[1];
    ctx.fillRect(190, row * 16, 2, 31);
    for (let i = 0; i < 6; i++) {
      const index = row * 3 + i, active = index === selected;
      const cx = 30 + (i % 3) * 64, y = i < 3 ? 0 : 32;
      const ink = homeShades[active ? 3 : 0], paper = homeShades[active ? 0 : 3];
      if (active) {
        ctx.fillStyle = paper;
        ctx.fillRect(cx - 29, y, 58, 31);
        ctx.fillRect(cx - 30, y + 1, 60, 29);
      }
      cnHomeIcon(ctx, index, cx, y + 1, ink, paper);
      if (cnOptions.numbers) cnHomeNumber(ctx, cnShortcut(index), cx + 24, y + 1, ink, paper);
      const label = translate(hr[index]);
      cnHomeCaption(ctx, label, cx, y + 17, active);
      const button = document.createElement("button");
      button.style.left = ((cx - 30) / 192) * 100 + "%";
      button.style.top = (y / 63) * 100 + "%";
      button.setAttribute("aria-label", label);
      button.setAttribute("aria-pressed", active);
      button.onclick = () => open(index);
      grid.append(button);
    }
    screen.replaceChildren(grid);
  }
  function Kt(n, e, r, o, a) {
    if (cnII) return cnHome(n, e, r, o, a);
    let l = document.createElement("canvas");
    (l.width = 192), (l.height = 74);
    let c = l.getContext("2d"),
      s = "#0f1916",
      t = "#cfe4d9";
    (c.fillStyle = s),
      c.fillRect(190, 11 + 13 * r, 2, 19),
      n.replaceChildren(l),
      (l.style.cssText = "width:100%;height:100%;image-rendering:pixelated");
    // Page and solar indicators share the Home grid's 192 × 74 coordinates.
    for (let i = 0; i < 4; i++) {
      if (r > 0) c.fillRect(167 - i, 1 + i, 2 * i + 1, 1);
      if (r < 3) c.fillRect(176 - i, 5 - i, 2 * i + 1, 1);
    }
    c.fillRect(185, 2, 3, 3);
    for (const [x, y] of [[0, -3], [0, 3], [-3, 0], [3, 0], [-2, -2], [-2, 2], [2, -2], [2, 2]])
      c.fillRect(186 + x, 3 + y, 1, 1);
    for (let i = 0; i < 6; i++) {
      let u = r * 3 + i,
        f = hr[u];
      if (!f) break;
      let d = 30 + (i % 3) * 64,
        m = 10 + Math.floor(i / 3) * 31,
        h = u === e,
        p = h ? t : s;
      h && ((c.fillStyle = s), c.fillRect(d - 29, m, 58, 29), c.fillRect(d - 30, m + 1, 60, 27)),
        Ko(c, u, d, m + 1, p, h ? s : t);
      let v = o(f);
      v === f
        ? Go(c, f, d, m + 16, p)
        : ((c.fillStyle = p),
          (c.font = "12px sans-serif"),
          (c.textAlign = "center"),
          c.fillText(v, d, m + 26));
      let g = document.createElement("button");
      (g.style.cssText = `position:absolute;left:${(d - 30) / 1.92}%;top:${(m - 1) / 0.74}%;width:31.25%;height:41%`),
        g.setAttribute("aria-label", v),
        g.setAttribute("aria-pressed", h),
        (g.onclick = () => a(u)),
        n.append(g);
    }
  }
  var Jo = {
      "Cut & Paste": "\u526A\u5207\u548C\u7C98\u8D34",
      "Copy & Paste": "\u590D\u5236\u548C\u7C98\u8D34",
      "Delete All": "\u5168\u90E8\u5220\u9664",
      "Edit Cell": "\u7F16\u8F91\u5355\u5143\u683C",
      "Auto Calc": "\u81EA\u52A8\u8BA1\u7B97",
      "Available Memory": "\u53EF\u7528\u5185\u5B58",
      Grab: "\u5F15\u7528\u5355\u5143\u683C",
      "Memory ERROR": "\u5185\u5B58\u4E0D\u8DB3",
      "Circular ERROR": "\u5FAA\u73AF\u5F15\u7528",
      "Range ERROR": "\u8303\u56F4\u9519\u8BEF",
      "Define New": "\u65B0\u5EFA",
      Confirm: "\u786E\u8BA4",
      Dimensions: "\u7EF4\u6570",
      "Complex Roots": "\u590D\u6570\u89E3",
      "Base Prefix": "\u8FDB\u5236\u524D\u7F00",
      "Hex Value": "\u5341\u516D\u8FDB\u5236\u6570",
      "Logic Operation": "\u903B\u8F91\u8FD0\u7B97",
      "ENG Notation": "\u5DE5\u7A0B\u8BA1\u6570\u6CD5",
      "Improper Fraction": "\u5047\u5206\u6570",
      "Rectangular Coord": "\u76F4\u89D2\u5750\u6807",
      "Polar Coord": "\u6781\u5750\u6807",
      "Natural Logarithm": "\u81EA\u7136\u5BF9\u6570",
      "Inverse Matrix": "\u9006\u77E9\u9635",
      "Matrix Squared": "\u77E9\u9635\u5E73\u65B9",
      "Matrix Cubed": "\u77E9\u9635\u7ACB\u65B9",
      "Cross Product": "\u53C9\u79EF",
      Calculate: "\u8BA1\u7B97",
      Statistics: "\u7EDF\u8BA1",
      "Statistics Calc": "统计计算",
      "Statistics Editor": "统计编辑器",
      "History (1-Var)": "单变量记录（只读）",
      "History (2-Var)": "双变量记录（只读）",
      "Select Reg Type": "选择回归类型",
      "Mean/Var/Dev...": "均值、方差与标准差",
      "Min/Max/Quartile": "最值与四分位数",
      "Min/Max": "最小值与最大值",
      "Norm Dist": "正态分布",
      Summation: "求和",
      Distribution: "\u5206\u5E03",
      Spreadsheet: "\u7535\u5B50\u8868\u683C",
      Table: "\u6570\u8868",
      Equation: "\u65B9\u7A0B",
      Inequality: "\u4E0D\u7B49\u5F0F",
      Complex: "\u590D\u6570",
      "Base-N": "\u8FDB\u5236",
      Matrix: "\u77E9\u9635",
      Vector: "\u5411\u91CF",
      Ratio: "\u6BD4\u4F8B",
      "Math Box": "\u6570\u5B66\u5B9E\u9A8C",
      "Calc Settings": "\u8BA1\u7B97\u8BBE\u7F6E",
      "System Settings": "\u7CFB\u7EDF\u8BBE\u7F6E",
      Reset: "\u91CD\u7F6E",
      "Get Started": "\u5165\u95E8\u6307\u5357",
      "Input/Output": "\u8F93\u5165/\u8F93\u51FA",
      "Angle Unit": "\u89D2\u5EA6\u5355\u4F4D",
      "Number Format": "\u6570\u5B57\u683C\u5F0F",
      "Engineer Symbol": "\u5DE5\u7A0B\u7B26\u53F7",
      "Fraction Result": "\u5206\u6570\u7ED3\u679C",
      "Complex Result": "\u590D\u6570\u7ED3\u679C",
      "Decimal Mark": "\u5C0F\u6570\u70B9",
      "Digit Separator": "\u5343\u4F4D\u5206\u9694\u7B26",
      Degree: "\u5EA6",
      Gradian: "\u767E\u5206\u5EA6",
      Radian: "\u5F27\u5EA6",
      Fix: "\u56FA\u5B9A\u5C0F\u6570\u4F4D\u6570",
      Sci: "\u79D1\u5B66\u8BA1\u6570\u6CD5",
      Norm: "\u5E38\u89C4\u663E\u793A",
      On: "\u5F00",
      Off: "\u5173",
      Dot: "\u70B9",
      Comma: "\u9017\u53F7",
      "Mixed Fraction": "\u5E26\u5206\u6570",
      "Improp Fraction": "\u5047\u5206\u6570",
      Contrast: "\u5BF9\u6BD4\u5EA6",
      "Auto Power Off": "\u81EA\u52A8\u5173\u673A",
      "MultiLine Font": "\u591A\u884C\u5B57\u4F53",
      "Normal Font": "\u666E\u901A\u5B57\u4F53",
      "Small Font": "\u5C0F\u5B57\u4F53",
      "QR Code": "\u4E8C\u7EF4\u7801",
      "Settings & Data": "\u8BBE\u7F6E\u548C\u6570\u636E",
      "Variable Memory": "\u53D8\u91CF\u5B58\u50A8\u5668",
      "Initialize All": "\u521D\u59CB\u5316\u5168\u90E8",
      Yes: "\u662F",
      No: "\u5426",
      Language: "\u8BED\u8A00",
      "Func Analysis": "\u51FD\u6570\u5206\u6790",
      Probability: "\u6982\u7387",
      "Numeric Calc": "\u6570\u503C\u8BA1\u7B97",
      "Angle/Coord/Sexa": "\u89D2\u5EA6/\u5750\u6807/\u516D\u5341\u8FDB\u5236",
      "Hyperbolic/Trig": "\u53CC\u66F2/\u4E09\u89D2\u51FD\u6570",
      "Sci Constants": "\u79D1\u5B66\u5E38\u6570",
      "Unit Conversions": "\u5355\u4F4D\u6362\u7B97",
      Other: "\u5176\u4ED6",
      "Derivative (d/dx)": "\u5FAE\u5206 (d/dx)",
      "Integration (\u222B)": "\u79EF\u5206 (\u222B)",
      "Summation (\u03A3)": "\u6C42\u548C (\u03A3)",
      "Product (\u03A0)": "\u6C42\u79EF (\u03A0)",
      "Factorial (!)": "\u9636\u4E58 (!)",
      "Permutation (P)": "\u6392\u5217 (P)",
      "Combination (C)": "\u7EC4\u5408 (C)",
      "Random Number": "\u968F\u673A\u6570",
      "Random Integer": "\u968F\u673A\u6574\u6570",
      "Absolute Value": "\u7EDD\u5BF9\u503C",
      "Round Off": "\u820D\u5165",
      "Integer Part": "\u6574\u6570\u90E8\u5206",
      "Round Down": "\u5411\u4E0B\u53D6\u6574",
      Remainder: "\u4F59\u6570",
      "Rect to Polar": "\u76F4\u89D2\u8F6C\u6781\u5750\u6807",
      "Polar to Rect": "\u6781\u5750\u6807\u8F6C\u76F4\u89D2",
      "Degs Mins Secs": "\u5EA6\u5206\u79D2",
      "Percent (%)": "\u767E\u5206\u6BD4 (%)",
      Reciprocal: "\u5012\u6570",
      Cube: "\u7ACB\u65B9",
      "Cube Root": "\u7ACB\u65B9\u6839",
      "Power of 10": "10 \u7684\u5E42",
      "Natural Exp": "\u81EA\u7136\u6307\u6570",
      Length: "\u957F\u5EA6",
      Area: "\u9762\u79EF",
      Volume: "\u4F53\u79EF",
      Mass: "\u8D28\u91CF",
      Velocity: "\u901F\u5EA6",
      Pressure: "\u538B\u5F3A",
      Energy: "\u80FD\u91CF",
      Power: "\u529F\u7387",
      Temperature: "\u6E29\u5EA6",
      Universal: "\u901A\u7528\u5E38\u6570",
      Electromagnetic: "\u7535\u78C1\u5E38\u6570",
      "Atomic & Nuclear": "\u539F\u5B50\u548C\u6838\u5E38\u6570",
      "Physico-Chem": "\u7269\u7406\u5316\u5B66\u5E38\u6570",
      "Adopted Values": "\u7EA6\u5B9A\u503C",
      Standard: "\u6807\u51C6",
      Decimal: "\u5341\u8FDB\u5236",
      "Prime Factor": "\u8D28\u56E0\u6570\u5206\u89E3",
      Fraction: "\u5047\u5206\u6570",
      Engineer: "\u5DE5\u7A0B\u8BA1\u6570\u6CD5",
      Sexagesimal: "\u516D\u5341\u8FDB\u5236",
      Polar: "\u6781\u5750\u6807",
      Rectangular: "\u76F4\u89D2\u5750\u6807",
      Binary: "\u4E8C\u8FDB\u5236",
      Octal: "\u516B\u8FDB\u5236",
      Hexadecimal: "\u5341\u516D\u8FDB\u5236",
      Logic: "\u903B\u8F91\u8FD0\u7B97",
      "Define f(x)": "\u5B9A\u4E49 f(x)",
      "Define g(x)": "\u5B9A\u4E49 g(x)",
      Recall: "\u8C03\u7528",
      Store: "\u5B58\u50A8",
      Edit: "\u7F16\u8F91",
      "Clear All": "\u5168\u90E8\u6E05\u9664",
      History: "\u5386\u53F2\u8BB0\u5F55",
      "No History": "\u65E0\u5386\u53F2\u8BB0\u5F55",
      "No Data": "\u65E0\u6570\u636E",
      "No Solution": "\u65E0\u89E3",
      "Infinite Solutions": "\u65E0\u7A77\u591A\u89E3",
      "All Real Numbers": "\u5168\u4F53\u5B9E\u6570",
      "Math ERROR": "\u6570\u5B66\u9519\u8BEF",
      "Syntax ERROR": "\u8BED\u6CD5\u9519\u8BEF",
      "Stack ERROR": "\u5806\u6808\u9519\u8BEF",
      "Dimension ERROR": "\u7EF4\u6570\u9519\u8BEF",
      Continue: "继续求解",
      Exit: "退出",
      "Cannot Solve": "\u65E0\u6CD5\u6C42\u89E3",
      "Definition ERROR": "\u5B9A\u4E49\u9519\u8BEF",
      "Coefficient ERROR": "\u7CFB\u6570\u9519\u8BEF",
      "1-Variable": "\u5355\u53D8\u91CF",
      "2-Variable": "\u53CC\u53D8\u91CF",
      "1-Var Results": "\u5355\u53D8\u91CF\u7ED3\u679C",
      "2-Var Results": "\u53CC\u53D8\u91CF\u7ED3\u679C",
      "Reg Results": "\u56DE\u5F52\u7ED3\u679C",
      Regression: "\u56DE\u5F52\u5206\u6790",
      Frequency: "\u9891\u6570",
      "Edit Data": "\u7F16\u8F91\u6570\u636E",
      "Delete Row": "\u5220\u9664\u884C",
      "Insert Row": "\u63D2\u5165\u884C",
      Type: "\u7C7B\u578B",
      Variable: "\u53D8\u91CF",
      List: "\u5217\u8868",
      "Normal PD": "\u6B63\u6001\u6982\u7387\u5BC6\u5EA6",
      "Normal CD": "\u6B63\u6001\u7D2F\u79EF\u5206\u5E03",
      "Inverse Normal": "\u9006\u6B63\u6001\u5206\u5E03",
      "Binomial PD": "\u4E8C\u9879\u6982\u7387",
      "Binomial CD": "\u4E8C\u9879\u7D2F\u79EF\u6982\u7387",
      "Poisson PD": "\u6CCA\u677E\u6982\u7387",
      "Poisson CD": "\u6CCA\u677E\u7D2F\u79EF\u6982\u7387",
      "Table Range": "\u6570\u8868\u8303\u56F4",
      "Table Type": "\u6570\u8868\u7C7B\u578B",
      Execute: "\u6267\u884C",
      Start: "\u8D77\u59CB",
      End: "\u7EC8\u6B62",
      Step: "\u6B65\u957F",
      "Simul Equation": "\u8054\u7ACB\u65B9\u7A0B",
      Polynomial: "\u591A\u9879\u5F0F\u65B9\u7A0B",
      Solver: "\u6C42\u89E3\u5668",
      Unknowns: "\u672A\u77E5\u6570\u4E2A\u6570",
      "Polynomial Degree": "\u591A\u9879\u5F0F\u6B21\u6570",
      "Solve for": "\u6C42\u89E3\u53D8\u91CF",
      "Initial Value": "\u521D\u59CB\u503C",
      Result: "\u7ED3\u679C",
      Solutions: "\u89E3",
      "Inequality Type": "\u4E0D\u7B49\u5F0F\u7C7B\u578B",
      "Define Matrix": "\u5B9A\u4E49\u77E9\u9635",
      "Edit Matrix": "\u7F16\u8F91\u77E9\u9635",
      "Define Vector": "\u5B9A\u4E49\u5411\u91CF",
      "Edit Vector": "\u7F16\u8F91\u5411\u91CF",
      Rows: "\u884C\u6570",
      Columns: "\u5217\u6570",
      Determinant: "\u884C\u5217\u5F0F",
      Transposition: "\u8F6C\u7F6E",
      Identity: "\u5355\u4F4D\u77E9\u9635",
      "Row Echelon": "\u884C\u9636\u68AF\u5F62",
      "Reduced Row": "\u7B80\u5316\u884C\u9636\u68AF\u5F62",
      "Dot Product": "\u70B9\u79EF",
      Angle: "\u5939\u89D2",
      "Unit Vector": "\u5355\u4F4D\u5411\u91CF",
      Magnitude: "\u6A21\u957F",
      "Polar Angle": "\u6781\u89D2",
      Argument: "\u8F90\u89D2",
      Conjugate: "\u5171\u8F6D",
      "Real Part": "\u5B9E\u90E8",
      "Imaginary Part": "\u865A\u90E8",
      "Coin Toss": "\u629B\u786C\u5E01",
      "Dice Roll": "\u63B7\u9AB0\u5B50",
      Attempts: "\u6B21\u6570",
      Coins: "\u786C\u5E01\u6570",
      Dice: "\u9AB0\u5B50\u6570",
      "Frequency Table": "\u9891\u6570\u8868",
      "Relative Freq": "\u76F8\u5BF9\u9891\u6570",
      Outcomes: "\u5B9E\u9A8C\u8BB0\u5F55",
      Recalculate: "\u91CD\u65B0\u8BA1\u7B97",
      Undo: "撤销",
      "Variable Keys": "变量列表按键",
      "Direct Entry": "直接输入数值",
      "Number Shortcuts": "数字快捷选择",
      "Full Factor": "完整质因数分解",
      "No Local Max/Min": "无局部极大值或极小值",
      "x (Min) =": "极小值处 x =",
      "x (Max) =": "极大值处 x =",
      "Fill Formula": "\u586B\u5145\u516C\u5F0F",
      "Fill Value": "\u586B\u5145\u503C",
      "Delete Cell": "\u5220\u9664\u5355\u5143\u683C",
      Formula: "\u516C\u5F0F",
      Value: "\u503C",
      Range: "\u8303\u56F4",
      Sum: "\u6C42\u548C",
      Mean: "\u5E73\u5747\u6570",
      Min: "\u6700\u5C0F\u503C",
      Max: "\u6700\u5927\u503C",
      Back: "\u8FD4\u56DE",
      Cancel: "\u53D6\u6D88",
      "Confirm?": "\u786E\u5B9A\u5417\uFF1F",
      "Go Back": "\u8FD4\u56DE\u4FEE\u6539",
      Clear: "\u6E05\u9664",
      "New Calculation": "\u91CD\u65B0\u8BA1\u7B97",
      "Calculate Results": "\u8BA1\u7B97\u7ED3\u679C",
      Display: "\u663E\u793A",
      Approximate: "\u8FD1\u4F3C\u503C",
    },
    Jt = (n, e) => (e === "\u7B80\u4F53\u4E2D\u6587" && Jo[n]) || n;
  var ne =
      Math.cosh ||
      function (n) {
        return Math.abs(n) < 1e-9 ? 1 - n : (Math.exp(n) + Math.exp(-n)) * 0.5;
      },
    me =
      Math.sinh ||
      function (n) {
        return Math.abs(n) < 1e-9 ? n : (Math.exp(n) - Math.exp(-n)) * 0.5;
      },
    Wo = (n) => {
      let e = Math.sin(0.5 * n);
      return -2 * e * e;
    },
    Qr = function (n, e) {
      return (
        (n = Math.abs(n)),
        (e = Math.abs(e)),
        n < e && ([n, e] = [e, n]),
        n < 1e8 ? Math.sqrt(n * n + e * e) : ((e /= n), n * Math.sqrt(1 + e * e))
      );
    },
    Rn = function () {
      throw SyntaxError("Invalid Param");
    };
  function Yr(n, e) {
    let r = Math.abs(n),
      o = Math.abs(e);
    return n === 0
      ? Math.log(o)
      : e === 0
        ? Math.log(r)
        : r < 3e3 && o < 3e3
          ? Math.log(n * n + e * e) * 0.5
          : ((n = n * 0.5), (e = e * 0.5), 0.5 * Math.log(n * n + e * e) + Math.LN2);
  }
  var Qo = { re: 0, im: 0 },
    cn = function (n, e) {
      let r = Qo;
      if (n == null) r.re = r.im = 0;
      else if (e !== void 0) (r.re = n), (r.im = e);
      else
        switch (typeof n) {
          case "object":
            if ("im" in n && "re" in n) (r.re = n.re), (r.im = n.im);
            else if ("abs" in n && "arg" in n) {
              if (!isFinite(n.abs) && isFinite(n.arg)) return x.INFINITY;
              (r.re = n.abs * Math.cos(n.arg)), (r.im = n.abs * Math.sin(n.arg));
            } else if ("r" in n && "phi" in n) {
              if (!isFinite(n.r) && isFinite(n.phi)) return x.INFINITY;
              (r.re = n.r * Math.cos(n.phi)), (r.im = n.r * Math.sin(n.phi));
            } else n.length === 2 ? ((r.re = n[0]), (r.im = n[1])) : Rn();
            break;
          case "string":
            r.im = r.re = 0;
            let o = n.replace(/_/g, "").match(/\d+\.?\d*e[+-]?\d+|\d+\.?\d*|\.\d+|./g),
              a = 1,
              l = 0;
            o === null && Rn();
            for (let c = 0; c < o.length; c++) {
              let s = o[c];
              s === " " ||
                s === "	" ||
                s ===
                  `
` ||
                (s === "+"
                  ? a++
                  : s === "-"
                    ? l++
                    : s === "i" || s === "I"
                      ? (a + l === 0 && Rn(),
                        o[c + 1] !== " " && !isNaN(o[c + 1])
                          ? ((r.im += parseFloat((l % 2 ? "-" : "") + o[c + 1])), c++)
                          : (r.im += parseFloat((l % 2 ? "-" : "") + "1")),
                        (a = l = 0))
                      : ((a + l === 0 || isNaN(s)) && Rn(),
                        o[c + 1] === "i" || o[c + 1] === "I"
                          ? ((r.im += parseFloat((l % 2 ? "-" : "") + s)), c++)
                          : (r.re += parseFloat((l % 2 ? "-" : "") + s)),
                        (a = l = 0)));
            }
            a + l > 0 && Rn();
            break;
          case "number":
            (r.im = 0), (r.re = n);
            break;
          default:
            Rn();
        }
      return isNaN(r.re) || isNaN(r.im), r;
    };
  function x(n, e) {
    if (!(this instanceof x)) return new x(n, e);
    let r = cn(n, e);
    (this.re = r.re), (this.im = r.im);
  }
  x.prototype = {
    re: 0,
    im: 0,
    sign: function () {
      let n = Qr(this.re, this.im);
      return new x(this.re / n, this.im / n);
    },
    add: function (n, e) {
      let r = cn(n, e),
        o = this.isInfinite(),
        a = !(isFinite(r.re) && isFinite(r.im));
      return o || a ? (o && a ? x.NAN : x.INFINITY) : new x(this.re + r.re, this.im + r.im);
    },
    sub: function (n, e) {
      let r = cn(n, e),
        o = this.isInfinite(),
        a = !(isFinite(r.re) && isFinite(r.im));
      return o || a ? (o && a ? x.NAN : x.INFINITY) : new x(this.re - r.re, this.im - r.im);
    },
    mul: function (n, e) {
      let r = cn(n, e),
        o = this.isInfinite(),
        a = !(isFinite(r.re) && isFinite(r.im)),
        l = this.re === 0 && this.im === 0,
        c = r.re === 0 && r.im === 0;
      return (o && c) || (a && l)
        ? x.NAN
        : o || a
          ? x.INFINITY
          : r.im === 0 && this.im === 0
            ? new x(this.re * r.re, 0)
            : new x(this.re * r.re - this.im * r.im, this.re * r.im + this.im * r.re);
    },
    div: function (n, e) {
      let r = cn(n, e),
        o = this.isInfinite(),
        a = !(isFinite(r.re) && isFinite(r.im)),
        l = this.re === 0 && this.im === 0,
        c = r.re === 0 && r.im === 0;
      if ((l && c) || (o && a)) return x.NAN;
      if (c || o) return x.INFINITY;
      if (l || a) return x.ZERO;
      if (r.im === 0) return new x(this.re / r.re, this.im / r.re);
      if (Math.abs(r.re) < Math.abs(r.im)) {
        let s = r.re / r.im,
          t = r.re * s + r.im;
        return new x((this.re * s + this.im) / t, (this.im * s - this.re) / t);
      } else {
        let s = r.im / r.re,
          t = r.im * s + r.re;
        return new x((this.re + this.im * s) / t, (this.im - this.re * s) / t);
      }
    },
    pow: function (n, e) {
      let r = cn(n, e),
        o = this.re === 0 && this.im === 0;
      if (r.re === 0 && r.im === 0) return x.ONE;
      if (r.im === 0) {
        if (this.im === 0 && this.re > 0) return new x(Math.pow(this.re, r.re), 0);
        if (this.re === 0)
          switch (((r.re % 4) + 4) % 4) {
            case 0:
              return new x(Math.pow(this.im, r.re), 0);
            case 1:
              return new x(0, Math.pow(this.im, r.re));
            case 2:
              return new x(-Math.pow(this.im, r.re), 0);
            case 3:
              return new x(0, -Math.pow(this.im, r.re));
          }
      }
      if (o && r.re > 0) return x.ZERO;
      let l = Math.atan2(this.im, this.re),
        c = Yr(this.re, this.im),
        s = Math.exp(r.re * c - r.im * l),
        t = r.im * c + r.re * l;
      return new x(s * Math.cos(t), s * Math.sin(t));
    },
    sqrt: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) return n >= 0 ? new x(Math.sqrt(n), 0) : new x(0, Math.sqrt(-n));
      let r = Qr(n, e),
        o = Math.sqrt(0.5 * (r + Math.abs(n))),
        a = Math.abs(e) / (2 * o);
      return n >= 0 ? new x(o, e < 0 ? -a : a) : new x(a, e < 0 ? -o : o);
    },
    exp: function () {
      let n = Math.exp(this.re);
      return this.im === 0 ? new x(n, 0) : new x(n * Math.cos(this.im), n * Math.sin(this.im));
    },
    expm1: function () {
      let n = this.re,
        e = this.im;
      return new x(Math.expm1(n) * Math.cos(e) + Wo(e), Math.exp(n) * Math.sin(e));
    },
    log: function () {
      let n = this.re,
        e = this.im;
      return e === 0 && n > 0 ? new x(Math.log(n), 0) : new x(Yr(n, e), Math.atan2(e, n));
    },
    abs: function () {
      return Qr(this.re, this.im);
    },
    arg: function () {
      return Math.atan2(this.im, this.re);
    },
    sin: function () {
      let n = this.re,
        e = this.im;
      return new x(Math.sin(n) * ne(e), Math.cos(n) * me(e));
    },
    cos: function () {
      let n = this.re,
        e = this.im;
      return new x(Math.cos(n) * ne(e), -Math.sin(n) * me(e));
    },
    tan: function () {
      let n = 2 * this.re,
        e = 2 * this.im,
        r = Math.cos(n) + ne(e);
      return new x(Math.sin(n) / r, me(e) / r);
    },
    cot: function () {
      let n = 2 * this.re,
        e = 2 * this.im,
        r = Math.cos(n) - ne(e);
      return new x(-Math.sin(n) / r, me(e) / r);
    },
    sec: function () {
      let n = this.re,
        e = this.im,
        r = 0.5 * ne(2 * e) + 0.5 * Math.cos(2 * n);
      return new x((Math.cos(n) * ne(e)) / r, (Math.sin(n) * me(e)) / r);
    },
    csc: function () {
      let n = this.re,
        e = this.im,
        r = 0.5 * ne(2 * e) - 0.5 * Math.cos(2 * n);
      return new x((Math.sin(n) * ne(e)) / r, (-Math.cos(n) * me(e)) / r);
    },
    asin: function () {
      let n = this.re,
        e = this.im,
        r = new x(e * e - n * n + 1, -2 * n * e).sqrt(),
        o = new x(r.re - e, r.im + n).log();
      return new x(o.im, -o.re);
    },
    acos: function () {
      let n = this.re,
        e = this.im,
        r = new x(e * e - n * n + 1, -2 * n * e).sqrt(),
        o = new x(r.re - e, r.im + n).log();
      return new x(Math.PI / 2 - o.im, o.re);
    },
    atan: function () {
      let n = this.re,
        e = this.im;
      if (n === 0) {
        if (e === 1) return new x(0, 1 / 0);
        if (e === -1) return new x(0, -1 / 0);
      }
      let r = n * n + (1 - e) * (1 - e),
        o = new x((1 - e * e - n * n) / r, (-2 * n) / r).log();
      return new x(-0.5 * o.im, 0.5 * o.re);
    },
    acot: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) return new x(Math.atan2(1, n), 0);
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).atan()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).atan();
    },
    asec: function () {
      let n = this.re,
        e = this.im;
      if (n === 0 && e === 0) return new x(0, 1 / 0);
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).acos()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).acos();
    },
    acsc: function () {
      let n = this.re,
        e = this.im;
      if (n === 0 && e === 0) return new x(Math.PI / 2, 1 / 0);
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).asin()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).asin();
    },
    sinh: function () {
      let n = this.re,
        e = this.im;
      return new x(me(n) * Math.cos(e), ne(n) * Math.sin(e));
    },
    cosh: function () {
      let n = this.re,
        e = this.im;
      return new x(ne(n) * Math.cos(e), me(n) * Math.sin(e));
    },
    tanh: function () {
      let n = 2 * this.re,
        e = 2 * this.im,
        r = ne(n) + Math.cos(e);
      return new x(me(n) / r, Math.sin(e) / r);
    },
    coth: function () {
      let n = 2 * this.re,
        e = 2 * this.im,
        r = ne(n) - Math.cos(e);
      return new x(me(n) / r, -Math.sin(e) / r);
    },
    csch: function () {
      let n = this.re,
        e = this.im,
        r = Math.cos(2 * e) - ne(2 * n);
      return new x((-2 * me(n) * Math.cos(e)) / r, (2 * ne(n) * Math.sin(e)) / r);
    },
    sech: function () {
      let n = this.re,
        e = this.im,
        r = Math.cos(2 * e) + ne(2 * n);
      return new x((2 * ne(n) * Math.cos(e)) / r, (-2 * me(n) * Math.sin(e)) / r);
    },
    asinh: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) {
        if (n === 0) return new x(0, 0);
        let l = Math.abs(n),
          c = Math.log(l + Math.sqrt(l * l + 1));
        return new x(n < 0 ? -c : c, 0);
      }
      let r = n * n - e * e + 1,
        o = 2 * n * e,
        a = new x(r, o).sqrt();
      return new x(n + a.re, e + a.im).log();
    },
    acosh: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) {
        if (n > 1) return new x(Math.log(n + Math.sqrt(n - 1) * Math.sqrt(n + 1)), 0);
        if (n < -1) {
          let a = Math.sqrt(n * n - 1);
          return new x(Math.log(-n + a), Math.PI);
        }
        return new x(0, Math.acos(n));
      }
      let r = new x(n - 1, e).sqrt(),
        o = new x(n + 1, e).sqrt();
      return new x(n + r.re * o.re - r.im * o.im, e + r.re * o.im + r.im * o.re).log();
    },
    atanh: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) {
        if (n === 0) return new x(0, 0);
        if (n === 1) return new x(1 / 0, 0);
        if (n === -1) return new x(-1 / 0, 0);
        if (-1 < n && n < 1) return new x(0.5 * Math.log((1 + n) / (1 - n)), 0);
        if (n > 1) {
          let t = (n + 1) / (n - 1);
          return new x(0.5 * Math.log(t), -Math.PI / 2);
        }
        let s = (1 + n) / (1 - n);
        return new x(0.5 * Math.log(-s), Math.PI / 2);
      }
      let r = 1 - n,
        o = 1 + n,
        a = r * r + e * e;
      if (a === 0) return new x(n !== -1 ? n / 0 : 0, e !== 0 ? e / 0 : 0);
      let l = (o * r - e * e) / a,
        c = (e * r + o * e) / a;
      return new x(Yr(l, c) / 2, Math.atan2(c, l) / 2);
    },
    acoth: function () {
      let n = this.re,
        e = this.im;
      if (n === 0 && e === 0) return new x(0, Math.PI / 2);
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).atanh()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).atanh();
    },
    acsch: function () {
      let n = this.re,
        e = this.im;
      if (e === 0) {
        if (n === 0) return new x(1 / 0, 0);
        let o = 1 / n;
        return new x(Math.log(o + Math.sqrt(o * o + 1)), 0);
      }
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).asinh()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).asinh();
    },
    asech: function () {
      let n = this.re,
        e = this.im;
      if (this.isZero()) return x.INFINITY;
      let r = n * n + e * e;
      return r !== 0
        ? new x(n / r, -e / r).acosh()
        : new x(n !== 0 ? n / 0 : 0, e !== 0 ? -e / 0 : 0).acosh();
    },
    inverse: function () {
      if (this.isZero()) return x.INFINITY;
      if (this.isInfinite()) return x.ZERO;
      let n = this.re,
        e = this.im,
        r = n * n + e * e;
      return new x(n / r, -e / r);
    },
    conjugate: function () {
      return new x(this.re, -this.im);
    },
    neg: function () {
      return new x(-this.re, -this.im);
    },
    ceil: function (n) {
      return (n = Math.pow(10, n || 0)), new x(Math.ceil(this.re * n) / n, Math.ceil(this.im * n) / n);
    },
    floor: function (n) {
      return (n = Math.pow(10, n || 0)), new x(Math.floor(this.re * n) / n, Math.floor(this.im * n) / n);
    },
    round: function (n) {
      return (n = Math.pow(10, n || 0)), new x(Math.round(this.re * n) / n, Math.round(this.im * n) / n);
    },
    equals: function (n, e) {
      let r = cn(n, e);
      return Math.abs(r.re - this.re) <= x.EPSILON && Math.abs(r.im - this.im) <= x.EPSILON;
    },
    clone: function () {
      return new x(this.re, this.im);
    },
    toString: function () {
      let n = this.re,
        e = this.im,
        r = "";
      return this.isNaN()
        ? "NaN"
        : this.isInfinite()
          ? "Infinity"
          : (Math.abs(n) < x.EPSILON && (n = 0),
            Math.abs(e) < x.EPSILON && (e = 0),
            e === 0
              ? r + n
              : (n !== 0
                  ? ((r += n), (r += " "), e < 0 ? ((e = -e), (r += "-")) : (r += "+"), (r += " "))
                  : e < 0 && ((e = -e), (r += "-")),
                e !== 1 && (r += e),
                r + "i"));
    },
    toVector: function () {
      return [this.re, this.im];
    },
    valueOf: function () {
      return this.im === 0 ? this.re : null;
    },
    isNaN: function () {
      return isNaN(this.re) || isNaN(this.im);
    },
    isZero: function () {
      return this.im === 0 && this.re === 0;
    },
    isFinite: function () {
      return isFinite(this.re) && isFinite(this.im);
    },
    isInfinite: function () {
      return !this.isFinite();
    },
  };
  x.ZERO = new x(0, 0);
  x.ONE = new x(1, 0);
  x.I = new x(0, 1);
  x.PI = new x(Math.PI, 0);
  x.E = new x(Math.E, 0);
  x.INFINITY = new x(1 / 0, 1 / 0);
  x.NAN = new x(NaN, NaN);
  x.EPSILON = 1e-15;
  /*!
   *  decimal.js v10.6.0
   *  An arbitrary-precision Decimal type for JavaScript.
   *  https://github.com/MikeMcl/decimal.js
   *  Copyright (c) 2025 Michael Mclaughlin <M8ch88l@gmail.com>
   *  MIT Licence
   */ var Nn = 9e15,
    Xe = 1e9,
    Xr = "0123456789abcdef",
    vr =
      "2.3025850929940456840179914546843642076011014886287729760333279009675726096773524802359972050895982983419677840422862486334095254650828067566662873690987816894829072083255546808437998948262331985283935053089653777326288461633662222876982198867465436674744042432743651550489343149393914796194044002221051017141748003688084012647080685567743216228355220114804663715659121373450747856947683463616792101806445070648000277502684916746550586856935673420670581136429224554405758925724208241314695689016758940256776311356919292033376587141660230105703089634572075440370847469940168269282808481184289314848524948644871927809676271275775397027668605952496716674183485704422507197965004714951050492214776567636938662976979522110718264549734772662425709429322582798502585509785265383207606726317164309505995087807523710333101197857547331541421808427543863591778117054309827482385045648019095610299291824318237525357709750539565187697510374970888692180205189339507238539205144634197265287286965110862571492198849978748873771345686209167058",
    wr =
      "3.1415926535897932384626433832795028841971693993751058209749445923078164062862089986280348253421170679821480865132823066470938446095505822317253594081284811174502841027019385211055596446229489549303819644288109756659334461284756482337867831652712019091456485669234603486104543266482133936072602491412737245870066063155881748815209209628292540917153643678925903600113305305488204665213841469519415116094330572703657595919530921861173819326117931051185480744623799627495673518857527248912279381830119491298336733624406566430860213949463952247371907021798609437027705392171762931767523846748184676694051320005681271452635608277857713427577896091736371787214684409012249534301465495853710507922796892589235420199561121290219608640344181598136297747713099605187072113499999983729780499510597317328160963185950244594553469083026425223082533446850352619311881710100031378387528865875332083814206171776691473035982534904287554687311595628638823537875937519577818577805321712268066130019278766111959092164201989380952572010654858632789",
    Sr = {
      precision: 20,
      rounding: 4,
      modulo: 1,
      toExpNeg: -7,
      toExpPos: 21,
      minE: -Nn,
      maxE: Nn,
      crypto: !1,
    },
    Xt,
    $e,
    F = !0,
    br = "[DecimalError] ",
    Ye = br + "Invalid argument: ",
    St = br + "Precision limit exceeded",
    jt = br + "crypto unavailable",
    ei = "[object Decimal]",
    re = Math.floor,
    X = Math.pow,
    Yo = /^0b([01]+(\.[01]*)?|\.[01]+)(p[+-]?\d+)?$/i,
    Xo = /^0x([0-9a-f]+(\.[0-9a-f]*)?|\.[0-9a-f]+)(p[+-]?\d+)?$/i,
    So = /^0o([0-7]+(\.[0-7]*)?|\.[0-7]+)(p[+-]?\d+)?$/i,
    ni = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
    xe = 1e7,
    P = 7,
    jo = 9007199254740991,
    es = vr.length - 1,
    jr = wr.length - 1,
    R = { toStringTag: ei };
  R.absoluteValue = R.abs = function () {
    var n = new this.constructor(this);
    return n.s < 0 && (n.s = 1), q(n);
  };
  R.ceil = function () {
    return q(new this.constructor(this), this.e + 1, 2);
  };
  R.clampedTo = R.clamp = function (n, e) {
    var r,
      o = this,
      a = o.constructor;
    if (((n = new a(n)), (e = new a(e)), !n.s || !e.s)) return new a(NaN);
    if (n.gt(e)) throw Error(Ye + e);
    return (r = o.cmp(n)), r < 0 ? n : o.cmp(e) > 0 ? e : new a(o);
  };
  R.comparedTo = R.cmp = function (n) {
    var e,
      r,
      o,
      a,
      l = this,
      c = l.d,
      s = (n = new l.constructor(n)).d,
      t = l.s,
      i = n.s;
    if (!c || !s) return !t || !i ? NaN : t !== i ? t : c === s ? 0 : !c ^ (t < 0) ? 1 : -1;
    if (!c[0] || !s[0]) return c[0] ? t : s[0] ? -i : 0;
    if (t !== i) return t;
    if (l.e !== n.e) return (l.e > n.e) ^ (t < 0) ? 1 : -1;
    for (o = c.length, a = s.length, e = 0, r = o < a ? o : a; e < r; ++e)
      if (c[e] !== s[e]) return (c[e] > s[e]) ^ (t < 0) ? 1 : -1;
    return o === a ? 0 : (o > a) ^ (t < 0) ? 1 : -1;
  };
  R.cosine = R.cos = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return r.d
      ? r.d[0]
        ? ((n = o.precision),
          (e = o.rounding),
          (o.precision = n + Math.max(r.e, r.sd()) + P),
          (o.rounding = 1),
          (r = ns(o, si(o, r))),
          (o.precision = n),
          (o.rounding = e),
          q($e == 2 || $e == 3 ? r.neg() : r, n, e, !0))
        : new o(1)
      : new o(NaN);
  };
  R.cubeRoot = R.cbrt = function () {
    var n,
      e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u = this,
      f = u.constructor;
    if (!u.isFinite() || u.isZero()) return new f(u);
    for (
      F = !1,
        l = u.s * X(u.s * u, 1 / 3),
        !l || Math.abs(l) == 1 / 0
          ? ((r = j(u.d)),
            (n = u.e),
            (l = (n - r.length + 1) % 3) && (r += l == 1 || l == -2 ? "0" : "00"),
            (l = X(r, 1 / 3)),
            (n = re((n + 1) / 3) - (n % 3 == (n < 0 ? -1 : 2))),
            l == 1 / 0
              ? (r = "5e" + n)
              : ((r = l.toExponential()), (r = r.slice(0, r.indexOf("e") + 1) + n)),
            (o = new f(r)),
            (o.s = u.s))
          : (o = new f(l.toString())),
        c = (n = f.precision) + 3;
      ;

    )
      if (
        ((s = o),
        (t = s.times(s).times(s)),
        (i = t.plus(u)),
        (o = $(i.plus(u).times(s), i.plus(t), c + 2, 1)),
        j(s.d).slice(0, c) === (r = j(o.d)).slice(0, c))
      )
        if (((r = r.slice(c - 3, c + 1)), r == "9999" || (!a && r == "4999"))) {
          if (!a && (q(s, n + 1, 0), s.times(s).times(s).eq(u))) {
            o = s;
            break;
          }
          (c += 4), (a = 1);
        } else {
          (!+r || (!+r.slice(1) && r.charAt(0) == "5")) &&
            (q(o, n + 1, 1), (e = !o.times(o).times(o).eq(u)));
          break;
        }
    return (F = !0), q(o, n, f.rounding, e);
  };
  R.decimalPlaces = R.dp = function () {
    var n,
      e = this.d,
      r = NaN;
    if (e) {
      if (((n = e.length - 1), (r = (n - re(this.e / P)) * P), (n = e[n]), n))
        for (; n % 10 == 0; n /= 10) r--;
      r < 0 && (r = 0);
    }
    return r;
  };
  R.dividedBy = R.div = function (n) {
    return $(this, new this.constructor(n));
  };
  R.dividedToIntegerBy = R.divToInt = function (n) {
    var e = this,
      r = e.constructor;
    return q($(e, new r(n), 0, 1, 1), r.precision, r.rounding);
  };
  R.equals = R.eq = function (n) {
    return this.cmp(n) === 0;
  };
  R.floor = function () {
    return q(new this.constructor(this), this.e + 1, 3);
  };
  R.greaterThan = R.gt = function (n) {
    return this.cmp(n) > 0;
  };
  R.greaterThanOrEqualTo = R.gte = function (n) {
    var e = this.cmp(n);
    return e == 1 || e === 0;
  };
  R.hyperbolicCosine = R.cosh = function () {
    var n,
      e,
      r,
      o,
      a,
      l = this,
      c = l.constructor,
      s = new c(1);
    if (!l.isFinite()) return new c(l.s ? 1 / 0 : NaN);
    if (l.isZero()) return s;
    (r = c.precision),
      (o = c.rounding),
      (c.precision = r + Math.max(l.e, l.sd()) + 4),
      (c.rounding = 1),
      (a = l.d.length),
      a < 32
        ? ((n = Math.ceil(a / 3)), (e = (1 / Er(4, n)).toString()))
        : ((n = 16), (e = "2.3283064365386962890625e-10")),
      (l = An(c, 1, l.times(e), new c(1), !0));
    for (var t, i = n, u = new c(8); i--; ) (t = l.times(l)), (l = s.minus(t.times(u.minus(t.times(u)))));
    return q(l, (c.precision = r), (c.rounding = o), !0);
  };
  R.hyperbolicSine = R.sinh = function () {
    var n,
      e,
      r,
      o,
      a = this,
      l = a.constructor;
    if (!a.isFinite() || a.isZero()) return new l(a);
    if (
      ((e = l.precision),
      (r = l.rounding),
      (l.precision = e + Math.max(a.e, a.sd()) + 4),
      (l.rounding = 1),
      (o = a.d.length),
      o < 3)
    )
      a = An(l, 2, a, a, !0);
    else {
      (n = 1.4 * Math.sqrt(o)),
        (n = n > 16 ? 16 : n | 0),
        (a = a.times(1 / Er(5, n))),
        (a = An(l, 2, a, a, !0));
      for (var c, s = new l(5), t = new l(16), i = new l(20); n--; )
        (c = a.times(a)), (a = a.times(s.plus(c.times(t.times(c).plus(i)))));
    }
    return (l.precision = e), (l.rounding = r), q(a, e, r, !0);
  };
  R.hyperbolicTangent = R.tanh = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return r.isFinite()
      ? r.isZero()
        ? new o(r)
        : ((n = o.precision),
          (e = o.rounding),
          (o.precision = n + 7),
          (o.rounding = 1),
          $(r.sinh(), r.cosh(), (o.precision = n), (o.rounding = e)))
      : new o(r.s);
  };
  R.inverseCosine = R.acos = function () {
    var n = this,
      e = n.constructor,
      r = n.abs().cmp(1),
      o = e.precision,
      a = e.rounding;
    return r !== -1
      ? r === 0
        ? n.isNeg()
          ? Fe(e, o, a)
          : new e(0)
        : new e(NaN)
      : n.isZero()
        ? Fe(e, o + 4, a).times(0.5)
        : ((e.precision = o + 6),
          (e.rounding = 1),
          (n = new e(1).minus(n).div(n.plus(1)).sqrt().atan()),
          (e.precision = o),
          (e.rounding = a),
          n.times(2));
  };
  R.inverseHyperbolicCosine = R.acosh = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return r.lte(1)
      ? new o(r.eq(1) ? 0 : NaN)
      : r.isFinite()
        ? ((n = o.precision),
          (e = o.rounding),
          (o.precision = n + Math.max(Math.abs(r.e), r.sd()) + 4),
          (o.rounding = 1),
          (F = !1),
          (r = r.times(r).minus(1).sqrt().plus(r)),
          (F = !0),
          (o.precision = n),
          (o.rounding = e),
          r.ln())
        : new o(r);
  };
  R.inverseHyperbolicSine = R.asinh = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return !r.isFinite() || r.isZero()
      ? new o(r)
      : ((n = o.precision),
        (e = o.rounding),
        (o.precision = n + 2 * Math.max(Math.abs(r.e), r.sd()) + 6),
        (o.rounding = 1),
        (F = !1),
        (r = r.times(r).plus(1).sqrt().plus(r)),
        (F = !0),
        (o.precision = n),
        (o.rounding = e),
        r.ln());
  };
  R.inverseHyperbolicTangent = R.atanh = function () {
    var n,
      e,
      r,
      o,
      a = this,
      l = a.constructor;
    return a.isFinite()
      ? a.e >= 0
        ? new l(a.abs().eq(1) ? a.s / 0 : a.isZero() ? a : NaN)
        : ((n = l.precision),
          (e = l.rounding),
          (o = a.sd()),
          Math.max(o, n) < 2 * -a.e - 1
            ? q(new l(a), n, e, !0)
            : ((l.precision = r = o - a.e),
              (a = $(a.plus(1), new l(1).minus(a), r + n, 1)),
              (l.precision = n + 4),
              (l.rounding = 1),
              (a = a.ln()),
              (l.precision = n),
              (l.rounding = e),
              a.times(0.5)))
      : new l(NaN);
  };
  R.inverseSine = R.asin = function () {
    var n,
      e,
      r,
      o,
      a = this,
      l = a.constructor;
    return a.isZero()
      ? new l(a)
      : ((e = a.abs().cmp(1)),
        (r = l.precision),
        (o = l.rounding),
        e !== -1
          ? e === 0
            ? ((n = Fe(l, r + 4, o).times(0.5)), (n.s = a.s), n)
            : new l(NaN)
          : ((l.precision = r + 6),
            (l.rounding = 1),
            (a = a.div(new l(1).minus(a.times(a)).sqrt().plus(1)).atan()),
            (l.precision = r),
            (l.rounding = o),
            a.times(2)));
  };
  R.inverseTangent = R.atan = function () {
    var n,
      e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i = this,
      u = i.constructor,
      f = u.precision,
      d = u.rounding;
    if (i.isFinite()) {
      if (i.isZero()) return new u(i);
      if (i.abs().eq(1) && f + 4 <= jr) return (c = Fe(u, f + 4, d).times(0.25)), (c.s = i.s), c;
    } else {
      if (!i.s) return new u(NaN);
      if (f + 4 <= jr) return (c = Fe(u, f + 4, d).times(0.5)), (c.s = i.s), c;
    }
    for (u.precision = s = f + 10, u.rounding = 1, r = Math.min(28, (s / P + 2) | 0), n = r; n; --n)
      i = i.div(i.times(i).plus(1).sqrt().plus(1));
    for (F = !1, e = Math.ceil(s / P), o = 1, t = i.times(i), c = new u(i), a = i; n !== -1; )
      if (
        ((a = a.times(t)),
        (l = c.minus(a.div((o += 2)))),
        (a = a.times(t)),
        (c = l.plus(a.div((o += 2)))),
        c.d[e] !== void 0)
      )
        for (n = e; c.d[n] === l.d[n] && n--; );
    return r && (c = c.times(2 << (r - 1))), (F = !0), q(c, (u.precision = f), (u.rounding = d), !0);
  };
  R.isFinite = function () {
    return !!this.d;
  };
  R.isInteger = R.isInt = function () {
    return !!this.d && re(this.e / P) > this.d.length - 2;
  };
  R.isNaN = function () {
    return !this.s;
  };
  R.isNegative = R.isNeg = function () {
    return this.s < 0;
  };
  R.isPositive = R.isPos = function () {
    return this.s > 0;
  };
  R.isZero = function () {
    return !!this.d && this.d[0] === 0;
  };
  R.lessThan = R.lt = function (n) {
    return this.cmp(n) < 0;
  };
  R.lessThanOrEqualTo = R.lte = function (n) {
    return this.cmp(n) < 1;
  };
  R.logarithm = R.log = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i = this,
      u = i.constructor,
      f = u.precision,
      d = u.rounding,
      m = 5;
    if (n == null) (n = new u(10)), (e = !0);
    else {
      if (((n = new u(n)), (r = n.d), n.s < 0 || !r || !r[0] || n.eq(1))) return new u(NaN);
      e = n.eq(10);
    }
    if (((r = i.d), i.s < 0 || !r || !r[0] || i.eq(1)))
      return new u(r && !r[0] ? -1 / 0 : i.s != 1 ? NaN : r ? 0 : 1 / 0);
    if (e)
      if (r.length > 1) l = !0;
      else {
        for (a = r[0]; a % 10 === 0; ) a /= 10;
        l = a !== 1;
      }
    if (
      ((F = !1),
      (s = f + m),
      (c = Qe(i, s)),
      (o = e ? yr(u, s + 10) : Qe(n, s)),
      (t = $(c, o, s, 1)),
      $n(t.d, (a = f), d))
    )
      do
        if (((s += 10), (c = Qe(i, s)), (o = e ? yr(u, s + 10) : Qe(n, s)), (t = $(c, o, s, 1)), !l)) {
          +j(t.d).slice(a + 1, a + 15) + 1 == 1e14 && (t = q(t, f + 1, 0));
          break;
        }
      while ($n(t.d, (a += 10), d));
    return (F = !0), q(t, f, d);
  };
  R.minus = R.sub = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u,
      f,
      d,
      m = this,
      h = m.constructor;
    if (((n = new h(n)), !m.d || !n.d))
      return (
        !m.s || !n.s ? (n = new h(NaN)) : m.d ? (n.s = -n.s) : (n = new h(n.d || m.s !== n.s ? m : NaN)), n
      );
    if (m.s != n.s) return (n.s = -n.s), m.plus(n);
    if (((i = m.d), (d = n.d), (s = h.precision), (t = h.rounding), !i[0] || !d[0])) {
      if (d[0]) n.s = -n.s;
      else if (i[0]) n = new h(m);
      else return new h(t === 3 ? -0 : 0);
      return F ? q(n, s, t) : n;
    }
    if (((r = re(n.e / P)), (u = re(m.e / P)), (i = i.slice()), (l = u - r), l)) {
      for (
        f = l < 0,
          f ? ((e = i), (l = -l), (c = d.length)) : ((e = d), (r = u), (c = i.length)),
          o = Math.max(Math.ceil(s / P), c) + 2,
          l > o && ((l = o), (e.length = 1)),
          e.reverse(),
          o = l;
        o--;

      )
        e.push(0);
      e.reverse();
    } else {
      for (o = i.length, c = d.length, f = o < c, f && (c = o), o = 0; o < c; o++)
        if (i[o] != d[o]) {
          f = i[o] < d[o];
          break;
        }
      l = 0;
    }
    for (f && ((e = i), (i = d), (d = e), (n.s = -n.s)), c = i.length, o = d.length - c; o > 0; --o)
      i[c++] = 0;
    for (o = d.length; o > l; ) {
      if (i[--o] < d[o]) {
        for (a = o; a && i[--a] === 0; ) i[a] = xe - 1;
        --i[a], (i[o] += xe);
      }
      i[o] -= d[o];
    }
    for (; i[--c] === 0; ) i.pop();
    for (; i[0] === 0; i.shift()) --r;
    return i[0] ? ((n.d = i), (n.e = xr(i, r)), F ? q(n, s, t) : n) : new h(t === 3 ? -0 : 0);
  };
  R.modulo = R.mod = function (n) {
    var e,
      r = this,
      o = r.constructor;
    return (
      (n = new o(n)),
      !r.d || !n.s || (n.d && !n.d[0])
        ? new o(NaN)
        : !n.d || (r.d && !r.d[0])
          ? q(new o(r), o.precision, o.rounding)
          : ((F = !1),
            o.modulo == 9 ? ((e = $(r, n.abs(), 0, 3, 1)), (e.s *= n.s)) : (e = $(r, n, 0, o.modulo, 1)),
            (e = e.times(n)),
            (F = !0),
            r.minus(e))
    );
  };
  R.naturalExponential = R.exp = function () {
    return et(this);
  };
  R.naturalLogarithm = R.ln = function () {
    return Qe(this);
  };
  R.negated = R.neg = function () {
    var n = new this.constructor(this);
    return (n.s = -n.s), q(n);
  };
  R.plus = R.add = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u,
      f = this,
      d = f.constructor;
    if (((n = new d(n)), !f.d || !n.d))
      return !f.s || !n.s ? (n = new d(NaN)) : f.d || (n = new d(n.d || f.s === n.s ? f : NaN)), n;
    if (f.s != n.s) return (n.s = -n.s), f.minus(n);
    if (((i = f.d), (u = n.d), (s = d.precision), (t = d.rounding), !i[0] || !u[0]))
      return u[0] || (n = new d(f)), F ? q(n, s, t) : n;
    if (((l = re(f.e / P)), (o = re(n.e / P)), (i = i.slice()), (a = l - o), a)) {
      for (
        a < 0 ? ((r = i), (a = -a), (c = u.length)) : ((r = u), (o = l), (c = i.length)),
          l = Math.ceil(s / P),
          c = l > c ? l + 1 : c + 1,
          a > c && ((a = c), (r.length = 1)),
          r.reverse();
        a--;

      )
        r.push(0);
      r.reverse();
    }
    for (c = i.length, a = u.length, c - a < 0 && ((a = c), (r = u), (u = i), (i = r)), e = 0; a; )
      (e = ((i[--a] = i[a] + u[a] + e) / xe) | 0), (i[a] %= xe);
    for (e && (i.unshift(e), ++o), c = i.length; i[--c] == 0; ) i.pop();
    return (n.d = i), (n.e = xr(i, o)), F ? q(n, s, t) : n;
  };
  R.precision = R.sd = function (n) {
    var e,
      r = this;
    if (n !== void 0 && n !== !!n && n !== 1 && n !== 0) throw Error(Ye + n);
    return r.d ? ((e = ri(r.d)), n && r.e + 1 > e && (e = r.e + 1)) : (e = NaN), e;
  };
  R.round = function () {
    var n = this,
      e = n.constructor;
    return q(new e(n), n.e + 1, e.rounding);
  };
  R.sine = R.sin = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return r.isFinite()
      ? r.isZero()
        ? new o(r)
        : ((n = o.precision),
          (e = o.rounding),
          (o.precision = n + Math.max(r.e, r.sd()) + P),
          (o.rounding = 1),
          (r = ts(o, si(o, r))),
          (o.precision = n),
          (o.rounding = e),
          q($e > 2 ? r.neg() : r, n, e, !0))
      : new o(NaN);
  };
  R.squareRoot = R.sqrt = function () {
    var n,
      e,
      r,
      o,
      a,
      l,
      c = this,
      s = c.d,
      t = c.e,
      i = c.s,
      u = c.constructor;
    if (i !== 1 || !s || !s[0]) return new u(!i || (i < 0 && (!s || s[0])) ? NaN : s ? c : 1 / 0);
    for (
      F = !1,
        i = Math.sqrt(+c),
        i == 0 || i == 1 / 0
          ? ((e = j(s)),
            (e.length + t) % 2 == 0 && (e += "0"),
            (i = Math.sqrt(e)),
            (t = re((t + 1) / 2) - (t < 0 || t % 2)),
            i == 1 / 0
              ? (e = "5e" + t)
              : ((e = i.toExponential()), (e = e.slice(0, e.indexOf("e") + 1) + t)),
            (o = new u(e)))
          : (o = new u(i.toString())),
        r = (t = u.precision) + 3;
      ;

    )
      if (
        ((l = o),
        (o = l.plus($(c, l, r + 2, 1)).times(0.5)),
        j(l.d).slice(0, r) === (e = j(o.d)).slice(0, r))
      )
        if (((e = e.slice(r - 3, r + 1)), e == "9999" || (!a && e == "4999"))) {
          if (!a && (q(l, t + 1, 0), l.times(l).eq(c))) {
            o = l;
            break;
          }
          (r += 4), (a = 1);
        } else {
          (!+e || (!+e.slice(1) && e.charAt(0) == "5")) && (q(o, t + 1, 1), (n = !o.times(o).eq(c)));
          break;
        }
    return (F = !0), q(o, t, u.rounding, n);
  };
  R.tangent = R.tan = function () {
    var n,
      e,
      r = this,
      o = r.constructor;
    return r.isFinite()
      ? r.isZero()
        ? new o(r)
        : ((n = o.precision),
          (e = o.rounding),
          (o.precision = n + 10),
          (o.rounding = 1),
          (r = r.sin()),
          (r.s = 1),
          (r = $(r, new o(1).minus(r.times(r)).sqrt(), n + 10, 0)),
          (o.precision = n),
          (o.rounding = e),
          q($e == 2 || $e == 4 ? r.neg() : r, n, e, !0))
      : new o(NaN);
  };
  R.times = R.mul = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u = this,
      f = u.constructor,
      d = u.d,
      m = (n = new f(n)).d;
    if (((n.s *= u.s), !d || !d[0] || !m || !m[0]))
      return new f(!n.s || (d && !d[0] && !m) || (m && !m[0] && !d) ? NaN : !d || !m ? n.s / 0 : n.s * 0);
    for (
      r = re(u.e / P) + re(n.e / P),
        t = d.length,
        i = m.length,
        t < i && ((l = d), (d = m), (m = l), (c = t), (t = i), (i = c)),
        l = [],
        c = t + i,
        o = c;
      o--;

    )
      l.push(0);
    for (o = i; --o >= 0; ) {
      for (e = 0, a = t + o; a > o; )
        (s = l[a] + m[o] * d[a - o - 1] + e), (l[a--] = s % xe | 0), (e = (s / xe) | 0);
      l[a] = (l[a] + e) % xe | 0;
    }
    for (; !l[--c]; ) l.pop();
    return e ? ++r : l.shift(), (n.d = l), (n.e = xr(l, r)), F ? q(n, f.precision, f.rounding) : n;
  };
  R.toBinary = function (n, e) {
    return nt(this, 2, n, e);
  };
  R.toDecimalPlaces = R.toDP = function (n, e) {
    var r = this,
      o = r.constructor;
    return (
      (r = new o(r)),
      n === void 0 ? r : (le(n, 0, Xe), e === void 0 ? (e = o.rounding) : le(e, 0, 8), q(r, n + r.e + 1, e))
    );
  };
  R.toExponential = function (n, e) {
    var r,
      o = this,
      a = o.constructor;
    return (
      n === void 0
        ? (r = Le(o, !0))
        : (le(n, 0, Xe),
          e === void 0 ? (e = a.rounding) : le(e, 0, 8),
          (o = q(new a(o), n + 1, e)),
          (r = Le(o, !0, n + 1))),
      o.isNeg() && !o.isZero() ? "-" + r : r
    );
  };
  R.toFixed = function (n, e) {
    var r,
      o,
      a = this,
      l = a.constructor;
    return (
      n === void 0
        ? (r = Le(a))
        : (le(n, 0, Xe),
          e === void 0 ? (e = l.rounding) : le(e, 0, 8),
          (o = q(new l(a), n + a.e + 1, e)),
          (r = Le(o, !1, n + o.e + 1))),
      a.isNeg() && !a.isZero() ? "-" + r : r
    );
  };
  R.toFraction = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u,
      f,
      d,
      m = this,
      h = m.d,
      p = m.constructor;
    if (!h) return new p(m);
    if (
      ((i = r = new p(1)),
      (o = t = new p(0)),
      (e = new p(o)),
      (l = e.e = ri(h) - m.e - 1),
      (c = l % P),
      (e.d[0] = X(10, c < 0 ? P + c : c)),
      n == null)
    )
      n = l > 0 ? e : i;
    else {
      if (((s = new p(n)), !s.isInt() || s.lt(i))) throw Error(Ye + s);
      n = s.gt(e) ? (l > 0 ? e : i) : s;
    }
    for (
      F = !1, s = new p(j(h)), u = p.precision, p.precision = l = h.length * P * 2;
      (f = $(s, e, 0, 1, 1)), (a = r.plus(f.times(o))), a.cmp(n) != 1;

    )
      (r = o),
        (o = a),
        (a = i),
        (i = t.plus(f.times(a))),
        (t = a),
        (a = e),
        (e = s.minus(f.times(a))),
        (s = a);
    return (
      (a = $(n.minus(r), o, 0, 1, 1)),
      (t = t.plus(a.times(i))),
      (r = r.plus(a.times(o))),
      (t.s = i.s = m.s),
      (d =
        $(i, o, l, 1)
          .minus(m)
          .abs()
          .cmp($(t, r, l, 1).minus(m).abs()) < 1
          ? [i, o]
          : [t, r]),
      (p.precision = u),
      (F = !0),
      d
    );
  };
  R.toHexadecimal = R.toHex = function (n, e) {
    return nt(this, 16, n, e);
  };
  R.toNearest = function (n, e) {
    var r = this,
      o = r.constructor;
    if (((r = new o(r)), n == null)) {
      if (!r.d) return r;
      (n = new o(1)), (e = o.rounding);
    } else {
      if (((n = new o(n)), e === void 0 ? (e = o.rounding) : le(e, 0, 8), !r.d)) return n.s ? r : n;
      if (!n.d) return n.s && (n.s = r.s), n;
    }
    return n.d[0] ? ((F = !1), (r = $(r, n, 0, e, 1).times(n)), (F = !0), q(r)) : ((n.s = r.s), (r = n)), r;
  };
  R.toNumber = function () {
    return +this;
  };
  R.toOctal = function (n, e) {
    return nt(this, 8, n, e);
  };
  R.toPower = R.pow = function (n) {
    var e,
      r,
      o,
      a,
      l,
      c,
      s = this,
      t = s.constructor,
      i = +(n = new t(n));
    if (!s.d || !n.d || !s.d[0] || !n.d[0]) return new t(X(+s, i));
    if (((s = new t(s)), s.eq(1))) return s;
    if (((o = t.precision), (l = t.rounding), n.eq(1))) return q(s, o, l);
    if (((e = re(n.e / P)), e >= n.d.length - 1 && (r = i < 0 ? -i : i) <= jo))
      return (a = ti(t, s, r, o)), n.s < 0 ? new t(1).div(a) : q(a, o, l);
    if (((c = s.s), c < 0)) {
      if (e < n.d.length - 1) return new t(NaN);
      if (((n.d[e] & 1) == 0 && (c = 1), s.e == 0 && s.d[0] == 1 && s.d.length == 1)) return (s.s = c), s;
    }
    return (
      (r = X(+s, i)),
      (e =
        r == 0 || !isFinite(r) ? re(i * (Math.log("0." + j(s.d)) / Math.LN10 + s.e + 1)) : new t(r + "").e),
      e > t.maxE + 1 || e < t.minE - 1
        ? new t(e > 0 ? c / 0 : 0)
        : ((F = !1),
          (t.rounding = s.s = 1),
          (r = Math.min(12, (e + "").length)),
          (a = et(n.times(Qe(s, o + r)), o)),
          a.d &&
            ((a = q(a, o + 5, 1)),
            $n(a.d, o, l) &&
              ((e = o + 10),
              (a = q(et(n.times(Qe(s, e + r)), e), e + 5, 1)),
              +j(a.d).slice(o + 1, o + 15) + 1 == 1e14 && (a = q(a, o + 1, 0)))),
          (a.s = c),
          (F = !0),
          (t.rounding = l),
          q(a, o, l))
    );
  };
  R.toPrecision = function (n, e) {
    var r,
      o = this,
      a = o.constructor;
    return (
      n === void 0
        ? (r = Le(o, o.e <= a.toExpNeg || o.e >= a.toExpPos))
        : (le(n, 1, Xe),
          e === void 0 ? (e = a.rounding) : le(e, 0, 8),
          (o = q(new a(o), n, e)),
          (r = Le(o, n <= o.e || o.e <= a.toExpNeg, n))),
      o.isNeg() && !o.isZero() ? "-" + r : r
    );
  };
  R.toSignificantDigits = R.toSD = function (n, e) {
    var r = this,
      o = r.constructor;
    return (
      n === void 0
        ? ((n = o.precision), (e = o.rounding))
        : (le(n, 1, Xe), e === void 0 ? (e = o.rounding) : le(e, 0, 8)),
      q(new o(r), n, e)
    );
  };
  R.toString = function () {
    var n = this,
      e = n.constructor,
      r = Le(n, n.e <= e.toExpNeg || n.e >= e.toExpPos);
    return n.isNeg() && !n.isZero() ? "-" + r : r;
  };
  R.truncated = R.trunc = function () {
    return q(new this.constructor(this), this.e + 1, 1);
  };
  R.valueOf = R.toJSON = function () {
    var n = this,
      e = n.constructor,
      r = Le(n, n.e <= e.toExpNeg || n.e >= e.toExpPos);
    return n.isNeg() ? "-" + r : r;
  };
  function j(n) {
    var e,
      r,
      o,
      a = n.length - 1,
      l = "",
      c = n[0];
    if (a > 0) {
      for (l += c, e = 1; e < a; e++) (o = n[e] + ""), (r = P - o.length), r && (l += We(r)), (l += o);
      (c = n[e]), (o = c + ""), (r = P - o.length), r && (l += We(r));
    } else if (c === 0) return "0";
    for (; c % 10 === 0; ) c /= 10;
    return l + c;
  }
  function le(n, e, r) {
    if (n !== ~~n || n < e || n > r) throw Error(Ye + n);
  }
  function $n(n, e, r, o) {
    var a, l, c, s;
    for (l = n[0]; l >= 10; l /= 10) --e;
    return (
      --e < 0 ? ((e += P), (a = 0)) : ((a = Math.ceil((e + 1) / P)), (e %= P)),
      (l = X(10, P - e)),
      (s = n[a] % l | 0),
      o == null
        ? e < 3
          ? (e == 0 ? (s = (s / 100) | 0) : e == 1 && (s = (s / 10) | 0),
            (c = (r < 4 && s == 99999) || (r > 3 && s == 49999) || s == 5e4 || s == 0))
          : (c =
              (((r < 4 && s + 1 == l) || (r > 3 && s + 1 == l / 2)) &&
                ((n[a + 1] / l / 100) | 0) == X(10, e - 2) - 1) ||
              ((s == l / 2 || s == 0) && ((n[a + 1] / l / 100) | 0) == 0))
        : e < 4
          ? (e == 0 ? (s = (s / 1e3) | 0) : e == 1 ? (s = (s / 100) | 0) : e == 2 && (s = (s / 10) | 0),
            (c = ((o || r < 4) && s == 9999) || (!o && r > 3 && s == 4999)))
          : (c =
              (((o || r < 4) && s + 1 == l) || (!o && r > 3 && s + 1 == l / 2)) &&
              ((n[a + 1] / l / 1e3) | 0) == X(10, e - 3) - 1),
      c
    );
  }
  function gr(n, e, r) {
    for (var o, a = [0], l, c = 0, s = n.length; c < s; ) {
      for (l = a.length; l--; ) a[l] *= e;
      for (a[0] += Xr.indexOf(n.charAt(c++)), o = 0; o < a.length; o++)
        a[o] > r - 1 && (a[o + 1] === void 0 && (a[o + 1] = 0), (a[o + 1] += (a[o] / r) | 0), (a[o] %= r));
    }
    return a.reverse();
  }
  function ns(n, e) {
    var r, o, a;
    if (e.isZero()) return e;
    (o = e.d.length),
      o < 32
        ? ((r = Math.ceil(o / 3)), (a = (1 / Er(4, r)).toString()))
        : ((r = 16), (a = "2.3283064365386962890625e-10")),
      (n.precision += r),
      (e = An(n, 1, e.times(a), new n(1)));
    for (var l = r; l--; ) {
      var c = e.times(e);
      e = c.times(c).minus(c).times(8).plus(1);
    }
    return (n.precision -= r), e;
  }
  var $ = (function () {
    function n(o, a, l) {
      var c,
        s = 0,
        t = o.length;
      for (o = o.slice(); t--; ) (c = o[t] * a + s), (o[t] = c % l | 0), (s = (c / l) | 0);
      return s && o.unshift(s), o;
    }
    function e(o, a, l, c) {
      var s, t;
      if (l != c) t = l > c ? 1 : -1;
      else
        for (s = t = 0; s < l; s++)
          if (o[s] != a[s]) {
            t = o[s] > a[s] ? 1 : -1;
            break;
          }
      return t;
    }
    function r(o, a, l, c) {
      for (var s = 0; l--; ) (o[l] -= s), (s = o[l] < a[l] ? 1 : 0), (o[l] = s * c + o[l] - a[l]);
      for (; !o[0] && o.length > 1; ) o.shift();
    }
    return function (o, a, l, c, s, t) {
      var i,
        u,
        f,
        d,
        m,
        h,
        p,
        v,
        g,
        w,
        y,
        b,
        E,
        N,
        C,
        k,
        B,
        se,
        V,
        J,
        de = o.constructor,
        Ie = o.s == a.s ? 1 : -1,
        H = o.d,
        O = a.d;
      if (!H || !H[0] || !O || !O[0])
        return new de(
          !o.s || !a.s || (H ? O && H[0] == O[0] : !O) ? NaN : (H && H[0] == 0) || !O ? Ie * 0 : Ie / 0,
        );
      for (
        t ? ((m = 1), (u = o.e - a.e)) : ((t = xe), (m = P), (u = re(o.e / m) - re(a.e / m))),
          V = O.length,
          B = H.length,
          g = new de(Ie),
          w = g.d = [],
          f = 0;
        O[f] == (H[f] || 0);
        f++
      );
      if (
        (O[f] > (H[f] || 0) && u--,
        l == null ? ((N = l = de.precision), (c = de.rounding)) : s ? (N = l + (o.e - a.e) + 1) : (N = l),
        N < 0)
      )
        w.push(1), (h = !0);
      else {
        if (((N = (N / m + 2) | 0), (f = 0), V == 1)) {
          for (d = 0, O = O[0], N++; (f < B || d) && N--; f++)
            (C = d * t + (H[f] || 0)), (w[f] = (C / O) | 0), (d = C % O | 0);
          h = d || f < B;
        } else {
          for (
            d = (t / (O[0] + 1)) | 0,
              d > 1 && ((O = n(O, d, t)), (H = n(H, d, t)), (V = O.length), (B = H.length)),
              k = V,
              y = H.slice(0, V),
              b = y.length;
            b < V;

          )
            y[b++] = 0;
          (J = O.slice()), J.unshift(0), (se = O[0]), O[1] >= t / 2 && ++se;
          do
            (d = 0),
              (i = e(O, y, V, b)),
              i < 0
                ? ((E = y[0]),
                  V != b && (E = E * t + (y[1] || 0)),
                  (d = (E / se) | 0),
                  d > 1
                    ? (d >= t && (d = t - 1),
                      (p = n(O, d, t)),
                      (v = p.length),
                      (b = y.length),
                      (i = e(p, y, v, b)),
                      i == 1 && (d--, r(p, V < v ? J : O, v, t)))
                    : (d == 0 && (i = d = 1), (p = O.slice())),
                  (v = p.length),
                  v < b && p.unshift(0),
                  r(y, p, b, t),
                  i == -1 &&
                    ((b = y.length), (i = e(O, y, V, b)), i < 1 && (d++, r(y, V < b ? J : O, b, t))),
                  (b = y.length))
                : i === 0 && (d++, (y = [0])),
              (w[f++] = d),
              i && y[0] ? (y[b++] = H[k] || 0) : ((y = [H[k]]), (b = 1));
          while ((k++ < B || y[0] !== void 0) && N--);
          h = y[0] !== void 0;
        }
        w[0] || w.shift();
      }
      if (m == 1) (g.e = u), (Xt = h);
      else {
        for (f = 1, d = w[0]; d >= 10; d /= 10) f++;
        (g.e = f + u * m - 1), q(g, s ? l + g.e + 1 : l, c, h);
      }
      return g;
    };
  })();
  function q(n, e, r, o) {
    var a,
      l,
      c,
      s,
      t,
      i,
      u,
      f,
      d,
      m = n.constructor;
    e: if (e != null) {
      if (((f = n.d), !f)) return n;
      for (a = 1, s = f[0]; s >= 10; s /= 10) a++;
      if (((l = e - a), l < 0)) (l += P), (c = e), (u = f[(d = 0)]), (t = (u / X(10, a - c - 1)) % 10 | 0);
      else if (((d = Math.ceil((l + 1) / P)), (s = f.length), d >= s))
        if (o) {
          for (; s++ <= d; ) f.push(0);
          (u = t = 0), (a = 1), (l %= P), (c = l - P + 1);
        } else break e;
      else {
        for (u = s = f[d], a = 1; s >= 10; s /= 10) a++;
        (l %= P), (c = l - P + a), (t = c < 0 ? 0 : (u / X(10, a - c - 1)) % 10 | 0);
      }
      if (
        ((o = o || e < 0 || f[d + 1] !== void 0 || (c < 0 ? u : u % X(10, a - c - 1))),
        (i =
          r < 4
            ? (t || o) && (r == 0 || r == (n.s < 0 ? 3 : 2))
            : t > 5 ||
              (t == 5 &&
                (r == 4 ||
                  o ||
                  (r == 6 && (l > 0 ? (c > 0 ? u / X(10, a - c) : 0) : f[d - 1]) % 10 & 1) ||
                  r == (n.s < 0 ? 8 : 7)))),
        e < 1 || !f[0])
      )
        return (
          (f.length = 0),
          i ? ((e -= n.e + 1), (f[0] = X(10, (P - (e % P)) % P)), (n.e = -e || 0)) : (f[0] = n.e = 0),
          n
        );
      if (
        (l == 0
          ? ((f.length = d), (s = 1), d--)
          : ((f.length = d + 1),
            (s = X(10, P - l)),
            (f[d] = c > 0 ? ((u / X(10, a - c)) % X(10, c) | 0) * s : 0)),
        i)
      )
        for (;;)
          if (d == 0) {
            for (l = 1, c = f[0]; c >= 10; c /= 10) l++;
            for (c = f[0] += s, s = 1; c >= 10; c /= 10) s++;
            l != s && (n.e++, f[0] == xe && (f[0] = 1));
            break;
          } else {
            if (((f[d] += s), f[d] != xe)) break;
            (f[d--] = 0), (s = 1);
          }
      for (l = f.length; f[--l] === 0; ) f.pop();
    }
    return F && (n.e > m.maxE ? ((n.d = null), (n.e = NaN)) : n.e < m.minE && ((n.e = 0), (n.d = [0]))), n;
  }
  function Le(n, e, r) {
    if (!n.isFinite()) return oi(n);
    var o,
      a = n.e,
      l = j(n.d),
      c = l.length;
    return (
      e
        ? (r && (o = r - c) > 0
            ? (l = l.charAt(0) + "." + l.slice(1) + We(o))
            : c > 1 && (l = l.charAt(0) + "." + l.slice(1)),
          (l = l + (n.e < 0 ? "e" : "e+") + n.e))
        : a < 0
          ? ((l = "0." + We(-a - 1) + l), r && (o = r - c) > 0 && (l += We(o)))
          : a >= c
            ? ((l += We(a + 1 - c)), r && (o = r - a - 1) > 0 && (l = l + "." + We(o)))
            : ((o = a + 1) < c && (l = l.slice(0, o) + "." + l.slice(o)),
              r && (o = r - c) > 0 && (a + 1 === c && (l += "."), (l += We(o)))),
      l
    );
  }
  function xr(n, e) {
    var r = n[0];
    for (e *= P; r >= 10; r /= 10) e++;
    return e;
  }
  function yr(n, e, r) {
    if (e > es) throw ((F = !0), r && (n.precision = r), Error(St));
    return q(new n(vr), e, 1, !0);
  }
  function Fe(n, e, r) {
    if (e > jr) throw Error(St);
    return q(new n(wr), e, r, !0);
  }
  function ri(n) {
    var e = n.length - 1,
      r = e * P + 1;
    if (((e = n[e]), e)) {
      for (; e % 10 == 0; e /= 10) r--;
      for (e = n[0]; e >= 10; e /= 10) r++;
    }
    return r;
  }
  function We(n) {
    for (var e = ""; n--; ) e += "0";
    return e;
  }
  function ti(n, e, r, o) {
    var a,
      l = new n(1),
      c = Math.ceil(o / P + 4);
    for (F = !1; ; ) {
      if ((r % 2 && ((l = l.times(e)), Qt(l.d, c) && (a = !0)), (r = re(r / 2)), r === 0)) {
        (r = l.d.length - 1), a && l.d[r] === 0 && ++l.d[r];
        break;
      }
      (e = e.times(e)), Qt(e.d, c);
    }
    return (F = !0), l;
  }
  function Wt(n) {
    return n.d[n.d.length - 1] & 1;
  }
  function ii(n, e, r) {
    for (var o, a, l = new n(e[0]), c = 0; ++c < e.length; ) {
      if (((a = new n(e[c])), !a.s)) {
        l = a;
        break;
      }
      (o = l.cmp(a)), (o === r || (o === 0 && l.s === r)) && (l = a);
    }
    return l;
  }
  function et(n, e) {
    var r,
      o,
      a,
      l,
      c,
      s,
      t,
      i = 0,
      u = 0,
      f = 0,
      d = n.constructor,
      m = d.rounding,
      h = d.precision;
    if (!n.d || !n.d[0] || n.e > 17)
      return new d(n.d ? (n.d[0] ? (n.s < 0 ? 0 : 1 / 0) : 1) : n.s ? (n.s < 0 ? 0 : n) : NaN);
    for (e == null ? ((F = !1), (t = h)) : (t = e), s = new d(0.03125); n.e > -2; )
      (n = n.times(s)), (f += 5);
    for (
      o = ((Math.log(X(2, f)) / Math.LN10) * 2 + 5) | 0, t += o, r = l = c = new d(1), d.precision = t;
      ;

    ) {
      if (
        ((l = q(l.times(n), t, 1)),
        (r = r.times(++u)),
        (s = c.plus($(l, r, t, 1))),
        j(s.d).slice(0, t) === j(c.d).slice(0, t))
      ) {
        for (a = f; a--; ) c = q(c.times(c), t, 1);
        if (e == null)
          if (i < 3 && $n(c.d, t - o, m, i)) (d.precision = t += 10), (r = l = s = new d(1)), (u = 0), i++;
          else return q(c, (d.precision = h), m, (F = !0));
        else return (d.precision = h), c;
      }
      c = s;
    }
  }
  function Qe(n, e) {
    var r,
      o,
      a,
      l,
      c,
      s,
      t,
      i,
      u,
      f,
      d,
      m = 1,
      h = 10,
      p = n,
      v = p.d,
      g = p.constructor,
      w = g.rounding,
      y = g.precision;
    if (p.s < 0 || !v || !v[0] || (!p.e && v[0] == 1 && v.length == 1))
      return new g(v && !v[0] ? -1 / 0 : p.s != 1 ? NaN : v ? 0 : p);
    if (
      (e == null ? ((F = !1), (u = y)) : (u = e),
      (g.precision = u += h),
      (r = j(v)),
      (o = r.charAt(0)),
      Math.abs((l = p.e)) < 15e14)
    ) {
      for (; (o < 7 && o != 1) || (o == 1 && r.charAt(1) > 3); )
        (p = p.times(n)), (r = j(p.d)), (o = r.charAt(0)), m++;
      (l = p.e), o > 1 ? ((p = new g("0." + r)), l++) : (p = new g(o + "." + r.slice(1)));
    } else
      return (
        (i = yr(g, u + 2, y).times(l + "")),
        (p = Qe(new g(o + "." + r.slice(1)), u - h).plus(i)),
        (g.precision = y),
        e == null ? q(p, y, w, (F = !0)) : p
      );
    for (f = p, t = c = p = $(p.minus(1), p.plus(1), u, 1), d = q(p.times(p), u, 1), a = 3; ; ) {
      if (
        ((c = q(c.times(d), u, 1)),
        (i = t.plus($(c, new g(a), u, 1))),
        j(i.d).slice(0, u) === j(t.d).slice(0, u))
      )
        if (
          ((t = t.times(2)),
          l !== 0 && (t = t.plus(yr(g, u + 2, y).times(l + ""))),
          (t = $(t, new g(m), u, 1)),
          e == null)
        )
          if ($n(t.d, u - h, w, s))
            (g.precision = u += h),
              (i = c = p = $(f.minus(1), f.plus(1), u, 1)),
              (d = q(p.times(p), u, 1)),
              (a = s = 1);
          else return q(t, (g.precision = y), w, (F = !0));
        else return (g.precision = y), t;
      (t = i), (a += 2);
    }
  }
  function oi(n) {
    return String((n.s * n.s) / 0);
  }
  function pr(n, e) {
    var r, o, a;
    for (
      (r = e.indexOf(".")) > -1 && (e = e.replace(".", "")),
        (o = e.search(/e/i)) > 0
          ? (r < 0 && (r = o), (r += +e.slice(o + 1)), (e = e.substring(0, o)))
          : r < 0 && (r = e.length),
        o = 0;
      e.charCodeAt(o) === 48;
      o++
    );
    for (a = e.length; e.charCodeAt(a - 1) === 48; --a);
    if (((e = e.slice(o, a)), e)) {
      if (((a -= o), (n.e = r = r - o - 1), (n.d = []), (o = (r + 1) % P), r < 0 && (o += P), o < a)) {
        for (o && n.d.push(+e.slice(0, o)), a -= P; o < a; ) n.d.push(+e.slice(o, (o += P)));
        (e = e.slice(o)), (o = P - e.length);
      } else o -= a;
      for (; o--; ) e += "0";
      n.d.push(+e),
        F &&
          (n.e > n.constructor.maxE
            ? ((n.d = null), (n.e = NaN))
            : n.e < n.constructor.minE && ((n.e = 0), (n.d = [0])));
    } else (n.e = 0), (n.d = [0]);
    return n;
  }
  function rs(n, e) {
    var r, o, a, l, c, s, t, i, u;
    if (e.indexOf("_") > -1) {
      if (((e = e.replace(/(\d)_(?=\d)/g, "$1")), ni.test(e))) return pr(n, e);
    } else if (e === "Infinity" || e === "NaN") return +e || (n.s = NaN), (n.e = NaN), (n.d = null), n;
    if (Xo.test(e)) (r = 16), (e = e.toLowerCase());
    else if (Yo.test(e)) r = 2;
    else if (So.test(e)) r = 8;
    else throw Error(Ye + e);
    for (
      l = e.search(/p/i),
        l > 0 ? ((t = +e.slice(l + 1)), (e = e.substring(2, l))) : (e = e.slice(2)),
        l = e.indexOf("."),
        c = l >= 0,
        o = n.constructor,
        c && ((e = e.replace(".", "")), (s = e.length), (l = s - l), (a = ti(o, new o(r), l, l * 2))),
        i = gr(e, r, xe),
        u = i.length - 1,
        l = u;
      i[l] === 0;
      --l
    )
      i.pop();
    return l < 0
      ? new o(n.s * 0)
      : ((n.e = xr(i, u)),
        (n.d = i),
        (F = !1),
        c && (n = $(n, a, s * 4)),
        t && (n = n.times(Math.abs(t) < 54 ? X(2, t) : zn.pow(2, t))),
        (F = !0),
        n);
  }
  function ts(n, e) {
    var r,
      o = e.d.length;
    if (o < 3) return e.isZero() ? e : An(n, 2, e, e);
    (r = 1.4 * Math.sqrt(o)), (r = r > 16 ? 16 : r | 0), (e = e.times(1 / Er(5, r))), (e = An(n, 2, e, e));
    for (var a, l = new n(5), c = new n(16), s = new n(20); r--; )
      (a = e.times(e)), (e = e.times(l.plus(a.times(c.times(a).minus(s)))));
    return e;
  }
  function An(n, e, r, o, a) {
    var l,
      c,
      s,
      t,
      i = 1,
      u = n.precision,
      f = Math.ceil(u / P);
    for (F = !1, t = r.times(r), s = new n(o); ; ) {
      if (
        ((c = $(s.times(t), new n(e++ * e++), u, 1)),
        (s = a ? o.plus(c) : o.minus(c)),
        (o = $(c.times(t), new n(e++ * e++), u, 1)),
        (c = s.plus(o)),
        c.d[f] !== void 0)
      ) {
        for (l = f; c.d[l] === s.d[l] && l--; );
        if (l == -1) break;
      }
      (l = s), (s = o), (o = c), (c = l), i++;
    }
    return (F = !0), (c.d.length = f + 1), c;
  }
  function Er(n, e) {
    for (var r = n; --e; ) r *= n;
    return r;
  }
  function si(n, e) {
    var r,
      o = e.s < 0,
      a = Fe(n, n.precision, 1),
      l = a.times(0.5);
    if (((e = e.abs()), e.lte(l))) return ($e = o ? 4 : 1), e;
    if (((r = e.divToInt(a)), r.isZero())) $e = o ? 3 : 2;
    else {
      if (((e = e.minus(r.times(a))), e.lte(l))) return ($e = Wt(r) ? (o ? 2 : 3) : o ? 4 : 1), e;
      $e = Wt(r) ? (o ? 1 : 4) : o ? 3 : 2;
    }
    return e.minus(a).abs();
  }
  function nt(n, e, r, o) {
    var a,
      l,
      c,
      s,
      t,
      i,
      u,
      f,
      d,
      m = n.constructor,
      h = r !== void 0;
    if (
      (h
        ? (le(r, 1, Xe), o === void 0 ? (o = m.rounding) : le(o, 0, 8))
        : ((r = m.precision), (o = m.rounding)),
      !n.isFinite())
    )
      u = oi(n);
    else {
      for (
        u = Le(n),
          c = u.indexOf("."),
          h ? ((a = 2), e == 16 ? (r = r * 4 - 3) : e == 8 && (r = r * 3 - 2)) : (a = e),
          c >= 0 &&
            ((u = u.replace(".", "")),
            (d = new m(1)),
            (d.e = u.length - c),
            (d.d = gr(Le(d), 10, a)),
            (d.e = d.d.length)),
          f = gr(u, 10, a),
          l = t = f.length;
        f[--t] == 0;

      )
        f.pop();
      if (!f[0]) u = h ? "0p+0" : "0";
      else {
        if (
          (c < 0
            ? l--
            : ((n = new m(n)),
              (n.d = f),
              (n.e = l),
              (n = $(n, d, r, o, 0, a)),
              (f = n.d),
              (l = n.e),
              (i = Xt)),
          (c = f[r]),
          (s = a / 2),
          (i = i || f[r + 1] !== void 0),
          (i =
            o < 4
              ? (c !== void 0 || i) && (o === 0 || o === (n.s < 0 ? 3 : 2))
              : c > s ||
                (c === s && (o === 4 || i || (o === 6 && f[r - 1] & 1) || o === (n.s < 0 ? 8 : 7)))),
          (f.length = r),
          i)
        )
          for (; ++f[--r] > a - 1; ) (f[r] = 0), r || (++l, f.unshift(1));
        for (t = f.length; !f[t - 1]; --t);
        for (c = 0, u = ""; c < t; c++) u += Xr.charAt(f[c]);
        if (h) {
          if (t > 1)
            if (e == 16 || e == 8) {
              for (c = e == 16 ? 4 : 3, --t; t % c; t++) u += "0";
              for (f = gr(u, a, e), t = f.length; !f[t - 1]; --t);
              for (c = 1, u = "1."; c < t; c++) u += Xr.charAt(f[c]);
            } else u = u.charAt(0) + "." + u.slice(1);
          u = u + (l < 0 ? "p" : "p+") + l;
        } else if (l < 0) {
          for (; ++l; ) u = "0" + u;
          u = "0." + u;
        } else if (++l > t) for (l -= t; l--; ) u += "0";
        else l < t && (u = u.slice(0, l) + "." + u.slice(l));
      }
      u = (e == 16 ? "0x" : e == 2 ? "0b" : e == 8 ? "0o" : "") + u;
    }
    return n.s < 0 ? "-" + u : u;
  }
  function Qt(n, e) {
    if (n.length > e) return (n.length = e), !0;
  }
  function is(n) {
    return new this(n).abs();
  }
  function os(n) {
    return new this(n).acos();
  }
  function ss(n) {
    return new this(n).acosh();
  }
  function us(n, e) {
    return new this(n).plus(e);
  }
  function as(n) {
    return new this(n).asin();
  }
  function ls(n) {
    return new this(n).asinh();
  }
  function fs(n) {
    return new this(n).atan();
  }
  function cs(n) {
    return new this(n).atanh();
  }
  function ds(n, e) {
    (n = new this(n)), (e = new this(e));
    var r,
      o = this.precision,
      a = this.rounding,
      l = o + 4;
    return (
      !n.s || !e.s
        ? (r = new this(NaN))
        : !n.d && !e.d
          ? ((r = Fe(this, l, 1).times(e.s > 0 ? 0.25 : 0.75)), (r.s = n.s))
          : !e.d || n.isZero()
            ? ((r = e.s < 0 ? Fe(this, o, a) : new this(0)), (r.s = n.s))
            : !n.d || e.isZero()
              ? ((r = Fe(this, l, 1).times(0.5)), (r.s = n.s))
              : e.s < 0
                ? ((this.precision = l),
                  (this.rounding = 1),
                  (r = this.atan($(n, e, l, 1))),
                  (e = Fe(this, l, 1)),
                  (this.precision = o),
                  (this.rounding = a),
                  (r = n.s < 0 ? r.minus(e) : r.plus(e)))
                : (r = this.atan($(n, e, l, 1))),
      r
    );
  }
  function ms(n) {
    return new this(n).cbrt();
  }
  function hs(n) {
    return q((n = new this(n)), n.e + 1, 2);
  }
  function gs(n, e, r) {
    return new this(n).clamp(e, r);
  }
  function ps(n) {
    if (!n || typeof n != "object") throw Error(br + "Object expected");
    var e,
      r,
      o,
      a = n.defaults === !0,
      l = [
        "precision",
        1,
        Xe,
        "rounding",
        0,
        8,
        "toExpNeg",
        -Nn,
        0,
        "toExpPos",
        0,
        Nn,
        "maxE",
        0,
        Nn,
        "minE",
        -Nn,
        0,
        "modulo",
        0,
        9,
      ];
    for (e = 0; e < l.length; e += 3)
      if (((r = l[e]), a && (this[r] = Sr[r]), (o = n[r]) !== void 0))
        if (re(o) === o && o >= l[e + 1] && o <= l[e + 2]) this[r] = o;
        else throw Error(Ye + r + ": " + o);
    if (((r = "crypto"), a && (this[r] = Sr[r]), (o = n[r]) !== void 0))
      if (o === !0 || o === !1 || o === 0 || o === 1)
        if (o)
          if (typeof crypto < "u" && crypto && (crypto.getRandomValues || crypto.randomBytes)) this[r] = !0;
          else throw Error(jt);
        else this[r] = !1;
      else throw Error(Ye + r + ": " + o);
    return this;
  }
  function vs(n) {
    return new this(n).cos();
  }
  function ws(n) {
    return new this(n).cosh();
  }
  function ui(n) {
    var e, r, o;
    function a(l) {
      var c,
        s,
        t,
        i = this;
      if (!(i instanceof a)) return new a(l);
      if (((i.constructor = a), Yt(l))) {
        (i.s = l.s),
          F
            ? !l.d || l.e > a.maxE
              ? ((i.e = NaN), (i.d = null))
              : l.e < a.minE
                ? ((i.e = 0), (i.d = [0]))
                : ((i.e = l.e), (i.d = l.d.slice()))
            : ((i.e = l.e), (i.d = l.d ? l.d.slice() : l.d));
        return;
      }
      if (((t = typeof l), t === "number")) {
        if (l === 0) {
          (i.s = 1 / l < 0 ? -1 : 1), (i.e = 0), (i.d = [0]);
          return;
        }
        if ((l < 0 ? ((l = -l), (i.s = -1)) : (i.s = 1), l === ~~l && l < 1e7)) {
          for (c = 0, s = l; s >= 10; s /= 10) c++;
          F
            ? c > a.maxE
              ? ((i.e = NaN), (i.d = null))
              : c < a.minE
                ? ((i.e = 0), (i.d = [0]))
                : ((i.e = c), (i.d = [l]))
            : ((i.e = c), (i.d = [l]));
          return;
        }
        if (l * 0 !== 0) {
          l || (i.s = NaN), (i.e = NaN), (i.d = null);
          return;
        }
        return pr(i, l.toString());
      }
      if (t === "string")
        return (
          (s = l.charCodeAt(0)) === 45
            ? ((l = l.slice(1)), (i.s = -1))
            : (s === 43 && (l = l.slice(1)), (i.s = 1)),
          ni.test(l) ? pr(i, l) : rs(i, l)
        );
      if (t === "bigint") return l < 0 ? ((l = -l), (i.s = -1)) : (i.s = 1), pr(i, l.toString());
      throw Error(Ye + l);
    }
    if (
      ((a.prototype = R),
      (a.ROUND_UP = 0),
      (a.ROUND_DOWN = 1),
      (a.ROUND_CEIL = 2),
      (a.ROUND_FLOOR = 3),
      (a.ROUND_HALF_UP = 4),
      (a.ROUND_HALF_DOWN = 5),
      (a.ROUND_HALF_EVEN = 6),
      (a.ROUND_HALF_CEIL = 7),
      (a.ROUND_HALF_FLOOR = 8),
      (a.EUCLID = 9),
      (a.config = a.set = ps),
      (a.clone = ui),
      (a.isDecimal = Yt),
      (a.abs = is),
      (a.acos = os),
      (a.acosh = ss),
      (a.add = us),
      (a.asin = as),
      (a.asinh = ls),
      (a.atan = fs),
      (a.atanh = cs),
      (a.atan2 = ds),
      (a.cbrt = ms),
      (a.ceil = hs),
      (a.clamp = gs),
      (a.cos = vs),
      (a.cosh = ws),
      (a.div = ys),
      (a.exp = bs),
      (a.floor = xs),
      (a.hypot = Es),
      (a.ln = Rs),
      (a.log = Ns),
      (a.log10 = Cs),
      (a.log2 = As),
      (a.max = Is),
      (a.min = qs),
      (a.mod = ks),
      (a.mul = Ps),
      (a.pow = Ts),
      (a.random = Fs),
      (a.round = Ls),
      (a.sign = Ms),
      (a.sin = Ds),
      (a.sinh = Bs),
      (a.sqrt = Os),
      (a.sub = _s),
      (a.sum = Hs),
      (a.tan = Vs),
      (a.tanh = Us),
      (a.trunc = $s),
      n === void 0 && (n = {}),
      n && n.defaults !== !0)
    )
      for (
        o = ["precision", "rounding", "toExpNeg", "toExpPos", "maxE", "minE", "modulo", "crypto"], e = 0;
        e < o.length;

      )
        n.hasOwnProperty((r = o[e++])) || (n[r] = this[r]);
    return a.config(n), a;
  }
  function ys(n, e) {
    return new this(n).div(e);
  }
  function bs(n) {
    return new this(n).exp();
  }
  function xs(n) {
    return q((n = new this(n)), n.e + 1, 3);
  }
  function Es() {
    var n,
      e,
      r = new this(0);
    for (F = !1, n = 0; n < arguments.length; )
      if (((e = new this(arguments[n++])), e.d)) r.d && (r = r.plus(e.times(e)));
      else {
        if (e.s) return (F = !0), new this(1 / 0);
        r = e;
      }
    return (F = !0), r.sqrt();
  }
  function Yt(n) {
    return n instanceof zn || (n && n.toStringTag === ei) || !1;
  }
  function Rs(n) {
    return new this(n).ln();
  }
  function Ns(n, e) {
    return new this(n).log(e);
  }
  function As(n) {
    return new this(n).log(2);
  }
  function Cs(n) {
    return new this(n).log(10);
  }
  function Is() {
    return ii(this, arguments, -1);
  }
  function qs() {
    return ii(this, arguments, 1);
  }
  function ks(n, e) {
    return new this(n).mod(e);
  }
  function Ps(n, e) {
    return new this(n).mul(e);
  }
  function Ts(n, e) {
    return new this(n).pow(e);
  }
  function Fs(n) {
    var e,
      r,
      o,
      a,
      l = 0,
      c = new this(1),
      s = [];
    if ((n === void 0 ? (n = this.precision) : le(n, 1, Xe), (o = Math.ceil(n / P)), this.crypto))
      if (crypto.getRandomValues)
        for (e = crypto.getRandomValues(new Uint32Array(o)); l < o; )
          (a = e[l]),
            a >= 429e7 ? (e[l] = crypto.getRandomValues(new Uint32Array(1))[0]) : (s[l++] = a % 1e7);
      else if (crypto.randomBytes) {
        for (e = crypto.randomBytes((o *= 4)); l < o; )
          (a = e[l] + (e[l + 1] << 8) + (e[l + 2] << 16) + ((e[l + 3] & 127) << 24)),
            a >= 214e7 ? crypto.randomBytes(4).copy(e, l) : (s.push(a % 1e7), (l += 4));
        l = o / 4;
      } else throw Error(jt);
    else for (; l < o; ) s[l++] = (Math.random() * 1e7) | 0;
    for (o = s[--l], n %= P, o && n && ((a = X(10, P - n)), (s[l] = ((o / a) | 0) * a)); s[l] === 0; l--)
      s.pop();
    if (l < 0) (r = 0), (s = [0]);
    else {
      for (r = -1; s[0] === 0; r -= P) s.shift();
      for (o = 1, a = s[0]; a >= 10; a /= 10) o++;
      o < P && (r -= P - o);
    }
    return (c.e = r), (c.d = s), c;
  }
  function Ls(n) {
    return q((n = new this(n)), n.e + 1, this.rounding);
  }
  function Ms(n) {
    return (n = new this(n)), n.d ? (n.d[0] ? n.s : 0 * n.s) : n.s || NaN;
  }
  function Ds(n) {
    return new this(n).sin();
  }
  function Bs(n) {
    return new this(n).sinh();
  }
  function Os(n) {
    return new this(n).sqrt();
  }
  function _s(n, e) {
    return new this(n).sub(e);
  }
  function Hs() {
    var n = 0,
      e = arguments,
      r = new this(e[n]);
    for (F = !1; r.s && ++n < e.length; ) r = r.plus(e[n]);
    return (F = !0), q(r, this.precision, this.rounding);
  }
  function Vs(n) {
    return new this(n).tan();
  }
  function Us(n) {
    return new this(n).tanh();
  }
  function $s(n) {
    return q((n = new this(n)), n.e + 1, 1);
  }
  R[Symbol.for("nodejs.util.inspect.custom")] = R.toString;
  R[Symbol.toStringTag] = "Decimal";
  var zn = (R.constructor = ui(Sr));
  vr = new zn(vr);
  wr = new zn(wr);
  var dn = zn;
  var Ee = Ut(li(), 1);
  dn.set({ precision: 27, rounding: dn.ROUND_HALF_UP });
  var T = (n) => new dn(n);
  function A(n, e = "Math ERROR") {
    if (!n) throw Error(e);
  }
  function te(n) {
    return A(Number.isFinite(+n)), +n;
  }
  function Q(n, e = 0, r = 1e10) {
    let o = te(n);
    return A(Number.isInteger(o) && o >= e && o <= r), o;
  }
  function fi(n, e) {
    for (n = Math.abs(n), e = Math.abs(e); e; ) [n, e] = [e, n % e];
    return n;
  }
  var z = (n) => Array.from({ length: n }, (e, r) => r),
    Me = "Dimension ERROR";
  function it(n) {
    return A(Array.isArray(n[0]), Me), n[0].map((e, r) => n.map((o) => o[r]));
  }
  var ze = (n, e) => n.reduce((r, o, a) => r + o * e[a], 0);
  function zs(n, e) {
    return (
      A(n.length === e.length && [2, 3].includes(n.length), Me),
      z(3).map((r) => {
        let o = (r + 1) % 3,
          a = (r + 2) % 3;
        return +T(n[o] || 0).mul(e[a] || 0).sub(T(n[a] || 0).mul(e[o] || 0));
      })
    );
  }
  function decimalDot(a, b) {
    return a.reduce((sum, value, i) => sum.add(T(value).mul(b[i])), T(0));
  }
  function Gn(n, e, decimal = false) {
    if (!Array.isArray(n)) {
      const scale = (v) => +T(v).mul(n);
      return e.map((o) => Array.isArray(o) ? o.map(scale) : scale(o));
    }
    if (!Array.isArray(e)) return Gn(e, n, decimal);
    if (!Array.isArray(n[0]) && !Array.isArray(e[0])) return zs(n, e);
    A(n[0].length === e.length, Me);
    let r = it(e);
    return n.map((o) => r.map((a) => decimal ? +decimalDot(o, a) : ze(o, a)));
  }
  var ot = (n) => z(n).map((e) => z(n).map((r) => +(e === r)));
  // Fractions stay internal. Persist only plain numbers for matrix cells.
  function rational(p, q = 1n) {
    A(q !== 0n);
    if (q < 0n) { p = -p; q = -q; }
    let a = p < 0n ? -p : p, b = q;
    while (b) [a, b] = [b, a % b];
    return { p: p / a, q: q / a };
  }
  function fractionOp(op, { p: a, q: b }, { p: c, q: d }) {
    switch (op) {
      case "+": return rational(a * d + b * c, b * d);
      case "−": return rational(a * d - b * c, b * d);
      case "×": return rational(a * c, b * d);
      case "÷": return rational(a * d, b * c);
      default: throw Error("Math ERROR");
    }
  }
  const decimalRatio = ({ p, q }) => T(p.toString()).div(q.toString());
  function cellRatio(value) {
    const decimal = T(te(value));
    const places = decimal.decimalPlaces();
    return rational(BigInt(decimal.toFixed().replace(".", "")), 10n ** BigInt(places));
  }
  // A nonzero floating-point residue in a dependent row can turn a singular
  // matrix into an invertible one. Eliminate exactly for the small CW grids.
  function Cn(n, reduced = true) {
    const rows = n.map((row) => row.map(cellRatio));
    let rank = 0, det = rational(1n);
    for (let col = 0; col < rows[0].length && rank < rows.length; col++) {
      const pivot = rows.findIndex((row, i) => i >= rank && row[col].p !== 0n);
      if (pivot < 0) continue;
      if (pivot !== rank) {
        [rows[rank], rows[pivot]] = [rows[pivot], rows[rank]];
        det.p = -det.p;
      }
      const divisor = rows[rank][col];
      det = fractionOp("×", det, divisor);
      rows[rank] = rows[rank].map((v) => fractionOp("÷", v, divisor));
      for (let i = reduced ? 0 : rank + 1; i < rows.length; i++) {
        const factor = rows[i][col];
        if (i === rank || !factor.p) continue;
        rows[i] = rows[i].map((v, j) => fractionOp("−", v, fractionOp("×", factor, rows[rank][j])));
      }
      rank++;
    }
    return {
      a: rows.map((row) => row.map((v) => +decimalRatio(v))),
      rank,
      det: rank === rows.length ? decimalRatio(det) : T(0),
    };
  }
  function Zs(n) {
    A(n.length === n[0].length, Me);
    let e = n.length,
      r = ot(e);
    return A(Cn(n).rank === e), Cn(n.map((o, a) => [...o, ...r[a]])).a.map((o) => o.slice(e));
  }
  function st(n) {
    let e = n[0].length - 1,
      { a: r, rank: o } = Cn(n);
    return (
      A(Cn(n.map((a) => a.slice(0, -1))).rank === o, "No Solution"),
      A(o === e, "Infinite Solutions"),
      r.slice(0, e).map((a) => a[e])
    );
  }
  function ci(n, e, r) {
    if (n === "\xD7") return Gn(e, r, true);
    if (n === "\xF7" && !Array.isArray(r)) return A(+r != 0), Gn(e, T(1).div(r));
    if (n === "^") {
      A(e.length === e[0].length, Me);
      let a = Q(r, -1, 10);
      return a === -1 ? Zs(e) : z(a).reduce((l) => Gn(l, e, true), ot(e.length));
    }
    A(["+", "\u2212"].includes(n) && e.length === r.length && e[0].length === r[0].length, Me);
    function o(a, l) {
      return Array.isArray(a) ? a.map((c, s) => o(c, l[s])) : n === "+" ? +T(a).add(l) : +T(a).sub(l);
    }
    return o(e, r);
  }
  function di(n, e, r) {
    let o = Array.isArray(e) && !Array.isArray(e[0]);
    if (n === "Identity") return ot(Q(e, 1, 4));
    if ((A(Array.isArray(e), Me), n === "Trn")) return it(e);
    if (n === "det") return A(e[0].length === e.length, Me), T(Cn(e).det);
    if (n === "Ref" || n === "Rref") return Cn(e, n === "Rref").a;
    if (n === "abs" && !o) return e.map((row) => row.map(Math.abs));
    if ((A(o, Me), n === "abs")) return dn.hypot(...e);
    if (n === "UnitV") {
      const length = dn.hypot(...e);
      return A(!length.isZero()), e.map((v) => +T(v).div(length));
    }
    A(e.length === r?.length && !Array.isArray(r[0]), Me);
    const dot = decimalDot(e, r);
    if (n === "Dot") return dot;
    if (n === "Angle") {
      A(e.some(Boolean) && r.some(Boolean));
      // atan2 avoids losing all significant digits for nearly parallel vectors.
      return dn.atan2(dn.hypot(...zs(e, r)), dot);
    }
    throw Error("Syntax ERROR");
  }
  var Zn = (n, e) => n.reduce((r, o) => r * e + o, 0);
  // Keep working precision local to degree 2–4 root isolation. Deflating
  // double-precision approximations can turn a repeated real root into a
  // spurious complex pair, or erase a small but non-zero root.
  const RootDecimal = dn.clone({ precision: 72 });
  const rootNumber = value => new RootDecimal(value);
  function realPolynomialRoots(p) {
    const degree = p.length - 1;
    if (!degree) return [];
    if (p[degree].isZero())
      return [...realPolynomialRoots(p.slice(0, -1)), rootNumber(0)].sort((a,b) => a.cmp(b));
    const [a, b, c] = p;
    if (degree === 1) return [b.neg().div(a)];
    if (degree === 2) {
      const d = b.mul(b).sub(a.mul(c).mul(4));
      if (d.lt(0)) return [];
      if (d.isZero()) return Array(2).fill(b.neg().div(a.mul(2)));
      const q = b.add(b.lt(0) ? d.sqrt().neg() : d.sqrt()).div(-2);
      return [q.div(a), c.div(q)].sort((l,r) => l.cmp(r));
    }

    // Between two stationary points the polynomial is monotone. A stationary
    // root of multiplicity m in p' has multiplicity m+1 in p. Scale the
    // residual by the polynomial's terms, never by an absolute epsilon.
    const evaluate = (values, at) => values.reduce((s,v) => s.mul(at).add(v));
    const magnitudes = p.map(v => v.abs());
    const bound = RootDecimal.max(...magnitudes).div(a.abs()).mul(2);
    const points = [{ at:bound.neg(), count:0 }];
    const derivative = p.slice(0,-1).map((v,i) => v.mul(degree-i));
    for (const at of realPolynomialRoots(derivative)) {
      if (points.at(-1).at.eq(at)) points.at(-1).count++;
      else points.push({at, count:1});
    }
    points.push({at:bound, count:0});
    const roots = [];
    let previous = evaluate(p, points[0].at);
    for (let i = 1; i < points.length; i++) {
      const { at, count } = points[i];
      const value = evaluate(p, at);
      if (count && value.abs().lte(evaluate(magnitudes, at.abs()).mul("1e-54"))) {
        roots.push(...Array(count+1).fill(at));
        previous = null;
        continue;
      }
      if (previous && previous.lt(0) !== value.lt(0)) {
        let lo = points[i-1].at, hi = at;
        // Covers the full coefficient range even when roots differ by
        // hundreds of orders of magnitude. Ordinary cases stop much earlier.
        for (let j = 0; j < 1600; j++) {
          const middle = lo.add(hi).div(2);
          if (middle.eq(lo) || middle.eq(hi)) break;
          const residual = evaluate(p, middle);
          if (residual.isZero()) { lo = hi = middle; break; }
          if (residual.lt(0) === previous.lt(0)) lo = middle;
          else hi = middle;
        }
        roots.push(lo.add(hi).div(2));
      }
      previous = value;
    }
    return roots;
  }
  function Jn(n) {
    A(+n[0] !== 0, "Coefficient ERROR");
    const p = n.map(rootNumber);
    const real = realPolynomialRoots(p);
    const roots = real.map(v => +v || 0);
    function pair(a, b, c, shift = 0) {
      const re = b.div(a.mul(-2)).sub(shift);
      const im = RootDecimal.max(0, a.mul(c).mul(4).sub(b.mul(b))).sqrt().div(a.abs().mul(2));
      roots.push(new x(+re,+im), new x(+re,-im));
    }
    const missing = n.length - 1 - real.length;
    if (missing === 2) {
      // Divide out known real factors. For a large root divide from the
      // constant end to avoid subtracting almost equal leading terms.
      let q = p;
      for (const isolated of real) {
        // Discard the last few bisection guard digits before division:
        // a repeated root at 1 must not leave a 10⁻⁷¹ real part on ±i.
        const root = isolated.toSD(64);
        const next = q.slice(0,-1);
        if (root.abs().gt(1)) {
          let last = rootNumber(0);
          for (let i = next.length-1; i >= 0; i--)
            last = next[i] = last.sub(q[i+1]).div(root);
        } else {
          for (let i = 1; i < next.length; i++) next[i] = next[i].add(root.mul(next[i-1]));
        }
        q = next;
      }
      pair(...q);
    } else if (missing === 4) {
      // No real roots: split the depressed quartic into two quadratics.
      const [one,b,c,d,e] = p.map(v => v.div(p[0]));
      const s = c.sub(b.pow(2).mul(3).div(8));
      const t = d.sub(b.mul(c).div(2)).add(b.pow(3).div(8));
      const h = e.sub(b.mul(d).div(4)).add(b.pow(2).mul(c).div(16)).sub(b.pow(4).mul(3).div(256));
      const disc = s.mul(s).sub(h.mul(4));
      const u = realPolynomialRoots([one,s.mul(2),disc,t.mul(t).neg()]).at(-1);
      const f = RootDecimal.max(0,u).sqrt();
      const delta = f.isZero() ? RootDecimal.max(disc,0).sqrt() : t.div(f);
      // The two constant terms multiply to h. Compute the smaller by
      // division so widely separated imaginary roots remain nonzero.
      const large = s.add(u).add(delta.abs()).div(2);
      const small = h.div(large);
      pair(one, f, delta.lt(0) ? large : small, b.div(4));
      pair(one, f.neg(), delta.lt(0) ? small : large, b.div(4));
    }
    return roots.sort((o, a) => (a.re ?? a) - (o.re ?? o) || (a.im ?? 0) - (o.im ?? 0));
  }
  function mi(n, e, r) {
    A(+n[0] !== 0, "Coefficient ERROR");
    const roots = realPolynomialRoots(n.map(rootNumber));
    const includeRoots = e === "≥" || e === "≤";
    const positive = e === ">" || e === "≥";
    const intervals = [];
    function append(lo, hi) {
      const prev = intervals.at(-1);
      if (includeRoots && prev && prev[1] === lo) prev[1] = hi;
      else intervals.push([lo, hi]);
    }
    // Crossing a root flips the sign only for odd multiplicity. This
    // avoids overflow, underflow, and accidental sampling on a boundary.
    let sign = (n[0] > 0) === (n.length % 2 === 1);
    let left = -Infinity;
    for (let i = 0; i < roots.length;) {
      const root = roots[i], right = +root;
      if (sign === positive) append(left, right);
      if (includeRoots) append(right, right);
      do { sign = !sign; i++; } while (i < roots.length && roots[i].eq(root));
      left = right;
    }
    if (sign === positive) append(left, Infinity);
    if (!intervals.length) return ["No Solution"];
    return intervals.map(([start, end]) => {
      const op = includeRoots ? "≤" : "<";
      if (start === -Infinity && end === Infinity) return "All Real Numbers";
      if (start === end) return "x=" + r(start);
      return (start === -Infinity ? "" : r(start) + op) + "x" + (end === Infinity ? "" : op + r(end));
    });
  }
  // One bounded batch of Newton iterations. Small residuals alone do not
  // certify a solution: multiplying an equation by 1e-14 must not change x.
  function solveBatch(residual, seed, scale) {
    let point = seed;
    const probe = (x) => {
      try { return residual(x); }
      catch (error) {
        if (error.message !== "Math ERROR") throw error;
        return NaN;
      }
    };
    for (let iteration = 0; iteration < 32; iteration++) {
      const value = residual(point);
      if (value === 0) return { root: point };
      scale ??= Math.abs(value);
      let h = (Math.abs(point) || 1) * 1e-5;
      let derivative;
      // Near a multiple root the finite difference can be dominated by the
      // curvature across the sample interval. Shrink it with the Newton step.
      for (let refinement = 0; refinement < 8; refinement++, h *= 0.05) {
        const plus = probe(point + h), minus = probe(point - h);
        const slope = Number.isFinite(plus) && Number.isFinite(minus)
          ? (plus - minus) / (2 * h)
          : Number.isFinite(plus) ? (plus - value) / h : (value - minus) / h;
        if (refinement && (!slope || !Number.isFinite(slope))) break;
        derivative = slope;
        if (!slope || Math.abs(value / slope) > h ||
            h < Math.abs(point) * 1e-12) break;
      }
      if (!derivative || !Number.isFinite(derivative)) {
        point += Math.max(1, Math.abs(point)) * 0.1;
        continue;
      }
      const step = value / derivative;
      let next = point - step;
      // Back off an update that would leave the domain (log, square root).
      for (let j = 0; j < 12 && !Number.isFinite(probe(next)); j++) next = (point + next) / 2;
      A(Number.isFinite(next) && Math.abs(next) < 1e100, "Cannot Solve");
      const remaining = Math.abs(residual(next));
      if (remaining && Math.abs(next) < 1e-12 && Math.abs(step) > Math.abs(next) * 0.1 &&
          probe(0) === 0) return {root: 0};
      const roundoff = 8 * Number.EPSILON * Math.abs(next * derivative);
      if (!remaining || (Math.abs(step) <= 1e-12 * Math.abs(next) &&
          remaining <= Math.max(scale * 1e-10, roundoff))) return { root: next };
      if (next === point) throw Error("Cannot Solve");
      point = next;
    }
    return { point, scale };
  }
  function gi(fn, lower, upper, tolerance) {
    if (lower.eq(upper)) return T(0);
    // Endpoints are outside the open quadrature rule. Use their magnitudes
    // as probes for unresolved boundary layers, allowing integrable endpoint
    // singularities (e.g. ln(x) at zero) to be handled by interior samples.
    function probe(point) {
      try { return fn(point).abs(); }
      catch (error) {
        if (error.message !== "Math ERROR") throw error;
        return T(0);
      }
    }
    function panel(a, b, depth, start, end) {
      const half = b.sub(a).div(2);
      const mid = a.add(half);
      A(!mid.eq(a) && !mid.eq(b) && depth <= 80);
      let gauss = T(0), kronrod = T(0), magnitude = T(0), center;
      for (const [node, kw, gw] of quadratureRule) {
        const delta = node.mul(half);
        const left = fn(mid.sub(delta));
        const right = node.isZero() ? T(0) : fn(mid.add(delta));
        if (node.isZero()) center = left.abs();
        const pair = left.add(right);
        if (!gw.isZero()) gauss = gauss.add(gw.mul(pair));
        kronrod = kronrod.add(kw.mul(pair));
        magnitude = magnitude.add(kw.mul(left.abs().add(right.abs())));
      }
      const boundary = start.add(end);
      // The two children reuse their parent's midpoint as a boundary probe.
      // A narrow peak can otherwise disappear completely after bisection.
      const uncertainty = boundary.gt(magnitude.mul(1024)) ? boundary : kronrod.sub(gauss).abs();
      return {
        a, mid, b, depth, start, center, end,
        value: kronrod.mul(half),
        error: uncertainty.mul(half.abs()),
        mass: magnitude.mul(half.abs()),
      };
    }
    const first = panel(lower, upper, 0, probe(lower), probe(upper));
    const panels = [first];
    let total = first.value, error = first.error, mass = first.mass;
    // Always check a second, finer grid. Then bisect the interval contributing
    // the most error. Do not return an unconverged sum if the budget runs out.
    do {
      A(panels.length < 192);
      let worst = 0;
      for (let i = 1; i < panels.length; i++)
        if (panels[i].error.gt(panels[worst].error)) worst = i;
      const old = panels[worst];
      const left = panel(old.a, old.mid, old.depth + 1, old.start, old.center);
      const right = panel(old.mid, old.b, old.depth + 1, old.center, old.end);
      panels[worst] = left;
      panels.push(right);
      total = total.sub(old.value).add(left.value).add(right.value);
      error = error.sub(old.error).add(left.error).add(right.error);
      mass = mass.sub(old.mass).add(left.mass).add(right.mass);
    } while (error.gt(tolerance.mul(total.abs().add(mass.lt(1) ? mass : 1))));
    return total.abs().lte(mass.mul("1e-24")) ? T(0) : total;
  }
  // G7/K15 nodes paired with Kronrod and Gauss weights for [-1,1].
  // Mathematical constants: https://www.netlib.org/quadpack/dqk15.f
  const quadratureRule = [
    ["0", "0.20948214108472782801299917489", "0.41795918367346938775510204082"],
    ["0.20778495500789846760068940377", "0.20443294007529889241416199923", "0"],
    ["0.40584515137739716690660641208", "0.19035057806478540991325640242", "0.38183005050511894495036977549"],
    ["0.58608723546769113029414483826", "0.16900472663926790282658342660", "0"],
    ["0.74153118559939443986386477328", "0.14065325971552591874518959051", "0.27970539148927666790146777142"],
    ["0.86486442335976907278971278864", "0.10479001032225018383987632254", "0"],
    ["0.94910791234275852452618968405", "0.06309209262997855329070066319", "0.12948496616886969327061143268"],
    ["0.99145537112081263920685469753", "0.02293532201052922496373200806", "0"],
  ].map((row) => row.map(T));
  function derivativeAt(fn, point, tolerance) {
    const center = fn(point);
    // Limit the starting step for large arguments, but scale down near zero
    // so e.g. ln(x) can still be differentiated at small positive x.
    const scale = point.abs().lt(1) && !point.isZero() ? point.abs() : T(1);
    let step = T(2).sqrt().mul("0.01").mul(scale);
    if (point.e > 10) step = point.abs().mul("1e-12");
    let previous = [], previousGap;
    for (let i = 0; i < 36; i++, step = step.div(2)) {
      const hi = point.add(step), lo = point.sub(step);
      A(!hi.eq(point) && !lo.eq(point));
      let above, below;
      try {
        above = fn(hi);
        below = fn(lo);
      } catch (error) {
        if (error.message !== "Math ERROR") throw error;
        previous = [];
        continue;
      }
      const slopes = [above.sub(below).div(hi.sub(lo))];
      // Richardson extrapolation eliminates the h², h⁴, ... terms of a
      // centered difference while retaining the engine's Decimal precision.
      for (let j = 1; j <= Math.min(4, previous.length); j++) {
        const fine = slopes[j - 1];
        slopes.push(fine.add(fine.sub(previous[j - 1]).div(4 ** j - 1)));
      }
      const estimate = slopes.at(-1);
      const target = tolerance.mul(estimate.abs().add(1));
      // A zero central difference can hide a corner, e.g. abs(x) at 0.
      const gap = above.sub(center).sub(center.sub(below)).div(step).abs();
      if (previous.length >= 3 && estimate.sub(previous.at(-1)).abs().lte(target) &&
          (gap.lte(target) || gap.lt(previousGap.mul("0.9")))) return estimate;
      previous = slopes;
      previousGap = gap;
    }
    throw Error("Math ERROR");
  }
  // Keep frequency weights intact. Decimal accumulation avoids cancellation
  // across the calculator's 10^-99..10^99 range without expanding repeated rows.
  const StatDecimal = dn.clone({ precision: 220 });
  const statNumber = (value) => new StatDecimal(value);
  const weightedSum = (weights, term) =>
    weights.reduce((total, weight, i) => total.add(term(i).mul(weight)), statNumber(0));
  function Kn(values, weights) {
    const sorted = values.map((v, i) => [v, weights[i]]).sort((a, b) => a[0] - b[0]);
    const count = weights.reduce((sum, w) => sum + w, 0);
    const sum = weightedSum(weights, (i) => statNumber(values[i]));
    const mean = sum.div(count);
    const squares = weightedSum(weights, (i) => statNumber(values[i]).pow(2));
    const residual = weightedSum(weights, (i) => statNumber(values[i]).sub(mean).pow(2));
    const quantile = (index) => {
      for (const [v, w] of sorted) {
        if (index < w) return v;
        index -= w;
      }
    };
    const median = (start, size) => +statNumber(quantile(start + Math.floor((size - 1) / 2)))
      .add(quantile(start + Math.floor(size / 2))).div(2);
    const half = Math.floor(count / 2);
    return {
      x̄: +mean, Σx: +sum, "Σx²": +squares,
      "σ²x": +residual.div(count), σx: +residual.div(count).sqrt(),
      ...(count > 1 ? { "s²x": +residual.div(count - 1), sx: +residual.div(count - 1).sqrt() } : {}),
      n: count, min: sorted[0][0], Q1: half ? median(0, half) : +mean,
      Med: median(0, count), Q3: half ? median(count - half, half) : +mean,
      max: sorted[sorted.length - 1][0],
    };
  }
  function pi(xs, ys, weights, type) {
    A(xs.length === ys.length && new Set(xs).size >= (type === 1 ? 3 : 2));
    const count = weights.reduce((sum, w) => sum + w, 0);
    const sum = (term) => weightedSum(weights, term);
    const log = (v) => { A(v > 0); return statNumber(T(v).ln()); };
    const x = xs.map((v) => {
      if (type === 2 || type === 5) return log(v);
      if (type === 6) { A(v !== 0); return statNumber(1).div(v); }
      return statNumber(v);
    });
    const logY = [3, 4, 5].includes(type);
    const y = ys.map(logY ? log : statNumber);
    // Use n*covariance (unscaled sums) so exact lines stay exact, including
    // lines with a large constant offset or identical y observations.
    const sx = sum(i => x[i]), sy = sum(i => y[i]);
    const xx = sum(i => x[i].mul(x[i])).mul(count).sub(sx.mul(sx));
    const xy = sum(i => x[i].mul(y[i])).mul(count).sub(sx.mul(sy));
    A(xx.gt(0));
    if (type === 1) {
      const x2 = x.map(v => v.mul(v));
      const sx2 = sum(i => x2[i]);
      const x3 = sum(i => x2[i].mul(x[i])).mul(count).sub(sx.mul(sx2));
      const x4 = sum(i => x2[i].mul(x2[i])).mul(count).sub(sx2.mul(sx2));
      const x2y = sum(i => x2[i].mul(y[i])).mul(count).sub(sx2.mul(sy));
      const det = xx.mul(x4).sub(x3.mul(x3));
      A(det.gt(0));
      const b = xy.mul(x4).sub(x2y.mul(x3)).div(det);
      const c = x2y.mul(xx).sub(xy.mul(x3)).div(det);
      const a = sy.sub(b.mul(sx)).sub(c.mul(sx2)).div(count);
      return { a, b, c };
    }
    const yy = sum(i => y[i].mul(y[i])).mul(count).sub(sy.mul(sy));
    const slope = xy.div(xx), intercept = sy.sub(slope.mul(sx)).div(count);
    const a = logY ? T(intercept).exp() : intercept;
    const b = type === 4 ? T(slope).exp() : slope;
    const r = yy.gt(0) ? xy.div(xx.mul(yy).sqrt()) : "ERROR";
    return { a, b, r };
  }
  var ut = [
    ["Normal PD", ["x", "\u03C3", "\u03BC"]],
    ["Normal CD", ["Lower", "Upper", "\u03C3", "\u03BC"]],
    ["Inverse Normal", ["Area", "\u03C3", "\u03BC"]],
    ["Binomial PD", ["x", "N", "p"]],
    ["Binomial CD", ["x", "N", "p"]],
    ["Poisson PD", ["x", "\u03BB"]],
    ["Poisson CD", ["x", "\u03BB"]],
  ];
  function checkDistributionParameters(type, [countOrMean, probability]) {
    if (type <= 4) {
      Q(countOrMean, 1, 1e6);
      A(probability >= 0 && probability <= 1);
    } else {
      A(countOrMean > 0 && countOrMean <= 1e6);
    }
  }
  // Upper standard-normal tail. Evaluate the Mills ratio directly for
  // large z instead of subtracting two CDFs rounded to one.
  function normalTail(z) {
    if (z < 0) return 1 - normalTail(-z);
    if (z < 2) return Ee.default.normal.cdf(-z, 0, 1);
    if (z >= 40) return 0;
    let fraction = 0;
    for (let k = 128; k > 0; k--) fraction = k / (z + fraction);
    return Math.exp(-z * z / 2) / (Math.sqrt(2 * Math.PI) * (z + fraction));
  }
  function normalInterval(lo, hi, width = hi - lo) {
    if (!width) return 0;
    const mid = (hi + lo) / 2;
    // A narrow interval around a large offset can also lose digits in a
    // subtraction of two small tails. Use the integrated local expansion.
    if (width * (1 + Math.abs(mid)) < 0.001) {
      if (Math.abs(mid) >= 40) return 0;
      return width * Math.exp(-mid * mid / 2) / Math.sqrt(2 * Math.PI) *
        (1 + (mid * mid - 1) * width * width / 24);
    }
    if (hi <= 0) return normalTail(-hi) - normalTail(-lo);
    return normalTail(lo) - normalTail(hi);
  }
  function inverseNormal(p) {
    if (Math.abs(p - 0.5) < 1e-5) {
      const t = +T(p).sub(0.5) * Math.sqrt(2 * Math.PI);
      return t + t * t * t / 6;
    }
    const tail = Math.min(p, 1 - p);
    let lo = 0, hi = 40;
    for (let i = 0; i < 80; i++) {
      const mid = (hi + lo) / 2;
      if (normalTail(mid) > tail) lo = mid;
      else hi = mid;
    }
    return (p < 0.5 ? -1 : 1) * (lo + hi) / 2;
  }
  // log(k!) minus Stirling's leading term. This avoids differences of large
  // log-factorials near the mode of a binomial or Poisson distribution.
  function stirlingRemainder(k) {
    if (k < 16) {
      let total = 0;
      for (let i = 2; i <= k; i++) total += Math.log(i);
      return total - (k + 0.5) * Math.log(k) + k - 0.5 * Math.log(2 * Math.PI);
    }
    const q = 1 / (k * k);
    return (1/12 - q * (1/360 - q * (1/1260 - q * (1/1680 - q/1188)))) / k;
  }
  function deviance(k, mean) {
    const diff = k - mean;
    if (Math.abs(diff) > mean / 8) return k * Math.log(k / mean) - diff;
    return k * Math.log1p(diff / mean) - diff;
  }
  function discreteProbability(type, x, n, p) {
    const binomial = type <= 4;
    Q(x, 0, binomial ? n : 1e6);
    if (binomial && (p === 0 || p === 1)) return +(type === 4 ? x >= n * p : x === n * p);
    const mass = (k) => {
      if (k === 0) return Math.exp(binomial ? n * Math.log1p(-p) : -n);
      if (!binomial) return Math.exp(-deviance(k, n) - stirlingRemainder(k)) / Math.sqrt(2 * Math.PI * k);
      if (k === n) return Math.exp(n * Math.log(p));
      return Math.exp(stirlingRemainder(n) - stirlingRemainder(k) - stirlingRemainder(n - k)
        - deviance(k, n * p) - deviance(n - k, n * (1 - p))) / Math.sqrt(2 * Math.PI * k * (1 - k / n));
    };
    if (type === 3 || type === 5) return mass(x);
    if (binomial && x === n) return 1;
    const lower = x < (binomial ? n * p : n);
    let k = lower ? x : x + 1;
    let term = mass(k), total = term;
    // Move away from the mode, adding only terms of decreasing magnitude.
    while (term && (lower ? k > 0 : !binomial || k < n)) {
      if (lower) {
        term *= binomial ? k / (n - k + 1) * ((1 - p) / p) : k / n;
        k--;
      } else {
        term *= binomial ? (n - k) / (k + 1) * (p / (1 - p)) : n / (k + 1);
        k++;
      }
      if (term <= total * Number.EPSILON) break;
      total += term;
    }
    return Math.max(0, Math.min(1, lower ? total : 1 - total));
  }
  function at(type, [x, b, c, d]) {
    if (type === 0) {
      A(b > 0);
      return Ee.default.normal.pdf(x, c, b);
    }
    if (type === 1) {
      A(c > 0 && x <= b);
      return normalInterval(+T(x).sub(d).div(c), +T(b).sub(d).div(c), +T(b).sub(x).div(c));
    }
    if (type === 2) {
      A(x > 0 && x < 1 && b > 0);
      return c + b * inverseNormal(x);
    }
    checkDistributionParameters(type, [b, c]);
    return discreteProbability(type, x, b, c);
  }
  var ie = (n) =>
      String(n)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;"),
    Wn = (n, e) => `<span class="fraction"><span>${n}</span><span>${e}</span></span>`,
    mn = (n, e = "") =>
      `<span class="root">${e ? "<sup>" + e + "</sup>" : ""}<span class="rad">\u221A</span><span class="over">${n}</span></span>`,
    Qn = (n) => '<sup class="sup">' + n + "</sup>",
    vi = {
      recur: 1,
      frac: 2,
      mixed: 3,
      pow: 1,
      sqrt: 1,
      root: 2,
      log: 2,
      exp: 1,
      sci: 1,
      abs: 1,
      integral: 3,
      diff: 2,
      sum: 3,
      prod: 3,
    };
  function In(n) {
    return n
      .map((e) => {
        if (typeof e == "string") return e;
        const slots = e.slots.map(In);
        let [r, o, a] = slots;
        // Preserve the command chosen at input time even if the user later
        // changes the exponent-key setting or loads a pre-CN history entry.
        if (e.type === "sci") return "⏨(" + r + ")";
        return e.type === "frac"
          ? `((${r})\xF7(${o}))`
          : e.type === "mixed"
            ? `(${r}${/^[−-]\d+$/.test(r) ? "−" : "+"}(${o})\xF7(${a}))`
            : e.type === "pow"
              ? `^(${r})`
              : e.type === "exp"
                ? `\xD710^(${r})`
                : e.type + "(" + slots.join(",") + ")";
      })
      .join("");
  }
  var Gs = {
    "⏨": "×10^",
    "÷ℛ": "÷R",
    Simp: "▶Simp",
    "(E)": "E",
    "^(2)": "\xB2",
    "^(-1)": "\u207B\xB9",
    "asin(": "sin\u207B\xB9(",
    "acos(": "cos\u207B\xB9(",
    "atan(": "tan\u207B\xB9(",
    "sqrt(": "\u221A(",
    nPr: "P",
    nCr: "C",
    "\xD710^": "\xD710^",
  };
  function recurringDigit(html) {
    return '<span class="recurring-digit" style="position:relative">' + html +
      '<i aria-hidden="true" style="position:absolute;top:.025em;left:42%;width:.105em;height:.105em;border-radius:50%;background:currentColor"></i></span>';
  }
  function Ks(n, e = null, r = 0, o = !1, a = {}) {
    let l = '<span class="cursor' + (o === "wrap" ? " wrap" : o ? " block" : "") + '"></span>';
    function c(s, recurring = false) {
      let t = "";
      return (
        s.forEach((i, u) => {
          if ((s === e && u === r && (t += l), typeof i == "string")) {
            const value = ie(a[i] || Gs[i] || (i.startsWith("@") ? i.slice(1, -1) :
              /^\$[A-Fxyz]$/.test(i) ? i.slice(1) : i));
            t += recurring && (!u || u === s.length - 1) ? recurringDigit(value) : value;
            return;
          }
          let [f, d, m] = i.slots.map((slot) => c(slot, i.type === "recur"));
          switch (i.type) {
            case "recur":
              t += f;
              break;
            case "frac":
              t += Wn(f, d);
              break;
            case "mixed":
              t += f + Wn(d, m);
              break;
            case "sqrt":
              t += mn(f);
              break;
            case "root":
              t += mn(d, f);
              break;
            case "pow":
              t += Qn(f);
              break;
            case "sci":
            case "exp":
              t += "\xD710" + Qn(f);
              break;
            case "log":
              t += "log<sub>" + f + "</sub>(" + d + ")";
              break;
            case "abs":
              t += "|" + f + "|";
              break;
            case "diff":
              t += Wn("d", "dx") + "(" + f + ")\u2502<sub>x=" + d + "</sub>";
              break;
            default: {
              let h = { sum: "\u03A3", prod: "\u03A0", integral: "\u222B" }[i.type];
              t += `<span class="bounds"><small>${m}</small>${h}<small>${h === "\u222B" ? "" : "x="}${d}</small></span>${h === "\u222B" ? f + "dx" : "(" + f + ")"}`;
            }
          }
        }),
        s === e && r === s.length && (t += l),
        !s.length && s !== n && (t += '<span class="hole"></span>'),
        s === e && n !== e ? '<span class="active-slot">' + t + '</span>' : t
      );
    }
    const view = c(n);
    return e && n !== e ? '<span class="template-focus">' + view + '</span>' : view;
  }
  // Convert a position in the parser's flat input back to a slot in a
  // textbook template. Derive separators from In() so fractions, totals
  // and exponents all use exactly the same coordinates as the evaluator.
  function locateInput(editor, target) {
    const width = (s) => s.replaceAll(" ", "").replaceAll("√", "sqrt").length;
    function visit(row, offset, parents) {
      let i = 0;
      for (; i < row.length; i++) {
        const item = row[i];
        if (typeof item !== "string") {
          const fields = In([{ type: item.type, slots: item.slots.map(() => ["|"]) }]).split("|");
          let start = offset;
          for (let slot = 0; slot < item.slots.length; slot++) {
            const child = item.slots[slot];
            start += width(fields[slot]);
            const end = start + width(In(child));
            if (target >= start && target <= end)
              return visit(child, start, [...parents, { row, i, slot }]);
            start = end;
          }
        }
        const end = offset + width(In([item]));
        if (target < end) break;
        offset = end;
      }
      Object.assign(editor, { row, pos: i, parents, wrap: false });
    }
    visit(editor.root, 0, []);
  }
  var fe = class {
    constructor(e = []) {
      (this.root = structuredClone(e)),
        (this.row = this.root),
        (this.pos = this.row.length),
        (this.parents = []),
        (this.overwrite = !1);
    }
    view(e, r = !0) {
      return Ks(this.root, r ? this.row : null, this.pos, this.wrap ? "wrap" : this.overwrite, e);
    }
    snapshot() {
      // Clone the graph once so the cursor and its parent stack still point
      // into the cloned expression. Never include the prior undo state.
      const { root, row, parents, pos } = this;
      return structuredClone({ root, row, parents, pos });
    }
    undo() {
      if (!this.previous) return;
      const next = this.snapshot();
      Object.assign(this, this.previous);
      this.previous = next;
      this.wrap = false;
    }
    wrapArgument(key) {
      const first = this.row[this.pos];
      if (first === undefined) return false;
      let end = this.pos + 1;
      if (typeof first === "string") {
        if (/^[0-9.]$/.test(first)) {
          while (/^[0-9.]$/.test(this.row[end])) end++;
        } else if (first.endsWith("(")) {
          let depth = 1;
          while (depth && end < this.row.length) {
            const token = this.row[end++];
            if (typeof token === "string" && token.endsWith("(")) depth++;
            if (token === ")") depth--;
          }
          if (depth) return false;
        } else if (!/^(?:[A-Fxyzπei]|Ans|\(E\)|k_\d+_)$/.test(first)) return false;
      }
      const arg = this.row.slice(this.pos, end);
      if (["sqrt", "abs", "frac", "integral", "diff", "sum", "prod", "root", "log"].includes(key)) {
        const slots = Array.from({ length: vi[key] }, () => []);
        const slot = key === "root" || key === "log" ? 1 : 0;
        slots[slot] = arg;
        if (this.parents.length >= 12) throw Error("Stack ERROR");
        this.row.splice(this.pos, arg.length, { type: key, slots });
        if (slots.length > 1) this.enter(this.pos, 1 - slot);
        else this.pos++;
        return true;
      }
      if (/^(?:a?(?:sin|cos|tan)h?|ln|log|exp|cbrt|f|g)\($/.test(key)) {
        this.row.splice(this.pos, arg.length, key, ...arg, ")");
        this.pos += arg.length + 2;
        return true;
      }
      return false;
    }
    get text() {
      return In(this.root);
    }
    get empty() {
      return !this.root.length;
    }
    insert(e) {
      if (this.text.length > 400) throw Error("Stack ERROR");
      this.row.splice(this.pos, this.overwrite ? 1 : 0, e), this.pos++;
    }
    enter(e, r, o = !1) {
      if (this.parents.length >= 12) throw Error("Stack ERROR");
      this.parents.push({ row: this.row, i: e, slot: r }),
        (this.row = this.row[e].slots[r]),
        (this.pos = o ? this.row.length : 0);
    }
    leave(e) {
      let r = this.parents.pop();
      r && ((this.row = r.row), (this.pos = r.i + (e ? 1 : 0)));
    }
    horiz(e) {
      this.wrap = false;
      if (e ? this.pos < this.row.length : this.pos > 0) {
        let r = e ? this.pos : this.pos - 1,
          o = this.row[r];
        typeof o == "string" ? (this.pos += e ? 1 : -1) : this.enter(r, e ? 0 : o.slots.length - 1, !e);
      } else if (this.parents.length) {
        let { i: r, row: o, slot: a } = this.parents.at(-1),
          l = a + (e ? 1 : -1);
        this.leave(e), o[r].slots[l] && this.enter(r, l, !e);
      } else this.pos = e ? 0 : this.row.length;
    }
    vertical(e) {
      this.wrap = false;
      if (!this.parents.length) return !1;
      let { i: r, row: o, slot: a } = this.parents.at(-1),
        l = o[r],
        c = this.pos,
        s = a + (["integral", "sum", "prod"].includes(l.type) ? -e : e);
      return (
        l.slots[s]
          ? (this.leave(!0), this.enter(r, s), (this.pos = Math.min(this.row.length, c)))
          : l.type === "pow" && e > 0 && this.leave(!0),
        !0
      );
    }
    del() {
      if (this.pos > 0) {
        let e = this.row[this.pos - 1];
        if (typeof e == "string") {
          this.row.splice(--this.pos, 1);
          return;
        }
        if (e.slots.some((r) => r.length)) {
          this.horiz(!1);
          return;
        }
        this.row.splice(--this.pos, 1);
      } else if (this.parents.length) {
        let { i: e, row: r } = this.parents.at(-1),
          o = r[e];
        this.leave(!1), this.row.splice(e, 1, ...o.slots.flat());
      }
    }
    input(e, r = !1) {
      if (!r) this.overwrite = false;
      if (e === "INS") {
        if (r) this.overwrite = !this.overwrite;
        else this.wrap = !this.wrap && this.pos < this.row.length;
        return;
      }
      if (this.wrap) {
        this.wrap = false;
        if (!r && this.wrapArgument(e)) return;
      }
      if (e === "del") {
        this.del();
        return;
      }
      if (
        (e === "sq" && (e = "^(2)"),
        e === "inv" && (e = "^(-1)"),
        e === "neg" && (e = "\u2212"),
        e === "log10" && (e = "log("),
        !(e in vi))
      ) {
        this.insert(e);
        return;
      }
      if (r) {
        this.insert({ frac: "┘", mixed: "┘", pow: "^", exp: "\xD710^", sci: "⏨" }[e] || e + "(");
        return;
      }
      let o = Array.from({ length: vi[e] }, () => []),
        a = 0;
      if (["frac", "mixed", "root"].includes(e) && this.pos) {
        let l = this.pos,
          c = 0;
        for (; l; ) {
          let s = this.row[l - 1];
          if (!c && ["+", "\u2212", "\xD7", "\xF7", "÷R", "÷ℛ", "=", ",", "\u2220", "nCr", "nPr"].includes(s)) break;
          if (typeof s == "string" && s.endsWith("(")) {
            if (!c) break;
            c--;
          }
          s === ")" && c++, l--;
        }
        l < this.pos && ((o[0] = this.row.splice(l, this.pos - l)), (this.pos = l), (a = 1));
      }
      this.insert({ type: e, slots: o }), this.enter(this.pos - 1, a);
    }
  };
  var ee = "Syntax ERROR",
    ft = dn.acos(-1),
    Nr = { Degree: ft.div(180), Radian: T(1), Gradian: ft.div(200) },
    Js = ["sin", "cos", "tan", "asin", "acos", "atan"],
    lt = {
      "+": 10,
      "\u2212": 10,
      "\xD7": 20,
      "\xF7": 20,
      "÷R": 20,
      "⏨": 60,
      mod: 20,
      "•": 21,
      nPr: 25,
      nCr: 25,
      "\u2220": 29,
      "┘": 36,
      "ŷ": 50,
      "x̂": 50,
      "x̂₁": 50,
      "x̂₂": 50,
      "→t": 50,
      "^": 40,
      "!": 50,
      "%": 50,
      "\xB0": 50,
      ʳ: 50,
      "\u1D4D": 50,
      "\xB0\u2032\u2033": 50,
      and: 5,
      or: 4,
      xor: 4,
      xnor: 4,
    },
    Ws = /^(•|nCr|nPr|÷R(?![a-z(])|÷ℛ|mod|and|or|xor|xnor|@[^@]+@|ŷ|x̂[₁₂]?|→t)/,
    wi =
      "sin cos tan asin acos atan sinh cosh tanh asinh acosh atanh abs arg conj Re Im sqrt cbrt exp ln log root f g integral diff sum prod RanInt gcd lcm Rnd RndFix Int Intg Pol Rec not neg modulo Trn det Ref Rref Dot Angle UnitV Identity P Q R".split(
        " ",
      ),
    Qs = /[π+\-−×÷^!%°ᵍʳ∠┘⏨(),]/u,
    Yn = /^(?:\d+(?:\.\d*)?|\.\d+)(?:E[+-]?\d+)?/;
  function Ys(n, e) {
    let r = n
        .replaceAll(" ", "")
        .replaceAll("*", "\xD7")
        .replaceAll("/", "\xF7")
        .replaceAll("\u2212", "-")
        .replaceAll("\u221A", "sqrt"),
      o = [];
    const length = r.length;
    for (; r.length; ) {
      let a = r.match(Ws)?.[0];
      !a &&
        e &&
        ((a = r.match(/^(?:not|neg|xnor|Ans|\$[A-Fxyz]|[dhbo][A-F0-9]+|[A-F0-9]+|[()+*×÷\-])/)?.[0]), A(a, ee)),
        a ||
          (a =
            r.match(/^\d*\.\d*recur\(\d+\)/)?.[0] ||
            r.match(Yn)?.[0] ||
            wi.find((l) => r.startsWith(l + "(")) ||
            r.match(/^(?:Mat|Vct)(?:Ans|[A-D])|^Ans|^Ran#|^k_[0-9]+_|^°′″/)?.[0]),
        !a && (/[A-Fxyzie]/.test(r[0]) || Qs.test(r[0])) && (a = r[0]),
        a || invalidAt(length - r.length + 1),
        o.push(a === "-" ? "\u2212" : a === "÷ℛ" ? "÷R" : a),
        (r = r.slice(a.length));
    }
    return o;
  }
  function invalidAt(offset) {
    throw Object.assign(new Error(ee), { offset });
  }
  function qn(n, e = 0) {
    let r = Ys(n, e),
      o = 0,
      a = () => r[o],
      l = () => r[o++],
      c = (i) => i === void 0 || i === ")" || i === ",";
    const ends = [0];
    for (const token of r) ends.push(ends.at(-1) + token.length);
    function s(i = 0) {
      let u = l(),
        f;
      // Empty textbook fields end immediately before the generated delimiter.
      if (u === ")" || u === ",") invalidAt(ends[o - 1]);
      if ((A(u !== void 0, ee), u === "\u2212" || u === "+"))
        f = { op: "sign", neg: u === "\u2212", a: s(35) };
      else if (u === "(") (f = s()), a() !== void 0 && A(l() === ")", ee);
      else if (e && /^\$[A-Fxyz]$/.test(u)) f = { op: "sym", name: u.slice(1) };
      else if (e && /^[dhbo]?[0-9A-F]+$/.test(u)) {
        let d = { d: 10, h: 16, b: 2, o: 8 }[u[0]],
          m = d || e;
        d && (u = u.slice(1)),
          A(
            u.split("").every((h) => parseInt(h, 16) < m),
            ee,
          ),
          (f = { op: "num", n: T(Xs(parseInt(u, m), m)) });
      } else if (/^\d*\.\d*recur\(/.test(u)) {
        const [, whole, prefix, period] = u.match(/^(\d*)\.(\d*)recur\((\d+)\)$/);
        // A single division avoids premature rounding of leading zeroes and repeating nines.
        A(u.length < 500, "Stack ERROR");
        const scale = 10n ** BigInt(prefix.length), nines = 10n ** BigInt(period.length) - 1n;
        const numerator = BigInt((whole || "0") + prefix) * nines + BigInt(period);
        f = { op: "num", n: T(String(numerator)).div(String(scale * nines)) };
      } else if (Yn.test(u)) f = { op: "num", n: T(u) };
      else if (a() === "(" && wi.includes(u)) {
        l();
        let d = [];
        if (!c(a())) for (d.push(s()); a() === ","; ) l(), d.push(s());
        else invalidAt(ends[o]);
        a() !== void 0 && A(l() === ")", ee), (f = { op: "call", name: u, args: d });
      } else A(!c(u) && !(u in lt), ee), (f = { op: "sym", name: u });
      f.end ??= ends[o];
      for (; !c(a()); ) {
        let d = a(),
          m = !(d in lt),
          h = m ? 30 : lt[d];
        if (h < i) break;
        if (d === "⏨") {
          // Scientific notation binds its mantissa and signed exponent before
          // multiplication, division and powers. LineI omits the slot delimiters.
          l();
          const slot = a() === "(";
          if (slot) l();
          const sign = a() === "−" || a() === "+" ? l() : "+";
          if (!/^\d{1,2}$/.test(a() || "")) invalidAt(ends[o]);
          const exponent = +l() * (sign === "−" ? -1 : 1);
          if (slot && a() !== ")") invalidAt(ends[o]);
          if (slot) l();
          f = { op: "×", a: f, b: { op: "num", n: T("1E" + exponent), end: ends[o] }, end: ends[o] };
          continue;
        }
        if (d === "┘") {
          // LineI uses a dedicated separator. A second separator makes the
          // first operand the whole-number component, even under unary minus.
          l();
          const part = s(h + 1);
          if (a() === "┘") {
            l();
            f = { op: "+", a: f, b: { op: "÷", a: part, b: s(h + 1) } };
            A(a() !== "┘", ee);
          } else f = { op: "÷", a: f, b: part };
          f.end = ends[o];
          continue;
        }
        if (m && f.op === "num" && Yn.test(d)) invalidAt(ends[o] + 1);
        if ((m ? (d = "\xD7") : l(), h === 50))
          if (d === "\xB0\u2032\u2033" && Yn.test(a() || "")) {
            let p = [f];
            for (
              ;
              p.length < 3 &&
              Yn.test(a() || "") &&
              (p.push(r[o + 1] === "⏨" ? s(51) : { op: "num", n: T(l()) }), a() === "\xB0\u2032\u2033");

            )
              l();
            f = { op: "call", name: "dms", args: p };
          } else f = { op: d, a: f };
        // A completed exponent slot is a group. Only operators inside the
        // slot belong to its exponent. Following powers and postfix keys
        // operate on the completed result, e.g. 2²! = (2²)!.
        else f = { op: d, a: f, b: s(d === "^" ? 51 : h + 1) };
        f.end = ends[o];
      }
      return f;
    }
    try {
      const tree = s();
      if (o !== r.length) invalidAt(ends[o + 1]);
      return tree;
    } catch (error) {
      error.offset ??= ends[Math.min(o, r.length)];
      throw error;
    }
  }
  function Xs(n, e) {
    return A(n < 2 ** 32 && n >= -(2 ** 31)), e === 10 ? n : n >= 2 ** 31 ? n - 2 ** 32 : n;
  }
  function Xn(n, e) {
    return (
      (n = Math.trunc(+n)),
      A(n < 2 ** 31 && n >= -(2 ** 31)),
      e === 10 ? String(n) : (n >>> 0).toString(e).toUpperCase().padStart({ 2: 32, 8: 11, 16: 8 }[e], "0")
    );
  }
  var Se = (n) => (n instanceof x ? n : new x(+n)),
    De = (n) => (A(!(n instanceof x) || n.im === 0), n instanceof x ? T(n.re) : T(n));
  function Rr(n) {
    return n instanceof x
      ? (A(n.isFinite() && (cnII ? n.abs() <= 9.999999999e99 : n.abs() < 1e100)),
        Math.abs(n.im) < 1e-99
          ? T(n.re)
          : Math.abs(n.re) < 1e-99
            ? new x(0, n.im)
            : n)
      : Array.isArray(n)
        ? (n.flat().forEach(te), n)
        : (A(n.isFinite() && (cnII ? n.abs().lte("9.999999999e99") : n.abs().lt("1e100"))), n.abs().lt("1e-99") ? T(0) : n);
  }
  // Reconstruct provenance from integer leaves only. Never infer a
  // denominator from the decimal approximation of a transcendental or Ans.
  function exactExponent(node, context) {
    A(node);
    if (node.op === "num" || node.op === "sym") {
      const value = node.op === "num" ? node.n : context[node.name];
      A(value != null && !(value instanceof x) && !Array.isArray(value));
      const integer = T(value);
      A(integer.isInteger() && integer.abs().lte(Number.MAX_SAFE_INTEGER));
      return rational(BigInt(+integer));
    }
    if (node.op === "sign") {
      const { p, q } = exactExponent(node.a, context);
      return rational(node.neg ? -p : p, q);
    }
    A(["+", "−", "×", "÷"].includes(node.op));
    return fractionOp(node.op, exactExponent(node.a, context), exactExponent(node.b, context));
  }
  function negativeBasePower(base, tree, context) {
    const exponent = exactExponent(tree, context);
    A(exponent.q % 2n === 1n);
    const result = base.abs().pow(decimalRatio(exponent));
    return exponent.p % 2n ? result.neg() : result;
  }
  function complexIntegerPower(value, power) {
    A(power.abs().lt(1e10));
    let exponent = Math.abs(+power);
    let factor = value, result = new x(1, 0);
    if (power.lt(0)) factor = rectangularArithmetic("div", result, value);
    while (exponent) {
      if (exponent % 2) result = rectangularArithmetic("mul", result, factor);
      exponent = Math.floor(exponent / 2);
      if (exponent) factor = rectangularArithmetic("mul", factor, factor);
    }
    return result;
  }
  function rectangularArithmetic(operation, left, right) {
    // The complex library stores Number components. Evaluate both products
    // of a component in decimal before subtraction so proportional inputs
    // cannot create a spurious imaginary part through binary round-off.
    const parts = value => value instanceof x ? [T(value.re), T(value.im)] : [T(value), T(0)];
    const [a, b] = parts(left), [c, d] = parts(right);
    if (operation === "add") return new x(+a.add(c), +b.add(d));
    if (operation === "sub") return new x(+a.sub(c), +b.sub(d));
    if (operation === "mul") return new x(+a.mul(c).sub(b.mul(d)), +a.mul(d).add(b.mul(c)));
    const denominator = c.mul(c).add(d.mul(d));
    A(!denominator.isZero());
    return new x(+a.mul(c).add(b.mul(d)).div(denominator),
                 +b.mul(c).sub(a.mul(d)).div(denominator));
  }
  function ct(n, e, r, o, exponentTree) {
    if (n === "•") return di("Dot", e, r);
    if (Array.isArray(e) || Array.isArray(r)) return ci(n, e, r);
    if (n === "\u2220") {
      A(o.complex);
      return new x(+e * realTrig("cos", r, o), +e * realTrig("sin", r, o));
    }
    if (
      (n === "^" && e.lt?.(0) && !r.isInteger?.() && o.complex && (e = Se(e)),
      e instanceof x || r instanceof x)
    ) {
      let a = { "+": "add", "\u2212": "sub", "\xD7": "mul", "\xF7": "div", "^": "pow" }[n];
      if (a === "pow" && r.isInteger?.()) return complexIntegerPower(Se(e), r);
      A(a, ee);
      if (a !== "pow") return rectangularArithmetic(a, e, r);
      // Use the stable rectangular square root for both spellings. The
      // polar routine loses tiny components next to the negative real axis.
      if (r instanceof dn && r.mul(2).isInteger() && r.abs().lt("9999999999.5")) {
        const base = Se(e), root = base.sqrt();
        if (r.abs().eq("0.5")) return r.lt(0) ? rectangularArithmetic("div", T(1), root) : root;
        return rectangularArithmetic("mul", complexIntegerPower(base, r.floor()), root);
      }
      return Se(e).pow(Se(r));
    }
    switch (n) {
      case "+":
        return e.add(r);
      case "\u2212":
        return e.sub(r);
      case "\xD7":
        return e.mul(r);
      case "\xF7":
      case "÷R":
        return o.base ? e.div(r).trunc() : e.div(r);
      case "^":
        if (e.lt(0) && !r.isInteger()) return negativeBasePower(e, exponentTree, o);
        return A(!e.isZero() || !r.isZero()), e.pow(r);
      case "mod":
        return e.mod(r);
      case "nCr":
      case "nPr": {
        let a = Q(e, 0, cnII ? 9999999999 : 1e10),
          l = Q(r, 0, a),
          c = n === "nCr" ? Math.min(l, a - l) : l;
        A(c <= 500);
        let s = T(1), numerator = T(1);
        for (let t = 1; t <= c; t++) {
          numerator = numerator.mul(a - t + 1);
          if (cnII) A(numerator.lt("1e100"));
          s = s.mul(a - t + 1).div(n === "nCr" ? t : 1);
        }
        return s;
      }
      case "and":
        return T(+e & +r);
      case "or":
        return T(+e | +r);
      case "xor":
        return T(+e ^ +r);
      case "xnor":
        return T(~(+e ^ +r));
    }
    throw Error(ee);
  }
  // Check input limits in the selected unit, before conversion to radians.
  // Classify exact quarter turns first so large odd multiples of 90 degrees
  // cannot become finite tangents through multiplication by a rounded pi.
  function realTrig(name, value, context, argument, depth) {
    const unit = context.angle || "Degree";
    const angle = De(value);
    const limit = { Degree: 9e9, Radian: "157079632.7", Gradian: 1e10 }[unit];
    A(angle.abs().lt(limit));
    const step = unit === "Radian" ? context.π.div(2) : T(unit === "Gradian" ? 100 : 90);
    const turns = angle.div(step).round();
    const delta = angle.sub(turns.mul(step));
    // The subtraction may already have lost the supplied offset, e.g.
    // tan(90 - 10^-30). Replay the argument before deciding it is a pole.
    if (argument && !context.refining && !turns.isZero() && argument.op !== "sym" &&
        (delta.isZero() || delta.e <= angle.e - 14) &&
        (unit === "Radian" || argument.op !== "num") &&
        canRefine(argument)) {
      return refinedReal({ op: "call", name, args: [argument] }, context, depth, argument, name);
    }
    const quadrant = ((+turns % 4) + 4) % 4;
    // In Radian mode a product such as 3*pi/2 can differ by a few
    // last-place units at the configured Decimal precision.
    if (delta.isZero() || (unit === "Radian" && !turns.isZero() &&
        delta.abs().lte(T(10).pow(angle.e - dn.precision + 2)))) {
      if (name === "tan") {
        A(quadrant % 2 === 0);
        return T(0);
      }
      return T((name === "sin" ? [0, 1, 0, -1] : [1, 0, -1, 0])[quadrant]);
    }
    // Convert only the reduced angle (at most π/4). A reciprocal tangent
    // avoids subtracting almost equal numbers when close to an odd π/2.
    if (context.refining) A((context.budget.n -= 8192) > 0, "Time Out");
    const reduced = delta.mul(context.rad);
    if (name === "tan") return quadrant % 2 ? T(-1).div(reduced.tan()) : reduced.tan();
    const phase = (quadrant + (name === "cos" ? 1 : 0)) % 4;
    const magnitude = phase % 2 ? reduced.cos() : reduced.sin();
    return phase >= 2 ? magnitude.neg() : magnitude;
  }
  // A polynomial is stored as ascending integer coefficients with one
  // positive denominator. Bound every subexpression before using identities.
  // The denominator bound also prevents a nonzero term rounding to zero.
  function seriesPolynomial(tree, env, depth, start, end) {
    const radius = BigInt(Math.max(1, Math.abs(start), Math.abs(end)));
    const maxDegree = 12, maxTerm = 9999999999n * 10n ** 90n;
    function bounded(p, q) {
      if (q > 10n ** 99n) return null;
      let bound = 0n;
      for (let i = p.length - 1; i >= 0; i--)
        bound = bound * radius + (p[i] < 0n ? -p[i] : p[i]);
      return bound <= maxTerm * q ? { p, q } : null;
    }
    function product(a, b) {
      const size = a.p.length + b.p.length - 1;
      if (size > maxDegree + 1) return null;
      const p = Array(size).fill(0n);
      for (let i = 0; i < a.p.length; i++)
        for (let j = 0; j < b.p.length; j++) p[i+j] += a.p[i] * b.p[j];
      return bounded(p, a.q * b.q);
    }
    function checkNonzero(p) {
      if (p.length > 2) return;
      if (!p[1]) return A(p[0] !== 0n);
      const root = -p[0] / p[1];
      A(p[0] % p[1] !== 0n || root < start || root > end);
    }
    // A nested sum binds a fresh x only inside its body. Its bounds still
    // refer to the enclosing x. Admit only affine limits built from exact
    // integers, checking the intermediate values fit the usual precision.
    function affineLimit(node) {
      A(--env.budget.n > 0, "Time Out");
      if (node.op === "sym" && node.name === "x") return [0n, 1n];
      if (node.op === "num" || (node.op === "sym" && /^(?:[A-Fyz]|Ans)$/.test(node.name))) {
        const value = je(node, env, depth);
        return value instanceof dn && value.isInteger() && value.abs().lt("1e27")
          ? [BigInt(value.toFixed()), 0n] : null;
      }
      if (!["+", "−", "×", "÷", "^", "sign"].includes(node.op)) return null;
      const a = affineLimit(node.a);
      if (!a) return null;
      if (node.op === "sign") return node.neg ? [-a[0], -a[1]] : a;
      const b = affineLimit(node.b);
      if (!b || (node.op === "×" && a[1] && b[1])) return null;
      let line;
      if (node.op === "^") {
        if (a[1] || b[1] || b[0] < 0n || b[0] > 26n) return null;
        A(a[0] !== 0n || b[0] !== 0n);
        line = [a[0] ** b[0], 0n];
      } else if (node.op === "÷") {
        if (b[1]) return null;
        A(b[0] !== 0n);
        if (a.some(v => v % b[0])) return null;
        line = a.map(v => v / b[0]);
      } else if (node.op === "×") line = [a[0]*b[0], a[0]*b[1]+a[1]*b[0]];
      else line = a.map((v,i) => node.op === "+" ? v + b[i] : v - b[i]);
      return [start,end].every(x => {
        const v = line[0] + BigInt(x)*line[1];
        return -(10n ** 27n) < v && v < 10n ** 27n;
      }) ? line : null;
    }
    function coefficient(value) {
      if (!(value instanceof dn) || !value.isFinite() || value.abs().gte("1e100") || value.dp() > 99) return null;
      return bounded([BigInt(value.toFixed().replace(".", ""))], 10n ** BigInt(value.dp()));
    }
    function nestedSum([body, lower, upper]) {
      const a = affineLimit(lower), b = affineLimit(upper);
      if (!a || !b) return null;
      A(depth < 12, "Stack ERROR");
      const lo = x => a[0] + BigInt(x)*a[1], hi = x => b[0] + BigInt(x)*b[1];
      // For affine bounds, valid endpoints imply every intermediate interval
      // is ordered and in range. Check whether adjacent intervals touch or
      // overlap before relying on the interval envelope to report poles.
      for (const x of [start,end])
        A(lo(x) >= -9999999999n && lo(x) <= hi(x) && hi(x) <= 9999999999n);
      const gaps = end > start && [start,end-1].some(x =>
        hi(x)+1n < lo(x+1) || hi(x+1)+1n < lo(x));
      const min = Math.min(Number(lo(start)), Number(lo(end)));
      const max = Math.max(Number(hi(start)), Number(hi(end)));
      const fixed = !a[1] && !b[1];
      let inner;
      try {
        inner = seriesPolynomial(body, env, depth+1, min, max);
      } catch (error) {
        if (gaps && error.message === "Math ERROR") return null;
        throw error;
      }
      // A rectangular domain can also reuse a supported closed form
      // (harmonic, trigonometric or geometric). Never evaluate an arbitrary
      // body just once: this would incorrectly freeze random function calls.
      if (!inner && fixed && (body.op === "÷" || body.op === "^" ||
          (body.op === "call" && ["sin", "cos"].includes(body.name)))) {
        const result = directSeries(body, env, depth+1, min, max, true);
        return result == null ? null : coefficient(Rr(result));
      }
      if (!inner) return null;
      const degree = fixed ? 0 : inner.p.length;
      A((env.budget.n -= 16 * (degree+1) * inner.p.length ** 2) > 0, "Time Out");
      // A degree-d polynomial has a degree-(d+1) discrete antiderivative.
      // Recover its composition with the two limits in Newton's basis.
      // These differences evaluate the algebraic power-sum identity, never
      // the user's expression outside its validated domain.
      const diff = z(degree+1).map(i => powerSumNumerator(inner.p, lo(i), hi(i)));
      for (let j = 1; j <= degree; j++)
        for (let i = degree; i >= j; i--) diff[i] -= diff[i-1];
      let p = [diff[degree]], q = 1n;
      for (let j = degree-1; j >= 0; j--) {
        q *= BigInt(j+1);
        p = z(p.length+1).map(i => (p[i-1] ?? 0n) - BigInt(j)*(p[i] ?? 0n));
        p[0] += diff[j]*q;
      }
      while (p.length > 1 && p.at(-1) === 0n) p.pop();
      if (p.length > maxDegree+1) return null;
      // Reduce the common factorial left by the basis conversion.
      const divisor = p.reduce((d,v) => d/rational(v,d).q, q);
      return bounded(p.map(v => v/divisor), inner.q * (q/divisor));
    }
    function read(node) {
      A(--env.budget.n > 0, "Time Out");
      if (node.op === "call" && node.name === "sum" && node.args.length === 3)
        return nestedSum(node.args);
      if (node.op === "sym" && node.name === "x") return { p: [0n, 1n], q: 1n };
      if (node.op === "num" || (node.op === "sym" && /^(?:[A-Fyzeπ]|Ans)$/.test(node.name))) {
        return coefficient(je(node, env, depth));
      }
      if (!["sign", "+", "−", "×", "÷", "^"].includes(node.op)) return null;
      const a = read(node.a);
      if (!a) return null;
      if (node.op === "sign") return node.neg ? { p:a.p.map(v => -v), q:a.q } : a;
      const b = read(node.b);
      if (!b) return null;
      if (node.op === "×") return product(a, b);
      if (node.op === "^") {
        // Zero and negative powers may have singularities inside the interval.
        if (b.p.length !== 1 || b.p[0] % b.q) return null;
        const power = Number(b.p[0] / b.q);
        if (power <= 0) checkNonzero(a.p);
        if (power === 0 && a.p.length <= 2) return {p:[1n], q:1n};
        if (power < 1 || power > maxDegree) return null;
        let value = a;
        for (let i = 1; value && i < power; i++) value = product(value, a);
        return value;
      }
      if (node.op === "÷") {
        // Never cancel an x-dependent denominator, even if the numerator is 0.
        checkNonzero(b.p);
        if (b.p.length !== 1) return null;
        const d = b.p[0];
        return bounded(a.p.map(v => v * (d < 0n ? -b.q : b.q)), d < 0n ? -a.q*d : a.q*d);
      }
      const sign = node.op === "+" ? 1n : -1n;
      const p = z(Math.max(a.p.length, b.p.length)).map(i =>
        (a.p[i] ?? 0n) * b.q + sign * (b.p[i] ?? 0n) * a.q);
      return bounded(p, a.q * b.q);
    }
    return read(tree);
  }
  function powerSumNumerator(p, start, end) {
    // Telescope (x+1)^(k+1) - x^(k+1), solving for each successive
    // power sum. All arithmetic through the final cancellation is exact.
    const lo = BigInt(start), hi = BigInt(end) + 1n, sums = [];
    let total = 0n;
    for (let k = 0; k < p.length; k++) {
      const n = BigInt(k+1);
      let delta = hi ** n - lo ** n, binomial = 1n;
      for (let j = 0; j < k; j++) {
        delta -= binomial * sums[j];
        binomial = binomial * (n - BigInt(j)) / BigInt(j+1);
      }
      sums[k] = delta / n;
      total += p[k] * sums[k];
    }
    return total;
  }
  function sumPolynomial({p, q}, start, end) {
    const total = powerSumNumerator(p, start, end);
    return total % q === 0n ? T(String(total / q)) : decimalRatio({p:total, q});
  }
  // Put the largest term first. The common ratio then has magnitude <= 1,
  // even for decreasing exponents or bases between -1 and 1.
  const SeriesDecimal = dn.clone({ precision: 140 });
  function sumGeometric(base, first, last, step, count) {
    const magnitude = base.abs();
    if (base.isZero()) {
      A(Math.min(first, last) > 0);
      return T(0);
    }
    if (magnitude.eq(1)) {
      const terms = step % 2 && base.lt(0) ? count % 2 : count;
      return T(first % 2 && base.lt(0) ? -terms : terms);
    }
    const descending = magnitude.lt(1) ? step >= 0 : step <= 0;
    const head = base.pow(descending ? first : last);
    A(head.isFinite() && (cnII ? head.abs().lte("9.999999999e99") : head.abs().lt("1e100")));
    if (head.abs().lt("1e-99")) return T(0);
    const ratio = base.pow(descending ? step : -step);
    if (ratio.eq(1)) return T(head.toString()).mul(count);
    // Terms below the device's lower limit become zero individually.
    const retained = i => head.abs().mul(ratio.abs().pow(i)).gte("1e-99");
    if (!retained(count-1)) {
      let lo = 1, hi = count-1;
      while (lo < hi) {
        const mid = Math.floor((lo+hi)/2);
        if (retained(mid)) lo = mid+1;
        else hi = mid;
      }
      count = lo;
    }
    return T(head.mul(ratio.pow(count).sub(1)).div(ratio.sub(1)).toSD(dn.precision).toString());
  }
  // Only integral slopes and offsets reach this path. Reduce phases in the
  // selected unit before using the finite sine/cosine progression identity.
  function sumTrig(name, env, first, last, step, count) {
    const turn = env.angle === "Gradian" ? 400 : 360;
    A(Math.max(Math.abs(first), Math.abs(last)) < turn * 25000000);
    const d = (step % turn) / 2;
    const at = (fn, angle) => realTrig(fn, T(angle % turn), env);
    if (d === 0) return at(name, first).mul(count);
    return at(name, first % turn + (count-1) * d)
      .mul(at("sin", count * d)).div(at("sin", d));
  }
  function sumHarmonic(first, last) {
    // Euler–Maclaurin on the positive tail, with the small denominators
    // added directly. At 128 the first omitted term is below 4e-38.
    const low = Math.min(first, last), high = Math.max(first, last);
    A(low > 0 || high < 0);
    let a = low > 0 ? low : -high;
    const b = (low > 0 ? high : -low) + 1;
    const one = new SeriesDecimal(1);
    let result = new SeriesDecimal(0);
    while (a < 128) result = result.add(one.div(a++));
    const u = one.div(a), v = one.div(b);
    result = result.add(u.mul(b).ln()).add(u.sub(v).div(2));
    const factors = [[1,12],[-1,120],[1,252],[-1,240],[1,132],[-691,32760],[1,12],[-3617,8160]];
    for (const [i, [p,q]] of factors.entries()) {
      const k = 2*(i+1);
      result = result.add(u.pow(k).sub(v.pow(k)).mul(p).div(q));
    }
    return T((low < 0 ? result.neg() : result).toSD(dn.precision).toString());
  }
  function seriesTermNodes(node) {
    if (node.op === "call") return 1 + node.args.reduce((n, arg) => n + seriesTermNodes(arg), 0);
    return 1 + (node.a ? seriesTermNodes(node.a) : 0) + (node.b ? seriesTermNodes(node.b) : 0);
  }
  function directSeries(node, env, depth, start, end, isSum) {
    if (env.base) return null;
    A(depth <= 12, "Stack ERROR");
    const count = end - start + 1;
    const polynomial = tree => seriesPolynomial(tree, env, depth, start, end);
    const reciprocal = node.op === "÷" && node.a.n?.eq(1) ? node.b :
      node.op === "^" && node.b.neg && node.b.a.n?.eq(1) ? node.a : null;
    if (isSum && reciprocal && count > 256) {
      const term = polynomial(reciprocal);
      if (term?.p.length === 2 && term.p[0] % term.q === 0n &&
          (term.p[1] === term.q || term.p[1] === -term.q)) {
        const value = k => Number((term.p[0]+term.p[1]*BigInt(k))/term.q);
        const first = value(start), last = value(end);
        if (Number.isSafeInteger(first) && Number.isSafeInteger(last)) {
          A((env.budget.n -= 4000) > 0, "Time Out");
          return sumHarmonic(first, last);
        }
      }
    }
    const trig = node.op === "call" && ["sin", "cos"].includes(node.name) &&
      node.args.length === 1 && env.angle !== "Radian";
    if (isSum && (trig || (node.op === "^" && node.b.op !== "num"))) {
      const affine = polynomial(trig ? node.args[0] : node.b);
      if (affine && affine.p.length <= 2 && affine.p.every(v => v % affine.q === 0n)) {
        const [c, m = 0n] = affine.p.map(v => v / affine.q);
        const first = Number(c + m * BigInt(start)), last = Number(c + m * BigInt(end));
        if (![first, last, Number(m)].every(Number.isSafeInteger)) return null;
        if (trig) {
          A((env.budget.n -= 200) > 0, "Time Out");
          return sumTrig(node.name, env, first, last, Number(m), count);
        }
        const scalar = polynomial(node.a);
        if (scalar?.p.length === 1) {
          // Charge for high-precision powers when called inside another sum.
          A((env.budget.n -= 1000 + 128 * Math.ceil(Math.log2(count))) > 0, "Time Out");
          const base = new SeriesDecimal(String(scalar.p[0])).div(String(scalar.q));
          return sumGeometric(base, first, last, Number(m), count);
        }
      }
    }
    const poly = polynomial(node);
    if (!poly) return null;
    if (isSum) {
      A((env.budget.n -= poly.p.length ** 2) > 0, "Time Out");
      return sumPolynomial(poly, start, end);
    }
    return poly.p.length === 1 ? decimalRatio({p:poly.p[0], q:poly.q}).pow(count) : null;
  }
  function Ss(n, e, r) {
    let { name: o, args: a } = n,
      l = e.rad;
    if (e.refining && !["sin", "cos", "tan"].includes(o)) {
      // At guard precision repeated transcendental calls are expensive.
      // Charge the existing work budget before starting the operation.
      e.budget.n -= ["abs", "sqrt", "cbrt"].includes(o) ? 256 : 8192;
      A(e.budget.n > 0, "Time Out");
    }
    if (o === "integral" || o === "diff") {
      const required = o === "diff" ? 2 : 3;
      A(a.length === required || a.length === required + 1, ee);
      const argument = (i) => De(je(a[i], e, r));
      const start = argument(1);
      const tol = a.length > required ? argument(required) : T(o === "diff" ? "1e-16" : "1e-10");
      A(tol.gte("1e-22"));
      const evaluate = (x) => De(je(a[0], { ...e, x }, r + 1));
      return o === "diff" ? derivativeAt(evaluate, start, tol) : gi(evaluate, start, argument(2), tol);
    }
    if (o === "sum" || o === "prod") {
      A(a.length === 3, ee);
      const lower = De(je(a[1], e, r)), upper = De(je(a[2], e, r));
      A(lower.isInteger() && upper.isInteger());
      const u = Q(lower, -9999999999, 9999999999), f = Q(upper, u, 9999999999);
      const direct = directSeries(a[0], e, r + 1, u, f, o === "sum");
      if (direct != null) return direct;
      const d = (h) => De(je(a[0], { ...e, x: T(h) }, r + 1));
      // Avoid a long synchronous loop if even the minimum node count will
      // exhaust the shared evaluation budget. More work is charged by je.
      A((f - u + 1) * seriesTermNodes(a[0]) < e.budget.n, "Time Out");
      let m = T(o === "sum" ? 0 : 1);
      for (let h = u; h <= f; h++) m = o === "sum" ? m.plus(d(h)) : m.mul(d(h));
      return m;
    }
    let c = a.map((u) => je(u, e, r)),
      [s, t, i] = c;
    if (["P", "Q", "R"].includes(o)) {
      A(c.length === 1 && e.statistics, ee);
      const z = te(s);
      if (o === "Q") return T(Math.sign(z) * normalInterval(0, Math.abs(z)));
      return T(normalTail(o === "R" ? z : -z));
    }
    if (o === "f" || o === "g") {
      A(e.def?.[o] && c.length === 1, "Definition ERROR");
      try { return je(e.def[o], { ...e, x: s }, r + 1); }
      catch (error) {
        // Positions in the definition are unrelated to those in the caller.
        error.offset = a[0].end;
        throw error;
      }
    }
    if (o === "RndFix") {
      A(c.length === 2, ee);
      A(De(t).isInteger());
      return De(s).toDecimalPlaces(Q(t, 0, 9));
    }
    if (o === "RanInt") {
      A(c.length === 2, ee);
      const u = Q(s, -9999999999, 9999999999);
      const f = Q(t, u + 1, 9999999999);
      A(f - u < 1e10);
      return T(u + Math.floor(Math.random() * (f - u + 1)));
    }
    if (o === "dms") return (e.extra.dms = !0), s.plus(t.div(60)).plus((i ?? T(0)).div(3600));
    // Near ±1 a rounded input can turn a log into zero, hide an invalid
    // domain, or cause an inverse function to report a spurious pole.
    if (!e.refining && ["ln", "log", "asin", "acos", "acosh", "atanh"].includes(o) &&
        c.some((value, idx) => value instanceof dn && value.abs().sub(1).abs().lte("1e-14") &&
          !["num", "sym"].includes(a[idx].op)) && canRefine(n)) return refinedReal(n, e, r);
    if (o === "log" && t !== void 0) return A(c.length === 2, ee), De(t).log(De(s));
    if (
      (A(
        c.length === (["root", "gcd", "lcm", "Pol", "Rec", "Dot", "Angle", "modulo"].includes(o) ? 2 : 1),
        ee,
      ),
      Array.isArray(s) || o === "Identity")
    ) {
      let u = di(o, s, t);
      return o === "Angle" ? u.div(l) : u;
    }
    if (o === "gcd" || o === "lcm") {
      const cap = cnII ? 9999999999 : 1e10, lower = cnII && o === "lcm" ? 0 : -cap;
      let u = Q(s, lower, cap),
        f = Q(t, lower, cap),
        d = fi(u, f);
      return o === "gcd" ? T(d) : d ? T(u).div(d).mul(f).abs() : T(0);
    }
    if (o === "Pol" || o === "Rec") {
      let u;
      if (o === "Pol") {
        u = [Math.hypot(+s, +t), Math.atan2(+t, +s) / l];
      } else {
        const radius = De(s);
        A(radius.gte(0) && radius.lte("9.999999999e99"));
        u = ["cos", "sin"].map((name) => +radius.mul(realTrig(name, t, e, a[1], r)));
      }
      return (
        (e.extra.pair = u),
        (e.extra.labels = o === "Pol" ? ["r", "\u03B8"] : ["x", "y"]),
        T(e.extra.pair[0])
      );
    }
    if (o === "root") {
      let u = De(s),
        f = De(t);
      return (
        A(!u.isZero()),
        f.lt(0) && u.isInteger() && !u.mod(2).isZero()
          ? f.neg().pow(T(1).div(u)).neg()
          : ct("^", f, T(1).div(u), e, { op: "÷", a: { op: "num", n: T(1) }, b: a[0] })
      );
    }
    if (o === "abs") return s instanceof x ? dn.hypot(s.re, s.im) : s.abs();
    if (o === "arg") {
      const value = Se(s);
      return dn.atan2(value.im || 0, value.re).div(l);
    }
    if (o === "conj") return Se(s).conjugate();
    if (o === "Re") return T(Se(s).re);
    if (o === "Im") return T(Se(s).im);
    if (o === "neg") return T(-s);
    if (o === "not") return T(~s);
    if (o === "Int") return s.trunc();
    if (o === "Intg") return s.floor();
    if (o === "modulo") return s.mod(t);
    if (o === "Rnd") return e.fix != null ? s.toDP(e.fix) : s.toSD(e.sig || 10);
    if (o === "exp") return s.exp();
    if (o === "log") return s.log(10);
    if (o === "ln") return s.ln();
    if (o === "sqrt") return s instanceof x || (e.complex && s.lt(0)) ? Se(s).sqrt() : s.sqrt();
    if (o === "cbrt") return s.cbrt();
    if (Js.includes(o)) {
      if (o.startsWith("a")) return De(s)[o]().div(l);
      return realTrig(o, s, e, a[0], r);
    }
    if (cnII && ["sinh", "cosh"].includes(o)) A(De(s).abs().lte("230.2585092"));
    if (cnII && ["asinh", "acosh"].includes(o)) A(De(s).abs().lte("4.999999999e99"));
    if (["sinh", "cosh", "tanh", "asinh", "acosh", "atanh"].includes(o)) return De(s)[o]();
    throw Error(ee);
  }
  function je(n, e, r) {
    try {
      return evaluateNode(n, e, r);
    } catch (error) {
      // Report the innermost failing operand, preserving the surrounding
      // expression and its edit history for a subsequent correction.
      error.offset ??= n.b?.end ?? n.args?.at(-1)?.end ?? n.end;
      throw error;
    }
  }
  // Check near-cancellation at higher precision before suppressing a residual.
  // Never use an absolute epsilon: tiny, genuinely non-zero operands must survive.
  function canRefine(node) {
    if (node.op === "num") return true;
    if (node.op === "sym") return node.name !== "Ran#" && !node.name.startsWith("@");
    if (node.op === "call")
      return ["sqrt", "cbrt", "ln", "log", "exp", "abs", "root", ...Js,
        "sinh", "cosh", "tanh", "asinh", "acosh", "atanh"].includes(node.name)
        && node.args.every(canRefine);
    return ["+", "−", "×", "÷", "^", "sign"].includes(node.op) &&
      canRefine(node.a) && (!node.b || canRefine(node.b));
  }
  let guardConstants;
  function constantReplay(node) {
    if (node.op === "num") return true;
    if (node.op === "sym") return ["π", "e"].includes(node.name);
    if (node.op === "call") return node.args.every(constantReplay);
    return constantReplay(node.a) && (!node.b || constantReplay(node.b));
  }
  function refinedReal(node, env, depth, key = node, slot = "value") {
    // Reuse deterministic constants within this one evaluation. Different
    // input cells and calculus samples must never share a variable's result.
    const cache = env.budget.refined ??= new WeakMap();
    if (!cache.has(key)) cache.set(key, constantReplay(key) ? {} : null);
    const entry = cache.get(key);
    if (entry?.[slot]) return entry[slot];
    const precision = dn.precision;
    try {
      // Cover both ends of the 10^-99 through 10^99 working range plus
      // 27 significant digits. Keep replay in the caller's operation budget.
      dn.set({ precision: 226 });
      if (!guardConstants) {
        const π = dn.acos(-1);
        guardConstants = { π, e: dn.exp(1), Degree: π.div(180), Gradian: π.div(200), Radian: T(1) };
      }
      const { π, e } = guardConstants;
      const replay = { ...env, π, e, rad: guardConstants[env.angle || "Degree"], refining: true, extra: {} };
      const value = je(node, replay, depth);
      const result = value instanceof dn ? value.toSD(precision) : value;
      if (entry) entry[slot] = result;
      return result;
    } finally {
      dn.set({ precision });
    }
  }
  function evaluateNode(n, e, r) {
    A(r <= 12, "Stack ERROR");
    A(--e.budget.n > 0, "Time Out");
    if (n.op === "num") return Rr(n.n);
    if (n.op === "sym") {
      if (n.name.startsWith("@")) {
        A(e.statistics, ee);
        return e.statistics(n.name.slice(1, -1));
      }
      let a = n.name === "Ran#" ? Math.floor(1e3 * Math.random()) / 1e3 : e[n.name];
      // Resolve a stored complex scalar only if this expression uses it.
      // An unrelated real calculation must not fail just because A contains i.
      if (a && typeof a === "object" && qr.includes(n.name) && Object.hasOwn(a, "im")) {
        A(e.complex);
        return new x(a.re, a.im);
      }
      if (cnII && /^(?:Mat|Vct)(?:Ans|[A-D])$/.test(n.name)) A(a != null, "Definition ERROR");
      return A(a != null, ee), typeof a == "number" || typeof a == "string" ? T(a) : a;
    }
    if (n.op === "call") return Rr(Ss(n, e, r));
    let o = je(n.a, e, r);
    if (n.b) {
      const right = je(n.b, e, r);
      if (n.op === "÷R" && e.remainderRoot === n && o instanceof dn && right instanceof dn &&
          o.gt(0) && right.gt(0) && o.lt("1e10") && right.lt("1e10")) {
        const remainder = o.mod(right), quotient = o.divToInt(right);
        if (quotient.gt(0) && remainder.gt(0) && quotient.lt("1e10")) {
          e.extra.cnNumber = { kind: "remainder", rem: remainder.toString() };
          return quotient;
        }
      }
      const result = Rr(ct(n.op, o, right, e, n.b));
      if (cnII && !e.refining && (n.op === "−" || n.op === "+") &&
          result instanceof dn && o instanceof dn && right instanceof dn && !o.isZero() &&
          (result.isZero() || result.e <= o.e - 14) &&
          (!["num", "sym"].includes(n.a.op) || !["num", "sym"].includes(n.b.op)) &&
          // Recalling an already rounded Ans and subtracting the same
          // expression should not expose an artificial guard-digit tail.
          !(result.isZero() && [n.a, n.b].some(part => part.op === "sym" &&
            !["π", "e"].includes(part.name) && o.sd() >= dn.precision)) &&
          canRefine(n)) return refinedReal(n, e, r);
      return result;
    }
    if (statPostfix.includes(n.op)) {
      A(e.statistics, ee);
      return e.statistics(n.op, te(o));
    }
    switch (n.op) {
      case "sign":
        return n.neg ? ct("\xD7", o, T(-1), e) : o;
      case "!": {
        let a = Q(o, 0, 69),
          l = T(1);
        for (; a > 1; ) l = l.mul(a--);
        return l;
      }
      case "%":
        return De(o).div(100);
      case "\xB0":
      case "\u1D4D":
      case "\u02B3":
        return De(o).mul(Nr[{ "\xB0": "Degree", ʳ: "Radian", "\u1D4D": "Gradian" }[n.op]]).div(e.rad);
      case "\xB0\u2032\u2033":
        return (e.extra.dms = !0), o;
    }
    throw Error(ee);
  }
  // Preserve the integer operands used to build a fraction. This information
  // cannot be recovered from the decimal Ans after ordinary simplification.
  function unreducedRatio(tree) {
    if (tree.op === "num") return tree.n.isInteger() && tree.n.abs().lt(1e10) ? [+tree.n, 1] : null;
    if (tree.op === "sign") {
      const pair = unreducedRatio(tree.a);
      if (pair && tree.neg) pair[0] *= -1;
      return pair;
    }
    if (!["+", "−", "×", "÷"].includes(tree.op)) return null;
    const a = unreducedRatio(tree.a), b = unreducedRatio(tree.b);
    if (!a || !b) return null;
    let top, bottom;
    if (tree.op === "×" || tree.op === "÷") {
      top = a[0] * b[tree.op === "×" ? 0 : 1];
      bottom = a[1] * b[tree.op === "×" ? 1 : 0];
    } else {
      const gcd = fi(a[1], b[1]);
      const x = a[0] * (b[1] / gcd), y = b[0] * (a[1] / gcd);
      if (!Number.isSafeInteger(x) || !Number.isSafeInteger(y)) return null;
      top = tree.op === "+" ? x + y : x - y;
      bottom = a[1] * (b[1] / gcd);
    }
    if (!bottom || !Number.isSafeInteger(top) || !Number.isSafeInteger(bottom)) return null;
    return bottom < 0 ? [-top, -bottom] : [top, bottom];
  }
  function recordFraction(tree, suffix, extra) {
    const pair = unreducedRatio(tree);
    if (!pair || pair[1] === 1 || !pair[0] || Math.abs(pair[0]) >= 1e10 || pair[1] >= 1e10) {
      A(!suffix);
      return;
    }
    let [top, bottom] = pair;
    if (suffix) {
      const gcd = fi(top, bottom);
      let factor = +suffix[1];
      if (!suffix[1]) {
        factor = 2;
        while (factor * factor <= gcd && gcd % factor) factor++;
        if (factor * factor > gcd) factor = gcd;
      }
      A(factor > 1 && factor <= gcd && gcd % factor === 0);
      top /= factor;
      bottom /= factor;
    }
    if (bottom !== 1 && String(Math.abs(top)).length + String(bottom).length + 1 <= 10)
      extra.cnNumber = { kind: "fraction", top: String(top), bottom: String(bottom), explicit: !!suffix };
  }
  function kn(n, e = {}, solver = false) {
    const suffix = typeof n === "string" && n.match(/Simp(\d*)$/);
    if (suffix) n = n.slice(0, suffix.index);
    let r = typeof n == "string" ? qn(n, e.base) : n,
      o = {
        π: ft,
        e: dn.exp(1),
        Ans: T(0),
        extra: {},
        ...e,
        rad: Nr[e.angle || "Degree"],
        budget: { n: 8e5 },
      };
    e.complex && (o.i = x.I);
    if (r.op === "÷R") o.remainderRoot = r;
    const raw = je(r, o, 0);
    if (suffix || (cnII && _ === 0 && cnOptions.manualSimp &&
        typeof n === "string" && /[÷┘/]/.test(n) && !o.extra.cnNumber))
      recordFraction(r, suffix, o.extra);
    const a = solver && raw instanceof dn && raw.abs().lt("1e-99") ? raw : Rr(raw);
    return o.base && Xn(a, o.base), a;
  }
  var Ar = {
      io: "MathI/MathO",
      angle: "Degree",
      number: "Norm 1",
      engineer: !1,
      mixed: !1,
      polar: !1,
      comma: !1,
      separate: !1,
      contrast: 5,
      minutes: 10,
      small: !1,
      qr: 11,
      lang: "English",
      freq: !1,
      complexRoots: !0,
      autoCalc: !0,
      showValues: !1,
    },
    Ge = (n, e = 10) => {
      if (!Number.isFinite(+n)) return "—";
      // The short displays (cells, matrix entries and lists) round the same
      // decimal digits as the result line. Binary toPrecision loses half ties.
      const value = n instanceof dn ? n : T(+n);
      return value.toSD(e).toString().replace(/e\+?/, "E").replaceAll("-", "−");
    };
  function Sn(n, e = 9999) {
    let r = Math.abs(n),
      o = 1,
      a = 0,
      l = 0,
      c = 1;
    for (let s = 0; s < 24; s++) {
      let t = Math.floor(r),
        i = t * o + l,
        u = t * a + c;
      if (u > e || i > 1e10) return;
      if (Math.abs(i / u - Math.abs(n)) <= Math.abs(n) * 6 * Number.EPSILON) return [i, u];
      (l = o), (c = a), (o = i), (a = u), (r = 1 / (r - t));
    }
  }
  function js(n, e, source) {
    // A continued fraction operating on Number can match a typed approximation.
    // Verify a candidate against the original Decimal before showing it as exact.
    function agrees(reconstruct) {
      return !(source instanceof dn) ||
        source.abs().sub(reconstruct()).abs().lte(source.abs().mul("1e-23"));
    }
    let r = n < 0 ? "\u2212" : "";
    if (((n = Math.abs(n)), n >= 1e10 || n < 1e-9)) return;
    let o = e.io.startsWith("Line"),
      a = (t, i) => (o ? t + "\u2518" + i : Wn(t, i)),
      l = Sn(n, 99999999);
    if (l) {
      let [t, i] = l;
      if (i === 1) return;
      if (
        agrees(() => T(t).div(i)) &&
        (t > i
          ? String(Math.floor(t / i)).length + String(t % i).length + String(i).length + 2
          : String(t).length + String(i).length + 1) <= 10
      )
        return r + (e.mixed && t > i ? Math.floor(t / i) + (o ? "┘" : "") + a(t % i, i) : a(t, i));
    }
    if (o) return;
    let c = Sn(n / Math.PI, 999);
    if (c && n < 1e6 && c[0] < 1e6 && agrees(() => ft.mul(c[0]).div(c[1]))) {
      let t = (c[0] === 1 ? "" : c[0]) + "\u03C0";
      return r + (c[1] === 1 ? t : a(t, c[1]));
    }
    let s = Sn(n * n, 1e4);
    if (s && s[0] < 1e6) {
      let [t, i] = s,
        u = 1,
        f = t * i;
      for (let h = 2; h * h <= f; h++) for (; f % (h * h) === 0; ) (f /= h * h), (u *= h);
      let [d, m] = Sn(u / i, 1e4) || [];
      if (f > 1 && f < 1e4 && d && d < 1e3 && m < 1e3 && agrees(() => T(f).sqrt().mul(d).div(m))) {
        let h = (d === 1 ? "" : d) + mn(f);
        return r + (m === 1 ? h : a(h, m));
      }
    }
    for (let t of [2, 3, 5, 6, 7, 10])
      for (let i = 1; i < t; i++)
        for (let u of [1, -1]) {
          let f = Sn(n / (Math.sqrt(t) + u * Math.sqrt(i)), 30);
          if (!f || f[0] > 30) continue;
          if (!agrees(() => T(t).sqrt().add(T(i).sqrt().mul(u)).mul(f[0]).div(f[1]))) continue;
          let [d, m] = f,
            h = d === 1 ? "" : d,
            p = h + mn(t) + (u > 0 ? "+" : "\u2212") + (i === 1 ? d : h + mn(i));
          return m === 1 && r && (p = "(" + p + ")"), r + (m === 1 ? p : a(p, m));
        }
    for (let t = 1; t < 13; t++)
      for (let i = -18; i <= 18; i++) {
        if (!i) continue;
        let u = n * t - i,
          f = Math.round(u * u);
        if (f <= 1 || f > 900 || Math.abs(u * u - f) > 24 * Number.EPSILON * f || Number.isInteger(Math.sqrt(f))) continue;
        if (!agrees(() => T(f).sqrt().mul(Math.sign(u)).add(i).div(t))) continue;
        let d = 1,
          m = f;
        for (let p = 2; p * p <= m; p++) for (; m % (p * p) === 0; ) (d *= p), (m /= p * p);
        let h =
          String(r ? -i : i).replace("-", "\u2212") +
          (u < 0 != !!r ? "\u2212" : "+") +
          (d === 1 ? "" : d) +
          mn(m);
        return t === 1 ? h : a(h, t);
      }
    // Two differently weighted radicals, e.g. √8 + √27, share a small
    // denominator. Bound the search so every display refresh stays cheap.
    if (n < 40 && n > 0.001) {
      const simplify = (v) => {
        let factor = 1;
        for (let k = 2; k * k <= v; k++)
          while (v % (k * k) === 0) { factor *= k; v /= k * k; }
        return (factor === 1 ? "" : factor) + (v === 1 ? "" : mn(v));
      };
      for (let d = 1; d <= 12 && n * d <= 40; d++) {
        for (let b = 2; b <= 400; b++) {
          const rest = n * d - Math.sqrt(b);
          const c = Math.round(rest * rest);
          if (c <= 1 || c > b || Math.abs(c - rest * rest) > 1e-10) continue;
          const sign = Math.sign(rest);
          const candidate = (Math.sqrt(b) + sign * Math.sqrt(c)) / d;
          if (Math.abs(n - candidate) > 12 * Number.EPSILON * n) continue;
          if (!agrees(() => T(b).sqrt().add(T(c).sqrt().mul(sign)).div(d))) continue;
          const value = simplify(b) + (sign > 0 ? "+" : "−") + simplify(c);
          return r + (d > 1 ? a(value, d) : r ? "(" + value + ")" : value);
        }
      }
    }
  }
  function eu(n, comma) {
    const value = T(n);
    A(value.abs().lt(1e7));
    // Round once in hundredths of a second. Converting this integer to a
    // Number is exact throughout the allowed range, including minute carries.
    const r = +value.abs().mul(360000).round();
    const seconds = String((r % 6000) / 100);
    return (
      (value.lt(0) && r ? "−" : "") +
        Math.floor(r / 36e4) +
        "\xB0" +
        (Math.floor(r / 6e3) % 60) +
        "\u2032" +
        (comma ? seconds.replace(".", ",") : seconds) +
        "\u2033"
    );
  }
  function nu(n, full = false) {
    let e = Q(Math.abs(+n), 2, 9999999999),
      r = [];
    for (let o = 2; o * o <= e && (full || o < 1000); o += o === 2 ? 1 : 2) {
      let a = 0;
      for (; e % o === 0; ) (e /= o), a++;
      a && r.push(o + (a > 1 ? Qn(a) : ""));
    }
    if (e > 1) r.push(!full && e >= 1009 ** 2 ? "(" + e + ")" : e);
    return (n < 0 ? "−" : "") + r.join("×");
  }
  var hn = {
    30: "Q",
    27: "R",
    24: "Y",
    21: "Z",
    18: "E",
    15: "P",
    12: "T",
    9: "G",
    6: "M",
    3: "k",
    "-3": "m",
    "-6": "\u03BC",
    "-9": "n",
    "-12": "p",
    "-15": "f",
    "-18": "a",
    "-21": "z",
    "-24": "y",
    "-27": "r",
    "-30": "q",
  };
  function cnRecurring(value, cfg = L) {
    if (value == null || value instanceof x || Array.isArray(value)) return "";
    const decimal = T(value).abs();
    if (!decimal.isFinite() || decimal.isInteger() || decimal.gte(1e8) || decimal.lt(1e-9)) return "";
    const [p, q] = decimal.toFraction(99999999);
    // Keep rounded finite inputs such as 0.3333333333 distinct from a true 1/3.
    if (p.div(q).sub(decimal).abs().gt(decimal.mul("1e-23")) || p.gte(1e10)) return "";
    const whole = String(Math.floor(+p / +q)), denominator = +q;
    let remainder = +p % denominator;
    if (String(remainder).length + String(denominator).length + 1 +
        (whole === "0" ? 0 : whole.length + 1) > 10) return "";
    const seen = new Map();
    let digits = "";
    while (remainder && !seen.has(remainder)) {
      // 99 bytes including one decimal point and three period-control bytes.
      if (whole.length + digits.length >= 95) return "";
      seen.set(remainder, digits.length);
      remainder *= 10;
      digits += Math.floor(remainder / denominator);
      remainder %= denominator;
    }
    if (!remainder) return "";
    const start = seen.get(remainder);
    const marked = Array.from(digits, (digit, i) =>
      i === start || i === digits.length - 1 ? recurringDigit(digit) : digit).join("");
    return (value < 0 ? "−" : "") + whole + (cfg.comma ? "," : ".") + marked;
  }
  function Ze(n, e = Ar, r = "Standard", o = 0) {
    if (r === "Recurring") return cnRecurring(n, e) || Ze(n, e);
    if (e.base) {
      let p = Xn(n, e.base).replace("-", "\u2212");
      return e.base === 2
        ? p
            .match(/.{16}/g)
            .map((v) => v.match(/.{4}/g).join("\u2009"))
            .join("<br>")
        : p;
    }
    if (Array.isArray(n))
      return (
        '<span class="matrix">' +
        (Array.isArray(n[0]) ? n : [n])
          .map((v) => "<span>" + v.map((g) => "<b>" + Ge(g, 6) + "</b>").join("") + "</span>")
          .join("") +
        "</span>"
      );
    if (n instanceof x) {
      if (r === "Polar" || (e.polar && r !== "Rectangular")) {
        const format = r === "Polar" ? "Standard" : r;
        return Ze(n.abs(), e, format) + "∠" + Ze(n.arg() / Nr[e.angle], e, format);
      }
      let coefficient = Math.abs(n.im) === 1 ? "" : Ze(Math.abs(n.im), e, r);
      if (coefficient.includes('class="root"') && /[+−]/.test(coefficient))
        coefficient = "(" + coefficient + ")";
      return (n.re ? Ze(n.re, e, r) : "") +
        (n.im < 0 ? "−" : n.re ? "+" : "") + coefficient + "i";
    }
    if (r === "Prime Factor" || r === "Full Factor") return nu(n, r === "Full Factor");
    if (r === "Sexagesimal") {
      if (!cnII || T(n).abs().mul(3600).lte("35999999999")) return eu(n, e.comma);
      r = "Decimal";
    }
    if (
      r === "Fraction" ||
      r === "Mixed Fraction" ||
      r === "Exact" ||
      (r === "Standard" && !e.io.endsWith("DecimalO") && !/^(Fix|Sci)/.test(e.number))
    ) {
      let p = js(+n, { ...e, mixed: r === "Mixed Fraction" || (r !== "Fraction" && e.mixed) }, n);
      if (p) return p;
    }
    let c = +e.number.split(" ")[1],
      s = e.number.startsWith("Sci"),
      t = e.number.startsWith("Fix"),
      i = T(n),
      u = i.abs().toSD(s ? c : 10),
      f = u.e || 0,
      d = 0,
      m;
    if (r === "Engineer" || (e.engineer && hn[Math.floor(f / 3) * 3])) {
      d = Math.floor(f / 3) * 3 + o;
      const mantissa = u.div(T(10).pow(d));
      // Sci specifies significant digits even when the exponent becomes an
      // engineering suffix. Retain trailing zeroes through a carry or shift.
      m = mantissa.toFixed(s ? Math.max(0, c - 1 - mantissa.e) : undefined);
    } else if (s || f >= 10 || (!t && f < (e.number === "Norm 2" ? -9 : -2))) {
      d = f;
      m = u.div(T(10).pow(f)).toFixed(s ? c - 1 : undefined);
    } else m = t ? i.abs().toFixed(c) : u.toFixed();
    if (e.separate) m = m.replace(/^\d+/, (p) => p.replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009"));
    if (e.comma) m = m.replace(".", ",");
    let h =
      e.engineer && hn[d]
        ? hn[d]
        : d || s || r === "Engineer"
          ? "\xD710" + Qn(String(d).replace("-", "\u2212"))
          : "";
    return (i.lt(0) && /[1-9]/.test(m) ? "\u2212" : "") + m + h;
  }
  // The 47 CODATA 2018 constants retain their original storage order.
  // k_N_ tokens in existing formulas and history refer to these positions.
  var dt = {
      Universal: {
        "c\u2080": 299792458,
        "\u03BC\u2080": 125663706212e-17,
        "\u03B5\u2080": 88541878128e-22,
        "Z\u2080": 376.730313668,
        G: 66743e-15,
        "l\u209A": 1616255e-41,
        "t\u209A": 5391247e-50,
        h: 662607015e-42,
        ℏ: 105457181764616e-48,
      },
      Electromagnetic: {
        μN: 50507837461e-37,
        μB: 92740100783e-34,
        e: 1602176634e-28,
        "\u03A6\u2080": 206783384846193e-29,
        "G\u2080": 774809172986365e-19,
        KJ: 483597848416984,
        RK: 25812.8074593045,
      },
      "Atomic & Nuclear": {
        "m\u209A": 167262192369e-38,
        "m\u2099": 167492749804e-38,
        "m\u2091": 91093837015e-41,
        mμ: 1883531627e-37,
        "a\u2080": 529177210903e-22,
        α: 0.0072973525693,
        "r\u2091": 28179403262e-25,
        λC: 242631023867e-23,
        "\u03B3\u209A": 26752218744e-2,
        "\u03BBC\u209A": 132140985539e-26,
        "\u03BBC\u2099": 131959090581e-26,
        "R\u221E": 1097373156816e-5,
        "\u03BC\u209A": 141060679736e-37,
        "\u03BC\u2091": -92847647043e-34,
        "\u03BC\u2099": -96623651e-34,
        μμ: -44904483e-33,
        mτ: 316754e-32,
      },
      "Physico-Chem": {
        u: 16605390666e-37,
        F: 96485.33212331,
        NA: 602214076e15,
        k: 1380649e-29,
        R: 8.31446261815324,
        Vm: 0.022413969545014,
        "c\u2081": 3.7417718521927573e-16,
        "c\u2082": 0.014387768775039337,
        σ: 5.670374419184429e-8,
      },
      "Adopted Values": {
        g: 9.80665,
        atm: 101325,
        "RK\u208B\u2089\u2080": 25812.807,
        "KJ\u208B\u2089\u2080": 4835979e8,
      },
      Other: { t: 273.15 },
    },
    yi = {
      Length: [
        ["in", "cm", 2.54],
        ["ft", "m", 0.3048],
        ["yd", "m", 0.9144],
        ["mile", "km", 1.609344],
        ["n mile", "m", 1852],
        ["pc", "km", 308567758149137e-1],
        ["ly", "km", 94607304725808e-1],
      ],
      Area: [
        ["acre", "m\xB2", 4046.8564224],
        ["ha", "m\xB2", 1e4],
      ],
      Volume: [
        ["gal(US)", "L", 3.785411784],
        ["gal(UK)", "L", 4.54609],
      ],
      Mass: [
        ["oz", "g", 28.349523125],
        ["lb", "kg", 0.45359237],
      ],
      Velocity: [
        ["km/h", "m/s", "1÷3.6"],
        ["mph", "km/h", 1.609344],
      ],
      Pressure: [
        ["atm", "Pa", 101325],
        ["mmHg", "Pa", 133.322387415],
        ["kgf/cm\xB2", "Pa", 98066.5],
        ["lbf/in\xB2", "kPa", 6.89475729316836],
      ],
      Energy: [
        ["kgf\xB7m", "J", 9.80665],
        ["J", "cal IT", "1÷4.1868"],
        ["cal\u209C\u2095", "J", 4.184],
        // NIST SP 811 B.8. Keep IT and thermochemical shortcuts in place.
        ["J", "cal₁₅", "1÷4.18580"],
      ],
      Power: [["hp", "kW", 0.74569987158227]],
      Temperature: [
        ["\xB0F", "\xB0C", "5÷9", -32],
        ["\xB0C", "K", 1, 273.15],
      ],
    },
    Cr = {},
    Pn = {},
    Ir = {};
  for (let [n, e] of Object.entries({
    ...Object.assign({}, ...Object.values(dt)),
    ...Object.fromEntries(Object.entries(hn).map(([r, o]) => ["\u208D" + o + "\u208E", "1e" + r])),
  })) {
    let r = "k_" + Object.keys(Cr).length + "_";
    (Pn[r] = n), (Cr[r] = e), (Ir[n] = r);
  }
  var bi = {
      "Func Analysis": [
        ["Derivative (d/dx)", "diff"],
        ["Integration (\u222B)", "integral"],
        ["Summation (\u03A3)", "sum"],
        ["Logarithm(logab)", "log"],
        ["Logarithm(log)", "log10"],
        ["Natural Logarithm", "ln("],
        ["Product (\u03A0)", "prod"],
      ],
      Probability: [
        ["Factorial (!)", "!"],
        ["Permutation (P)", "nPr"],
        ["Combination (C)", "nCr"],
        ["Random Number", "Ran#"],
        ["Random Integer", "RanInt("],
      ],
      "Numeric Calc": [
        ["Absolute Value", "abs"],
        ["Round Off", "Rnd("],
        ["Integer Part", "Int("],
        ["Round Down", "Intg("],
        ["GCD", "gcd("],
        ["LCM", "lcm("],
        ["Remainder", "modulo("],
      ],
      "Angle/Coord/Sexa": [
        ["Degrees (\xB0)", "\xB0"],
        ["Radians (r)", "\u02B3"],
        ["Gradians (g)", "\u1D4D"],
        ["Rect to Polar", "Pol("],
        ["Polar to Rect", "Rec("],
        ["Degs Mins Secs", "\xB0\u2032\u2033"],
      ],
      "Hyperbolic/Trig": [
        "sinh",
        "cosh",
        "tanh",
        "asinh",
        "acosh",
        "atanh",
        "sin",
        "cos",
        "tan",
        "asin",
        "acos",
        "atan",
      ].map((n) => [n + "(", n + "("]),
      Other: [
        ["Percent (%)", "%"],
        ["Reciprocal", "inv"],
        ["Cube", "^(3)"],
        ["Cube Root", "cbrt("],
        ["Power of 10", "10^("],
        ["Natural Exp", "exp("],
        ["Pi", "\u03C0"],
        ["Euler Number", "e"],
        ["Ans", "Ans"],
        ["Equals (=)", "="],
        ["Comma (,) ", ","],
      ],
    },
    mt = {
      7: [
        "Complex",
        [
          ["i", "i"],
          ["Polar Angle", "\u2220"],
          ["Argument", "arg("],
          ["Conjugate", "conj("],
          ["Real Part", "Re("],
          ["Imaginary Part", "Im("],
        ],
      ],
      8: ["Logic Operation", ["and", "or", "xor", "xnor", "not(", "neg("].map((n) => [n, n])],
      9: [
        "Matrix",
        [
          ...["MatA", "MatB", "MatC", "MatD", "MatAns"].map((n) => [n, n]),
          ["Determinant", "det("],
          ["Transposition", "Trn("],
          ["Identity", "Identity("],
          ["Row Echelon", "Ref("],
          ["Reduced Row", "Rref("],
          ["Inverse Matrix", "inv"],
          ["Matrix Squared", "sq"],
          ["Matrix Cubed", "^(3)"],
        ],
      ],
      10: [
        "Vector",
        [
          ...["VctA", "VctB", "VctC", "VctD", "VctAns"].map((n) => [n, n]),
          ["Dot Product", "Dot("],
          ["Angle", "Angle("],
          ["Unit Vector", "UnitV("],
          ["Magnitude", "abs"],
          ["Cross Product", "\xD7"],
        ],
      ],
    },
    xi = {
      x: "QR",
      frac: "mixed",
      sqrt: "root",
      pow: "inv",
      sq: "log10",
      log: "ln(",
      sin: "asin(",
      cos: "acos(",
      tan: "atan(",
      "(": "=",
      ")": ",",
      7: "\u03C0",
      8: "e",
      9: "i",
      del: "INS",
      AC: "OFF",
      4: "A",
      5: "B",
      6: "C",
      1: "D",
      2: "E",
      3: "F",
      "+": "\xB0\u2032\u2033",
      "\u2212": "neg",
      0: "x",
      ".": "y",
      exp: "z",
      exe: "approx",
    },
    qr = ["A", "B", "C", "D", "E", "F", "x", "y", "z"],
    ht = { 2: "Binary", 8: "Octal", 10: "Decimal", 16: "Hexadecimal" };
  var wo = Ut(mo(), 1);
  function ce(n, e) {
    return "ABCDE"[e] + (n + 1);
  }
  function wn(n) {
    return (
      A(/^[A-E](?:[1-9]|[1-3]\d|4[0-5])$/.test(n), "Range ERROR"), [+n.slice(1) - 1, n.charCodeAt(0) - 65]
    );
  }
  var zu = /(\$?)([A-E])(\$?)(\d+)/g;
  function Lt(n, e, r, input = false) {
    return n.replace(zu, (o, a, l, c, s, offset) => {
      // In a CW II formula, 2E1 means twice cell E1. Scientific literals
      // entered with ×10ⁿ have their own token. Keep existing constants intact.
      if (l === "E" && !a && !c && offset && /[\d.]/.test(n[offset - 1]) &&
          !(cnII && (input || n.startsWith("=")))) return o;
      let [t, i] = wn(l + s),
        u = i + (a ? 0 : r),
        f = t + (c ? 0 : e);
      return a + ("ABCDE"[u] ?? "?") + c + (f >= 0 && f < 45 ? f + 1 : "?");
    });
  }
  function ho(n, e, expression) {
    let r = {},
      o = new Set();
    const broken = new Error("Reference ERROR");
    function a(l) {
      wn(l);
      if (r[l] === "ERROR") throw broken;
      if (l in r) return r[l];
      A(!o.has(l), "Circular ERROR"), o.add(l);
      try {
        return r[l] = evaluate(n[l] || "0");
      } catch (error) {
        if (error === broken) r[l] = "ERROR";
        throw error;
      } finally {
        o.delete(l);
      }
    }
    function evaluate(input, editing = false) {
      if (input.includes("?")) throw broken;
      const implicitCellE = cnII && (editing || input.startsWith("="));
      let c = input.replace(/^=/, "").replaceAll("$", "");
      return (
        (c = c.replace(/(Sum|Mean|Min|Max)\(([A-E]\d+):([A-E]\d+)\)?/g, (s, t, i, u) => {
          let [f, d] = wn(i),
            [m, h] = wn(u);
          A(f <= m && d <= h, "Range ERROR");
          let p = [];
          for (let v = f; v <= m; v++) for (let g = d; g <= h; g++) n[ce(v, g)] && p.push(a(ce(v, g)));
          return p.length
            ? String(
                {
                  Sum: () => p.reduce((v, g) => v.add(g), statNumber(0)),
                  Mean: () => p.reduce((v, g) => v.add(g), statNumber(0)).div(p.length),
                  Min: () => Math.min(...p),
                  Max: () => Math.max(...p),
                }[t](),
              )
            : "0";
        })),
        // Avoid lookbehind so earlier mobile WebKit versions can parse the entire script.
        (c = c.replace(/[A-E]\d+/g, (cell, offset, text) =>
          !implicitCellE && cell[0] === "E" && offset && /[\d.]/.test(text[offset - 1])
            ? cell : "(" + String(a(cell)).replace("e", "E") + ")",
        )),
        e(c.replace(/(\d)e([+-]\d+)/g, "$1E$2"))
      );
    }
    if (expression !== undefined) return evaluate(expression, true);
    for (let l of Object.keys(n)) {
      try {
        a(l);
      } catch (error) {
        if (error !== broken) throw error;
      }
    }
    return r;
  }
  var S = document.querySelector("#screen"),
    oe = (n) => cnII && !cnOptions.english
      ? cnLabel(n, _, I?.items?.[0]?.[0])
      : Jt(n, displayLanguage()),
    ue = (n, e, r = "") => n.map((o, a) => [o, () => e(a, o), r]),
    on = ["up", "down", "left", "right", "pgup", "pgdown"],
    Ne = { up: -1, down: 1, left: -1, right: 1, pgup: -4, pgdown: 4 },
    Ae = (n) => n === "ok" || n === "exe" || n === "approx",
    ar = (n, e, r) => (n + e + r * 5) % r,
    yo = () => Object.fromEntries(qr.map((n) => [n, 0])),
    L = { ...Ar },
    ye = yo(),
    sn = {},
    Be = {},
    zr = T(0),
    I,
    _ = 0,
    Ur = 0,
    Re = !1,
    dr = 10,
    go,
    K = [],
    xn,
    pe = [],
    Ce = 1,
    _e = {},
    Bn = 2,
    On = [1, 5, 1],
    tableInputs = null,
    directVariables = false;
  // Existing backups keep international settings. The CN panel has its own language.
  const cnDefaults = { international: false, english: false, numbers: true,
    formatMenu: false, manualSimp: false, expPower: false };
  let cnOptions = { ...cnDefaults }, cnII = true;
  function displayLanguage() {
    return cnII ? (cnOptions.english ? "English" : "简体中文") : L.lang;
  }
  const cnNames = { Spreadsheet: "数据表格", Table: "函数表格", "Base-N": "进制",
    "Func Analysis": "函数与分析", "Derivative (d/dx)": "求导数值(d/dx)", "Integration (∫)": "定积分(∫)",
    "Hyperbolic/Trig": "双曲函数/三角函数", "Angle/Coord/Sexa": "角度/坐标转换/度分秒",
    "Percent (%)": "百分号(%)", "Other": "其他", "Euler Number": "自然常数 e", "Pi": "圆周率 π",
    "Decimal Mark": "小数点显示", "Digit Separator": "数字分隔符", "Number Format": "显示格式",
    "MultiLine Font": "字体大小", "Reset": "复位", "Variable Memory": "变量存储器",
    "Format Key": "转换键", "Format Menu": "转换菜单", "Toggle Decimal": "标准 ⇄ 小数",
    "Numbered Options": "选项编号", "Simplify Fraction": "分数化简", "Automatic": "自动",
    "Manual": "手动", "Statements/Assign": "多语句/赋值", "Recurring": "循环小数",
    "Catalog List": "目录列表", "App & Data": "应用与数据", "ENG Notation": "工程记数法",
    "Exp Key": "×10ⁿ 键", "Scientific": "科学记数法", "Power": "乘以 10 的幂",
    "Rectangular Coord": "代数形式(a+bi)", "Polar Coord": "极坐标形式(r∠θ)",
    "Prime Factor": "分解质因数", "Standard": "标准", "Decimal": "小数",
    "Comma (,) ": "逗号 (,)", "Equals (=)": "等号 (=)", "Cube": "立方", "Cube Root": "立方根",
    "Power of 10": "10 的幂", "Natural Exp": "自然指数", "Reciprocal": "倒数",
    "Normal PD": "正态概率密度", "Normal CD": "正态累积分布", "Inverse Normal": "反正态累积分布",
    "Poisson PD": "泊松概率密度", "Poisson CD": "泊松累积分布", "Binomial PD": "二项概率密度", "Binomial CD": "二项累积分布",
    "MathI/MathO": "数学输入/数学输出", "MathI/DecimalO": "数学输入/小数输出",
    "LineI/LineO": "线性输入/线性输出", "LineI/DecimalO": "线性输入/小数输出",
    Fix: "小数位数(Fix)", Sci: "有效数字个数(Sci)", Norm: "常规格式(Norm)",
    Dot: "句点", "10 Min.": "10 分钟", "60 Min.": "60 分钟",
    "Normal Font": "普通字体", "Small Font": "小字体", Light: "浅", Dark: "深",
    "Cut": "剪切", "Copy": "复制", "bytes": "字节",
    "Settings & Data": "设置与数据", "Initialize All": "全部初始化",
    "Logarithm(logab)": "任意底数对数(logₐb)", "Logarithm(log)": "常用对数(log)",
    "Natural Logarithm": "自然对数(ln)", "Round Off": "显示格式四舍五入(Rnd)",
    "Integer Part": "取整数部分(Int)", "Round Down": "向下取整(Intg)",
    "Absolute Value": "绝对值(Abs)", GCD: "最大公约数(GCD)", LCM: "最小公倍数(LCM)",
    "Degrees (°)": "度(°)", "Radians (r)": "弧度(r)", "Gradians (g)": "百分度(g)",
    "Rect to Polar": "直角坐标→极坐标", "Polar to Rect": "极坐标→直角坐标",
    "Decimal(d)": "十进制(d)", "Hexadecimal(h)": "十六进制(h)",
    "Binary(b)": "二进制(b)", "Octal(o)": "八进制(o)",
    and: "逻辑与(and)", or: "逻辑或(or)", xor: "异或(xor)", xnor: "同或(xnor)",
    "not(": "按位取反(Not)", "neg(": "取负(Neg)",
    "Table Range": "表格范围", "Table Type": "表格类型",
    "Range (:)": "范围(:)", "Absolute ($)": "绝对引用($)",
    "Simul Equation": "线性方程组", Solver: "求解方程", "Infinite Solutions": "无数解",
    "Matrix Calc": "矩阵计算", "Vector Calc": "向量计算", CATALOG: "目录",
    "Lower": "下限", "Upper": "上限", Freq: "频数", "Rel Freq": "相对频数",
    "1-Var Results": "单变量统计结果", "2-Var Results": "双变量统计结果",
    "Reg Results": "回归计算结果", "Statistics Calc": "统计计算",
    "No Real Roots": "无实根", "Cannot Edit": "无法编辑", "Cannot Solve": "无解",
    "Circular ERROR": "循环引用错误", "Memory ERROR": "内存错误",
    "Reference ERROR": "引用错误", "Dimension ERROR": "维数错误",
    "Definition ERROR": "未定义", "Argument ERROR": "自变量错误",
    "Variable ERROR": "变量错误", "Time Out": "超时", "Cannot Simplify": "无法化简",
    "No Operator": "无运算符", "Go Back": "返回修改",
  };
  // Translate display labels only. Preserve the stored option identifiers,
  // variable names and math tokens shared with the international model.
  function cnLabel(text, app, firstOption) {
    if (typeof text !== "string") return text;
    if (text === "Power" && firstOption !== "Scientific") return "功率";
    if (text === "Decimal" && app === 8) return "十进制";
    if (text === "Area" && app === 2 && I?.tag === "distParams") return "概率";
    if (text === "Store" && ["Store", "Define Matrix", "Define Vector"].includes(firstOption)) return "赋值";
    if (Object.hasOwn(cnNames, text)) return cnNames[text];
    const format = /^(Fix|Sci|Norm) (\d+)$/.exec(text);
    if (format) return cnNames[format[1]] + " " + format[2];
    const size = /^(\d+) (Unknowns|Rows|Columns|Dimensions)$/.exec(text);
    if (size) return size[1] + ({ Unknowns: "个未知数", Rows: "行", Columns: "列", Dimensions: "维" })[size[2]];
    if (/^Solve for [A-Fxyz]$/.test(text)) return "求解变量 " + text.slice(-1);
    return Jt(text, "简体中文");
  }
  const cnKeys = ["1","2","3","4","5","6","7","8","9","0",".","exp","+","−","×"];
  function cnShortcut(index) { return cnKeys[index] === "exp" ? "E" : cnKeys[index] || ""; }
  // Persist values, never DOM, callbacks or the transient menu stack. Decimal strings
  // and complex components round-trip without evaluating the user's expressions.
  const encodeResult = (value) =>
    value instanceof x ? { re: value.re, im: value.im } : Array.isArray(value) ? value : value.toString();
  const decodeResult = (value) =>
    typeof value === "string" ? T(value) : Array.isArray(value) ? value : new x(value.re, value.im);
  let recent = [];
  function snapshot() {
    return {
      cfg: L,
      mem: ye,
      defs: sn,
      arrays: Be,
      sheet: _e,
      stats: pe,
      statMode: Ce,
      range: On,
      tableType: Bn,
      ...(tableInputs === null ? {} : { tableInputs }),
      ...(directVariables ? { directVariables } : {}),
      ...(cnOptions.handheldMemory || Object.keys(cnDefaults).some(k => cnOptions[k] !== cnDefaults[k]) ? { cnOptions } : {}),
      base: dr,
      ans: encodeResult(zr),
      history: recent,
    };
  }
  const store = window.createCalculatorStore({
    defaults: structuredClone(snapshot()),
    slots: vi,
    sheetBytes: Fo,
    parseDefinition(name, seq) {
      const text = In(seq);
      qn(text);
      A(!text.includes(name + "("), "Definition ERROR");
    },
  });
  const saved = store.load();
  L = saved.cfg;
  ye = saved.mem;
  sn = saved.defs;
  Be = saved.arrays;
  _e = saved.sheet;
  pe = saved.stats;
  Ce = saved.statMode;
  On = saved.range;
  Bn = saved.tableType;
  tableInputs = saved.tableInputs ?? null;
  directVariables = saved.directVariables ?? false;
  Object.assign(cnOptions, saved.cnOptions);
  cnII = !cnOptions.international;
  dr = saved.base;
  zr = decodeResult(saved.ans);
  recent = saved.history;
  let firstSelection = true;
  function restoreRows(app) {
    return recent
      .filter((item) => item.app === app && (app !== 8 || item.base === dr))
      .map((item) => ({ ...item, result: decodeResult(item.result) }));
  }
  function changeLayout(international) {
    if (cnOptions.international === international) return;
    cnOptions.international = international;
    cnII = !international;
    Re = false;
    // Profile-specific workflow screens cannot be reopened under another key map.
    if (_ === 1 || _ === 2 || _ === 5 || I.cnVerify || I.cnMore || I.kind === "menu" || I.kind === "shortcuts" ||
        I.kind === "device" || I.kind === "off" || I.prev?.cnVerify || I.prev?.cnMore) yn();
    xn = null;
    if (I.kind === "home") {
      I.idx = Math.min(I.idx, cnII ? 11 : 12);
      Ur = Math.min(Ur, cnII ? 2 : 3);
    }
    displayModel();
  }
  function displayModel() {
    refreshCase();
    const model = cnII ? "fx-999CN CW II" : "fx-991CW";
    document.title = model + " · 科学计算器模拟器";
    document.querySelector("#manager-title").textContent = model;
  }
  window.calculatorData = {
    get international() { return !cnII; },
    get formatMenu() { return cnOptions.formatMenu; },
    get handheldMemory() { return cnOptions.handheldMemory === true; },
    setHandheldMemory(enabled) {
      if (!cnII || typeof enabled !== "boolean") return false;
      const previous = cnOptions;
      cnOptions = { ...cnOptions };
      if (enabled) cnOptions.handheldMemory = true;
      else delete cnOptions.handheldMemory;
      if (store.save(snapshot())) return true;
      cnOptions = previous;
      return false;
    },
    changeLayout: (international) => ln(() => changeLayout(international)),
    mathBox: () => ln(() => bn(12)),
    maxBytes: store.limit,
    parse: store.parse,
    get warning() {
      return store.warning;
    },
    backup: () => store.encode(snapshot()),
    restore: (data) => store.save(data, true),
    records: () =>
      recent.map((item) => ({
        app: oe(hr[item.app]),
        at: item.at,
        expression: In(item.seq).replace(/\$(?=[A-Fxyz])/g, "").replaceAll("@", "").replaceAll("⏨","×10^").replaceAll("÷ℛ","÷R").replace(/recur\((\d+)\)/g,"($1)"),
        answer: item.verified !== undefined ? String(item.verified ? "True" : "False")
          : item.cnNumber?.kind === "remainder" ? item.result + " 余 " + item.cnNumber.rem
          : item.cnNumber?.kind === "fraction" ? item.cnNumber.top + "/" + item.cnNumber.bottom
          : item.pair
          ? item.pair.map((v, i) => item.pairLabels[i] + "=" + Ge(v)).join(" ")
          : Array.isArray(item.result)
            ? JSON.stringify(item.result)
            : item.app === 8
              ? Xn(item.result, item.base)
              : decodeResult(item.result).toString(),
      })),
    recall(index) {
      const item = recent[index];
      if (!item) return;
      ln(() => {
        bn(item.app);
        if (item.app === 1) {
          Vr();
          // The history has the answer, not a snapshot of the old sample.
          // Keep the current dataset intact when the number of columns differs.
          if ((item.regression < 0) !== (Ce === 1)) {
            const title = item.regression < 0 ? "History (1-Var)" : "History (2-Var)";
            const label = In(item.seq).replaceAll("@", "").slice(0, 19);
            return un(title, [[label + " =", decodeResult(item.result)]], I, true);
          }
          openStatisticsCalc(I, item.regression);
        }
        if (item.app === 8) dr = item.base;
        if (item.app !== 1) K = restoreRows(item.app);
        if (cnII && item.verified !== undefined) I.cnVerify = true;
        Ht(
          I,
          K.findIndex((row) => row.seq === item.seq),
        );
      });
    },
  };
  function D(n) {
    I = n;
  }
  function yn() {
    (K = []),
      (Re = !1),
      I && I.kind !== "home" && I.kind !== "off" && (xn = I),
      (Ur = Math.max(0, Math.min(cnII ? 2 : 3, Math.floor(_ / 3) - 1))),
      D({ kind: "home", idx: cnII && _ === 12 ? 0 : _ });
    if (I.idx === 0) Ur = 0;
  }
  function Oe() {
    if (I.kind === "home") {
      xn ? D(xn) : bn(0);
      return;
    }
    I.prev ? D(I.prev) : yn();
  }
  function M(n, e = 0, r = I) {
    // Keep the original settings on their own page. PWA extensions remain
    // available with the existing number keys or the next-page rocker.
    const mainCount = !cnII ? 0 : n[0]?.[0] === "Calc Settings" ? 3 :
      n[0]?.[0] === "Contrast" ? 4 : 0;
    D({ kind: "menu", items: n, idx: e, prev: r, mainCount });
  }
  function bo(n, e = "", r = I) {
    D({ kind: "prompt", title: n, body: e, prev: r });
  }
  function Zr(n) {
    let e = I;
    M(
      [
        ["Confirm?", () => {}],
        [
          "Yes",
          () => {
            D(e), n();
          },
        ],
        ["No", Oe],
      ],
      1,
    );
  }
  function un(n, e, r = I, o = !1) {
    A(e.length, "No Data"),
      D({ kind: "report", title: n, rows: e, prev: r, idx: 0, detail: o, single: o, mode: "Standard" });
  }
  function an(n, e, r, o, a = {}) {
    D({ kind: "form", title: n, names: e, values: r.map(String), idx: 0, done: o, prev: I, ...a });
  }
  function Ve(n, e, r, o = {}) {
    D({ kind: "grid", title: n, data: e, cols: r, prev: I, row: 0, col: 0, ...o });
  }
  function Ot(n, e, r = [], o = {}) {
    D({ kind: "edit", title: n, ed: new fe(r), done: e, prev: I, ...o });
  }
  function ve(n = null, e = {}) {
    D({ kind: "calc", ed: new fe(), prev: n, result: null, mode: "Standard", histIndex: K.length, ...e });
  }
  function Gr(n = {}) {
    let e = {};
    for (let r of ["f", "g"]) sn[r] && (e[r] = qn(In(sn[r])));
    return {
      ...Cr,
      ...ye,
      ...Be,
      Ans: zr,
      complex: _ === 7,
      base: _ === 8 ? dr : 0,
      angle: L.angle,
      def: e,
      fix: L.number.startsWith("Fix") ? +L.number.slice(4) : null,
      sig: L.number.startsWith("Sci") ? +L.number.slice(4) : 10,
      ...n,
    };
  }
  var Ue = (n, e) => te(kn(n, Gr(e))),
    xo = () => ({ ...L, base: _ === 8 ? dr : 0 }),
    Vn = (n) => (typeof n == "string" ? ie(oe(n)) : Ge(n));
  function Zu() {
    let n = _ === 7 ? (L.polar ? "\u2220" : "i") : _ === 9 ? "Mat" : _ === 10 ? "Vct" : "";
    if (cnII) n += (_ === 0 && cnOptions.manualSimp ? " M" : "") +
      (I.cnVerify ? (cnOptions.english ? " V" : " 验") : "") + (I.cnMore ? " ▶" : "");
    return `<div class="status"><b class="${Re ? "sel" : ""}">${Re ? "\u21E7" : ""}</b>${L.io.startsWith("Math") ? "\u25A3" : ""} <b class="sel">${L.angle[0]}</b>${L.number.startsWith("Norm") ? "" : (cnII ? L.number.split(" ")[0].toUpperCase() : L.number.split(" ")[0])} ${L.engineer ? "E" : ""} ${n}<span>${K.length ? "\u25B2" : ""} ${I.histIndex < K.length - 1 ? "\u25BC" : ""} \u2600</span></div>`;
  }
  var _t = (n) => '<div class="heading">' + ie(oe(n)) + "</div>",
    lr = (n, e = "") => `<div class="line ${e}"><div class="content">${n}</div></div>`,
    Eo = (n, e, r = 4) =>
      e > r
        ? `<i class="scroll" style="height:${(88 * r) / e}%;top:${10 + (88 * (1 - r / e) * n) / (e - 1)}%"></i>`
        : "",
    fr = (n, e, r = 4) => Math.max(0, Math.min(e - r, n - r + 1));
  function Kr(n) {
    S.querySelectorAll("[data-i]").forEach((e) => (e.onclick = () => ln(() => n(+e.dataset.i))));
  }
  function Gu(n) {
    let { cols: e, data: r, row: o, col: a } = n,
      l = e.length,
      c = fr(o, r.length, 3),
      s = fr(a, l, 3),
      t =
        '<table class="grid"><tr><th>' +
        ie(cnII && n.cnVerify ? (cnOptions.english ? "V" : "验") : n.corner || "") +
        "</th>" +
        e
          .slice(s, s + 3)
          .map((u) => "<th>" + ie(cnII ? oe(u) : u) + "</th>")
          .join("") +
        "</tr>";
    for (let u = c; u < c + 3; u++) {
      t += "<tr><th>" + (u < r.length ? u + 1 : "") + "</th>";
      for (let f = s; f < Math.min(s + 3, l); f++) {
        let d = r[u]?.[f] ?? "";
        t += `<td class="${o === u && a === f ? "sel" : ""}" ${u < r.length ? 'data-i="' + (u * l + f) + '"' : ""}>${typeof d == "number" ? Ge(d, 6) : ie(d)}</td>`;
      }
      t += "</tr>";
    }
    let i = n.info?.(o, a) ?? n.title + " " + Vn(r[o]?.[a] ?? "");
    n.clip && (i = (cnII && !cnOptions.english ? oe(n.clip.cut ? "Cut" : "Copy") + " " : n.clip.cut ? "CUT " : "COPY ") + n.clip.name + "\u2192" + ce(o, a)),
      n.tag === "grab" && (i = oe("Grab") + " " + ce(o, a)),
      (S.innerHTML = t + "</table>" + lr(n.ed ? n.ed.view(Pn) : i, "input")),
      Kr((u) => {
        // Committing x may remove the distribution result column.
        if (n.ed) qo(n);
        n.row = Math.min(Math.floor(u / l), n.data.length - 1);
        n.col = Math.min(u % l, n.cols.length - 1);
      });
  }
  function Ku(n) {
    let { names: e, idx: r, values: o, ed: a } = n,
      l = a ? 2 : 4,
      c = fr(r, e.length, l);
    (S.innerHTML =
      _t(cnII && n.cnVerify ? (cnOptions.english ? "V " : "验 ") + oe(n.title) : n.title) +
      '<div class="fields">' +
      e
        .slice(c, c + l)
        .map((s, t) => {
          let i = c + t;
          return `<button data-i="${i}" class="field ${r === i ? "sel" : ""}"><span>${ie(oe(s))}</span><span>${ie(o[i])}</span></button>`;
        })
        .join("") +
      "</div>" +
      (a ? lr(a.view(Pn), "input") : "")),
      Kr((s) => {
        n.ed && Io(n), (n.idx = s);
        if (distributionExecuteSelected(n)) ra(n, "ok");
      });
  }
  function Ju(n) {
    let { rows: e, idx: r, detail: o } = n,
      a = _t(n.title);
    if (o) {
      let [l, c] = e[r];
      a +=
        '<div class="record"><span class="caption">' +
        ie(oe(l)) +
        "</span>" +
        lr(typeof c == "string" ? Vn(c) : formattedAnswer(n, c, L), "answer") +
        "</div>";
    } else {
      let l = fr(r, e.length);
      a +=
        '<div class="list">' +
        e
          .slice(l, l + 4)
          .map(
            ([c, s], t) =>
              `<div data-i="${t + l}" class="${r === t + l ? "sel" : ""}"><span class="label">${ie(oe(c))}</span><span class="value">${n.solverEditor ? variableValue(s) : Vn(s)}</span></div>`,
          )
          .join("") +
        "</div>";
    }
    (S.innerHTML = a + Eo(r, e.length, o ? 1 : 4)),
      Kr((l) => {
        (n.idx = l), (n.detail = !n.solverEditor);
      });
  }
  function Wu(n) {
    let { items: e, idx: r } = n,
      o = n.mainCount ? (r < n.mainCount ? 0 : n.mainCount) : fr(r, e.length);
    const limit = n.mainCount && !o ? n.mainCount : o + 4;
    (S.innerHTML =
      `<div class="menu-position" aria-hidden="true">${o > 0 ? "▲" : ""}${limit < e.length ? "▼" : ""}</div>` +
      `<div class="menu ${displayLanguage() === "English" ? "" : "cn"}">` +
      e
        .slice(o, limit)
        .map(([a, , l], c) => {
          let s = oe(a),
            t = String(s).length > 21 ? 25 : String(s).length > 19 ? 29 : 33;
          const number = cnII && cnOptions.numbers && n.tag !== "variableList" && cnShortcut(o+c);
          const radio = cnII && (l === "●" || l === "○");
          const prefix = (number ? `<b class="option-no">${number}</b>` : "") +
            (radio ? `<span aria-hidden="true" class="choice ${l === "●" ? "chosen" : ""}"></span>` : "");
          const tail = n.locked ? (r === o+c
            ? '<svg class="lock-icon" viewBox="0 0 16 18" aria-label="' +
              (cnOptions.english ? 'Locked' : '已锁定') +
              '"><path fill="currentColor" fill-rule="evenodd" d="M3 8V5a5 5 0 0 1 10 0v3h2v10H1V8zm2 0h6V5a3 3 0 0 0-6 0zm2 3h2v4H7z"/></svg>'
            : "") : radio ? "" : ie(l || "");
          const pressed = radio ? ' aria-pressed="' + (l === "●") + '"' : '';
          return `<button class="${r === o + c ? "sel" : ""}"${pressed} aria-current="${r === o + c}" data-i="${c + o}" style="font-size:${t}px">${prefix}<span class="item-label">${ie(s)}</span><span class="tail">${tail}</span></button>`;
        })
        .join("") +
      "</div>" +
      (n.mainCount ? '<i class="scroll" style="height:44%;top:' + (o ? 54 : 10) + '%"></i>' : Eo(r, e.length))),
      Kr((a) => {
        (n.idx = a), e[a][1]();
      });
    for (const label of S.querySelectorAll(".menu button .item-label")) {
      let size = parseFloat(label.parentElement.style.fontSize);
      while (size > 19 && label.scrollWidth > label.clientWidth + 1)
        label.parentElement.style.fontSize = --size + "px";
    }
  }
  function formattedAnswer(screen, value, cfg) {
    if (cnII && value instanceof x && cfg.io !== "MathI/MathO") {
      const polar = screen.mode === "Polar" || (cfg.polar && screen.mode !== "Rectangular");
      const mode = ["Rectangular","Polar"].includes(screen.mode) ? "Standard" : screen.mode;
      const first = Ze(polar ? value.abs() : value.re, cfg, mode);
      const angle = polar ? value.arg() / Nr[cfg.angle] : 0;
      const second = polar ? "∠" + Ze(angle, cfg, mode)
        : (value.im < 0 ? "−" : "+") +
          (Math.abs(value.im) === 1 ? "" : Ze(Math.abs(value.im), cfg, mode)) + "i";
      return '<span class="complex-lines"><span>' + first + '</span><span>' + second + '</span></span>';
    }
    const detail = screen.cnNumber;
    if (detail?.kind === "remainder" && ["Standard", "Exact", "Decimal"].includes(screen.mode))
      return Ge(value) + (displayLanguage() === "English" ? " R " : " 余 ") + Ze(T(detail.rem), cfg, "Decimal");
    if (detail?.kind === "fraction" && (screen.mode === "Exact" || (screen.mode === "Standard" &&
        (detail.explicit || !cfg.io.endsWith("DecimalO"))))) {
      const top = Math.abs(+detail.top), bottom = +detail.bottom;
      const sign = +detail.top < 0 ? "−" : "";
      const marker = fi(top, bottom) > 1 ? " ◢" : "";
      return sign + (cfg.io.startsWith("Line") ? top + "┘" + bottom : Wn(top, bottom)) + marker;
    }
    const number = Ze(value, cfg, screen.mode, screen.offset);
    return screen.engActive ? number + '<span class="eng-arrows">◀▶</span>' : number;
  }
  function Qu(n) {
    const linear = cnII && L.io.startsWith("Line") && n.kind === "calc" && _ !== 8;
    let e = n.result == null,
      r = n.ed.view(Pn, e),
      o = lr(r, "entry" + (L.small && L.io.startsWith("Line") ? " sm" : ""));
    if (!e) {
      let l = n.cnVerify && n.cnTruth != null ? (n.cnTruth ? "True" : "False") : n.pair
        ? n.pair.map((c, s) => n.pairLabels[s] + "=" + Ge(c, 7)).join(" ")
        : formattedAnswer(n, n.result, xo());
      o += lr(l, "answer");
    }
    _ === 8 &&
      n.ed.empty &&
      (o +=
        '<div class="baseHint">' +
        (displayLanguage() === "English"
          ? "Press [" + (cnII ? "转换" : "FORMAT") + "]<br>to change format."
          : "按 [" + (cnII ? "转换" : "FORMAT") + "] 切换进制") +
        "</div>"),
      (S.innerHTML =
        (_ === 8
          ? '<div class="baseTitle">' + (Re ? "\u21E7 " : "") + "[" + oe(ht[dr]) + "]</div>"
          : n.title
            ? _t(n.title)
            : Zu()) +
        '<div class="calc">' +
        o +
        "</div>"),
      n.title && (S.querySelector(".calc").style.height = "calc(100% - 35px)");
    let a = S.querySelector(".calc");
    if (linear) {
      a.classList.add("linear");
      a.classList.toggle("compact", L.small);
      a.dataset.rows = L.small ? "6" : "4";
    }
    for (let l = 0; !linear && l < 12 && a.scrollHeight > a.clientHeight + 2; l++)
      for (let c of a.children) c.style.fontSize = 37 - l * 1.7 + "px";
  }
  function Yu() {
    for (let n of S.querySelectorAll(".line")) {
      let e = n.firstElementChild;
      if (n.classList.contains("answer") || n.classList.contains("input")) {
        let r = parseFloat(getComputedStyle(n).fontSize);
        for (; r > 19 && (e.offsetWidth > n.clientWidth || e.offsetHeight > n.clientHeight + 1); )
          (r -= 1), (n.style.fontSize = r + "px");
      }
      if (n.matches(".linear .entry")) {
        const cursor = e.querySelector(".cursor");
        if (!cursor) n.scrollTop = n.scrollHeight;
        else {
          const box = cursor.getBoundingClientRect(), view = n.getBoundingClientRect();
          const scale = view.height / n.clientHeight || 1;
          const row = parseFloat(getComputedStyle(n).lineHeight);
          if (box.bottom > view.bottom) n.scrollTop += row * Math.ceil((box.bottom - view.bottom) / scale / row);
          else if (box.top < view.top) n.scrollTop -= row * Math.ceil((view.top - box.top) / scale / row);
        }
        const status = S.querySelector(".status");
        status?.classList.toggle("more-up", n.scrollTop > 1);
        status?.classList.toggle("more-down", n.scrollTop + n.clientHeight < n.scrollHeight - 1);
        continue;
      }
      if (e.offsetWidth > n.clientWidth) {
        let r = e.querySelector(".cursor");
        if (r) {
          let o =
            (r.getBoundingClientRect().left - e.getBoundingClientRect().left) /
            Number(getComputedStyle(document.documentElement).getPropertyValue("--scale"));
          n.scrollLeft = Math.max(0, o - n.clientWidth + 35);
        } else n.classList.contains("answer") || (n.scrollLeft = n.scrollWidth);
        if (n.classList.contains("entry")) {
          const status = S.querySelector(".status");
          if (status) {
            status.classList.toggle("more-left", n.scrollLeft > 1);
            status.classList.toggle("more-right", n.scrollLeft + n.clientWidth < n.scrollWidth - 1);
          }
        }
      }
    }
  }
  function Mt() {
    let n = I;
    // Values above 1 are clipped by CSS. Use the full range of all nine steps.
    S.style.opacity = cnII ? L.contrast <= 5 ? 0.49 + L.contrast * 0.09 : 0.94 + (L.contrast - 5) * 0.015 : 0.49 + L.contrast * 0.1;
    S.style.filter = cnII && L.contrast > 5 ? "contrast(" + (1 + (L.contrast - 5) / 20) + ")" : "";
    let e = document.querySelector("#announce");
    if (n.kind === "home") {
      Kt(S, n.idx, Ur, oe, (r) => ln(() => bn(r))), (e.textContent = oe(hr[n.idx]));
      return;
    }
    switch (n.kind) {
      case "off":
        S.innerHTML = "";
        break;
      case "device": {
        const en = cnOptions.english;
        const groups = n.id.value.match(/[0-9]{4}/g);
        const label = n.id.temporary ? (en ? "Temporary" : "临时") : (en ? "Local" : "本机");
        S.innerHTML = '<div class="device-readout"><div class="heading">' +
          (en ? "Simulator ID" : "模拟器 ID") + ' · ' + label + '</div>' +
          '<div class="device-digits">' + groups.map(group => '<span>' + group + '</span>').join('') +
          '</div><div class="id-foot">' + (en ? "No hardware ID" : "无硬件 ID") +
          '<span>' + ie(n.version) + '</span><span>[OK]</span></div></div>';
        break;
      }
      case "shortcuts":
        drawShortcuts(n);
        break;
      case "menu":
        Wu(n);
        break;
      case "form":
        Ku(n);
        break;
      case "grid":
        Gu(n);
        break;
      case "report":
        Ju(n);
        break;
      case "edit":
      case "calc":
        Qu(n);
        break;
      case "contrast":
        S.innerHTML =
          '<div class="contrast">' +
          z(10)
            .map((r) => '<i style="opacity:' + r / 9 + '"></i>')
            .join("") +
          '</div><div class="field">' + oe("Light") + ' ◀<span>' +
          L.contrast +
          "</span> ▶ " + oe("Dark") + "</div>";
        break;
      case "qr":
        S.innerHTML =
          '<div class="prompt">' + oe("QR Code") + '<br>' +
          (n.manual && !navigator.onLine ? '<span class="small">离线 · 手册需联网</span>' : "") +
          "<br>[\u21A9]</div>";
        S.append(n.canvas);
        break;
      case "prompt":
      case "error":
        S.innerHTML =
          '<div class="prompt"><strong>' +
          ie(oe(n.title)) +
          "</strong><br>" +
          ie(n.body) +
          '</div><div class="hint">' +
          (n.kind === "error" ? "[\u25C0][\u25B6] " + oe("Go Back") + "  [AC] " + oe("Clear") : "[OK]") +
          "</div>";
        break;
    }
    Re && n.kind !== "calc" && S.insertAdjacentHTML("beforeend", '<span class="mark sel">\u21E7</span>'),
      Yu(),
      (e.textContent = ["menu","shortcuts"].includes(n.kind) ? oe(n.items[n.idx][0]) : S.innerText);
  }
  function emulateMemory() {
    return cnII && window.calculatorDevice?.handheldMemory === true;
  }
  let resetRequest = 0;
  function confirmMemoryReset(kind, changes, apply) {
    const device = window.calculatorDevice;
    if (typeof device?.confirmReset !== "function") return;
    const request = ++resetRequest, screen = I;
    const before = store.encode(snapshot());
    device.confirmReset(kind, () => {
      // The dialog can outlive the screen (auto power-off) or its data.
      if (request !== resetRequest) return false;
      resetRequest++;
      if (I !== screen || !emulateMemory() || before !== store.encode(snapshot())) return false;
      // The normal store checks for a competing tab and reports write errors.
      // Publish the new state first so an unsuccessful write leaves RAM intact.
      if (!store.save({ ...snapshot(), ...changes })) return false;
      ln(apply);
      return true;
    });
  }
  function finishChoice(parent, items, index) {
    // On the CN settings pages the filled circle moves in place. Back goes
    // one level up. The international panel retains its original behavior.
    if (cnII && parent?.kind === "menu" && (parent.mainCount || parent.prev?.mainCount ||
        parent.prev?.prev?.mainCount)) {
      items.forEach((item, i) => { item[2] = i === index ? "●" : "○"; });
      return M(items, index, parent);
    }
    D(parent);
  }
  function Hr(n, e, r = e) {
    let o = I,
      a = ue(r, (l) => {
        if (n === "io" && emulateMemory() && Object.keys(sn).length &&
            L.io.startsWith("Math") !== e[l].startsWith("Math")) {
          const cfg = { ...L, io: e[l] }, defs = {};
          return confirmMemoryReset("functions", { cfg, defs }, () => {
            sn = defs;
            L = cfg;
            K = [];
            // Settings can be opened on a live function table. Its closures
            // use these same rows. Keep every x, drop obsolete y values.
            for (let page = o; page; page = page.prev) {
              if (page.tag === "table") page.data.forEach(row => row.fill("", 1));
            }
            finishChoice(o, a, l);
          });
        }
        n === "io" && (K = []), (L[n] = e[l]), finishChoice(o, a, l);
      });
    a.forEach((l, c) => (l[2] = L[n] === e[c] ? "\u25CF" : "\u25CB")), M(a, Math.max(0, e.indexOf(L[n])));
  }
  var ge = (n, e, r = [!0, !1], o = ["On", "Off"]) => [n, () => Hr(e, r, o), "\u25B6"];
  function cnSetting(label, key, values = [true,false], labels = ["On","Off"]) {
    return [label, () => {
      const previous = I;
      const items = labels.map((name,i) => [name, () => {
        cnOptions[key] = values[i];
        finishChoice(previous, items, i);
      }, cnOptions[key] === values[i] ? "●" : "○"]);
      M(items, values.indexOf(cnOptions[key]));
    }, "▶"];
  }
  function Xu() {
    let n = ge(
      "Language",
      "lang",
      ["English", "\u7B80\u4F53\u4E2D\u6587"],
      ["English", "\u7B80\u4F53\u4E2D\u6587"],
    );
    M([
      [
        "Calc Settings",
        () =>
          M([
            [
              "Input/Output",
              () => Hr("io", ["MathI/MathO", "MathI/DecimalO", "LineI/LineO", "LineI/DecimalO"]),
              "\u25B6",
            ],
            ["Angle Unit", () => Hr("angle", ["Degree", "Radian", "Gradian"]), "\u25B6"],
            [
              "Number Format",
              () =>
                M(
                  ["Fix", "Sci", "Norm"].map((a, l) => [
                    a,
                    () =>
                      Hr(
                        "number",
                        z(l === 2 ? 2 : 10).map((c) => a + " " + (c + !!l)),
                      ),
                    "\u25B6",
                  ]),
                ),
              "\u25B6",
            ],
            ge("Engineer Symbol", "engineer"),
            ge("Fraction Result", "mixed", [!0, !1], ["Mixed Fraction", "Improp Fraction"]),
            ge("Complex Result", "polar", [!1, !0], ["a+bi", "r\u2220\u03B8"]),
            ge("Decimal Mark", "comma", [!1, !0], ["Dot", "Comma"]),
            ge("Digit Separator", "separate"),
            ...(cnII ? [
              cnSetting("Exp Key", "expPower", [false,true], ["Scientific","Power"]),
              cnSetting("Format Key", "formatMenu", [false,true], ["Toggle Decimal","Format Menu"]),
            ] : []),
          ]),
        "\u25B6",
      ],
      [
        "System Settings",
        () =>
          M([
            ["Contrast", () => D({ kind: "contrast", prev: I }), "\u25B6"],
            ...(cnII ? [
              cnSetting("Language","english",[true,false],["English","中文"]),
              ge("MultiLine Font","small",[false,true],["Normal Font","Small Font"]),
              cnSetting("Numbered Options","numbers"),
              ge("Auto Power Off", "minutes", [10, 60], ["10 Min.", "60 Min."]),
            ] : [
            ge("Auto Power Off", "minutes", [10, 60], ["10 Min.", "60 Min."]),
            ge("MultiLine Font", "small", [!1, !0], ["Normal Font", "Small Font"]),
            ge("QR Code", "qr", [3, 11], ["Version 3", "Version 11"]),
            n,
            ["Variable Keys", () => {
              const previous = I;
              const choices = ue(["Number Shortcuts", "Direct Entry"], (index) => {
                directVariables = index === 1;
                D(previous);
              });
              choices.forEach((choice, i) => { choice[2] = i === +directVariables ? "●" : "○"; });
              M(choices, +directVariables);
            }, "▶"],
            ]),
          ]),
        "\u25B6",
      ],
      [
        "Reset",
        () =>
          M(
            ue(
              ["Settings & Data", "Variable Memory", "Initialize All"],
              (a) =>
                Zr(() => {
                  a !== 1 &&
                    ((L = a === 0 ? { ...Ar, contrast: L.contrast, minutes: L.minutes } : { ...Ar }),
                    (sn = {}),
                    (Be = {}),
                    (On = [1, 5, 1]),
                    (distributionMemory = {}),
                    (tableInputs = null),
                    (directVariables = false),
                    (cnOptions = { ...cnDefaults, international: !cnII,
                      english: a === 0 && cnOptions.english }),
                    (pe = []),
                    (_e = {}),
                    (dr = 10),
                    (Ce = 1),
                    (Bn = 2),
                    (recent = []),
                    (K = [])),
                    a !== 0 && ((ye = yo()), (zr = T(0))),
                    (_ = 0),
                    yn(),
                    (xn = null);
                }),
              "\u25B6",
            ),
          ),
        "\u25B6",
      ],
      ...(cnII ? [
        ["Math Box", () => bn(12), "▶"],
        ["QR Code", () => { const source = I.prev;
          Ro((source?.ed?.text || hr[_]) + (source?.result != null ? " = " + source.result : ""));
        }, "▶"],
      ] : [[
        "Get Started",
        () => Ro("https://support.casio.com/global/en/calc/manual/fx-570CW_991CW_en/"),
        "\u25B6",
      ],
      n]),
      [
        displayLanguage() === "English" ? "App & Data" : "应用与数据",
        () => document.querySelector("#app-menu").click(),
        "\u25B6",
      ],
    ]);
  }
  function Ro(n) {
    let e = wo.default.create(n, { errorCorrectionLevel: "L", version: n.length <= 40 ? L.qr : void 0 }),
      r = e.modules.size,
      o = document.createElement("canvas");
    (o.className = "qr"), (o.width = o.height = r + 8);
    let a = o.getContext("2d");
    (a.fillStyle = "#d0e4d9"), a.fillRect(0, 0, r + 8, r + 8), (a.fillStyle = "#0b1712");
    for (let l = 0; l < r; l++)
      for (let c = 0; c < r; c++) e.modules.get(l, c) && a.fillRect(c + 4, l + 4, 1, 1);
    D({ kind: "qr", prev: I, canvas: o, manual: n.startsWith("https://support.casio.com/") });
  }
  function Su() {
    let n = I;
    M([
      ["f(x)", () => we(n, "f(")],
      ["g(x)", () => we(n, "g(")],
      ...["f", "g"].map((e) => ["Define " + e + "(x)", () => Bt(e, n), "\u25B6"]),
    ]);
  }
  function Bt(n, e) {
    Ot(
      n + "(x) =",
      (r) => {
        qn(r.text),
          A(!r.text.includes(n + "("), "Definition ERROR"),
          (sn[n] = r.root),
          D(e),
          I.tag === "table" && ur(e);
      },
      sn[n] || [],
    );
  }
  function storedScalar(value) {
    A(!Array.isArray(value));
    if (value instanceof x) {
      A(_ === 7 && value.isFinite());
      return encodeResult(value);
    }
    const exact = T(value);
    const number = te(exact);
    // Keep legacy Number backups for ordinary values. A decimal string avoids
    // losing digits in a write/read cycle (for example, 10^16 + 1).
    return exact.eq(T(number)) ? number : exact.toString();
  }
  function variableValue(value) {
    // Variable list entries are plain text and always use Norm 1.
    if (typeof value === "object" && Object.hasOwn(value, "im")) {
      const sign = value.im < 0 ? "−" : value.re ? "+" : "";
      const coefficient = Math.abs(value.im) === 1 ? "" : variableValue(Math.abs(value.im));
      return (value.re ? variableValue(value.re) : "") + sign + coefficient + "i";
    }
    const number = T(value).toSD(10);
    if (number.e >= -2 && number.e < 10) return Ge(number);
    const exponent = String(number.e).replace(/[-0-9]/g, (ch) =>
      ch === "-" ? "⁻" : "⁰¹²³⁴⁵⁶⁷⁸⁹"[Number(ch)]);
    return Ge(number.div(T(10).pow(number.e))) + "×10" + exponent;
  }
  function ju() {
    const screen = I;
    const locked = cnII && screen.tag === "stats" && !!screen.ed;
    function storeSelected(name) {
      let value;
      if (screen.kind === "report") value = screen.rows[screen.idx][1];
      else if (screen.kind === "grid") value = screen.data[screen.row][screen.col];
      else if (screen.kind === "form") value = screen.values[screen.idx];
      else value = screen.result;
      value ??= screen.ed?.text ? kn(screen.ed.text, Gr()) : zr;
      A(value !== "", "No Data");
      ye[name] = storedScalar(value);
      D(screen);
    }
    M(qr.map((name) => {
      // BASE-N distinguishes a menu recall of A from hexadecimal digit A.
      const recall = ["Recall", () => we(screen, _ === 8 ? "$" + name : name)];
      const actions = locked ? [recall] : [
        ["Store", () => storeSelected(name)],
        recall,
        ["Edit", () => Ot(name + " =", (editor) => {
          ye[name] = storedScalar(kn(editor.text, Gr()));
          D(screen);
        })],
      ];
      return [name + " = " + variableValue(ye[name]), () => M(actions), locked ? "" : "▶"];
    }));
    I.tag = "variableList";
    I.locked = locked;
  }
  function editSelectedVariable(menu, key) {
    if (menu.locked) return;
    const name = qr[menu.idx];
    Ot(name + " =", (editor) => {
      const value = storedScalar(kn(editor.text, Gr()));
      ye[name] = value;
      menu.items[menu.idx][0] = name + " = " + variableValue(value);
      D(menu);
    });
    we(I, key);
  }
  function commandList(items) {
    if (!cnII || _ !== 10) return items;
    return items.map(item => item[1] === "Dot(" ?
      [cnOptions.english ? "Dot product (•)" : "数量积(•)", "•"] : item);
  }
  function No(fast = false) {
    let n = I,
      e = (a, l) => [a, () => M(l.map(([c, s]) => [c, () => we(n, s)])), "\u25B6"],
      r = Object.entries(bi).map(([a, l]) => e(a, l)),
      o = r.pop();
    if (
      (r.push(
        e(
          "Engineer Symbol",
          Object.values(hn).map((a) => [a, Ir["\u208D" + a + "\u208E"]]),
        ),
        [
          "Sci Constants",
          () =>
            M(
              Object.entries(dt).map(([a, l]) =>
                e(
                  a,
                  Object.keys(l).map((c) => [c, Ir[c]]),
                ),
              ),
            ),
          "\u25B6",
        ],
        [
          "Unit Conversions",
          () =>
            M(
              Object.entries(yi).map(([a, l]) => [
                a,
                () =>
                  M(
                    l.flatMap(([c, s, t, i = 0]) =>
                      [!1, !0].map((u) => [
                        u ? s + "\u2192" + c : c + "\u2192" + s,
                        () => {
                          D(n);
                          let f = I.result != null || !I.ed?.text ? ["Ans"] : I.ed.root,
                            [mul, div] = String(t).replace("e", "E").split("÷"),
                            m = u
                              ? ")" + (div ? "×(" + div + ")" : "") + "÷(" + mul + ")−(" + i + ")"
                              : "+(" + i + "))×(" + mul + ")" + (div ? "÷(" + div + ")" : "");
                          (Pn[m] = ") " + (u ? s + "\u2192" + c : c + "\u2192" + s)),
                            (I.ed = new fe(["(", ...f, m])),
                            I.kind === "calc" &&
                              ((I.result = null), Co(I, kn(I.ed.text, Gr({
                                statistics: n.tag === "statCalc" ? statisticLookup(n.regression) : null,
                              })), {}, "Decimal"));
                        },
                      ]),
                    ),
                  ),
                "\u25B6",
              ]),
            ),
          "\u25B6",
        ],
        o,
      ),
      mt[_] && r.unshift(e(mt[_][0], commandList(mt[_][1]))),
      _ === 8 &&
        r.splice(
          1,
          r.length - 1,
          e("Base Prefix", [
            ["Decimal(d)", "d"],
            ["Hexadecimal(h)", "h"],
            ["Binary(b)", "b"],
            ["Octal(o)", "o"],
          ]),
          e(
            "Hex Value",
            Array.from("ABCDEF", (a) => [a, a]),
          ),
        ),
      _ === 3 && n.tag === "sheet")
    ) {
      let a = ["Min", "Max", "Mean", "Sum"].map((l) => [l, () => we(n, l + "(")]);
      n.kind === "grid" &&
        a.unshift([
          "Grab",
          () => {
            D({
              ...n,
              tag: "grab",
              prev: n,
              ed: null,
              readonly: !0,
              enter: (l) => we(n, ce(l.row, l.col)),
            });
          },
        ]),
        a.push(["Range (:)", () => we(n, ":")], ["Absolute ($)", () => we(n, "$")]),
        r.unshift(["Spreadsheet", () => M(a), "\u25B6"]);
    }
    if (n.tag === "statCalc") r.unshift(["Statistics", () => statisticsCatalog(n), "▶"]);
    if (!cnII || _ === 8) return M(r);
    const commands = (list) => list.map(([label,key]) => [label, () => we(n,key), "", key]);
    const [diff, integral, sum, logBase, log, lnKey, product] = commands(bi["Func Analysis"]);
    const [abs, rnd, int, floor, gcd, lcm] = commands(bi["Numeric Calc"]);
    const [percent, ...other] = commands(bi.Other);
    const [recurring, fix] = cnNumericCatalog(n,"num");
    const groups = {
      "Func Analysis": [diff, integral, sum, product, ...cnNumericCatalog(n,"func"), log, logBase, lnKey].filter(Boolean),
      Probability: [percent, ...commands(bi.Probability)],
      "Numeric Calc": [gcd, lcm, abs, recurring, int, rnd, floor, fix].filter(Boolean),
      Other: other,
    };
    for (const [title, entries] of Object.entries(groups)) {
      const group = r.find(item => item[0] === title);
      if (group) group[1] = () => M(entries);
    }
    const statements = cnStatements(n);
    if (statements.length) r.splice(r.length-1,0,["Statements/Assign", () => M(statements), "▶"]);
    const verify = cnVerifyCatalog(n);
    r.unshift(...verify);
    if (!fast) return M(r);
    const quick = [];
    if (verify.length) quick.push(...verify);
    if (mt[_]) quick.push(...commands(commandList(mt[_][1])));
    if (n.tag === "sheet" || n.tag === "statCalc") quick.push(r[verify.length]);
    quick.push(...groups["Func Analysis"]);
    // In the default Calculate list, the 0 key inserts percent.
    if (quick.length === 8) quick.push(other[0]);
    quick.push(...groups.Probability, ...groups["Numeric Calc"], ...commands(bi["Angle/Coord/Sexa"]),
      ...commands(bi["Hyperbolic/Trig"]), ...statements, ...other.filter(item => !quick.includes(item)),
      ...commands(Object.values(hn).map(symbol => [symbol,Ir["₍" + symbol + "₎"]])));
    D({kind:"shortcuts", items:quick, idx:0, prev:n});
  }
  function drawShortcuts(screen) {
    const start = Math.floor(screen.idx / 15) * 15;
    const icons = {diff:"d/dx", integral:"∫", sum:"Σ", prod:"Π", log:"logₐ", log10:"log",
      "ln(":"ln", "ln":"ln", inv:"x⁻¹", nPr:"nPr", nCr:"nCr", abs:"Abs", "RanInt(":"RanInt",
      "Rnd(":"Rnd", "Int(":"Int", "Intg(":"Intg", "RndFix(":"RndFix", "gcd(":"GCD", "lcm(":"LCM"};
    let html = '<div class="quick-grid">';
    for (const [i, [title,,,key]] of screen.items.slice(start,start+15).entries()) {
      const label = icons[key] || key?.replace(/\($/,"") ||
        (/÷R/.test(title) ? "÷R" : /Simp/.test(title) ? "Simp" : /循环|Recurring/.test(title) ? "0.3̇" :
          /RndFix/.test(title) ? "RndFix" : oe(title));
      const number = cnOptions.numbers ? `<b class="option-no">${cnShortcut(i)}</b>` : "";
      const active = screen.idx === start+i;
      html += `<button data-i="${start+i}" aria-label="${ie(oe(title))}" class="${active ? "sel" : ""}">${number}<span>${ie(label)}</span></button>`;
    }
    S.innerHTML = html + '</div><div class="quick-caption">' + ie(oe(screen.items[screen.idx][0])) +
      '<span>' + (start/15+1) + '/' + Math.ceil(screen.items.length/15) + '</span></div>';
    Kr(i => screen.items[i][1]());
  }
  function quickKey(screen,key) {
    const start = Math.floor(screen.idx/15)*15;
    const code = cnKeys.indexOf(key);
    if (key === "back" || key === "AC") return D(screen.prev);
    if (Ae(key)) return screen.items[screen.idx][1]();
    if (code !== -1) return screen.items[start+code]?.[1]();
    const delta = {left:-1,right:1,up:-3,down:3,pgup:-15,pgdown:15}[key];
    if (delta) screen.idx = Math.max(0,Math.min(screen.items.length-1,screen.idx+delta));
  }
  function ea() {
    let n = I;
    if (_ === 8) return Ao(n);
    if ((n.kind !== "calc" || n.result == null) && n.kind !== "report")
      if (n.kind === "calc" && n.ed.text) Jr(n);
      else return;
    let e = n.kind === "calc" ? n.result : n.rows[n.idx][1];
    if (Array.isArray(e) || typeof e == "string") return;
    let r = ["Standard", "Decimal"];
    e instanceof x
      ? r.push("Rectangular", "Polar")
      : (Number.isInteger(+e) && Math.abs(+e) >= 2 && Math.abs(+e) < 1e10 &&
          r.push(_ === 0 && +e > 0 ? "Prime Factor" : "Full Factor"),
        Number.isInteger(+e) || r.push("Fraction", "Mixed Fraction"),
        !n.pair && r.push("Engineer"),
        Math.abs(+e) < 1e7 && r.push("Sexagesimal"));
    if (cnII && _ === 0 && cnRecurring(e)) r.splice(2,0,"Recurring");
    if (r.includes("Prime Factor") && +e >= 1009 ** 2 && nu(e).includes("(")) r.push("Full Factor");
    let o = {
      Engineer: "ENG Notation",
      Fraction: "Improper Fraction",
      Polar: "Polar Coord",
      Rectangular: "Rectangular Coord",
    };
    M(
      ue(
        r.map((a) => o[a] || a),
        (a) => {
          let l = r[a];
          if (l === "Prime Factor") {
            let c = n.kind === "calc" ? n.result : n.rows[n.idx][1];
            Ze(c, L, l);
          }
          D(n),
            (n.offset = 0),
            (n.engActive = l === "Engineer"),
            (n.mode = l === "Standard" ? "Exact" : l),
            n.kind === "report" && (n.detail = !0);
        },
      ),
    );
  }
  function Ao(n) {
    M(
      ue(
        [10, 16, 2, 8].map((e) => ht[e]),
        (e) => {
          let r = [10, 16, 2, 8][e];
          n.result != null && Xn(n.result, r), (dr = r), D(n);
        },
        "",
      ),
    );
  }
  function na(n) {
    if (!K.length) return bo("No History");
    M(
      K.slice()
        .reverse()
        .map((e, r) => [
          In(e.seq).slice(0, 21),
          () => {
            D(n), Ht(n, K.length - 1 - r);
          },
        ]),
    );
  }
  function Ht(n, e) {
    let r = K[e];
    if (cnII && r) {
      n.cnMore = null;
      const comparison = [0, 7].includes(_) && r.seq.some((op) => cnRelations.includes(op));
      if (comparison) n.cnVerify = true;
      n.cnTruth = comparison ? !!+r.result : null;
    }
    r &&
      ((n.histIndex = e),
      (n.ed = new fe(r.seq)),
      (n.result = r.result),
      (n.mode = r.mode),
      (n.cnNumber = r.cnNumber),
      (n.pair = r.pair),
      (n.pairLabels = r.pairLabels),
      (n.offset = 0));
  }
  function Co(n, e, r = {}, o = "Standard") {
    if (
      (Ze(e, xo(), o),
      (n.result = zr = e),
      (n.cnNumber = r.cnNumber),
      (n.mode = o),
      (n.offset = 0),
      (n.pair = r.pair),
      (n.pairLabels = r.labels),
      r.pair && ([ye.x, ye.y] = r.pair),
      Array.isArray(e))
    ) {
      let a = _ === 9 ? "MatAns" : "VctAns";
      Be[a] = e;
      let l = Array.isArray(e[0]) ? e : [e];
      Ve(
        a,
        l,
        z(l[0].length).map((c) => String(c + 1)),
        {
          readonly: !0,
          tag: "arrayResult",
          prev: n,
          corner: "Ans",
          enter: () => {
            if (!cnII) return ve();
            n.result = null;
            n.ed = new fe(n.ed.root);
            D(n);
          },
          info: (c, s) => a + "[" + (_ === 9 ? c + 1 + "," : "") + (s + 1) + "]=" + Ge(l[c][s]),
        },
      );
    }
    const seq = structuredClone(n.ed.root);
    recent.push({
      app: _,
      ...(n.tag === "statCalc" ? { regression: n.regression } : {}),
      at: Date.now(),
      base: dr,
      seq,
      result: encodeResult(e),
      mode: o,
      pair: n.pair,
      pairLabels: n.pairLabels,
      cnNumber: n.cnNumber,
      ...(cnII && n.cnVerify && n.ed.root.some(key => cnRelations.includes(key))
        ? { verified: !!+e } : {}),
    });
    if (recent.length > 50) recent.shift();
    K.push({ seq, result: e, mode: o, pair: n.pair, pairLabels: n.pairLabels, cnNumber: n.cnNumber }),
      K.length > 50 && K.shift(),
      (n.histIndex = K.length - 1);
  }
  // Use full-width ordering signs in persisted sequences. The backup format
  // intentionally excludes literal HTML delimiters from user-entered text.
  const cnRelations = ["=", "≠", "＞", "＜", "≥", "≤"];
  function cnStatements(screen) {
    if (!cnII || screen.kind !== "calc" || screen.cnVerify) return [];
    return [":", ...qr.map((variable) => "→" + variable)].map((item) => [
      item,
      () => {
        if (screen.result != null && item !== ":") {
          _n(screen);
          screen.ed.insert("Ans");
        }
        we(screen, item);
      },
    ]);
  }
  function cnVerifyCatalog(screen) {
    if (!cnII || !screen.cnVerify || screen.kind !== "calc") return [];
    return [[cnOptions.english ? "Verify" : "运算验证", () => M(ue(cnRelations, (_, op) => {
      if (screen.result != null && screen.cnTruth != null) {
        const seq = screen.ed.root;
        let start = seq.length;
        while (start && !cnRelations.includes(seq[start - 1])) start--;
        const right = seq.slice(start);
        _n(screen);
        screen.ed = new fe(right);
      }
      we(screen, op);
    })), "▶"]];
  }
  function cnVerifyTools(screen) {
    if (!cnII || ![0, 4, 5, 7].includes(_) ||
        !(screen.kind === "calc" || ["table", "polynomial", "simul"].includes(screen.tag))) return [];
    const label = cnOptions.english ? (screen.cnVerify ? "Verify OFF" : "Verify ON")
      : (screen.cnVerify ? "关闭运算验证" : "开启运算验证");
    return [[label, () => {
      D(screen);
      if (screen.tag === "simul" && screen.data.length !== 2 ||
          screen.tag === "polynomial" && screen.values.length !== 3) {
        bo(cnOptions.english ? "Verify Not Supported" : "不支持运算验证");
        return;
      }
      if (screen.kind === "calc") {
        // Clear transient replay without deleting the user's archived history.
        K = [];
        if (screen.result != null || screen.cnVerify) _n(screen);
      }
      screen.cnVerify = !screen.cnVerify;
      if (screen.tag === "table") ur(screen);
    }]];
  }
  function cnEqual(a, b) {
    if (a instanceof x || b instanceof x) {
      const left = Se(a), right = Se(b);
      return cnEqual(left.re, right.re) && cnEqual(left.im, right.im);
    }
    const left = T(a), right = T(b);
    if (left.eq(right)) return true;
    if (left.isInteger() && right.isInteger()) return false;
    const eps = typeof a === "number" || typeof b === "number" ? 16 * Number.EPSILON : "1e-24";
    return left.sub(right).abs().lte(dn.max(left.abs(), right.abs()).mul(eps));
  }
  function cnComparison(screen) {
    const terms = [[]], operators = [];
    for (const item of screen.ed.root) {
      if (cnRelations.includes(item)) {
        operators.push(item);
        terms.push([]);
      } else terms[terms.length - 1].push(item);
    }
    const less = operators.some((op) => op === "＜" || op === "≤");
    const greater = operators.some((op) => op === "＞" || op === "≥");
    A(operators.length, "No Operator");
    A(terms.every((term) => term.length) && !(less && greater) &&
      !((less || greater) && operators.includes("≠")), ee);
    const values = terms.map((term) => kn(In(term), Gr()));
    const tests = operators.map((op, i) => {
      const a = values[i], b = values[i + 1];
      A(!Array.isArray(a) && !Array.isArray(b));
      const equal = cnEqual(a, b);
      if (op === "=" || op === "≠") return op === "=" ? equal : !equal;
      A(!(a instanceof x || b instanceof x));
      if (equal) return op === "≤" || op === "≥";
      return less ? a.lt(b) : a.gt(b);
    });
    const truth = tests.every(Boolean);
    Co(screen, T(+truth));
    screen.cnTruth = truth;
  }
  function cnRunStatement(screen, approximate) {
    const tokens = screen.ed.root;
    const start = screen.result != null ? screen.cnMore : 0;
    const divider = tokens.indexOf(":", start);
    const statement = tokens.slice(start, divider < 0 ? tokens.length : divider);
    const assignment = statement.at(-1);
    const store = typeof assignment === "string" && /^→[A-Fxyz]$/.test(assignment);
    if (store) statement.pop();
    A(statement.length && divider !== tokens.length - 1, ee);
    const extra = {};
    let value;
    try {
      value = kn(In(statement), Gr({
        extra, statistics: screen.tag === "statCalc" ? statisticLookup(screen.regression) : null,
      }));
    } catch (error) {
      const width = list => In(list).replaceAll(" ", "").replaceAll("√", "sqrt").length;
      error.offset = width(tokens.slice(0,start)) + (error.offset ?? width(statement));
      throw error;
    }
    A(!Array.isArray(value) && !(store && extra.pair));
    const stored = store ? storedScalar(value) : null;
    // The next statement must see the latest Ans and assigned variables.
    const more = divider < 0 ? null : divider + 1;
    const mode = approximate || (L.io === "LineI/LineO" && In(statement).includes("."))
      ? "Decimal" : extra.dms ? "Sexagesimal" : "Standard";
    Co(screen, value, extra, mode);
    if (store) ye[assignment.slice(1)] = stored;
    screen.cnMore = more;
  }
  function Jr(n, e = !1) {
    if (cnII && n.ed.text) {
      if (n.cnVerify && n.result == null) return cnComparison(n);
      if (!n.cnVerify && (n.result != null ? n.cnMore : n.ed.root.some((s) =>
          s === ":" || (typeof s === "string" && /^→[A-Fxyz]$/.test(s))))) {
        return cnRunStatement(n, e);
      }
    }
    if (n.result != null) {
      e
        ? (n.mode = "Decimal")
        : n.mode !== "Standard"
          ? (n.mode = "Standard")
          : n.histIndex < K.length - 1 && ((n.result = null), Jr(n));
      return;
    }
    if (!n.ed.text) {
      K.length && Ht(n, K.length - 1);
      return;
    }
    let r = {},
      o = kn(n.ed.text, Gr({ extra: r, statistics: n.tag === "statCalc" ? statisticLookup(n.regression) : null })),
      a =
        e || (L.io === "LineI/LineO" && n.ed.text.includes("."))
          ? "Decimal"
          : r.dms
            ? "Sexagesimal"
            : "Standard";
    Co(n, o, r, a);
  }
  function _n(n) {
    if (cnII) n.cnMore = n.cnTruth = null;
    n.kind === "calc" || n.kind === "edit"
      ? ((n.ed = new fe()), (n.result = null), (n.histIndex = K.length), (n.pair = null))
      : n.kind === "form" || n.kind === "grid"
        ? (n.ed = null)
        : n.prev && Oe();
  }
  function cnNumericCatalog(screen, kind) {
    const en = displayLanguage() === "English";
    if (kind === "func") return [
      // Use a separate token so that ordinary division by R(...), Rnd(...) and
      // Ran# remains unambiguous in the expression parser and editing history.
      [0, 1, 9, 10].includes(_) ? [en ? "Remainder (÷R)" : "求余数(÷R)", () => we(screen, "÷ℛ")] : null,
      _ === 0 && cnOptions.manualSimp ? [en ? "Simplify (▶Simp)" : "分数化简(▶Simp)", () => we(screen, "Simp")] : null,
    ];
    if (kind === "num") return [
      L.io.startsWith("Math") ? [en ? "Recurring Decimal" : "循环小数(○̇)", () => we(screen, "recur")] : null,
      [en ? "Round to Places (RndFix)" : "小数位数四舍五入(RndFix)", () => we(screen, "RndFix(")],
    ];
    return [];
  }
  function we(n, e) {
    if (distributionExecuteSelected(n)) return D(n);
    if (cnII && n.kind === "calc") n.cnMore = n.cnTruth = null;
    if (
      (D(n),
      n.kind === "home" && (bn(0), (n = I)),
      !(!["calc", "edit", "form", "grid"].includes(n.kind) || n.readonly))
    ) {
      if (e === "Simp" && n.result != null && n.cnNumber?.kind === "fraction") {
        const { top, bottom } = n.cnNumber;
        _n(n);
        n.ed = new fe(L.io.startsWith("Line") ? [...top, "┘", ...bottom] :
          [{ type: "frac", slots: [[...top], [...bottom]] }]);
      }
      if ((n.ed || (n.ed = new fe()), n.result != null)) {
        if (e === "del") {
          (n.ed = new fe(n.ed.root)), (n.result = null), n.ed.del();
          return;
        }
        _n(n),
          [
            "+",
            "\u2212",
            "\xD7",
            "\xF7",
            "÷ℛ",
            "•",
            "sq",
            "inv",
            "pow",
            "!",
            "%",
            "nCr",
            "nPr",
            ...statPostfix,
            "\xB0\u2032\u2033",
            "\xB0",
            "\u02B3",
            "\u1D4D",
            "^(3)",
            "and",
            "or",
            "xor",
            "xnor",
            "\u2220",
          ].includes(e) && n.ed.insert("Ans");
      }
      if (e === "del" && n.ed.empty) {
        n.kind === "grid" && (n.ed = null);
        return;
      }
      // A keypad E is a variable. Keep E in pasted scientific literals, cell names
      // and hexadecimal values available to their existing parsers.
      if (e === "E" && _ !== 8 && _ !== 3) e = "(E)";
      const mathInput = L.io.startsWith("Math");
      const before = mathInput && e !== "INS" ? n.ed.snapshot() : null;
      const parent = n.ed.parents.at(-1);
      if (parent?.row[parent.i].type === "recur" && !/^\d$/.test(e) && !["del", "INS"].includes(e))
        n.ed.leave(true);
      if (parent?.row[parent.i].type === "sci" && !/^[\d.]$/.test(e) &&
          !["del", "INS"].includes(e) && !(n.ed.pos === 0 && ["neg", "−", "+"].includes(e)))
        n.ed.leave(true);
      if (e === "exp" && cnII && !cnOptions.expPower && _ !== 8) {
        e = "sci";
        const previous = n.ed.row[n.ed.pos - 1];
        if (!previous || ["+", "−", "×", "÷", "÷ℛ", ",", "=", ":"].includes(previous) ||
            (typeof previous === "string" && previous.endsWith("("))) n.ed.insert("1");
      }
      if (e === "Simp") while (n.ed.parents.length) n.ed.leave(true);
      if (e === "recur") {
        const left = In(n.ed.row.slice(0, n.ed.pos));
        if (!/\.\d*$/.test(left)) {
          if (!/\d$/.test(left)) n.ed.insert("0");
          n.ed.insert(".");
        }
      }
      e === "exp" && n.ed.empty && n.ed.insert("1"),
        e === "pow" && n.ed.empty && n.ed.insert("Ans"),
        (e === "sin" || e === "cos" || e === "tan") && (e += "("),
        n.ed.input(e, !mathInput);
      if (before) n.ed.previous = before;
    }
  }
  function Io(n) {
    if (!n.ed?.text || distributionExecuteSelected(n)) {
      n.ed = null;
      return;
    }
    let e = n.ed.text;
    (n.values[n.idx] = n.raw ? e : String(Ue(e))), (n.ed = null);
    if (n.tag === "distParams") distributionMemory[n.names[n.idx]] = n.values[n.idx];
  }
  function ra(n, e) {
    if (n.ed && ["left", "right"].includes(e)) {
      n.ed.horiz(e === "right");
      return;
    }
    if (!(n.ed && ["up", "down"].includes(e) && n.ed.vertical(Ne[e])))
      if (on.includes(e) || Ae(e)) {
        if ((Io(n), Ae(e) && n.idx === n.names.length - 1)) {
          n.done(n.raw ? n.values : n.values.map(te), n);
          return;
        }
        n.idx = ar(n.idx, Ne[e] || 1, n.names.length);
      } else if (e === "del" && !n.ed && !distributionExecuteSelected(n)) {
        n.values[n.idx] = "0";
        if (n.tag === "distParams") distributionMemory[n.names[n.idx]] = "0";
      } else we(n, e);
  }
  function qo(n) {
    if (n.ed?.text) {
      let e = n.ed.text;
      n.write ? n.write(e, n.row, n.col, n) : (n.data[n.row][n.col] = Ue(e));
    }
    n.ed = null;
  }
  function ta(n) {
    (n.ed = null), n.remove ? n.remove(n) : n.readonly || (n.data[n.row][n.col] = 0);
  }
  function ia(n, e) {
    if (n.tag === "table" && !n.ed && !n.col && n.row > 0 &&
        ["+", "−", "exe"].includes(e) && n.data[n.row - 1][0] !== "") {
      const next = T(n.data[n.row - 1][0]).add(T(On[2]).mul(e === "−" ? -1 : 1));
      n.write(next.toString().replace("e", "E"), n.row, 0);
      n.row = Math.min(n.row + 1, n.data.length - 1);
      return;
    }
    if (n.clip && Ae(e)) {
      let { row: r, col: o, val: a, cut: l, name: c } = n.clip,
        s = l ? a : Lt(a, n.row - r, n.col - o),
        t = l ? { [c]: "" } : {};
      (t[ce(n.row, n.col)] = s), Hn(n, t);
      if (l) n.clip = null;
      else if (cnII) n.row = ar(n.row, 1, n.data.length);
      return;
    }
    if ((n.clip && !on.includes(e) && (n.clip = null), !n.ed && e === "del")) {
      ta(n);
      return;
    }
    if (n.ed && ["left", "right"].includes(e)) {
      n.ed.horiz(e === "right");
      return;
    }
    if (!(n.ed && ["up", "down"].includes(e) && n.ed.vertical(Ne[e])))
      if (on.includes(e) || Ae(e)) {
        let r = !!n.ed;
        qo(n);
        if (n.tag === "table" && n.cnVerify && I !== n) return;
        if (Ae(e) && !r && n.enter) {
          n.enter(n);
          return;
        }
        Ae(e) && n.horizontal
          ? (++n.col >= n.cols.length && ((n.col = 0), n.row++),
            n.row >= n.data.length && ((n.row = 0), n.finish?.(n)))
          : ["left", "right"].includes(e)
            ? (n.col = ar(n.col, Ne[e], n.cols.length))
            : (n.row = ar(n.row, Ne[e] || 1, n.data.length));
      } else we(n, e);
  }
  function oa(n, e) {
    if (Ae(e)) {
      n.done ? n.done(n.ed) : Jr(n, e === "approx");
      return;
    }
    if (cnII && (e === "left" || e === "right")) n.cnMore = n.cnTruth = null;
    if (e === "left" || e === "right")
      n.result != null
        ? ((n.result = null), (n.ed = new fe(n.ed.root)), e === "right" && (n.ed.pos = 0))
        : n.ed.horiz(e === "right");
    else if (on.includes(e)) {
      if (!n.ed.vertical(Ne[e]) && n.kind === "calc" && K.length) {
        let r = n.result == null ? K.length : n.histIndex;
        Ht(n, Math.max(0, Math.min(K.length - 1, r + Ne[e])));
      }
    } else we(n, e);
  }
  function bn(n) {
    if (cnII && I?.kind === "home" && xn?.cnVerify && n === _) return D(xn);
    if (n !== _) {
      if (cnII && _ === 9) delete Be.MatAns;
      if (cnII && _ === 10) delete Be.VctAns;
      K = [];
      xn = null;
    }
    if (firstSelection) {
      K = restoreRows(n);
      firstSelection = false;
    }
    (_ = n), (Re = !1), [ve, Mo, ca, Lo, ur, Po, () => sr(!0), ve, ve, ve, ve, la, da][n]();
  }
  function ko(n, e = !1) {
    M(
      ue(
        e
          ? ["2 Unknowns", "3 Unknowns", "4 Unknowns"]
          : ["ax\xB2+bx+c", "ax\xB3+bx\xB2+cx+d", "ax\u2074+bx\xB3+cx\xB2+dx+e"],
        (o) => n(o + 2),
      ),
      0,
      _ === 6 ? null : I,
    );
  }
  var sa = "\u2080\u2081\u2082\u2083\u2084\u2085\u2086\u2087\u2088\u2089",
    ua = "\u2070\xB9\xB2\xB3\u2074";
  function cnAnswer(screen, correct, reveal) {
    const en = cnOptions.english;
    if (!correct) return bo("False", en ? "Try again" : "请重新输入");
    M([
      [en ? "True · Back to Equation" : "True · 返回方程", () => D(screen)],
      [en ? "Confirm Solution" : "确认解", reveal],
    ], 0, screen);
    I.title = "True";
  }
  function cnLinearAnswers(screen) {
    let roots, status;
    try {
      roots = st(screen.data);
    } catch (error) {
      if (!["No Solution", "Infinite Solutions"].includes(error.message)) throw error;
      status = error.message;
    }
    const input = cnOptions.english ? "Enter Solution" : "输入解";
    const reveal = () => status ? bo(status, "", screen) : un("Solutions",
      roots.map((v,i) => ["xy"[i] + " =",v]), screen, true);
    M([
      [input, () => an(input, ["x =", "y ="], [0, 0],
        (values) => cnAnswer(screen, !!roots && values.every((v, i) => cnEqual(v, roots[i])), reveal)), "▶"],
      [cnOptions.english ? "No Solution" : "无解", () => cnAnswer(screen, status === "No Solution", reveal)],
      [cnOptions.english ? "Infinite Solutions" : "无数解", () => cnAnswer(screen, status === "Infinite Solutions", reveal)],
    ]);
  }
  function cnQuadraticAnswers(screen, coefficients, solutions, reveal) {
    const [a, b, c] = coefficients;
    const roots = solutions.filter((v, i) => !i || !cnEqual(v, solutions[i - 1]));
    const en = cnOptions.english;
    const input = (count) => an(en ? "Enter Solution" : "输入解", count === 1 ? ["x ="] : ["x₁ =", "x₂ ="],
      Array(count).fill("0"), (expressions) => {
        const values = expressions.map((text) => kn(text, Gr({ complex: L.complexRoots })));
        const matches = (list) => list.every((v, i) => cnEqual(v, roots[i]));
        cnAnswer(screen, count === roots.length && (matches(values) || matches(values.reverse())), reveal);
      }, { raw: true });
    const min = en ? "Minimum" : "最小值", max = en ? "Maximum" : "最大值";
    const vertex = (minimum) => an(minimum ? min : max, ["x =", "y ="], [0, 0], ([x, y]) => {
      const at = -b / (2 * a);
      cnAnswer(screen, minimum === (a > 0) && cnEqual(x, at) && cnEqual(y, c + b * at / 2), reveal);
    });
    M([
      [en ? "Solutions" : "解", () => M([
        [en ? "1 Solution" : "1个解", () => input(1), "▶"],
        [en ? "2 Solutions" : "2个解", () => input(2), "▶"],
        [en ? "No Real Roots" : "无实根", () => cnAnswer(screen, !solutions.length, reveal)],
      ]), "▶"],
      [max, () => vertex(false), "▶"],
      [min, () => vertex(true), "▶"],
    ]);
  }
  function sr(n) {
    ko((e) => {
      let r = z(e + 1)
          .map((a) => "abcde"[a] + (a === e ? "" : "x" + (a === e - 1 ? "" : ua[e - a])))
          .join("+"),
        o = (a) => {
          an(
            r + a + "0",
            z(e + 1).map((l) => "abcde"[l] + " ="),
            z(e + 1).map(() => 0),
            (l, c) => {
              if (n)
                un(
                  "Inequality",
                  mi(l, a, Ge).map((s) => ["", s]),
                  c,
                  !0,
                );
              else {
                let s = Jn(l).filter((i) => L.complexRoots || !(i instanceof x));
                let t = s.map((i, u) => ["x" + sa[u + 1] + " =", i]);
                if (e === 2) {
                  let i = -l[1] / (2 * l[0]);
                  t.push(["x (" + (l[0] > 0 ? "Min" : "Max") + ") =", i], ["y =", l[2] + (l[1] * i) / 2]);
                }
                if (e === 3) {
                  let i = Jn([3 * l[0], 2 * l[1], l[2]]);
                  if (i[0] instanceof x || i[0] === i[1]) t.push(["", "No Local Max/Min"]);
                  else
                    for (let u of i)
                      t.push(
                        ["x (" + (6 * l[0] * u + 2 * l[1] > 0 ? "Min" : "Max") + ") =", u],
                        ["y =", Zn(l, u)],
                      );
                }
                function reveal() {
                  if (cnII && !s.length) return bo("No Real Roots", "", c);
                  A(s.length, "No Solution");
                  un("Solutions", t, c, !0);
                }
                if (cnII && c.cnVerify) return cnQuadraticAnswers(c, l, s, reveal);
                reveal();
              }
            },
            { tag: "polynomial" },
          );
        };
      n
        ? M(
            ue(
              [">", "<", "\u2265", "\u2264"].map((a) => r + a + "0"),
              (a) => o([">", "<", "\u2265", "\u2264"][a]),
            ),
          )
        : o("=");
    });
  }
  function Po() {
    M(
      [
        [
          "Simul Equation",
          () =>
            ko((n) => {
              let e = "xyzt".slice(0, n).split(""),
                r = (o) => cnII && o.cnVerify ? cnLinearAnswers(o) : un(
                    "Solutions",
                    st(o.data).map((a, l) => [e[l] + " =", a]),
                    o,
                    !0,
                  );
              Ve(
                "=",
                z(n).map(() => z(n + 1).map(() => 0)),
                [...e, "="],
                { horizontal: !0, finish: r, enter: r, tag: "simul" },
              );
            }, !0),
          "\u25B6",
        ],
        ["Polynomial", () => sr(!1), "\u25B6"],
        ["Solver", aa, "\u25B6"],
      ],
      0,
      null,
    );
  }
  function aa() {
    Ot("Solver", (n) => {
      const equation = I;
      let e = n.text.split("=");
      A(e.length <= 2 && e[0], "Syntax ERROR");
      let [r, o] = [qn(e[0]), qn(e[1] || "0")],
        a = qr.filter((c) => new RegExp("(^|[^a-zA-Z])" + c + "(?![a-zA-Z])").test(n.text));
      a.length || (a = ["x"]);
      function l(c) {
        let s = [...a.filter((t) => t !== c), c];
        an(
          "Solve for " + c,
          s.map((t) => t + " ="),
          s.map((t) => {
            A(typeof ye[t] !== "object");
            return ye[t];
          }),
          (t) => {
            const form = I;
            const input = Object.fromEntries(s.map((name, index) => [name, t[index]]));
            const residual = (point) => {
              const env = Gr({ ...input, [c]: point });
              const difference = De(kn(r, env, true)).minus(De(kn(o, env, true)));
              A(difference.isZero() || +difference !== 0, "Cannot Solve");
              return te(difference);
            };
            function solve(seed, scale) {
              D(form);
              const result = solveBatch(residual, seed, scale);
              if (result.root === undefined) {
                M([
                  ["Continue", () => solve(result.point, result.scale)],
                  ["Exit", () => D(form)],
                ], 0, form);
                return;
              }
              const root = result.root;
              const difference = residual(root);
              Object.assign(ye, input, { [c]: root });
              un("Solver", [[c + " =", root], ["L−R =", difference]], form);
              if (cnII) I.solverEditor = equation;
            }
            if (cnII) M([[cnOptions.english ? "Execute" : "执行", () => solve(input[c])]], 0, form);
            else solve(input[c]);
          },
        );
      }
      a.length === 1 ? l(a[0]) : M(ue(a, (c, s) => l(s)));
    });
  }
  function la() {
    M(
      ue(["A:B = X:D", "A:B = C:X"], (n, e) => {
        an(e, n ? ["A", "B", "C"] : ["A", "B", "D"], [0, 0, 0], ([r, o, a]) => {
          A(r !== 0 && o !== 0);
          let l = n ? (o * a) / r : (r * a) / o;
          (ye.x = l), un("Ratio", [["X =", l]], I, !0);
        });
      }),
      0,
      null,
    );
  }
  function openArrayEditor(name, vector) {
    const data = Be[name];
    const rows = vector ? [data] : data;
    const finish = () => ve();
    Ve(name, rows, z(rows[0].length).map((i) => String(i + 1)), {
      horizontal: true,
      finish,
      enter: finish,
      tag: "array",
      corner: name.slice(3),
      info: (row, col) => name + "[" + (vector ? "" : row + 1 + ",") + (col + 1) + "]=" + Ge(rows[row][col]),
    });
  }
  function copyArray(screen, vector) {
    if (screen.ed) qo(screen);
    const names = Array.from("ABCD", (letter) => (vector ? "Vct" : "Mat") + letter);
    M(ue(names, (i, name) => {
      const copy = () => {
        Be[name] = structuredClone(vector ? screen.data[0] : screen.data);
        openArrayEditor(name, vector);
      };
      if (name === screen.title) return D(screen);
      if (Be[name]) Zr(copy);
      else copy();
    }));
  }
  function arraySlotLabel(name, vector) {
    if (!cnII) return name;
    const data = Be[name], en = cnOptions.english;
    const state = !data ? (en ? "Undefined" : "未定义")
      : vector ? data.length + (en ? "D" : "维") : data.length + "×" + data[0].length;
    return name + ": " + state;
  }
  function Dt(n, e = I) {
    let r = n ? "Vct" : "Mat",
      o = z(4).map((a) => r + "ABCD"[a]);
    M(
      o.map((a) => [
        arraySlotLabel(a, n),
        () => {
          function l() {
            openArrayEditor(a, n);
          }
          function c() {
            let s = n ? [2] : [2, 2],
              t = n ? ["Dimensions"] : ["Rows", "Columns"];
            function i() {
              let u = t.map((f, d) => [
                oe(f) + ": " + s[d],
                () =>
                  M(
                    ue(
                      z(n ? 2 : 4).map((m) => {
                        const size = m + (n ? 2 : 1);
                        if (!cnII) return size + " " + oe(f);
                        if (!cnOptions.english) return size + " " + f;
                        return n ? size + "D" : size + " " + (size === 1 ? f.slice(0, -1) : f);
                      }),
                      (m) => {
                        (s[d] = m + (n ? 2 : 1)), Oe(), Oe(), i();
                      },
                    ),
                    s[d] - (n ? 2 : 1),
                  ),
                "\u25B6",
              ]);
              u.push([
                "Confirm",
                () => {
                  (Be[a] = n ? Array(s[0]).fill(0) : z(s[0]).map(() => Array(s[1]).fill(0))), l();
                },
              ]),
                M(u, u.length - 1);
            }
            i();
          }
          Be[a]
            ? M([
                ["Edit", l],
                ["Define New", c],
              ])
            : c();
        },
        cnII ? "" : Be[a] ? (n ? Be[a].length : Be[a].length + "\xD7" + Be[a][0].length) : "\u25B6",
      ]),
      0,
      e,
    );
  }
  // Keep the old table type IDs and shortcuts (1 = f, 2 = both). Type 3 is g.
  function tableNumber(value) {
    // A Decimal just below 1e100 can round up when converted to a JS Number.
    A(Math.abs(value) < 1e100, "Range ERROR");
    return value;
  }
  function tableRange(range, type) {
    const [start, end, step] = range;
    const capacity = type === 2 ? 30 : 45;
    const steps = (end - start) / step;
    const size = Math.floor(steps + 1e-10) + 1;
    A(step !== 0 && steps >= 0 && size <= capacity, "Range ERROR");
    return z(capacity).map((i) => i < size ? tableNumber(+T(step).mul(i).add(start)) : "");
  }
  function ur(previous) {
    const verify = cnII && !!previous?.cnVerify;
    const columns = Bn === 2 ? ["f", "g"] : [Bn === 1 ? "f" : "g"];
    const labels = ["x", ...columns.map((name) => name + "(x)")];
    const values = tableInputs ?? tableRange(On, Bn);
    function evaluateRow(value) {
      return [value, ...columns.map((name) => {
        if (verify || value === "" || !sn[name]) return "";
        try {
          return Ue(name + "(x)", { x: value });
        } catch {
          return "ERROR";
        }
      })];
    }
    const rows = values.map(evaluateRow);
    // Save only independent values. Recalculate, function edits and reloads
    // regenerate the dependent columns without rebuilding the x range.
    function edit(action) {
      D(grid);
      if (action === "insert") {
        A(rows.at(-1)[0] === "", "Range ERROR");
        rows.pop();
        rows.splice(grid.row, 0, evaluateRow(""));
      } else if (action === "delete") {
        rows.splice(grid.row, 1);
        rows.push(evaluateRow(""));
      } else {
        rows.forEach((row) => row.fill(""));
        grid.row = grid.col = 0;
      }
      tableInputs = rows.map((row) => row[0]);
    }
    Ve("Table", rows, labels, {
      tag: "table",
      cnVerify: verify,
      prev: null,
      row: previous?.row ?? 0,
      col: previous?.col ?? 0,
      info: (i, j) => labels[j] + "=" + Vn(rows[i][j]),
      enter: To,
      edit,
      remove: () => edit("delete"),
      write(text, i, j) {
        if (verify && j > 0) {
          const name = columns[j - 1], x = rows[i][0];
          A(x !== "" && sn[name], "No Data");
          const expected = Ue(name + "(x)", { x });
          const actual = Ue(text);
          const correct = cnEqual(actual, expected);
          rows[i][j] = correct ? actual : "";
          if (correct) grid.row = Math.min(i + 1, rows.length - 1);
          bo(correct ? "True" : "False", labels[j] + " = " + Ge(actual), grid);
          return;
        }
        A(j === 0, "Cannot Edit");
        rows[i] = evaluateRow(tableNumber(Ue(text)));
        tableInputs = rows.map((row) => row[0]);
      },
    });
    const grid = I;
  }
  function To() {
    const grid = I;
    if (grid.ed) qo(grid);
    if (I !== grid) return;
    M([
      ...cnVerifyTools(grid),
      [
        "Table Range",
        () => an("Table Range", ["Start", "End", "Step"], On, (range) => {
          tableRange(range, Bn); // Check before discarding any edits.
          On = range;
          if (cnII) ye.x = range[1];
          tableInputs = null;
          ur({ cnVerify: grid.cnVerify });
        }),
        "▶",
      ],
      ["Define f(x)", () => Bt("f", grid), "▶"],
      ["Define g(x)", () => Bt("g", grid), "▶"],
      [
        "Table Type",
        () => M(
          ue(["f(x)", "f(x)/g(x)", "g(x)"], (index) => {
            const type = index + 1;
            if (type === Bn) return D(grid);
            tableRange(On, type);
            Bn = type;
            tableInputs = null;
            ur({ cnVerify: grid.cnVerify });
          }),
          Bn - 1,
        ),
        "▶",
      ],
      ["Recalculate", () => ur(grid)],
      ["Edit", () => M([
        ["Insert Row", () => grid.edit("insert")],
        ["Delete Row", () => grid.edit("delete")],
        ["Delete All", () => Zr(() => grid.edit("clear"))],
        ...(grid.cnVerify ? [[cnOptions.english ? "Clear f(x), g(x)" : "清空函数值", () => ur(grid)]] : []),
      ]), "▶"],
    ]);
  }
  // Count calculator commands as one input byte, including their opening
  // parenthesis. The 49-byte entry limit must not invalidate old backups.
  function sheetInputBytes(text) {
    return text.replace(/[a-zA-Z]+\(|k_\d+_|Ran#|Ans|nPr|nCr|\^\((?:2|3|-1)\)|°′″/g, "_").length;
  }
  function Fo(n) {
    return Object.values(n).reduce(
      (e, r) => e + (r.startsWith("=") ? 15 + sheetInputBytes(r) : 14),
      0,
    );
  }
  function sheetCapacity() {
    return cnII ? 2380 : 1700;
  }
  function Hn(n, e) {
    // Both layouts share formulas. Disambiguate newly entered implicit E-cell
    // references for the international parser, which reads 2E1 as 2 × 10¹.
    // Opening a sheet or recalculating it must not rewrite existing backups.
    if (cnII) {
      e = { ...e };
      for (const [cell, value] of Object.entries(e)) {
        if (value !== _e[cell] && value.startsWith("=")) {
          e[cell] = value.replace(/([\d.])(?=\$?E\$?\d)/g, "$1×");
        }
      }
    }
    for (const [cell, value] of Object.entries(e)) {
      if (value !== _e[cell]) A(sheetInputBytes(value) <= 49, "Memory ERROR");
    }
    let r = { ..._e, ...e };
    for (let a in r) r[a] || delete r[a];
    // A large CW II spreadsheet stays readable after switching models.
    // Allow correcting or deleting existing cells without increasing its size.
    A(Fo(r) <= Math.max(sheetCapacity(), Fo(_e)), "Memory ERROR");
    let o = ho(r, Ue);
    (_e = r),
      (n.data = z(45).map((a) =>
        z(5).map((l) => {
          let c = ce(a, l);
          return !L.autoCalc && n.data.length && !(c in e) ? n.data[a][l] : (o[c] ?? "");
        }),
      ));
  }
  function sheetConstant(text) {
    A(sheetInputBytes(text) <= 49, "Memory ERROR");
    // A reference without a leading "=" is evaluated once, before writing
    // the new value. Keep stored constants at ten significant digits.
    return T(ho(_e, Ue, text)).toSD(10).toString().replace("e", "E");
  }
  function Lo() {
    Ve("Spreadsheet", [], ["A", "B", "C", "D", "E"], {
      prev: null,
      tag: "sheet",
      info: (n, e) => {
        let r = ce(n, e);
        return r + ": " + (L.showValues ? Vn(I.data[n][e]) : ie(_e[r] || ""));
      },
      remove: (n) => Hn(n, { [ce(n.row, n.col)]: "" }),
      write: (n, e, r, o) => Hn(o, { [ce(e, r)]: n.startsWith("=") ? n : sheetConstant(n) }),
      enter: (n) => {
        n.ed = new fe(Array.from(_e[ce(n.row, n.col)] || ""));
      },
    }),
      Hn(I, {});
  }
  function fa() {
    let n = I,
      e = ce(n.row, n.col);
    function r(a) {
      an(
        a ? "Fill Formula" : "Fill Value",
        [a ? "Formula" : "Value", "Range"],
        [a ? "=" : "0", e + ":" + e],
        ([l, c]) => {
          let [s, t] = c.split(":"),
            [i, u] = wn(s),
            [f, d] = wn(t || s);
          A(i <= f && u <= d, "Range ERROR");
          let m = {};
          for (let h = i; h <= f; h++)
            for (let p = u; p <= d; p++)
              m[ce(h, p)] = a ? "=" + Lt(l.replace(/^=/, ""), h - i, p - u, true)
                : sheetConstant(Lt(l, h - i, p - u, true));
          Hn(n, m), D(n);
        },
        { raw: !0, tag: "sheet" },
      );
    }
    function o(a) {
      A(_e[e], "No Data"),
        (n.clip = { row: n.row, col: n.col, val: _e[e], name: e, cut: a }),
        (n.ed = null),
        D(n);
    }
    M([
      ["Fill Formula", () => r(!0), "\u25B6"],
      ["Fill Value", () => r(!1), "\u25B6"],
      [
        "Edit Cell",
        () => {
          D(n), n.enter(n);
        },
      ],
      ["Cut & Paste", () => o(!0)],
      ["Copy & Paste", () => o(!1)],
      [
        "Delete Cell",
        () => {
          n.remove(n), D(n);
        },
      ],
      [
        "Delete All",
        () =>
          Zr(() => {
            (_e = {}), Lo();
          }),
      ],
      [
        "Recalculate",
        () => {
          D(n), Hn(n, _e);
        },
      ],
      ["Available Memory", () => bo("Available Memory", Math.max(0, sheetCapacity() - Fo(_e)) + " " + oe("bytes"))],
      ge("Auto Calc", "autoCalc"),
      ge("Display", "showValues", [!1, !0], ["Formula", "Value"]),
    ]);
  }
  function Mo() {
    M(
      ue(["1-Variable", "2-Variable"], (n) => {
        Ce !== n + 1 && ((pe = []), (Ce = n + 1)), Vr();
      }),
      0,
      null,
    );
  }
  function statisticsRows(rows, freq) {
    const count = Ce === 1 ? (freq ? 80 : 160) : freq ? 53 : 80;
    return z(count).map(i => z(Ce + Number(freq)).map(j => rows[i]?.[j] ?? (j === Ce ? 1 : "")));
  }
  function Vr() {
    let n = Ce === 1 ? ["x"] : ["x", "y"];
    L.freq && n.push("Freq");
    let e = () => n.map((o) => (o === "Freq" ? 1 : ""));
    (pe = statisticsRows(pe, L.freq)),
      Ve("Statistics", pe, n, {
        tag: "stats",
        prev: null,
        enter: Do,
        info: (o, a) => n[a] + (o + 1) + "=" + Vn(pe[o][a]),
        write: (o, a, l) => {
          let c = Ue(o);
          pe[a][l] = n[l] === "Freq" ? Q(c, 0, 9999) : c;
        },
        remove: (o) => {
          pe.splice(o.row, 1), pe.push(e());
        },
      });
  }
  function po() {
    const xs = [], ys = [], weights = [];
    for (const row of pe) {
      if (row[0] === "" && (Ce === 1 || row[1] === "")) continue;
      A(row[0] !== "" && (Ce === 1 || row[1] !== ""), "No Data");
      const weight = L.freq ? Q(row[Ce], 0, 9999) : 1;
      if (!weight) continue;
      xs.push(row[0]);
      if (Ce === 2) ys.push(row[1]);
      weights.push(weight);
    }
    A(xs.length, "No Data");
    return [xs, ys, weights];
  }
  const regressionTypes = [
    "y=a+bx", "y=a+bx+cx²", "y=a+b ln(x)", "y=a·e^(bx)", "y=a·b^x", "y=a·x^b", "y=a+b/x",
  ];
  const cnRegressionTypes = ["y=ax+b", "y=ax²+bx+c", ...regressionTypes.slice(2)];
  function regressionTitles() {
    return cnII ? cnRegressionTypes : regressionTypes;
  }
  // Keep the centered least-squares fit and inverse estimators in ascending
  // powers. CW II changes coefficient names for the two polynomial models.
  function namedFit(type, fit) {
    if (cnII && type === 0) return { a: fit.b, b: fit.a, r: fit.r };
    if (cnII && type === 1) return { a: fit.c, b: fit.b, c: fit.a };
    return fit;
  }
  const statPostfix = ["ŷ", "x̂", "x̂₁", "x̂₂", "→t"];
  function statisticsSummary([xs, ys, weights]) {
    const summary = Kn(xs, weights);
    if (!ys.length) return summary;
    for (const [key, value] of Object.entries(Kn(ys, weights))) {
      if (key === "n") continue;
      const yKey = ["min", "max", "Med", "Q1", "Q3"].includes(key) ? key + "y" : key.replace("x", "y");
      summary[yKey] = value;
    }
    const sum = (fn) => +weightedSum(weights, i => fn(statNumber(xs[i]), ys[i]));
    summary["Σxy"] = sum((x, y) => x.mul(y));
    summary["Σx³"] = sum((x) => x.pow(3));
    summary["Σx²y"] = sum((x, y) => x.pow(2).mul(y));
    summary["Σx⁴"] = sum((x) => x.pow(4));
    return summary;
  }
  function estimate(type, { a, b, c }, command, value) {
    if (command === "ŷ") {
      if (type === 2 || type === 5) A(value > 0);
      switch (type) {
        case 0: return a.add(b.mul(value));
        case 1: return a.add(b.add(c.mul(value)).mul(value));
        case 2: return a.add(b.mul(T(value).ln()));
        case 3: return a.mul(T(b).mul(value).exp());
        case 4: return a.mul(b.pow(value));
        case 5: return a.mul(T(value).pow(b));
        case 6: return a.add(b.div(value));
      }
    }
    if (type === 1) {
      A(command === "x̂₁" || command === "x̂₂");
      A(!c.isZero());
      const delta = b.mul(b).sub(c.mul(4).mul(a.sub(value))).sqrt();
      return b.neg().add(command === "x̂₁" ? delta : delta.neg()).div(c.mul(2));
    }
    A(command === "x̂" && !b.isZero());
    switch (type) {
      case 0: return statNumber(value).sub(a).div(b);
      case 2: return T(statNumber(value).sub(a).div(b)).exp();
      case 3: return T(value).div(a).ln().div(b);
      case 4: return T(value).div(a).ln().div(b.ln());
      case 5: A(value > 0); return T(value).div(a).pow(T(1).div(b));
      case 6: return b.div(statNumber(value).sub(a));
    }
  }
  // Compute each dataset and fit at most once per EXE. Simple sums must
  // remain available even for a singular or invalid regression dataset.
  function statisticLookup(type) {
    let samples, summary, fit;
    return (name, input) => {
      A((type < 0) === (Ce === 1), "No Data");
      samples ??= po();
      let value;
      if (["a", "b", "c", "r"].includes(name) || (input !== undefined && name !== "→t")) {
        A(type >= 0);
        fit ??= pi(...samples, type);
        value = input === undefined ? namedFit(type, fit)[name] : estimate(type, fit, name, input);
      } else {
        summary ??= statisticsSummary(samples);
        if (name === "→t") {
          const [xs, , weights] = samples;
          const mean = weightedSum(weights, (i) => statNumber(xs[i])).div(summary.n);
          value = statNumber(input).sub(mean).div(summary.σx);
        } else value = summary[name];
      }
      return Rr(T(te(value)));
    };
  }
  function statisticsCatalog(screen) {
    const single = screen.regression < 0;
    const groups = [
      ["Summation", single ? ["Σx", "Σx²"] : ["Σx", "Σy", "Σx²", "Σy²", "Σxy", "Σx³", "Σx²y", "Σx⁴"]],
      ["Mean/Var/Dev...", single ? ["x̄", "σ²x", "σx", "s²x", "sx", "n"]
        : ["x̄", "ȳ", "σ²x", "σ²y", "σx", "σy", "s²x", "s²y", "sx", "sy", "n"]],
      single ? ["Min/Max/Quartile", ["min", "Q1", "Med", "Q3", "max"]]
        : ["Min/Max", ["min", "miny", "max", "maxy"]],
      single ? ["Norm Dist", ["P(", "Q(", "R(", "→t"]]
        : ["Regression", screen.regression === 1 ? ["a", "b", "c", "x̂₁", "x̂₂", "ŷ"] : ["a", "b", "r", "x̂", "ŷ"]],
    ];
    M(groups.map(([group, list]) => [group, () => M(ue(list, (index, key) => {
      const token = statPostfix.includes(key) || key.endsWith("(") ? key : "@" + key + "@";
      we(screen, token);
    })), "▶"]));
  }
  function openStatisticsCalc(editor, type) {
    K = restoreRows(1).filter((item) => item.regression === type);
    ve(editor, { tag: "statCalc", title: type < 0 ? "Statistics Calc" : regressionTitles()[type], regression: type });
  }
  function sortStatistics(editor) {
    const choices = editor.cols.flatMap((key, col) => [1, -1].map(direction => {
      const label = cnOptions.english ? key + (direction > 0 ? " ascending" : " descending")
        : oe(key) + (direction > 0 ? "升序" : "降序");
      return [label, () => {
        // Sort whole records so pairs and frequencies follow the sample.
        // Empty rows carry a default frequency of 1. They must stay at the end.
        const blank = row => row[col] === "" || row.slice(0, Ce).every(v => v === "");
        pe.sort((a, b) => {
          const missingA = blank(a), missingB = blank(b);
          if (missingA || missingB) return Number(missingA) - Number(missingB);
          return direction * (a[col] - b[col]);
        });
        editor.row = 0;
        editor.col = col;
        D(editor);
      }];
    }));
    M(choices);
  }
  function Do() {
    const screen = I;
    const calc = screen.tag === "statCalc";
    if (!calc && screen.ed) qo(screen);
    const title = Ce === 1 ? "1-Var Results" : "2-Var Results";
    // An overflowing fourth moment must not hide the usable results.
    const report = (title, values) => un(title, Object.entries(values).map(([key, value]) =>
      [key, Math.abs(+value) < 1e100 ? +value : "ERROR"]), screen);
    const results = [[title, () => report(title, statisticsSummary(po()))]];
    const titles = regressionTitles();
    const selectType = (editor) => M(ue(titles, (type) => openStatisticsCalc(editor, type)));
    if (Ce === 2) {
      const showFit = (type) => report(titles[type], namedFit(type, pi(...po(), type)));
      results.push(["Reg Results", () => calc ? showFit(screen.regression) : M(ue(titles, showFit)), "▶"]);
    }
    if (calc) {
      if (Ce === 2) results.push(["Select Reg Type", () => selectType(screen.prev), "▶"]);
      results.push(["Statistics Editor", () => D(screen.prev)]);
      return M(results);
    }
    const n = screen;
    const insert = () => {
      A(pe.at(-1).slice(0, Ce).every(v => v === ""), "Range ERROR");
      pe.splice(n.row, 0, n.cols.map(key => key === "Freq" ? 1 : ""));
      pe.pop();
      D(n);
    };
    const clear = () => Zr(() => { pe = []; Vr(); });
    const edit = cnII ? [
      [cnOptions.english ? "Sort" : "排序", () => sortStatistics(n), "▶"],
      ["Edit", () => M([["Insert Row", insert], ["Delete All", clear]]), "▶"],
    ] : [
      ["Delete Row", () => { n.remove(n); D(n); }],
      ["Insert Row", insert],
      ["Clear All", clear],
    ];
    M([
        ...results,
        ["Type", Mo, "\u25B6"],
        [
          "Frequency",
          () =>
            M(
              ue(["On", "Off"], (o) => {
                const freq = o === 0;
                if (emulateMemory() && freq !== L.freq &&
                    pe.some(row => row.some((v,j) => v !== "" && (j < Ce || v !== 1)))) {
                  const cfg = { ...L, freq }, stats = statisticsRows([], freq);
                  return confirmMemoryReset("stats", { cfg, stats }, () => {
                    L = cfg;
                    pe = stats;
                    Vr();
                  });
                }
                // In preservation mode reject any silent truncation.
                if (o === 0 && !L.freq) {
                  const capacity = Ce === 1 ? 80 : 53;
                  A(!pe.slice(capacity).some(row => row.some(v => v !== "")), "Memory ERROR");
                }
                (L.freq = o === 0), Vr();
              }),
              L.freq ? 0 : 1,
            ),
          "\u25B6",
        ],
        ...edit,
        ["Statistics Calc", () => Ce === 1 ? openStatisticsCalc(screen, -1) : selectType(screen), "▶"],
      ]);
  }
  function distributionTools(grid) {
    if (grid.ed) qo(grid);
    const edit = (operation) => {
      D(grid);
      grid.edit(operation);
    };
    M([
      ["Execute", () => { D(grid); grid.enter(grid); }],
      [
        "Edit",
        () => M([
          ["Insert Row", () => edit("insert")],
          ["Delete Row", () => edit("delete")],
          ["Delete All", () => Zr(() => edit("clear"))],
        ]),
        "\u25B6",
      ],
    ]);
  }
  // CW II shares committed fields by name until power-off or reset. Keep the
  // numerical kernel's original σ,μ argument order for the international panel.
  let distributionMemory = {};
  function distributionExecuteSelected(form) {
    return form.tag === "distParams" && form.idx === form.names.length - 1;
  }
  function distributionForm(title, names, defaults, done) {
    if (!cnII) return an(title, names, defaults, done);
    const fields = names.includes("σ") ? [...names.slice(0, -2), "μ", "σ"] : names;
    const initial = fields.map(key => distributionMemory[key] ?? defaults[names.indexOf(key)]);
    an(title, [...fields, "Execute"], [...initial, ""], input => {
      done(names.map(key => input[fields.indexOf(key)]));
    }, { tag: "distParams" });
  }
  function distributionList(type, title, names, defaults, values) {
    let params = defaults.slice(1);
    function clearResults(grid) {
      grid.col = 0;
      grid.cols = ["x"];
      grid.data = values.map((value) => [value]);
    }
    function edit(action) {
      if (action === "insert") {
        // Never silently discard an occupied last row.
        A(values[values.length - 1] === "", "Range ERROR");
        values.splice(grid.row, 0, 0);
        values.pop();
      } else if (action === "delete") {
        values.splice(grid.row, 1);
        values.push("");
      } else {
        values.fill("");
        grid.row = 0;
      }
      clearResults(grid);
    }
    function calculate() {
      A(values.some((value) => value !== ""), "No Data");
      distributionForm(title, names.slice(1), params, (input) => {
        // Invalid shared parameters affect the entire list. Only bad x values
        // are confined to the P cell on their row.
        checkDistributionParameters(type, input);
        const rows = values.map((value) => {
          if (value === "") return ["", ""];
          try {
            return [value, +Rr(T(te(at(type, [value, ...input]))))];
          } catch (error) {
            if (error.message !== "Math ERROR") throw error;
            return [value, "ERROR"];
          }
        });
        params = input;
        grid.data = rows;
        grid.cols = ["x", "P"];
        grid.row = grid.col = 0;
        D(grid);
      });
    }
    Ve(title, values.map((value) => [value]), ["x"], {
      tag: "dist",
      enter: calculate,
      edit,
      write(text, row, col) {
        A(col === 0, "Cannot Edit");
        values[row] = Ue(text);
        clearResults(grid);
      },
      remove: () => edit("delete"),
    });
    const grid = I;
  }
  function ca() {
    const values = Array(45).fill("");
    M(
      ue(
        ut.map((n) => n[0]),
        (n, e) => {
          let r = ut[n][1],
            o = r.map((c) => (c === "\u03C3" || c === "\u03BB" || c === "N" ? 1 : c === "p" ? 0.5 : 0)),
            a = () =>
              distributionForm(e, r, o, (c) => {
                let s = te(at(n, c));
                zr = Rr(T(s));
                un(e, [[n === 2 ? "x =" : "p =", +zr]], I, !0);
              });
          if (n < 3) {
            a();
            return;
          }
          M([
            ["List", () => distributionList(n, e, r, o, values)],
            ["Variable", a],
          ]);
        },
        "\u25B6",
      ),
      0,
      null,
    );
  }
  function da() {
    M(
      ue(["Dice Roll", "Coin Toss"], (n, e) => {
        an(e, [n ? "Coins" : "Dice", "Attempts"], [1, 10], ([r, o], a) => {
          Q(r, 1, 3), Q(o, 1, 250);
          let l = z(o).map(() =>
              z(r).map(() => (n ? Math.floor(Math.random() * 2) : 1 + Math.floor(Math.random() * 6))),
            ),
            c = Array(n ? r + 1 : r * 6 + 1).fill(0);
          l.forEach((t) => c[t.reduce((i, u) => i + u, 0)]++);
          let s = (t) =>
            Ve(
              e,
              z(c.length)
                .slice(n ? 0 : r)
                .map((i) => [i, t ? c[i] / o : c[i]]),
              [n ? "H" : "\u03A3", t ? "Rel Freq" : "Freq"],
              { readonly: !0 },
            );
          M([
            [
              "Outcomes",
              () =>
                Ve(
                  e,
                  l.map((t) => t.map((i) => (n ? (i ? "H" : "T") : i))),
                  z(r).map((t) => "#" + (t + 1)),
                  { readonly: !0 },
                ),
            ],
            ["Frequency Table", () => s(!1)],
            ["Relative Freq", () => s(!0)],
            ["New Calculation", () => D(a)],
          ]);
        });
      }),
      0,
      null,
    );
  }
  function ma() {
    let n = I;
    const undo = n.ed?.previous && n.result == null && L.io.startsWith("Math")
      ? [["Undo", () => { n.ed.undo(); D(n); }]]
      : [];
    if (n.kind === "edit" && undo.length) return M(undo);
    if (n.tag === "stats" || n.tag === "statCalc") return Do();
    if (n.tag === "sheet" && n.kind === "grid") return fa();
    if (n.tag === "table") return To();
    if (n.tag === "dist") return distributionTools(n);
    if (n.tag === "simul") return cnII
      ? M([...cnVerifyTools(n), ["求解", () => { D(n); n.finish(n); }]]) : n.finish(n);
    if (n.tag === "polynomial")
      return _ === 6
        ? sr(!0)
        : M([...cnVerifyTools(n), ge("Complex Roots", "complexRoots"), ["Polynomial", () => sr(!1), "\u25B6"]]);
    if (n.kind === "report") {
      D(n.prev);
      return;
    }
    if (_ === 9 || _ === 10) {
      if (n.kind === "calc") return Dt(_ === 10);
      let e = _ === 9 ? "Matrix" : "Vector";
      return M([
        ["Define " + e, () => Dt(_ === 10), "\u25B6"],
        ["Edit " + e, () => Dt(_ === 10), "\u25B6"],
        [e + " Calc", () => ve()],
        [
          "CATALOG",
          () => {
            ve(), No();
          },
        ],
        ...(["array", "arrayResult"].includes(n.tag)
          ? [["Store", () => copyArray(n, _ === 10), "▶"]] : []),
      ]);
    }
    if (_ === 8) return Ao(n);
    if (_ === 5) return Po();
    if (_ === 6) return sr(!0);
    n.kind === "calc" &&
      M([
        ...cnVerifyTools(n),
        ...(cnII && _ === 0 ? [cnSetting("Simplify Fraction","manualSimp",[false,true],["Automatic","Manual"])] : []),
        ["History", () => na(n), "\u25B6"],
        [
          "Approximate",
          () => {
            D(n), Jr(n, !0);
          },
        ],
        [
          "Clear All",
          () =>
            Zr(() => {
              recent = recent.filter((item) => item.app !== _);
              (K = []), D(n), _n(n);
            }),
        ],
        ...undo,
      ]);
  }
  const cnShift = { ...xi, x:"°′″", Ans:"e", 8:"∠", "×":"integral", "÷":"diff",
    "+":"nPr", "−":"nCr", exe:"Ans", format:"formatAlt", catalog:"fastCatalog" };
  function cnConvert(screen, alternate) {
    if (screen.cnTruth != null) return;
    if (_ === 8) {
      if (screen.kind !== "calc") return;
      const next = {10:16, 16:2, 2:8, 8:10}[dr];
      if (screen.result != null) Xn(screen.result, next);
      dr = next;
      return;
    }
    if (alternate !== cnOptions.formatMenu) return ea();
    if (screen.kind === "calc" && screen.result == null && screen.ed.text) Jr(screen);
    if (I !== screen || screen.cnTruth != null) return;
    const value = screen.kind === "calc" ? screen.result : screen.rows?.[screen.idx]?.[1];
    if (value == null || typeof value === "string" || Array.isArray(value)) return;
    const decimal = screen.mode === "Decimal" || (screen.mode === "Standard" && L.io.endsWith("DecimalO"));
    screen.mode = decimal ? "Exact" : "Decimal";
    screen.offset = 0;
    if (screen.kind === "report") screen.detail = true;
  }
  function cr(n) {
    let e = I;
    if (n === "on") {
      distributionMemory = {};
      e.engActive = false;
      e.kind === "off" ? (yn(), (xn = null)) : e.kind === "calc" ? (_n(e), (K = [])) : yn(), (Re = !1);
      return;
    }
    if (e.kind === "off") return;
    if (e.kind === "device") {
      if (Ae(n) || ["AC","back","home","settings"].includes(n)) Oe();
      return;
    }
    if (e.engActive) {
      if (n === "left" || n === "right") {
        // Shift the decimal mark three places without touching Ans or history.
        const offset = e.offset + (n === "right" ? -3 : 3);
        const value = e.kind === "calc" ? e.result : e.rows[e.idx][1];
        const digits = L.number.startsWith("Sci") ? +L.number.split(" ")[1] : 10;
        const exponent = Math.floor(T(value).abs().toSD(digits).e / 3) * 3 + offset;
        if (Math.abs(offset) <= 9 && Math.abs(exponent) <= 99) e.offset = offset;
        return;
      }
      if (["ok", "exe", "back", "AC", "home", "format"].includes(n)) {
        e.engActive = false;
        if (["ok", "exe", "back"].includes(n)) return;
      } else return;
    }
    if (n === "home") {
      yn();
      return;
    }
    if (n === "shift") {
      Re = !Re;
      return;
    }
    if (Re && (n === "left" || n === "right") && e.ed && e.result == null) {
      e.ed.wrap = false;
      if (e.ed.parents.length) e.ed.leave(n === "right");
      else e.ed.pos = n === "right" ? e.ed.row.length : 0;
      Re = false;
      return;
    }
    const shifted = Re;
    let r = cnII ? (Re ? cnShift[n] || n : n === "Ans" ? "neg" : n === "lastAnswer" ? "Ans" : n)
      : (Re && xi[n]) || n;
    if (((Re = !1), r === "OFF")) {
      if (emulateMemory() && (encodeResult(zr) !== "0" || Object.values(ye).some(v => v !== 0))) {
        const mem = yo();
        return confirmMemoryReset("power", { mem, ans: "0" }, () => {
          ye = mem;
          zr = T(0);
          D({ kind: "off" });
          xn = null;
        });
      }
      D({ kind: "off" }), (xn = null);
      return;
    }
    if (e.kind === "error") {
      Oe();
      if (r === "AC") _n(I);
      else if (I.ed && ["left", "right", "back", "ok"].includes(r)) {
        I.result = null;
        if (Number.isInteger(e.offset)) locateInput(I.ed, e.offset);
      }
      return;
    }
    if (e.solverEditor) {
      if (r === "exe" || r === "AC" || r === "ok") return D(e.solverEditor);
      if (r === "format" || r === "formatAlt") return;
    }
    if (e.kind === "shortcuts") return quickKey(e, r);
    if (e.clip && (r === "AC" || r === "back")) {
      e.clip = null;
      return;
    }
    if (r === "back") {
      if (e.kind === "calc" && e.result != null) {
        if (e.mode !== "Standard") {
          e.mode = "Standard";
          return;
        }
        (e.result = null), (e.ed = new fe(e.ed.root));
        return;
      }
      if (e.ed && ["grid", "form"].includes(e.kind)) {
        e.ed = null;
        return;
      }
      if (e.kind === "report" && e.detail && e.rows.length > 1 && !e.single) {
        e.detail = !1;
        return;
      }
      if (cnII && e.tag === "arrayResult") return e.enter();
      if (e.kind === "grid" && e.tag === "array") {
        ve();
        return;
      }
      Oe();
      return;
    }
    if (r === "AC") {
      if (!e.ed && e.tag === "simul") {
        e.data.forEach((o) => o.fill(0)), (e.row = e.col = 0);
        return;
      }
      if (!e.ed && e.tag === "polynomial") {
        e.values.fill("0"), (e.idx = 0);
        return;
      }
      if (e.kind === "home") {
        bn(0);
        return;
      }
      if (e.kind === "grid" && ["array", "arrayResult"].includes(e.tag) && !e.ed) {
        ve();
        return;
      }
      if (e.kind === "menu") {
        let o = e;
        for (; o.kind === "menu" && o.prev; ) o = o.prev;
        o !== e ? D(o) : yn();
        return;
      }
      _n(e);
      return;
    }
    if (r === "QR") {
      let o = (e.ed?.text || hr[_]) + (e.result != null ? " = " + e.result.toString() : "");
      Ro(o);
      return;
    }
    if (r === "settings") {
      if (cnII && e.kind === "home") {
        const version = document.querySelector("#version")?.textContent?.match(/\d+\.\d+\.\d+/)?.[0];
        const id = window.calculatorDevice?.simulatorNumber?.();
        if (!id) return bo("fx-999CN CW II", cnOptions.english ? "Simulator · No device ID" : "模拟器 · 无硬件 ID");
        return D({kind: "device", id, version: version ? "v" + version : "", prev:e});
      }
      Xu();
      return;
    }
    if (e.kind === "home") {
      if (cnII) {
        const code = cnKeys.indexOf(r);
        if (!shifted && code >= 0 && code < 12) return bn(code);
        if (on.includes(r)) {
          const jump = {up:-3,down:3,left:-1,right:1,pgup:-6,pgdown:6}[r];
          e.idx = r.startsWith("pg") ? Math.max(0,Math.min(11,e.idx+jump)) : (e.idx+jump+12)%12;
          const row = Math.floor(e.idx/3);
          Ur = Math.max(row-1,Math.min(Ur,row));
          return;
        }
      }
      if (Ae(r)) {
        bn(e.idx);
        return;
      }
      if (on.includes(r)) {
        let o = e.idx,
          a = o + { up: -3, down: 3, left: -1, right: 1, pgup: -6, pgdown: 6 }[r];
        (e.idx =
          a < 0
            ? r === "left"
              ? 12
              : r === "up"
                ? Math.min(12, o + 12)
                : 0
            : a > 12
              ? r === "right"
                ? 0
                : r === "down"
                  ? o % 3
                  : 12
              : a),
          (Ur = Math.min(Math.floor(e.idx / 3), Math.max(Ur, Math.floor(e.idx / 3) - 1)));
        return;
      }
      bn(0);
      if (cnII && shifted) Re = true;
      cr(cnII ? n : r);
      return;
    }
    if (e.kind === "contrast") {
      Ae(r) ? Oe() : on.includes(r) && (L.contrast = Math.max(1, Math.min(9, L.contrast + Ne[r])));
      return;
    }
    if (["prompt", "qr"].includes(e.kind)) {
      Oe();
      return;
    }
    if (e.kind === "menu") {
      if (e.tag === "variableList" && (((cnII || directVariables) && /^[1-9]$/.test(r)) ||
          ["0", ".", "neg", "−", "sqrt", "(", "Ans", "frac", "sin", "cos", "tan"].includes(r))) {
        editSelectedVariable(e, r);
        return;
      }
      if (Ae(r) || r === "right") {
        e.items[e.idx][1]();
        return;
      }
      if (r === "left") {
        Oe();
        return;
      }
      if (on.includes(r)) {
        let o = e.items.length;
        if (e.mainCount && r.startsWith("pg")) {
          e.idx = r === "pgdown" ? e.mainCount : 0;
        } else e.idx = r.startsWith("pg") ? Math.min(o - 1, Math.max(0, e.idx + Ne[r])) : ar(e.idx, Ne[r], o);
      } else {
        const index = cnII ? cnKeys.indexOf(r) : /^[1-9]$/.test(r) ? +r-1 : -1;
        if (e.items[index]) { e.idx = index; e.items[index][1](); }
      }
      return;
    }
    if (e.tag === "arrayResult" && ["+", "\u2212", "\xD7", "\xF7", "sq", "inv", "pow"].includes(r)) {
      let o = _ === 9 ? "MatAns" : "VctAns";
      ve(), I.ed.insert(o), we(I, r);
      return;
    }
    if (r === "tools") {
      ma();
      return;
    }
    if (r === "variable") {
      ju();
      return;
    }
    if (r === "format" || r === "formatAlt") {
      if (cnII) return cnConvert(e, r === "formatAlt");
      ea();
      return;
    }
    if (e.kind === "report") {
      Ae(r)
        ? e.detail
          ? e.idx === e.rows.length - 1
            ? Oe()
            : e.idx++
          : (e.detail = !0)
        : on.includes(r) && (e.idx = ar(e.idx, Ne[r], e.rows.length)),
        (e.mode = "Standard"),
        (e.offset = 0);
      return;
    }
    if (r === "func") {
      if (cnII && ([2,6,8,11].includes(_) ||
          (_ === 5 && e.title !== "Solver"))) return;
      Su();
      return;
    }
    if (r === "catalog" || r === "fastCatalog") {
      No(r === "fastCatalog");
      return;
    }
    e.kind === "grid" ? ia(e, r) : e.kind === "form" ? ra(e, r) : oa(e, r);
  }
  function ln(n) {
    clearTimeout(go);
    try {
      n(), Mt();
    } catch (e) {
      let r = /ERROR|No Solution|No Data|Infinite Solutions|Cannot|No Operator|Time Out/.test(e.message)
        ? e.message
        : "Math ERROR";
      D({ kind: "error", title: r, body: "", prev: I, offset: e.offset }), Mt();
    }
    store.save(snapshot());
    I.kind !== "off" &&
      (go = setTimeout(() => {
        D({ kind: "off" }), Mt();
      }, L.minutes * 6e4));
  }
  var vo = {
    Enter: "exe",
    "=": "exe",
    Backspace: "del",
    Escape: "AC",
    Delete: "AC",
    ArrowLeft: "left",
    ArrowRight: "right",
    ArrowUp: "up",
    ArrowDown: "down",
    Home: "home",
    End: "back",
    PageUp: "pgup",
    PageDown: "pgdown",
    "*": "\xD7",
    "/": "\xF7",
    "-": "\u2212",
    "^": "pow",
    " ": "ok",
    p: "\u03C0",
    s: "sin",
    c: "cos",
    t: "tan",
    r: "sqrt",
    l: "ln(",
    a: "Ans",
    f: "frac",
    h: "home",
    F1: "settings",
    F2: "catalog",
    F3: "tools",
    F4: "format",
    F5: "func",
    F6: "variable",
    Shift: "shift",
  };
  Gt();
  displayModel();
  document.fonts?.load("600 38px CWScreen", "0123456789").then(() => {
    if (I && I.kind !== "home") Yu();
  }).catch(() => {}); // An unavailable face falls back to the system monospace.
  document.querySelectorAll(".hit").forEach((n) => {
    let e,
      r,
      o = !1;
    function a() {
      clearTimeout(e), clearInterval(r);
    }
    n.addEventListener("pointerdown", (l) => {
      (o = !1),
        l.button === 0 &&
          ["up", "down", "left", "right", "del"].includes(n.dataset.key) &&
          (n.setPointerCapture(l.pointerId),
          (e = setTimeout(() => {
            (o = !0), (r = setInterval(() => ln(() => cr(n.dataset.key)), 100));
          }, 470)));
    }),
      ["lostpointercapture", "pointercancel", "pointerup"].forEach((l) => n.addEventListener(l, a)),
      (n.onclick = () => {
        a(), o || ln(() => cr(n.dataset.key)), (o = !1);
      }),
      (n.oncontextmenu = (l) => l.preventDefault());
  });
  var $r = !1;
  window.addEventListener("keydown", (n) => {
    if (document.querySelector("dialog[open]") || n.ctrlKey || n.altKey || n.metaKey) return;
    if (n.target.id === "app-menu" && ["Enter", " "].includes(n.key)) return;
    if (n.key === "Shift") {
      n.repeat || ($r = !0);
      return;
    }
    if (
      (($r = !1),
      n.target.tagName === "BUTTON" &&
        n.target.matches(":focus-visible") &&
        ["Enter", " "].includes(n.key) &&
        n.target.matches("#screen button"))
    )
      return;
    let e = cnII && n.key === "a" ? "lastAnswer" : vo[n.key] || n.key;
    if (
      (n.key === "=" && (I.kind === "edit" || I.tag === "sheet" || (cnII && I.cnVerify)) && (e = "="),
      !vo[n.key] && !/^[0-9.+,()π!%A-Fxyzie:$]$/.test(n.key))
    )
      return;
    n.preventDefault();
    let r = Array.from(document.querySelectorAll(".hit")).find((o) => o.dataset.key === e);
    r && (r.classList.add("pressed"), setTimeout(() => r.classList.remove("pressed"), 120)),
      ln(() => cr(e));
  });
  window.addEventListener("keyup", (n) => {
    if (document.querySelector("dialog[open]")) {
      $r = false;
      return;
    }
    n.key === "Shift" && $r && (($r = !1), ln(() => cr("shift")));
  });
  window.addEventListener("paste", (n) => {
    if (document.querySelector("dialog[open]") || I.engActive) return;
    let e = n.clipboardData.getData("text").trim();
    !e ||
      e.length > 400 ||
      !/^[a-zA-Z0-9\s*×÷/π√%!,().^+−=:\-$]+$/.test(e) ||
      (n.preventDefault(),
      ln(() => {
        I.kind === "home" && bn(0),
          ["calc", "edit", "grid", "form"].includes(I.kind) &&
            !I.readonly &&
            (_n(I),
            (I.ed = new fe(
              Array.from(
                e
                  .replace(/\bpi\b/g, "\u03C0")
                  .replaceAll("*", "\xD7")
                  .replaceAll("/", "\xF7")
                  .replaceAll("-", "\u2212"),
              ),
            )));
      }));
  });
  for (const event of ["online", "offline"]) {
    window.addEventListener(event, () => {
      if (I.kind === "qr" && I.manual) Mt();
    });
  }
  ln(yn);
})();
