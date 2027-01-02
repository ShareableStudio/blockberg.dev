/*! Blockberg Media | (c) 2026 Shareable.Studio | Yang <yang@shareable.studio> | https://blockberg.dev | MIT | Contains Vue, (c) Evan You, MIT: see NOTICE.md */
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var T = {}, he = [], ri = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ee = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), te = 1e4, t = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > te && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, E = /-\w/g, D = /* @__PURE__ */ t((e) => e.replace(E, (e) => e.slice(1).toUpperCase())), ne = /\B([A-Z])/g, O = /* @__PURE__ */ t((e) => e.replace(ne, "-$1").toLowerCase()), k = /* @__PURE__ */ t((e) => e.charAt(0).toUpperCase() + e.slice(1)), re = /* @__PURE__ */ t((e) => e ? `on${k(e)}` : ""), A = (e, t) => !Object.is(e, t), ie = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, ae = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, oe = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, se, ce = () => se ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function le(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? pe(r) : le(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var ue = /;(?![^(]*\))/g, de = /:([^]+)/, fe = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function pe(e) {
	let t = {};
	return e.replace(fe, (e) => e.startsWith("/*") ? "" : e).split(ue).forEach((e) => {
		if (e) {
			let n = e.split(de);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function me(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = me(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var n = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", ge = /* @__PURE__ */ e(n);
n + "";
function _e(e) {
	return !!e || e === "";
}
function et(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = rt(e[i], t[i], n);
	return r;
}
function tt(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? function(e, t, n) {
		if (e.size !== t.size) return !1;
		let r = Array.from(t), i = new Uint8Array(r.length);
		for (let t of e) {
			let e = -1;
			for (let a = 0; a < r.length; a++) if (!i[a] && rt(t, r[a], n)) {
				e = a;
				break;
			}
			if (e < 0) return !1;
			i[e] = 1;
		}
		return !0;
	}(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = u(e, r), a = u(t, r);
		if (i && !a || !i && a || !rt(e[r], t[r], n)) return !1;
	}
	return at(e) === at(t);
}
function nt(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function rt(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? nt(e, t, n, et) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : nt(e, t, n, tt) : String(e) === String(t))));
}
function it(e, t) {
	return e.findIndex((e) => rt(e, t));
}
function at(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ot = (e) => !!(e && e.__v_isRef === !0), j = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ot(e) ? j(e.value) : JSON.stringify(e, st, 2) : String(e), st = (e, t) => ot(t) ? st(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ct(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ct(e)) } : _(t) ? ct(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ct = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, 
// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
M, lt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && M && (M.active ? (this.parent = M, this.index = (M.scopes || (M.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = M;
			try {
				return M = this, e();
			} finally {
				M = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = M, M = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (M === this) M = this.prevScope;
			else {
				let e = M;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function ut() {
	return M;
}
function dt(e, t = !1) {
	M && (M.active ? M.cleanups.push(e) : e());
}
var N, ft = /* @__PURE__ */ new WeakSet(), pt = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, M && (M.active ? M.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, ft.has(this) && (ft.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || _t(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, pn(this), nn(this);
		let e = N, t = ln;
		N = this, ln = !0;
		try {
			return this.fn();
		} finally {
			rn(this), N = e, ln = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) sn(e);
			this.deps = this.depsTail = void 0, pn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? ft.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		an(this) && this.run();
	}
	get dirty() {
		return an(this);
	}
}, mt = 0, ht, gt;
function _t(e, t = !1) {
	e.flags |= 8, t ? (e.next = gt, gt = e) : (e.next = ht, ht = e);
}
function en() {
	mt++;
}
function tn() {
	if (--mt > 0) return;
	if (gt) {
		let e = gt;
		for (gt = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; ht;) {
		let t = ht;
		for (ht = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function nn(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function rn(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), sn(r), cn(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function an(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (on(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function on(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === mn) || (e.globalVersion = mn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !an(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = N, r = ln;
	N = e, ln = !0;
	try {
		nn(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		N = n, ln = r, rn(e), e.flags &= -3;
	}
}
function sn(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) sn(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function cn(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var ln = !0, un = [];
function dn() {
	un.push(ln), ln = !1;
}
function fn() {
	let e = un.pop();
	ln = e === void 0 || e;
}
function pn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = N;
		N = void 0;
		try {
			t();
		} finally {
			N = e;
		}
	}
}
var mn = 0, hn = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, gn = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!N || !ln || N === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== N) t = this.activeLink = new hn(N, this), N.deps ? (t.prevDep = N.depsTail, N.depsTail.nextDep = t, N.depsTail = t) : N.deps = N.depsTail = t, _n(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = N.depsTail, t.nextDep = void 0, N.depsTail.nextDep = t, N.depsTail = t, N.deps === t && (N.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, mn++, this.notify(e);
	}
	notify(e) {
		en();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			tn();
		}
	}
};
function _n(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) _n(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var er = /* @__PURE__ */ new WeakMap(), tr = /* @__PURE__ */ Symbol(""), nr = /* @__PURE__ */ Symbol(""), rr = /* @__PURE__ */ Symbol("");
function P(e, t, n) {
	if (ln && N) {
		let t = er.get(e);
		t || er.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new gn()), r.map = t, r.key = n), r.track();
	}
}
function ir(e, t, n, r, i, a) {
	let o = er.get(e);
	if (!o) {
		mn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (en(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === rr || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(rr)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(tr)), f(e) && s(o.get(nr)));
				break;
			case "delete":
				i || (s(o.get(tr)), f(e) && s(o.get(nr)));
				break;
			case "set": f(e) && s(o.get(tr));
		}
	}
	tn();
}
function ar(e) {
	let t = /* @__PURE__ */ F(e);
	return t === e || (P(t, "iterate", rr), /* @__PURE__ */ oa(e)) ? t : /* @__PURE__ */ aa(e) ? /* @__PURE__ */ ia(e) ? t.map((e) => la(ca(e))) : t.map(la) : t.map(ca);
}
function or(e) {
	return P(e = /* @__PURE__ */ F(e), "iterate", rr), e;
}
var sr = (e) => la(ca(e));
function cr(e) {
	return /* @__PURE__ */ aa(e) ? /* @__PURE__ */ ia(e) ? sr : la : ca;
}
var lr = {
	__proto__: null,
	[Symbol.iterator]() {
		return ur(this, Symbol.iterator, cr(this));
	},
	concat(...e) {
		return ar(this).concat(...e.map((e) => d(e) ? ar(e) : e));
	},
	entries() {
		let e = cr(this);
		return ur(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return pr(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return pr(this, "filter", e, t, (e) => e.map(cr(this)), arguments);
	},
	find(e, t) {
		return pr(this, "find", e, t, (e) => cr(this)(e), arguments);
	},
	findIndex(e, t) {
		return pr(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return pr(this, "findLast", e, t, (e) => cr(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return pr(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return pr(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return hr(this, "includes", e);
	},
	indexOf(...e) {
		return hr(this, "indexOf", e);
	},
	join(e) {
		return ar(this).join(e);
	},
	lastIndexOf(...e) {
		return hr(this, "lastIndexOf", e);
	},
	map(e, t) {
		return pr(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return gr(this, "pop");
	},
	push(...e) {
		return gr(this, "push", e);
	},
	reduce(e, ...t) {
		return mr(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return mr(this, "reduceRight", e, t);
	},
	shift() {
		return gr(this, "shift");
	},
	some(e, t) {
		return pr(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return gr(this, "splice", e);
	},
	toReversed() {
		return ar(this).toReversed();
	},
	toSorted(e) {
		return ar(this).toSorted(e);
	},
	toSpliced(...e) {
		return ar(this).toSpliced(...e);
	},
	unshift(...e) {
		return gr(this, "unshift", e);
	},
	values() {
		return ur(this, "values", cr(this));
	}
};
function ur(e, t, n) {
	let r = or(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ oa(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => dr(a.next(), n), i !== fr[t] && Object.defineProperties(e, {
				return: { get() {
					let e = a.return;
					return typeof e == "function" ? e.bind(a) : e;
				} },
				throw: { get() {
					let e = a.throw;
					return typeof e == "function" ? e.bind(a) : e;
				} }
			}), e;
		}
		a._next = a.next, a.next = () => dr(a._next(), n);
	}
	return a;
}
function dr(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var fr = Array.prototype;
function pr(e, t, n, r, i, a) {
	let o = or(e), s = o !== e && !/* @__PURE__ */ oa(e), c = o[t];
	if (c !== fr[t]) {
		let t = c.apply(e, a);
		return s ? ca(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = cr(e);
			l = function(r, i) {
				return n.call(this, t(r), i, e);
			};
		} else n.length > 2 && (l = function(t, r) {
			return n.call(this, t, r, e);
		});
	}
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function mr(e, t, n, r) {
	let i = or(e), a = i !== e && !/* @__PURE__ */ oa(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = cr(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? cr(e)(c) : c;
}
function hr(e, t, n) {
	let r = /* @__PURE__ */ F(e);
	P(r, "iterate", rr);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ sa(n[0]) ? (n[0] = /* @__PURE__ */ F(n[0]), r[t](...n)) : i;
}
function gr(e, t, n = []) {
	dn(), en();
	let r = (/* @__PURE__ */ F(e))[t].apply(e, n);
	return tn(), fn(), r;
}
var _r = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ei = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ti(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ F(this);
	return P(t, "has", e), t.hasOwnProperty(e);
}
var ni = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? ea : _i : i ? gi : hi).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = lr[t])) return e;
			if (t === "hasOwnProperty") return ti;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ I(e) ? e : n);
		if ((_(t) ? ei.has(t) : _r(t)) || (r || P(e, "get", t), i)) return o;
		if (/* @__PURE__ */ I(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ na(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ na(o) : /* @__PURE__ */ ta(o) : o;
	}
}, r = class extends ni {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ aa(i);
			if (!/* @__PURE__ */ oa(n) && !/* @__PURE__ */ aa(n) && (i = /* @__PURE__ */ F(i), n = /* @__PURE__ */ F(n)), !a && /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ I(e) ? e : r);
		return e === /* @__PURE__ */ F(r) && s && (o ? A(n, i) && ir(e, "set", t, n, i) : ir(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && ir(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && ei.has(t) || P(e, "has", t), n;
	}
	ownKeys(e) {
		return P(e, "iterate", d(e) ? "length" : tr), Reflect.ownKeys(e);
	}
}, ii = class extends ni {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, ai = /* @__PURE__ */ new r(), oi = /* @__PURE__ */ new ii(), si = /* @__PURE__ */ new r(!0), ci = (e) => e, li = (e) => Reflect.getPrototypeOf(e);
function ui(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function di(e, t) {
	let n = function(e, t) {
		let n = {
			get(n) {
				let r = this.__v_raw, i = /* @__PURE__ */ F(r), a = /* @__PURE__ */ F(n);
				e || (A(n, a) && P(i, "get", n), P(i, "get", a));
				let { has: o } = li(i), s = t ? ci : e ? la : ca;
				if (o.call(i, n)) return s(r.get(n));
				if (o.call(i, a)) return s(r.get(a));
				r !== i && r.get(n);
			},
			get size() {
				let t = this.__v_raw;
				return !e && P(/* @__PURE__ */ F(t), "iterate", tr), t.size;
			},
			has(t) {
				let n = this.__v_raw, r = /* @__PURE__ */ F(n), i = /* @__PURE__ */ F(t);
				return e || (A(t, i) && P(r, "has", t), P(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
			},
			forEach(n, r) {
				let i = this, a = i.__v_raw, o = /* @__PURE__ */ F(a), s = t ? ci : e ? la : ca;
				return !e && P(o, "iterate", tr), a.forEach((e, t) => n.call(r, s(e), s(t), i));
			}
		};
		return s(n, e ? {
			add: ui("add"),
			set: ui("set"),
			delete: ui("delete"),
			clear: ui("clear")
		} : {
			add(e) {
				let n = /* @__PURE__ */ F(this), r = li(n), i = /* @__PURE__ */ F(e), a = !t && !/* @__PURE__ */ oa(e) && !/* @__PURE__ */ aa(e) ? i : e;
				return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), ir(n, "add", a, a)), this;
			},
			set(e, n) {
				t || /* @__PURE__ */ oa(n) || /* @__PURE__ */ aa(n) || (n = /* @__PURE__ */ F(n));
				let r = /* @__PURE__ */ F(this), { has: i, get: a } = li(r), o = i.call(r, e);
				o ||= (e = /* @__PURE__ */ F(e), i.call(r, e));
				let s = a.call(r, e);
				return r.set(e, n), o ? A(n, s) && ir(r, "set", e, n, s) : ir(r, "add", e, n), this;
			},
			delete(e) {
				let t = /* @__PURE__ */ F(this), { has: n, get: r } = li(t), i = n.call(t, e);
				i ||= (e = /* @__PURE__ */ F(e), n.call(t, e));
				let a = r ? r.call(t, e) : void 0, o = t.delete(e);
				return i && ir(t, "delete", e, void 0, a), o;
			},
			clear() {
				let e = /* @__PURE__ */ F(this), t = e.size !== 0, n = e.clear();
				return t && ir(e, "clear", void 0, void 0, void 0), n;
			}
		}), [
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((r) => {
			n[r] = function(e, t, n) {
				return function(...r) {
					let i = this.__v_raw, a = /* @__PURE__ */ F(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? ci : t ? la : ca;
					return !t && P(a, "iterate", l ? nr : tr), s(Object.create(u), { next() {
						let { value: e, done: t } = u.next();
						return t ? {
							value: e,
							done: t
						} : {
							value: c ? [d(e[0]), d(e[1])] : d(e),
							done: t
						};
					} });
				};
			}(r, e, t);
		}), n;
	}(e, t);
	return (r, i, a) => i === "__v_isReactive" ? !e : i === "__v_isReadonly" ? e : i === "__v_isShallow" ? t : i === "__v_raw" ? r : Reflect.get(u(n, i) && i in r ? n : r, i, a);
}
var fi = { get: /* @__PURE__ */ di(!1, !1) }, pi = { get: /* @__PURE__ */ di(!1, !0) }, mi = { get: /* @__PURE__ */ di(!0, !1) }, hi = /* @__PURE__ */ new WeakMap(), gi = /* @__PURE__ */ new WeakMap(), _i = /* @__PURE__ */ new WeakMap(), ea = /* @__PURE__ */ new WeakMap();
// @__NO_SIDE_EFFECTS__
function ta(e) {
	return /* @__PURE__ */ aa(e) ? e : ra(e, !1, ai, fi, hi);
}
// @__NO_SIDE_EFFECTS__
function na(e) {
	return ra(e, !0, oi, mi, _i);
}
function ra(e, t, n, r, i) {
	if (!v(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = function(e) {
		switch (e) {
			case "Object":
			case "Array": return 1;
			case "Map":
			case "Set":
			case "WeakMap":
			case "WeakSet": return 2;
			default: return 0;
		}
	}(S(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function ia(e) {
	return /* @__PURE__ */ aa(e) ? /* @__PURE__ */ ia(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function aa(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function oa(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function sa(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function F(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ F(t) : e;
}
var ca = (e) => v(e) ? /* @__PURE__ */ ta(e) : e, la = (e) => v(e) ? /* @__PURE__ */ na(e) : e;
// @__NO_SIDE_EFFECTS__
function I(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return ua(e, !1);
}
function ua(e, t) {
	return /* @__PURE__ */ I(e) ? e : new da(e, t);
}
var da = class {
	constructor(e, t) {
		this.dep = new gn(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ F(e), this._value = t ? e : ca(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ oa(e) || /* @__PURE__ */ aa(e);
		e = n ? e : /* @__PURE__ */ F(e), A(e, t) && (this._rawValue = e, this._value = n ? e : ca(e), this.dep.trigger());
	}
};
function R(e) {
	return /* @__PURE__ */ I(e) ? e.value : e;
}
var fa = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function pa(e) {
	return /* @__PURE__ */ ia(e) ? e : new Proxy(e, fa);
}
var ma = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new gn(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
}, ha = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new gn(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = mn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && N !== this) return _t(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return on(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function ga(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new ha(r, i, n);
}
var _a = {}, eo = /* @__PURE__ */ new WeakMap(), to = void 0;
function no(e, t = !1, n = to) {
	if (n) {
		let t = eo.get(n);
		t || eo.set(n, t = []), t.push(e);
	}
}
function ro(e, t, n = T) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: l, onStop: u } = n, f = (e) => i ? e : /* @__PURE__ */ oa(e) || i === !1 || i === 0 ? io(e, 1) : io(e), p, m, g, _, v = !1, y = !1;
	if (/* @__PURE__ */ I(e) ? (m = () => e.value, v = /* @__PURE__ */ oa(e)) : /* @__PURE__ */ ia(e) ? (m = () => f(e), v = !0) : d(e) ? (y = !0, v = e.some((e) => /* @__PURE__ */ ia(e) || /* @__PURE__ */ oa(e)), m = () => e.map((e) => {
		if (/* @__PURE__ */ I(e)) return e.value;
		if (/* @__PURE__ */ ia(e)) return f(e);
		if (h(e)) return l ? l(e, 2) : e();
	})) : m = h(e) ? t ? l ? () => l(e, 2) : e : () => {
		if (g) {
			dn();
			try {
				g();
			} finally {
				fn();
			}
		}
		let t = to;
		to = p;
		try {
			return l ? l(e, 3, [_]) : e(_);
		} finally {
			to = t;
		}
	} : ri, t && i) {
		let e = m, t = i === !0 ? 1e400 : i;
		m = () => io(e(), y ? t + 1 : t);
	}
	let b = ut(), x = () => {
		p.stop(), b && b.active && c(b.effects, p);
	}, S = !1;
	if (a && t) {
		let e = t;
		t = (...t) => {
			S = !0;
			try {
				return e(...t);
			} finally {
				x();
			}
		};
	}
	let C = y ? Array(e.length).fill(_a) : _a, w = (e) => {
		if (!S && p.flags & 1 && (p.dirty || e)) {
			if (t) {
				let n = p.run();
				if (e || i || v || (y ? n.some((e, t) => A(e, C[t])) : A(n, C))) {
					let e = to;
					dn();
					try {
						g && g(), to = p;
						let e = [
							n,
							C === _a ? void 0 : y && C[0] === _a ? [] : C,
							_
						];
						C = n, l ? l(t, 3, e) : t(...e);
					} finally {
						to = e, fn();
					}
				}
			} else p.run();
		}
	};
	return s && s(w), p = new pt(m), p.scheduler = o ? () => o(w, !1) : w, _ = (e) => no(e, !1, p), g = p.onStop = () => {
		let e = eo.get(p);
		if (e) {
			if (l) l(e, 4);
			else for (let t of e) t();
			eo.delete(p);
		}
	}, u && (p.onStop = () => {
		g(), u();
	}), t ? r ? w(!0) : C = p.run() : o ? o(w.bind(null, !0), !0) : p.run(), x.pause = p.pause.bind(p), x.resume = p.resume.bind(p), x.stop = x, x;
}
function io(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ I(e)) io(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ ia(e) && !/* @__PURE__ */ aa(e) && !/* @__PURE__ */ oa(e)) {
			let r = /* @__PURE__ */ F(e);
			P(r, "iterate", rr);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				io(/* @__PURE__ */ I(i) ? i : ca(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) io(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		io(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) io(e[r], t, n);
		let r = /* @__PURE__ */ F(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && io(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ao(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		so(e, t, n);
	}
}
function oo(e, t, n, r) {
	if (h(e)) {
		let i = ao(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			so(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(oo(e[a], t, n, r));
		return i;
	}
}
function so(e, t, n, r = !0, i = !1) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || T;
	if (t) {
		let r = t.parent, a = t.proxy, s = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t && !r.isUnmounted && (!i || r.scope.active)) {
				for (let n = 0; n < t.length; n++) if (t[n](e, a, s) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			dn(), ao(o, null, 10, [
				e,
				a,
				s
			]), fn();
			return;
		}
	}
	co(e, n, a, r, s);
}
function co(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var z = [], lo = -1, uo = [], fo = null, po = 0, mo = /* @__PURE__ */ Promise.resolve(), ho = null;
function go(e) {
	let t = ho || mo;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function _o(e) {
	if (!(e.flags & 1)) {
		let t = is(e), n = z[z.length - 1];
		!n || !(e.flags & 2) && t >= is(n) ? z.push(e) : z.splice(function(e) {
			let t = lo + 1, n = z.length;
			for (; t < n;) {
				let r = t + n >>> 1, i = z[r], a = is(i);
				a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
			}
			return t;
		}(t), 0, e), e.flags |= 1, es();
	}
}
function es() {
	ho ||= mo.then(as);
}
function ts(e, t, n, r = lo + 1) {
	for (; r < z.length; r++) {
		let n = z[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			z.splice(r, 1), r = e ? r - 1 : lo, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function ns(e, t, n = 0) {
	if (uo.length) {
		let e = uo, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < uo.length; i++) {
				let a = uo[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? uo[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => is(e) - is(t));
		if (uo.length = r, fo) {
			for (let e = 0; e < i.length; e++) fo.push(i[e]);
			return;
		}
		for (fo = i, po = 0; po < fo.length; po++) {
			let e = fo[po];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		fo = null, po = 0;
	}
}
var rs = !1, is = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function as(e) {
	try {
		for (lo = 0; lo < z.length; lo++) {
			let e = z[lo];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ao(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; lo < z.length; lo++) {
			let e = z[lo];
			e && (e.flags &= -2);
		}
		lo = -1, z.length = 0, ns(e), ho = null, (z.length || uo.length) && as(e);
	}
}
var B = null, os = null;
function ss(e) {
	let t = B;
	return B = e, os = e && e.type.__scopeId || null, t;
}
function cs(e, t = B, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && mp(-1);
		let i = ss(t), a = up.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = up.length; e > a; e--) fp();
			ss(i), r._d && mp(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ls(e, t) {
	if (B === null) return e;
	let n = ah(B), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let i = t[e], a = i[0], o = i[1], s = i[2], c = i[3] === void 0 ? T : i[3];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && io(o), r.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function us(e, t, n, r) {
	let i = e;
	if (r === "beforeMount") e._mount = e;
	else if (r === "beforeUpdate") {
		let n = t && t._mount;
		n && (n._latest = e, e._mount = n);
	} else if (r === "mounted") {
		let t = e._latest;
		e._mount = e._latest = void 0, t && (i = t, t._mount = void 0);
	}
	let a = i.dirs, o = t && t.dirs;
	for (let c = 0; c < a.length; c++) {
		let l = a[c];
		o ? l.oldValue = o[c].value : r === "mounted" && l.oldValue !== void 0 && (l = s({}, l, { oldValue: void 0 }));
		let u = l.dir[r];
		u && (dn(), oo(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), fn());
	}
}
function ds(e, t) {
	if (Z) {
		let n = Z.provides, r = Z.parent && Z.parent.provides;
		r === n && (n = Z.provides = Object.create(r)), n[e] = t;
	}
}
function fs(e, t, n = !1) {
	let r = dm();
	if (r || rd) {
		let i = rd ? rd._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var ps = /* @__PURE__ */ Symbol.for("v-scx"), ms = () => fs(ps);
function hs(e, t, n) {
	return gs(e, t, n);
}
function gs(e, t, n = T) {
	let { immediate: r, deep: i, flush: a, once: o } = n, c = s({}, n), l = t && r || !t && a !== "post", u;
	if (_m) {
		if (a === "sync") {
			let e = ms();
			u = e.__watcherHandles ||= [];
		} else if (!l) {
			let e = () => {};
			return e.stop = ri, e.resume = ri, e.pause = ri, e;
		}
	}
	let d = Z, f;
	if (d && ut() !== d.scope) {
		if (d.scope.active) {
			let e = d.scope.run(() => new lt());
			e.run(() => dt(() => Promise.resolve().then(() => {
				d = null, f && (f.i = null);
			}))), c.onStop = () => e.stop();
		} else d = null;
	}
	c.call = (e, t, n) => oo(e, d, t, n);
	let p = !1;
	a === "post" ? c.scheduler = (e) => {
		e.i = d, U(e, d && d.suspense);
	} : a !== "sync" && (p = !0, c.scheduler = (e, t) => {
		t ? e() : _o(e);
	}), c.augmentJob = (e) => {
		f = e, t && (e.flags |= 4), p && (e.flags |= 2, d && (e.id = d.uid, e.i = d));
	};
	let m = ro(e, t, c);
	return _m && (u ? u.push(m) : l && m()), m;
}
function _s(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? ec(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = mm(this), s = gs(i, a.bind(r), n);
	return o(), s;
}
function ec(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var tc = /* @__PURE__ */ Symbol("_vte"), nc = (e) => e.__isTeleport, rc = /* @__PURE__ */ Symbol("_leaveCb");
function ic(e) {
	if (!hc(e)) return nc(e.type) && e.children ? function(e) {
		let t = e[0];
		if (e.length > 1) {
			for (let n of e) if (n.type !== cp) {
				t = n;
				break;
			}
		}
		return t;
	}(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && h(n.default)) return n.default();
	}
}
function ac(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ac(nc(n.type) && ic(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && ac(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === W && d(e.children)) {
		let n = dd(e.children, !1);
		n && ac(n, t);
	}
}
function oc(e) {
	if (e.component) return oc(e.component.subTree);
	if (e.type === W) {
		let t = d(e.children) && dd(e.children, !1);
		return t ? oc(t) : void 0;
	}
	if (e.type !== cp) return e;
}
// @__NO_SIDE_EFFECTS__
function sc(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function cc() {
	let e = dm();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function lc(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function uc(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var dc = /* @__PURE__ */ new WeakMap();
function fc(e, t, n, r, a = !1) {
	if (d(e)) {
		e.forEach((e, i) => fc(e, t && (d(t) ? t[i] : t), n, r, a));
		return;
	}
	if (mc(r) && !a) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && fc(e, t, n, r.component.subTree);
		return;
	}
	let o = r.shapeFlag & 4 ? ah(r.component) : r.el, s = a ? null : o, { i: l, r: f } = e, p = t && t.r, m = l.refs === T ? l.refs = {} : l.refs, _ = l.setupState, v = /* @__PURE__ */ F(_), y = _ === T ? i : (e) => !uc(m, e) && u(v, e), b = (e, t) => !(t && uc(m, t));
	if (p != null && p !== f && (pc(t), g(p) ? (m[p] = null, y(p) && (_[p] = null)) : /* @__PURE__ */ I(p) && (b(p, t.k) && (p.value = null), t.k && (m[t.k] = null))), h(f)) ao(f, l, 12, [s, m]);
	else {
		let t = g(f), r = /* @__PURE__ */ I(f);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? y(f) ? _[f] : m[f] : b(f) || !e.k ? f.value : m[e.k];
					if (a) d(n) && c(n, o);
					else if (d(n)) n.includes(o) || n.push(o);
					else if (t) m[f] = [o], y(f) && (_[f] = m[f]);
					else {
						let t = [o];
						b(f, e.k) && (f.value = t), e.k && (m[e.k] = t);
					}
				} else t ? (m[f] = s, y(f) && (_[f] = s)) : r && (b(f, e.k) && (f.value = s), e.k && (m[e.k] = s));
			};
			if (s) {
				let t = () => {
					i(), dc.delete(e);
				};
				t.id = -1, dc.set(e, t), U(t, n);
			} else pc(e), i();
		}
	}
}
function pc(e) {
	let t = dc.get(e);
	t && (t.flags |= 8, dc.delete(e));
}
ce().requestIdleCallback, ce().cancelIdleCallback;
var mc = (e) => !!e.type.__asyncLoader, hc = (e) => e.type.__isKeepAlive;
function gc(e, t) {
	el(e, "a", t);
}
function _c(e, t) {
	el(e, "da", t);
}
function el(e, t, n = Z) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (nl(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) hc(e.parent.vnode) && tl(r, t, n, e), e = e.parent;
	}
}
function tl(e, t, n, r) {
	let i = nl(t, e, r, !0), a = nl("um", () => c(r[t], i), n);
	a.flags = 16;
}
function nl(e, t, n = Z, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			dn();
			let i = mm(n), a = oo(t, n, e, r);
			return i(), fn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var rl = (e) => (t, n = Z) => {
	_m && e !== "sp" || nl(e, (...e) => t(...e), n);
}, il = rl("bm"), al = rl("m"), ol = rl("bu"), sl = rl("u"), cl = rl("bum"), ll = rl("um"), ul = rl("sp"), dl = rl("rtg"), fl = rl("rtc");
function pl(e, t = Z) {
	nl("ec", e, t);
}
var ml = "components", hl = /* @__PURE__ */ Symbol.for("v-ndc");
function gl(e, t, n = !0, r = !1) {
	let i = B || Z;
	if (i) {
		let n = i.type;
		if (e === ml) {
			let e = oh(n, !1);
			if (e && (e === t || e === D(t) || e === k(D(t)))) return n;
		}
		let a = _l(i[e] || n[e], t) || _l(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function _l(e, t) {
	return e && (e[t] || e[D(t)] || e[k(D(t))]);
}
function V(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ ia(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ oa(e), s = /* @__PURE__ */ aa(e), e = or(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? la(ca(e[n])) : ca(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		if (!Number.isInteger(e) || e < 0) i = [];
		else {
			i = Array(e);
			for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
		}
	} else if (v(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function eu(e) {
	return e.some((e) => !gp(e) || !(e.type === cp || e.type === W && !eu(e.children))) ? e : null;
}
var tu = (e) => e ? gm(e) ? ah(e) : tu(e.parent) : null, nu = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => tu(e.parent),
	$root: (e) => tu(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => fu(e),
	$forceUpdate: (e) => e.f ||= () => {
		_o(e.update);
	},
	$nextTick: (e) => e.n ||= go.bind(e.proxy),
	$watch: (e) => _s.bind(e)
}), ru = (e, t) => e !== T && !e.__isScriptSetup && u(e, t), iu = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: r, data: i, props: a, accessCache: o, type: s, appContext: c } = e;
		if (t[0] !== "$") {
			let e = o[t];
			if (e !== void 0) switch (e) {
				case 1: return r[t];
				case 2: return i[t];
				case 4: return n[t];
				case 3: return a[t];
			}
			else if (ru(r, t)) return o[t] = 1, r[t];
			else if (i !== T && u(i, t)) return o[t] = 2, i[t];
			else if (u(a, t)) return o[t] = 3, a[t];
			else if (n !== T && u(n, t)) return o[t] = 4, n[t];
			else su && (o[t] = 0);
		}
		let l = nu[t], d, f;
		if (l) return t === "$attrs" && P(e.attrs, "get", ""), l(e);
		if ((d = s.__cssModules) && (d = d[t])) return d;
		if (n !== T && u(n, t)) return o[t] = 4, n[t];
		if (f = c.config.globalProperties, u(f, t)) return f[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return ru(i, t) ? (i[t] = n, !0) : r !== T && u(r, t) ? (r[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== T && s[0] !== "$" && u(e, s) || ru(t, s) || u(a, s) || u(r, s) || u(nu, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function au(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function ou(e, t) {
	return !e || !t ? e || t : d(e) && d(t) ? e.concat(t) : s({}, au(e), au(t));
}
var su = !0;
function cu(e) {
	let t = fu(e), n = e.proxy, r = e.ctx;
	su = !1, t.beforeCreate && uu(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: f, mounted: p, beforeUpdate: m, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: x, destroyed: S, unmounted: C, render: w, renderTracked: ee, renderTriggered: te, errorCaptured: T, serverPrefetch: E, expose: D, inheritAttrs: ne, components: O, directives: k, filters: re } = t;
	if (l && lu(l, r, null), o) for (let e in o) {
		let t = o[e];
		h(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ ta(t));
	}
	if (su = !0, a) for (let e in a) {
		let t = a[e], i = Q({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : ri,
			set: !h(t) && h(t.set) ? t.set.bind(n) : ri
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) du(s[e], r, n, e);
	if (c) {
		let e = h(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			ds(t, e[t]);
		});
	}
	function A(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (u && uu(u, e, "c"), A(il, f), A(al, p), A(ol, m), A(sl, g), A(gc, _), A(_c, y), A(pl, T), A(fl, ee), A(dl, te), A(cl, x), A(ll, C), A(ul, E), d(D)) {
		if (D.length) {
			let t = e.exposed ||= {};
			D.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	w && e.render === ri && (e.render = w), ne != null && (e.inheritAttrs = ne), O && (e.components = O), k && (e.directives = k), E && lc(e);
}
function lu(e, t, n = ri) {
	d(e) && (e = gu(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? fs(r.from || n, r.default, !0) : fs(r.from || n) : fs(r), /* @__PURE__ */ I(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function uu(e, t, n) {
	oo(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function du(e, t, n, r) {
	let i = r.includes(".") ? ec(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && hs(i, n);
	} else if (h(e)) hs(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => du(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && hs(i, r, e);
		}
	}
}
function fu(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => pu(c, e, o, !0)), pu(c, t, o)), v(t) && a.set(t, c), c;
}
function pu(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && pu(e, a, n, !0), i && i.forEach((t) => pu(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = mu[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var mu = {
	data: hu,
	props: ed,
	emits: ed,
	methods: _u,
	computed: _u,
	beforeCreate: H,
	created: H,
	beforeMount: H,
	mounted: H,
	beforeUpdate: H,
	updated: H,
	beforeDestroy: H,
	beforeUnmount: H,
	destroyed: H,
	unmounted: H,
	activated: H,
	deactivated: H,
	errorCaptured: H,
	serverPrefetch: H,
	components: _u,
	directives: _u,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = H(e[r], t[r]);
		return n;
	},
	provide: hu,
	inject: function(e, t) {
		return _u(gu(e), gu(t));
	}
};
function hu(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function gu(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function H(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function _u(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function ed(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), au(e), au(t ?? {})) : t;
}
function td() {
	return {
		app: null,
		config: {
			isNativeTag: i,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var nd = 0, rd = null;
function id(e, t, n = T) {
	let r = dm(), i = D(t), a = O(t), o = ad(e, i), s = function(e) {
		return new ma(e);
	}((o, s) => {
		let c, l = T, u;
		return function(e, t) {
			return gs(e, null, { flush: "sync" });
		}(() => {
			let t = e[i];
			A(c, t) && (c = t, s());
		}), {
			get() {
				return o(), n.get ? n.get(c) : c;
			},
			set(e) {
				let o = n.set ? n.set(e) : e;
				if (!A(o, c) && !(l !== T && A(e, l))) return;
				let d = r.vnode.props, f = !!(d && (t in d || i in d || a in d) && (`onUpdate:${t}` in d || `onUpdate:${i}` in d || `onUpdate:${a}` in d));
				f || (c = e, s()), r.emit(`update:${t}`, o), A(e, l) && (A(e, o) && !A(o, u) || f && l !== T && !A(o, c)) && s(), l = e, u = o;
			}
		};
	});
	return s[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? o || T : s,
				done: !1
			} : { done: !0 };
		} };
	}, s;
}
var ad = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function od(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || T, i = n, a = t.startsWith("update:"), o = a && ad(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => g(e) ? e.trim() : e)), o.number && (i = i.map(oe)));
	let s, c = r[s = re(t)] || r[s = re(D(t))];
	!c && a && (c = r[s = re(O(t))]), c && oo(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, oo(l, e, 6, i);
	}
}
var sd = /* @__PURE__ */ new WeakMap();
function cd(e, t, n = !1) {
	let r = n ? sd : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = cd(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function ld(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, O(t)) || u(e, t));
}
function ud(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = ss(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r;
			v = im(u.call(e, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = im(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : fd(c);
		}
	} catch (t) {
		up.length = 0, so(t, e, 1), v = Y(cp);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = pd(y, a)), b = nm(b, y, !1, !0));
	}
	return n.dirs && (b = nm(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && ac(nc(b.type) && ic(b) || b, n.transition), v = b, ss(_), v;
}
function dd(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (gp(r)) {
			if (r.type !== cp || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var fd = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, pd = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function md(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || hd(t, e, a) && !ld(n, a)) return !0;
	}
	return !1;
}
function hd(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !rt(r, i) : r !== i;
}
function gd({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var _d = {}, ef = () => Object.create(_d), tf = (e) => Object.getPrototypeOf(e) === _d;
function nf(e, t, n, r = !1) {
	let i = {}, a = ef();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), rf(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return ra(e, !1, si, pi, gi);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function rf(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ee(c)) continue;
		let l = t[c], d;
		i && u(i, d = D(c)) ? !a || !a.includes(d) ? n[d] = l : (s ||= {})[d] = l : ld(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ F(n), r = s || T;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = af(i, t, s, r[s], e, !u(r, s));
		}
	}
	return o;
}
function af(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = mm(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
var of = /* @__PURE__ */ new WeakMap();
function sf(e, t, n = !1) {
	let r = n ? of : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, c = [], l = !1;
	if (!h(e)) {
		let r = (e) => {
			l = !0;
			let [n, r] = sf(e, t, !0);
			s(o, n), r && c.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !l) return v(e) && r.set(e, he), he;
	if (d(a)) for (let e = 0; e < a.length; e++) {
		let t = D(a[e]);
		cf(t) && (o[t] = T);
	}
	else if (a) for (let e in a) {
		let t = D(e);
		if (cf(t)) {
			let n = a[e], r = o[t] = d(n) || h(n) ? { type: n } : s({}, n), i = r.type, l = !1, f = !0;
			if (d(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = h(t) && t.name;
				if (n === "Boolean") {
					l = !0;
					break;
				}
				n === "String" && (f = !1);
			}
			else l = h(i) && i.name === "Boolean";
			r[0] = l, r[1] = f, (l || u(r, "default")) && c.push(t);
		}
	}
	let f = [o, c];
	return v(e) && r.set(e, f), f;
}
function cf(e) {
	return e[0] !== "$" && !ee(e);
}
var lf = (e) => e === "_" || e === "_ctx" || e === "$stable", uf = (e) => d(e) ? e.map(im) : [im(e)], df = (e, t, n) => {
	if (t._n) return t;
	let r = cs((...e) => uf(t(...e)), n);
	return r._c = !1, r;
}, ff = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (lf(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = df(n, i, r);
		else if (i != null) {
			let e = uf(i);
			t[n] = () => e;
		}
	}
}, pf = (e, t) => {
	let n = uf(t);
	e.slots.default = () => n;
}, mf = (e, t, n) => {
	for (let r in t) (n || !lf(r)) && (e[r] = t[r]);
}, hf = (e, t, n) => {
	let r = e.slots = ef();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (mf(r, t, n), n && ae(r, "_", e, !0)) : ff(t, r);
	} else t && pf(e, t);
}, gf = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = T;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : mf(i, t, n) : (a = !t.$stable, ff(t, i)), o = t;
	} else t && (pf(e, t), o = { default: 1 });
	if (a) for (let e in i) !lf(e) && o[e] == null && delete i[e];
}, U = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : function(e) {
		if (!d(e)) fo && e.id === -1 ? fo.splice(po + 1, 0, e) : e.flags & 1 || (uo.push(e), e.flags |= 1);
		else for (let t = 0; t < e.length; t++) uo.push(e[t]);
		es();
	}(e);
};
function _f({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function ep({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function tp(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = am(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && tp(t, a)), a.type === sp && (a.patchFlag === -1 && (a = i[e] = am(a)), a.el = t.el), a.type === lp && (a = i[e] = am(a), a.el = t.el, a.anchor = t.anchor), a.type === cp && !a.el && (a.el = t.el);
	}
}
function np(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : np(t);
}
function rp(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function ip(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return ip(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? ip(n.activeBranch) : null;
}
var ap = (e) => e.__isSuspense, op = /* @__PURE__ */ Symbol("_deferredEnter"), W = /* @__PURE__ */ Symbol.for("v-fgt"), sp = /* @__PURE__ */ Symbol.for("v-txt"), cp = /* @__PURE__ */ Symbol.for("v-cmt"), lp = /* @__PURE__ */ Symbol.for("v-stc"), up = [], dp = null;
function G(e = !1) {
	up.push(dp = e ? null : []);
}
function fp() {
	up.pop(), dp = up[up.length - 1] || null;
}
var pp = 1;
function mp(e, t = !1) {
	pp += e, e < 0 && dp && t && (dp.hasOnce = !0);
}
function hp(e) {
	return e.dynamicChildren = pp > 0 ? dp || he : null, fp(), pp > 0 && dp && dp.push(e), e;
}
function K(e, t, n, r, i, a) {
	return hp(J(e, t, n, r, i, a, !0));
}
function q(e, t, n, r, i) {
	return hp(Y(e, t, n, r, i, !0));
}
function gp(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function _p(e, t) {
	return e.type === t.type && e.key === t.key;
}
var em = ({ key: e }) => e ?? null, tm = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ I(e) || h(e) ? {
	i: B,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === W ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && em(t),
		ref: t && tm(t),
		scopeId: os,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: B
	};
	return s ? (om(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), pp > 0 && !o && dp && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && dp.push(c), c;
}
var Y = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== hl || (e = cp), gp(e)) {
		let r = nm(e, t, !0);
		if (n && om(r, n), pp > 0 && !a && dp) {
			let t = r.shapeFlag & 6 ? dp.indexOf(e) : -1;
			t > -1 ? dp[t] = r : dp.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ sa(e) ? s({}, e) : tf(e) ? s({}, e[rh] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = me(e)), v(n) && (/* @__PURE__ */ sa(n) && !d(n) && (n = s({}, n)), t.style = le(n));
	}
	let c = g(e) ? 1 : ap(e) ? 128 : nc(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return J(e, t, n, r, i, c, a, !0);
};
function nm(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? sm(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && em(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(tm(t)) : [a, tm(t)] : tm(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== W ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && nm(e.ssContent),
		ssFallback: e.ssFallback && nm(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ac(u, c.clone(u)), u;
}
function rm(e = " ", t = 0) {
	return Y(sp, null, e, t);
}
function X(e = "", t = !1) {
	return t ? (G(), q(cp, null, e)) : Y(cp, null, e);
}
function im(e) {
	return e == null || typeof e == "boolean" ? Y(cp) : d(e) ? Y(W, null, e.slice()) : gp(e) ? am(e) : Y(sp, null, String(e));
}
function am(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : nm(e);
}
function om(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), om(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !tf(t) ? t._ctx = B : r === 3 && B && (B.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			om(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: B
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [rm(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function sm(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = me([t.class, r.class]));
		else if (e === "style") t.style = le([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function cm(e, t, n, r = null) {
	oo(e, t, 7, [n, r]);
}
var lm = /* @__PURE__ */ td(), um = 0, Z = null, dm = () => Z || B, fm, pm;
{
	let e = ce(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	fm = t("__VUE_INSTANCE_SETTERS__", (e) => Z = e), pm = t("__VUE_SSR_SETTERS__", (e) => _m = e);
}
var mm = (e) => {
	let t = Z;
	return fm(e), e.scope.on(), () => {
		e.scope.off(), fm(t);
	};
}, hm = () => {
	Z && Z.scope.off(), fm(null);
};
function gm(e) {
	return e.vnode.shapeFlag & 4;
}
var _m = !1;
function eh(e, t = !1, n = !1) {
	t && pm(t);
	let { props: r, children: i } = e.vnode, a = gm(e);
	nf(e, r, a, t), hf(e, i, n || t);
	let o = a ? function(e, t) {
		let n = e.type;
		e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, iu);
		let { setup: r } = n;
		if (r) {
			dn();
			let n = e.setupContext = r.length > 1 ? function(e) {
				return {
					attrs: new Proxy(e.attrs, ih),
					slots: e.slots,
					emit: e.emit,
					expose: (t) => {
						e.exposed = t || {};
					}
				};
			}(e) : null, i = mm(e), a = ao(r, e, 0, [e.props, n]), o = y(a);
			if (fn(), i(), (o || e.sp) && !mc(e) && lc(e), o) {
				if (a.then(hm, hm), t) return a.then((n) => {
					pm(!0);
					try {
						th(e, n, t);
					} finally {
						pm(!1);
					}
				}).catch((t) => {
					so(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
				});
				e.asyncDep = a;
			} else th(e, a, t);
		} else nh(e, t);
	}(e, t) : void 0;
	return t && pm(!1), o;
}
function th(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = pa(t)), nh(e, n);
}
function nh(e, t, n) {
	let r = e.type;
	e.render ||= r.render || ri;
	{
		let t = mm(e);
		dn();
		try {
			cu(e);
		} finally {
			fn(), t();
		}
	}
}
var rh = /* @__PURE__ */ Symbol(), ih = { get(e, t) {
	return P(e, "get", ""), t === rh ? e : e[t];
} };
function ah(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(pa((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && ae(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in nu) return nu[n](e);
		},
		has(e, t) {
			return t in e || t in nu;
		}
	}) : e.proxy;
}
function oh(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var Q = (e, t) => /* @__PURE__ */ ga(e, t, _m), sh = "3.5.48", 
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
ch = void 0, lh = typeof window < "u" && window.trustedTypes;
if (lh) try {
	ch = /* @__PURE__ */ lh.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var uh = ch ? (e) => ch.createHTML(e) : (e) => e, dh = "http://www.w3.org/2000/svg", fh = "http://www.w3.org/1998/Math/MathML", ph = typeof document < "u" ? document : null, mh = ph && /* @__PURE__ */ ph.createElement("template"), hh = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? ph.createElementNS(dh, e) : t === "mathml" ? ph.createElementNS(fh, e) : n ? ph.createElement(e, { is: n }) : ph.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => ph.createTextNode(e),
	createComment: (e) => ph.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => ph.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			mh.innerHTML = uh(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = mh.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, gh = /* @__PURE__ */ Symbol("_vtc"), _h = /* @__PURE__ */ Symbol("_vod"), eg = /* @__PURE__ */ Symbol("_vsh"), tg = /* @__PURE__ */ Symbol(""), ng = /(?:^|;)\s*display\s*:/, rg = /\s*!important$/;
function ig(e, t, n) {
	if (d(n)) n.forEach((n) => ig(e, t, n));
	else if (n ??= "", t.startsWith("--")) rg.test(n) ? e.setProperty(t, n.replace(rg, ""), "important") : e.setProperty(t, n);
	else {
		let r = function(e, t) {
			let n = og[t];
			if (n) return n;
			let r = D(t);
			if (r !== "filter" && r in e) return og[t] = r;
			r = k(r);
			for (let n = 0; n < ag.length; n++) {
				let i = ag[n] + r;
				if (i in e) return og[t] = i;
			}
			return t;
		}(e, t);
		rg.test(n) ? e.setProperty(O(r), n.replace(rg, ""), "important") : e[r] = n;
	}
}
var ag = [
	"Webkit",
	"Moz",
	"ms"
], og = {};
function sg(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var cg = "http://www.w3.org/1999/xlink";
function lg(e, t, n, r, i, a = ge(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(cg, t.slice(6, t.length)) : e.setAttributeNS(cg, t, n) : n == null || a && !_e(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function ug(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? uh(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		r === i && "_value" in e || (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = _e(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function dg(e, t, n, r) {
	e.addEventListener(t, n, r);
}
var fg = /* @__PURE__ */ Symbol("_vei");
function pg(e, t, n, r, i = null) {
	let a = e[fg] || (e[fg] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = function(e) {
			let t, n;
			for (; (n = e.match(mg)) && !hg.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
			return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
		}(t);
		r ? dg(e, n, a[t] = function(e, t) {
			let n = (e) => {
				if (!e._vts) e._vts = Date.now();
				else if (e._vts <= n.attached) return;
				let r = n.value;
				if (d(r)) {
					let n = e.stopImmediatePropagation;
					e.stopImmediatePropagation = () => {
						n.call(e), e._stopped = !0;
					};
					let i = r.slice(), a = [e];
					for (let n = 0; n < i.length && !e._stopped; n++) {
						let e = i[n];
						e && oo(e, t, 5, a);
					}
				} else oo(r, t, 5, [e]);
			};
			return n.value = e, n.attached = e_(), n;
		}(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var mg = /(Once|Passive|Capture)$/, hg = /^on:?(?:Once|Passive|Capture)$/, gg = 0, _g = /* @__PURE__ */ Promise.resolve(), e_ = () => gg ||= (_g.then(() => gg = 0), Date.now()), t_ = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, n_ = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[gh];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? function(e, t, n) {
		let r = e.style, i = g(n), a = !1;
		if (n && !i) {
			if (t) {
				if (g(t)) for (let e of t.split(";")) {
					let t = e.slice(0, e.indexOf(":")).trim();
					n[t] ?? ig(r, t, "");
				}
				else for (let e in t) n[e] ?? ig(r, e, "");
			}
			for (let i in n) {
				i === "display" && (a = !0);
				let o = n[i];
				o == null ? ig(r, i, "") : sg(e, i, !g(t) && t ? t[i] : void 0, o) || ig(r, i, o);
			}
		} else if (i) {
			if (t !== n) {
				let e = r[tg];
				e && (n += ";" + e), r.cssText = n, a = ng.test(n);
			}
		} else t && e.removeAttribute("style");
		_h in e && (i && t === n || (e[_h] = a ? r.display : ""), e[eg] && (r.display = "none"));
	}(e, n, r) : a(t) ? o(t) || pg(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : function(e, t, n, r) {
		if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && t_(t) && h(n));
		if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
		if (t === "width" || t === "height") {
			let t = e.tagName;
			if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
		}
		return t_(t) && g(n) ? !1 : t in e;
	}(e, t, r, c)) ? (ug(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || lg(e, t, r, c, s, t !== "value")) : e._isVueCE && (function(e, t) {
		let n = e._def.props;
		if (!n) return !1;
		let r = D(t);
		return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
	}(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? ug(e, D(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), lg(e, t, r, c));
}, r_ = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => ie(t, e) : t;
};
function i_(e) {
	e.target.composing = !0;
}
function a_(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var o_ = /* @__PURE__ */ Symbol("_assign"), s_ = /* @__PURE__ */ Symbol("_initialValue");
function c_(e, t, n) {
	return t && (e = e.trim()), n && (e = oe(e)), e;
}
var l_ = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[s_] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[s_] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[o_] = r_(i);
		let a = r || i.props && i.props.type === "number";
		dg(e, t ? "change" : "input", (t) => {
			t.target.composing || e[o_](c_(e.value, n, a));
		}), (n || a) && dg(e, "change", () => {
			e.value = c_(e.value, n, a);
		}), t || (dg(e, "compositionstart", i_), dg(e, "compositionend", a_), dg(e, "change", a_));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[s_];
		delete e[s_], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[o_](c_(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[o_] = r_(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? oe(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, u_ = {
	deep: !0,
	created(e, t, n) {
		e[o_] = r_(n), dg(e, "change", () => {
			let t = e._modelValue, n = h_(e), r = e.checked, i = e[o_];
			if (d(t)) {
				let e = it(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(g_(e, r));
		});
	},
	mounted: d_,
	beforeUpdate(e, t, n) {
		e[o_] = r_(n), d_(e, t, n);
	}
};
function d_(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = it(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = rt(t, g_(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var f_ = {
	created(e, { value: t }, n) {
		e.checked = rt(t, n.props.value), e[o_] = r_(n), dg(e, "change", () => {
			e[o_](h_(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[o_] = r_(r), t !== n && (e.checked = rt(t, r.props.value));
	}
}, p_ = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, dg(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? oe(h_(e)) : h_(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[o_](i);
			} finally {
				go(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[o_] = r_(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		m_(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[o_] = r_(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && function(e, t, n) {
			if (!n || d(e)) return rt(e, t);
			if (p(e)) {
				if (e.size !== t.length) return !1;
				for (let n of t) if (!e.has(n)) return !1;
				return !0;
			}
			return !1;
		}(t, r[1], r[0]) || m_(e, t, n);
	}
};
function m_(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = h_(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : it(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(oe(s));
			} else if (rt(h_(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function h_(e) {
	return "_value" in e ? e._value : e.value;
}
function g_(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var __ = {
	created(e, t, n) {
		e1(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		e1(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		e1(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		e1(e, t, n, r, "updated");
	}
};
function e1(e, t, n, r, i) {
	let a = function(e, t) {
		switch (e) {
			case "SELECT": return p_;
			case "TEXTAREA": return l_;
			default: switch (t) {
				case "checkbox": return u_;
				case "radio": return f_;
				default: return l_;
			}
		}
	}(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var t1 = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], n1 = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => t1.some((n) => e[`${n}Key`] && !t.includes(n))
}, r1 = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = n1[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, i1 = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, a1 = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join("."), i = n[r];
	if (i) return i;
	let a = t.some((e) => e === "left" || e === "right");
	return n[r] = ((n) => {
		if (!("key" in n)) return a ? e(n) : void 0;
		let r = O(n.key);
		if (t.some((e) => e === r || i1[e] === r)) return e(n);
	});
}, o1 = /* @__PURE__ */ s({ patchProp: n_ }, hh), s1, c1 = ((...e) => {
	let t = (s1 ||= function(e) {
		return function(e, t) {
			let n = ce();
			n.__VUE__ = !0;
			let { insert: r, remove: i, patchProp: a, createElement: o, createText: c, createComment: l, setText: d, setElementText: f, parentNode: p, nextSibling: m, setScopeId: g = ri, insertStaticContent: _ } = e, y = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
				if (e === t) return;
				e && !_p(e, t) && (r = at(e), et(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === he && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
				let { type: l, ref: u, shapeFlag: d } = t;
				switch (l) {
					case sp:
						b(e, t, n, r);
						break;
					case cp:
						x(e, t, n, r);
						break;
					case lp:
						e ?? S(t, n, r, o);
						break;
					case W:
						oe(e, t, n, r, i, a, o, s, c);
						break;
					default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? se(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, j);
				}
				u != null && i ? fc(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && fc(e.ref, null, a, e, !0);
			}, b = (e, t, n, i) => {
				if (e == null) r(t.el = c(t.children), n, i);
				else {
					let n = t.el = e.el;
					t.children !== e.children && d(n, t.children);
				}
			}, x = (e, t, n, i) => {
				e == null ? r(t.el = l(t.children || ""), n, i) : t.el = e.el;
			}, S = (e, t, n, r) => {
				[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
			}, C = ({ el: e, anchor: t }, n, i) => {
				let a;
				for (; e && e !== t;) a = m(e), r(e, n, i), e = a;
				r(t, n, i);
			}, w = ({ el: e, anchor: t }) => {
				let n;
				for (; e && e !== t;) n = m(e), i(e), e = n;
				i(t);
			}, te = (e, t, n, r, i, a, o, s, c) => {
				if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) E(t, n, r, i, a, o, s, c);
				else {
					let n = e.el && e.el._isVueCE ? e.el : null;
					try {
						n && n._beginPatch(), re(e, t, i, a, o, s, c);
					} finally {
						n && n._endPatch();
					}
				}
			}, E = (e, t, n, i, s, c, l, u) => {
				let d, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
				if (d = e.el = o(e.type, c, m && m.is, m), h & 8 ? f(d, e.children) : h & 16 && k(e.children, d, null, i, s, _f(e, c), l, u), _ && us(e, null, i, "created"), ne(d, e, e.scopeId, l, i), m) {
					for (let e in m) e !== "value" && !ee(e) && a(d, e, null, m[e], c, i);
					"value" in m && a(d, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && cm(p, i, e);
				}
				_ && us(e, null, i, "beforeMount");
				let v = function(e, t) {
					return (!e || e && !e.pendingBranch) && t && !t.persisted;
				}(s, g);
				v ? g.beforeEnter(d) : g && !g.persisted && (d[op] = !0), r(d, t, n), ((p = m && m.onVnodeMounted) || v || _) && U(() => {
					p && cm(p, i, e), v && g.enter(d), _ && us(e, null, i, "mounted");
				}, s);
			}, ne = (e, t, n, r, i) => {
				if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
				if (i) {
					let n = i.subTree;
					if (t === n || ap(n.type) && (n.ssContent === t || n.ssFallback === t)) {
						let t = i.vnode;
						ne(e, t, t.scopeId, t.slotScopeIds, i.parent);
					}
				}
			}, k = (e, t, n, r, i, a, o, s, c = 0) => {
				for (let l = c; l < e.length; l++) {
					let c = e[l] = s ? am(e[l]) : im(e[l]);
					y(null, c, t, n, r, i, a, o, s);
				}
			}, re = (e, t, n, r, i, o, s) => {
				let c = t.el = e.el, { patchFlag: l, dynamicChildren: u, dirs: d } = t;
				l |= e.patchFlag & 16;
				let p = e.props || T, m = t.props || T, h;
				if (n && ep(n, !1), (h = m.onVnodeBeforeUpdate) && cm(h, n, t, e), d && us(t, e, n, "beforeUpdate"), n && ep(n, !0), u && (!e.dynamicChildren || e.dynamicChildren.length !== u.length) && (l = 0, s = !1, u = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && f(c, ""), u ? A(e.dynamicChildren, u, c, n, r, _f(t, i), o) : s || pe(e, t, c, null, n, r, _f(t, i), o, !1), l > 0) {
					if (l & 16) ae(c, p, m, n, i);
					else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
						let e = t.dynamicProps;
						for (let t = 0; t < e.length; t++) {
							let r = e[t], o = p[r], s = m[r];
							(s !== o || r === "value") && a(c, r, o, s, i, n);
						}
					}
					l & 1 && e.children !== t.children && f(c, t.children);
				} else !s && u == null && ae(c, p, m, n, i);
				((h = m.onVnodeUpdated) || d) && U(() => {
					h && cm(h, n, t, e), d && us(t, e, n, "updated");
				}, r);
			}, A = (e, t, n, r, i, a, o) => {
				for (let s = 0; s < t.length; s++) {
					let c = e[s], l = t[s], u = c.el || ip(c), d = u && (c.type === W || !_p(c, l) || c.shapeFlag & 198) ? p(u) : n;
					y(c, l, d, null, r, i, a, o, !0);
				}
			}, ae = (e, t, n, r, i) => {
				if (t !== n) {
					if (t !== T) for (let o in t) !ee(o) && !(o in n) && a(e, o, t[o], null, i, r);
					for (let o in n) {
						if (ee(o)) continue;
						let s = n[o], c = t[o];
						s !== c && o !== "value" && a(e, o, c, s, i, r);
					}
					"value" in n && a(e, "value", t.value, n.value, i);
				}
			}, oe = (e, t, n, i, a, o, s, l, u) => {
				let d = t.el = e ? e.el : c(""), f = t.anchor = e ? e.anchor : c(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
				h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), k(t.children || [], n, f, a, o, s, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (A(e.dynamicChildren, m, n, a, o, s, l), (t.key != null || a && t === a.subTree) && tp(e, t, !0)) : pe(e, t, n, f, a, o, s, l, u);
			}, se = (e, t, n, r, i, a, o, s, c) => {
				t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : le(t, n, r, i, a, o, c) : ue(e, t, c);
			}, le = (e, t, n, r, i, a, o) => {
				let s = e.component = function(e, t, n) {
					let r = e.type, i = (t ? t.appContext : e.appContext) || lm, a = {
						uid: um++,
						vnode: e,
						type: r,
						parent: t,
						appContext: i,
						root: null,
						next: null,
						subTree: null,
						effect: null,
						update: null,
						job: null,
						scope: new lt(!0),
						render: null,
						proxy: null,
						exposed: null,
						exposeProxy: null,
						withProxy: null,
						provides: t ? t.provides : Object.create(i.provides),
						ids: t ? t.ids : [
							"",
							0,
							0
						],
						accessCache: null,
						renderCache: [],
						components: null,
						directives: null,
						propsOptions: sf(r, i),
						emitsOptions: cd(r, i),
						emit: null,
						emitted: null,
						propsDefaults: T,
						inheritAttrs: r.inheritAttrs,
						ctx: T,
						data: T,
						props: T,
						attrs: T,
						slots: T,
						refs: T,
						setupState: T,
						setupContext: null,
						suspense: n,
						suspenseId: n ? n.pendingId : 0,
						asyncDep: null,
						asyncResolved: !1,
						isMounted: !1,
						isUnmounted: !1,
						isDeactivated: !1,
						bc: null,
						c: null,
						bm: null,
						m: null,
						bu: null,
						u: null,
						um: null,
						bum: null,
						da: null,
						a: null,
						rtg: null,
						rtc: null,
						ec: null,
						sp: null
					};
					return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = od.bind(null, a), e.ce && e.ce(a), a;
				}(e, r, i);
				if (hc(e) && (s.ctx.renderer = j), eh(s, !1, o), s.asyncDep) {
					if (i && i.registerDep(s, de, o, a), !e.el) {
						let r = s.subTree = Y(cp);
						x(null, r, t, n), e.placeholder = r.el;
					}
				} else de(s, e, t, n, i, a, o);
			}, ue = (e, t, n) => {
				let r = t.component = e.component;
				if (function(e, t, n) {
					let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
					if (t.dirs || t.transition) return !0;
					if (n && c >= 0) {
						if (c & 1024) return !0;
						if (c & 16) return r ? md(r, o, l) : !!o;
						if (c & 8) {
							let e = t.dynamicProps;
							for (let t = 0; t < e.length; t++) {
								let n = e[t];
								if (hd(o, r, n) && !ld(l, n)) return !0;
							}
						}
					} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || md(r, o, l) : !!o;
					return !1;
				}(e, t, n)) {
					if (r.asyncDep && !r.asyncResolved) {
						t.el = e.el, t.placeholder = e.placeholder, fe(r, t, n);
						return;
					}
					r.next = t, r.update();
				} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
			}, de = (e, t, n, r, i, a, o) => {
				let s = () => {
					if (e.isMounted) {
						let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
						{
							let n = np(e);
							if (n) {
								t && (t.el = c.el, fe(e, t, o)), n.asyncDep.then(() => {
									let t = () => {
										e.job.flags & 8 || (i && i.pendingBranch ? U(t, i) : l());
									};
									t.flags = 48, U(t, i);
								});
								return;
							}
						}
						let u = t, d;
						ep(e, !1), t ? (t.el = c.el, fe(e, t, o)) : t = c, n && ie(n), (d = t.props && t.props.onVnodeBeforeUpdate) && cm(d, s, t, c), ep(e, !0);
						let f = ud(e), m = e.subTree;
						e.subTree = f, y(m, f, p(m.el || ip(m)), at(m), e, i, a), t.el = f.el, u === null && gd(e, f.el), r && U(r, i), (d = t.props && t.props.onVnodeUpdated) && U(() => cm(d, s, t, c), i);
					} else {
						let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = mc(t);
						if (ep(e, !1), l && ie(l), !m && (o = c && c.onVnodeBeforeMount) && cm(o, d, t), ep(e, !0), s && ct) {
							let t = () => {
								e.subTree = ud(e), ct(s, e.subTree, e, i, null);
							};
							m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
						} else {
							f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
							let o = e.subTree = ud(e);
							y(null, o, n, r, e, i, a), t.el = o.el;
						}
						if (u && U(u, i), !m && (o = c && c.onVnodeMounted)) {
							let e = t;
							U(() => cm(o, d, e), i);
						}
						(t.shapeFlag & 256 || d && mc(d.vnode) && d.vnode.shapeFlag & 256) && e.a && U(e.a, i), e.isMounted = !0, t = n = r = null;
					}
				};
				e.scope.on();
				let c = e.effect = new pt(s);
				e.scope.off();
				let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
				u.i = e, u.id = e.uid, c.scheduler = () => _o(u), ep(e, !0), l();
			}, fe = (e, t, n) => {
				t.component = e;
				let r = e.vnode.props;
				e.vnode = t, e.next = null, function(e, t, n, r) {
					let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ F(i), [c] = e.propsOptions, l = !1;
					if ((r || o > 0) && !(o & 16)) {
						if (o & 8) {
							let n = e.vnode.dynamicProps;
							for (let r = 0; r < n.length; r++) {
								let o = n[r];
								if (ld(e.emitsOptions, o)) continue;
								let d = t[o];
								if (c) {
									if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
									else {
										let t = D(o);
										i[t] = af(c, s, t, d, e, !1);
									}
								} else d !== a[o] && (a[o] = d, l = !0);
							}
						}
					} else {
						rf(e, t, i, a) && (l = !0);
						let r;
						for (let a in s) t && (u(t, a) || (r = O(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = af(c, s, a, void 0, e, !0)) : delete i[a]);
						if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
					}
					l && ir(e.attrs, "set", "");
				}(e, t.props, r, n), gf(e, t.children, n), dn(), ts(e), fn();
			}, pe = (e, t, n, r, i, a, o, s, c = !1) => {
				let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: p, shapeFlag: m } = t;
				if (p > 0) {
					if (p & 128) {
						ge(l, d, n, r, i, a, o, s, c);
						return;
					}
					if (p & 256) {
						me(l, d, n, r, i, a, o, s, c);
						return;
					}
				}
				m & 8 ? (u & 16 && it(l, i, a), d !== l && f(n, d)) : u & 16 ? m & 16 ? ge(l, d, n, r, i, a, o, s, c) : it(l, i, a, !0) : (u & 8 && f(n, ""), m & 16 && k(d, n, r, i, a, o, s, c));
			}, me = (e, t, n, r, i, a, o, s, c) => {
				e ||= he, t ||= he;
				let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
				for (; f < d; f++) {
					let r = t[f] = c ? am(t[f]) : im(t[f]);
					y(e[f], r, n, null, i, a, o, s, c);
				}
				l > u ? it(e, i, a, !0, !1, d) : k(t, n, r, i, a, o, s, c, d);
			}, ge = (e, t, n, r, i, a, o, s, c) => {
				let l = 0, u = t.length, d = e.length - 1, f = u - 1;
				for (; l <= d && l <= f;) {
					let r = e[l], u = t[l] = c ? am(t[l]) : im(t[l]);
					if (_p(r, u)) y(r, u, n, null, i, a, o, s, c);
					else break;
					l++;
				}
				for (; l <= d && l <= f;) {
					let r = e[d], l = t[f] = c ? am(t[f]) : im(t[f]);
					if (_p(r, l)) y(r, l, n, null, i, a, o, s, c);
					else break;
					d--, f--;
				}
				if (l > d) {
					if (l <= f) {
						let e = f + 1, d = e < u ? t[e].el : r;
						for (; l <= f;) y(null, t[l] = c ? am(t[l]) : im(t[l]), n, d, i, a, o, s, c), l++;
					}
				} else if (l > f) for (; l <= d;) et(e[l], i, a, !0), l++;
				else {
					let p = l, m = l, h = /* @__PURE__ */ new Map();
					for (l = m; l <= f; l++) {
						let e = t[l] = c ? am(t[l]) : im(t[l]);
						e.key != null && h.set(e.key, l);
					}
					let g, _ = 0, v = f - m + 1, b = !1, x = 0, S = Array(v);
					for (l = 0; l < v; l++) S[l] = 0;
					for (l = p; l <= d; l++) {
						let r = e[l], u;
						if (_ >= v) et(r, i, a, !0);
						else {
							if (r.key != null) u = h.get(r.key);
							else for (g = m; g <= f; g++) if (S[g - m] === 0 && _p(r, t[g])) {
								u = g;
								break;
							}
							u === void 0 ? et(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, y(r, t[u], n, null, i, a, o, s, c), _++);
						}
					}
					let C = b ? function(e) {
						let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
						for (r = 0; r < c; r++) {
							let c = e[r];
							if (c !== 0) {
								if (i = n[n.length - 1], e[i] < c) {
									t[r] = i, n.push(r);
									continue;
								}
								for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
								c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
							}
						}
						for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
						return n;
					}(S) : he;
					for (g = C.length - 1, l = v - 1; l >= 0; l--) {
						let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || ip(f) : r;
						S[l] === 0 ? y(null, d, n, p, i, a, o, s, c) : b && (g < 0 || l !== C[g] ? _e(d, n, p, 2) : g--);
					}
				}
			}, _e = (e, t, n, a, o = null) => {
				let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
				if (d & 6) _e(e.component.subTree, t, n, a);
				else if (d & 128) e.suspense.move(t, n, a);
				else if (d & 64) c.move(e, t, n, j);
				else if (c === W) {
					r(s, t, n);
					for (let e = 0; e < u.length; e++) _e(u[e], t, n, a);
					r(e.anchor, t, n);
				} else if (c === lp) C(e, t, n);
				else if (a !== 2 && d & 1 && l) {
					if (a === 0) l.persisted && !s[rc] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), U(() => l.enter(s), o));
					else {
						let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
							e.ctx.isUnmounted ? i(s) : r(s, t, n);
						}, d = () => {
							let e = s._isLeaving || !!s[rc];
							s._isLeaving && s[rc](!0), l.persisted && !e ? u() : a(s, () => {
								u(), c && c();
							});
						};
						o ? o(s, u, d) : d();
					}
				} else r(s, t, n);
			}, et = (e, t, n, r = !1, i = !1) => {
				let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
				if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (dn(), fc(s, null, n, e, !0), fn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
				let h = u & 1 && f, g = !mc(e), _;
				if (g && (_ = o && o.onVnodeBeforeUnmount) && cm(_, t, e), u & 6) rt(e.component, n, r);
				else {
					if (u & 128) {
						e.suspense.unmount(n, r);
						return;
					}
					h && us(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, j, r) : l && !l.hasOnce && (a !== W || d > 0 && d & 64) ? it(l, t, n, !1, !0) : (a === W && d & 384 || !i && u & 16) && it(c, t, n), r && tt(e);
				}
				let v = m != null && p == null;
				(g && (_ = o && o.onVnodeUnmounted) || h || v) && U(() => {
					_ && cm(_, t, e), h && us(e, null, t, "unmounted"), v && (e.el = null);
				}, n);
			}, tt = (e) => {
				let { type: t, el: n, anchor: r, transition: a } = e, o = t === W;
				if (o && !a) {
					nt(n, r);
					return;
				}
				if (t === lp) {
					w(e), a && !a.persisted && a.afterLeave && a.afterLeave();
					return;
				}
				let s = o ? oc(e) : e, c = () => {
					o ? p(n) && nt(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
				};
				if (s && s.shapeFlag & 1 && a && !a.persisted) {
					let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
					t ? t(n, c, r) : r();
				} else c();
			}, nt = (e, t) => {
				let n;
				for (; e !== t;) n = m(e), i(e), e = n;
				i(t);
			}, rt = (e, t, n) => {
				let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
				rp(c), rp(l), r && ie(r), i.stop(), a ? (a.flags |= 8, et(o, e, t, n)) : o && (o.transition = e.vnode.transition, et(o, e, t, n)), s && U(s, t);
				let u = () => {
					e.isUnmounted = !0;
				};
				u.flags = 16, U(u, t);
			}, it = (e, t, n, r = !1, i = !1, a = 0) => {
				for (let o = a; o < e.length; o++) et(e[o], t, n, r, i);
			}, at = (e) => {
				if (e.shapeFlag & 6) return at(e.component.subTree);
				if (e.shapeFlag & 128) return e.suspense.next();
				let t = m(e.anchor || e.el), n = t && t[tc];
				return n ? m(n) : t;
			}, ot = (e, t, n) => {
				(function(e, t) {
					if (rs) {
						e();
						return;
					}
					let n = t === void 0 ? void 0 : new Set(uo);
					e(), rs = !0;
					try {
						ts(void 0, t), ns(void 0, n, t);
					} finally {
						rs = !1;
					}
				})(() => {
					e == null ? t._vnode && et(t._vnode, null, null, !0) : y(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
				}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : um);
			}, j = {
				p: y,
				um: et,
				m: _e,
				r: tt,
				mt: le,
				mc: k,
				pc: pe,
				pbc: A,
				n: at,
				o: e
			}, st, ct;
			return {
				render: ot,
				hydrate: st,
				createApp: function(e, t) {
					return function(t, n = null) {
						h(t) || (t = s({}, t)), n != null && !v(n) && (n = null);
						let r = td(), i = /* @__PURE__ */ new WeakSet(), a = [], o = !1, c = r.app = {
							_uid: nd++,
							_component: t,
							_props: n,
							_container: null,
							_context: r,
							_instance: null,
							version: sh,
							get config() {
								return r.config;
							},
							set config(e) {},
							use(e, ...t) {
								return i.has(e) || (e && h(e.install) ? (i.add(e), e.install(c, ...t)) : h(e) && (i.add(e), e(c, ...t))), c;
							},
							mixin(e) {
								return r.mixins.includes(e) || r.mixins.push(e), c;
							},
							component(e, t) {
								return t ? (r.components[e] = t, c) : r.components[e];
							},
							directive(e, t) {
								return t ? (r.directives[e] = t, c) : r.directives[e];
							},
							mount(i, a, s) {
								if (!o) {
									let a = c._ceVNode || Y(t, n);
									return a.appContext = r, s === !0 ? s = "svg" : s === !1 && (s = void 0), e(a, i, s), o = !0, c._container = i, i.__vue_app__ = c, ah(a.component);
								}
							},
							onUnmount(e) {
								a.push(e);
							},
							unmount() {
								o && (oo(a, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
							},
							provide(e, t) {
								return r.provides[e] = t, c;
							},
							runWithContext(e) {
								let t = rd;
								rd = c;
								try {
									return e();
								} finally {
									rd = t;
								}
							}
						};
						return c;
					};
				}(ot, st)
			};
		}(e);
	}(o1)).createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = g(e) ? document.querySelector(e) : e;
		if (!r) return;
		let i = t._component;
		h(i) || i.render || i.template || (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, function(e) {
			if (e instanceof SVGElement) return "svg";
			if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
		}(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), 
// src/core/channel.ts
l1 = "blockberg-media";
function u1(e, t) {
	e.postMessage({
		source: l1,
		...JSON.parse(JSON.stringify(t))
	}, window.location.origin);
}
// src/core/paths.ts
function d1(e) {
	return e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
}
function f1(e) {
	return e.slice(e.lastIndexOf("/") + 1);
}
function p1(e, t) {
	return t === "" || e === t || e.startsWith(t + "/");
}
function m1(e) {
	let t = e === "" ? [] : e.split("/");
	return t.map((e, n) => t.slice(0, n + 1).join("/"));
}
// src/app/clipboard.ts
async function h1(e) {
	if (window.isSecureContext) try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	let t = document.createElement("textarea"), n = document.activeElement;
	t.value = e, t.className = "offscreen", document.body.append(t), t.select();
	let r = document.execCommand("copy");
	return t.remove(), n instanceof HTMLElement && n.focus(), r;
}
// src/app/actions.ts
function g1({ library: e, t, tell: n, attempt: r }, i, a) {
	async function o(e) {
		let r = new URL(e.url, window.location.href).href;
		n(await h1(r) ? t("copied") : r);
	}
	let s = (e) => e.filter(([e]) => e).map(([, e]) => e), c = (e) => ({
		text: "move",
		icon: "move",
		run: () => i({
			type: "move",
			paths: e
		})
	}), l = (e, t, n) => ({
		text: "delete",
		icon: "delete",
		run: () => i({
			type: "delete",
			paths: e,
			name: t,
			isFolder: n
		})
	});
	return {
		ofFile: (t) => s([
			[e.isEditable(t) && e.may("EditImage") && (t.width ?? 0) > 0, {
				text: "editImage",
				icon: "crop",
				run: () => a(t)
			}],
			[!0, {
				text: "copyAddress",
				icon: "copy",
				run: () => void o(t)
			}],
			[!0, {
				text: "download",
				icon: "download",
				href: e.api.download(t)
			}],
			[e.may("Rename"), {
				text: "rename",
				icon: "rename",
				run: () => i({
					type: "rename",
					file: t
				})
			}],
			[e.may("Move"), c([t.id])],
			[e.may("Copy"), {
				text: "duplicate",
				icon: "duplicate",
				run: () => void r(() => e.duplicate(t))
			}],
			[e.may("Delete"), l([t.id], t.name, !1)]
		]),
		ofFiles: (t) => {
			let n = t.map(({ id: e }) => e);
			return s([[e.may("Move"), c(n)], [e.may("Delete"), l(n, t[0]?.name ?? "", !1)]]);
		},
		ofFolder: (t, n = e.can) => s([
			[t.id !== "" && n.includes("Rename"), {
				text: "rename",
				icon: "rename",
				run: () => i({
					type: "renameFolder",
					folder: t
				})
			}],
			[t.id !== "" && n.includes("Move"), c([t.id])],
			[t.id !== "" && n.includes("Delete"), l([t.id], t.name, !0)]
		])
	};
}
// src/app/components/AppIcon.vue?vue&type=script&setup=true&lang.ts
var _1 = {
	class: "icon",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, e0 = ["d"], t0 = {
	image: "M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15.5 9h.01",
	video: "M3 6h13v12H3zM16 11l5-3v8l-5-3",
	audio: "M9 18V6l10-2v12M9 18a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0M19 16a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0",
	document: "M6 3h8l4 4v14H6zM14 3v4h4",
	folder: "M3 6h6l2 2h10v11H3z",
	upload: "M12 16V4M7 9l5-5 5 5M4 20h16",
	download: "M12 4v12M7 11l5 5 5-5M4 20h16",
	link: "M10 14a4 4 0 0 0 6 0l3-3a4 4 0 0 0-6-6l-1 1M14 10a4 4 0 0 0-6 0l-3 3a4 4 0 0 0 6 6l1-1",
	search: "M11 18a7 7 0 1 1 0-14 7 7 0 0 1 0 14M20 20l-4-4",
	plus: "M12 5v14M5 12h14",
	grid: "M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z",
	list: "M4 6h16M4 12h16M4 18h16",
	check: "M5 12l5 5L19 7",
	close: "M6 6l12 12M18 6L6 18",
	arrow: "M9 6l6 6-6 6",
	down: "M6 9l6 6 6-6",
	more: "M5 12h.01M12 12h.01M19 12h.01",
	info: "M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18M12 11v5M12 8h.01",
	menu: "M4 7h16M4 12h16M4 17h16",
	crop: "M7 2v15h15M2 7h15v15",
	turnRight: "M20 11a8 8 0 1 0-2 6M20 4v7h-7",
	turnLeft: "M4 11a8 8 0 1 1 2 6M4 4v7h7",
	mirror: "M12 3v18M8 7l-5 10h5zM16 7l5 10h-5z",
	flip: "M3 12h18M7 8l10-5v5zM7 16l10 5v-5z",
	copy: "M9 9h11v11H9zM5 15H4V4h11v1",
	duplicate: "M9 9h11v11H9zM5 15H4V4h11v1M14.5 12v5M12 14.5h5",
	rename: "M4 20l1-5L16 4l4 4L9 19z",
	move: "M3 6h6l2 2h10v11H3zM9 14h7M13 11l3 3-3 3",
	delete: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"
}, 
// src/app/components/AppIcon.vue
$ = /*@__PURE__*/ sc({
	__name: "AppIcon",
	props: { name: {} },
	setup(e) {
		return (t, n) => (G(), K("svg", _1, [J("path", { d: t0[e.name] }, null, 8, e0)]));
	}
}), 
// src/core/api.ts
n0 = class extends Error {
	code;
	questions;
	constructor(e, t, n = []) {
		super(t), this.code = e, this.questions = n;
	}
}, r0 = class {
	library;
	csrf;
	token = "";
	constructor(e, t = null) {
		this.library = e, this.csrf = t;
	}
	address(e, t = {}) {
		let n = new URL(this.library);
		n.searchParams.set("r", e);
		for (let [e, r] of Object.entries(t)) n.searchParams.set(e, String(r));
		return n.href;
	}
	async settings() {
		let e = await this.get("config");
		return this.token = e.csrfToken, e;
	}
	items(e) {
		return this.get("items", e);
	}
	async folders(e) {
		return (await this.get("folders", { folder: e })).folders;
	}
	thumbnail(e, t) {
		return this.address("thumbnail", {
			path: e.id,
			size: t,
			v: `${e.modified}-${e.size}`
		});
	}
	download(e) {
		return this.address("download", { path: e.id });
	}
	createFolder(e, t) {
		return this.post("folder/create", {
			folder: e,
			name: t
		});
	}
	rename(e, t, n = !1) {
		return this.post("rename", {
			path: e,
			name: t,
			confirmed: n
		});
	}
	move(e, t, n = !1) {
		return this.post("move", {
			paths: e,
			target: t,
			confirmed: n
		});
	}
	copy(e, t) {
		return this.post("copy", {
			paths: e,
			target: t
		});
	}
	delete(e, t = !1) {
		return this.post("delete", {
			paths: e,
			confirmed: t
		});
	}
	saveDetails(e, t, n) {
		return this.post("details", {
			path: e,
			alt: t,
			caption: n
		});
	}
	editImage(e, t, n = !1) {
		let r = Object.entries({
			path: e,
			...t,
			confirmed: n
		}).filter(([, e]) => e !== null);
		return this.post("image/edit", Object.fromEntries(r));
	}
	uploadUrl(e, t) {
		return this.post("upload-url", {
			folder: e,
			url: t
		});
	}
	upload(e, t, n) {
		return this.withFreshToken(() => this.send(e, t, n));
	}
	get(e, t = {}) {
		return this.request(this.address(e, t), {});
	}
	post(e, t) {
		return this.withFreshToken(() => this.request(this.address(e), {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
				...this.tokens()
			},
			body: JSON.stringify(t)
		}));
	}
	tokens() {
		return {
			"X-CSRF-Token": this.token,
			...this.csrf ? { [this.csrf.header]: this.csrf.token } : {}
		};
	}
	async withFreshToken(e) {
		try {
			return await e();
		} catch (t) {
			if (!(t instanceof n0) || t.code !== "csrf") throw t;
			return await this.settings(), e();
		}
	}
	async request(e, t) {
		let n, r;
		try {
			n = await fetch(e, {
				...t,
				credentials: "same-origin",
				headers: {
					Accept: "application/json",
					...t.headers
				}
			}), r = await n.text();
		} catch {
			throw new n0("network", "");
		}
		return a0(n.status, r);
	}
	send(e, t, n) {
		return new Promise((r, i) => {
			let a = new FormData();
			a.append("folder", e), a.append("file", t);
			let o = new XMLHttpRequest();
			o.open("POST", this.address("upload")), o.setRequestHeader("Accept", "application/json");
			for (let [e, t] of Object.entries(this.tokens())) o.setRequestHeader(e, t);
			o.upload.onprogress = (e) => {
				e.lengthComputable && n(Math.round(e.loaded / e.total * 100));
			}, o.onerror = () => i(new n0("network", "")), o.onload = () => {
				try {
					r(a0(o.status, o.responseText));
				} catch (e) {
					i(e);
				}
			}, o.send(a);
		});
	}
};
function i0(e) {
	return {
		401: "access_denied",
		403: "access_denied",
		413: "too_large",
		419: "csrf"
	}[e] ?? "server";
}
function a0(e, t) {
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw new n0(i0(e), "");
	}
	if (e >= 200 && e < 300) return n;
	let { error: r, code: i, questions: a } = n ?? {};
	throw new n0(typeof i == "string" ? i : i0(e), typeof r == "string" ? r : "", i === "needs_confirmation" && Array.isArray(a) ? a : []);
}
// src/core/i18n.ts
var o0 = {
	en: {
		library: "Library",
		folders: "Folders",
		files: "Files",
		showFolders: "Show folders",
		open: "Open",
		openFolder: "Open folder {name}",
		search: "Search in {name}",
		sort: "Sort",
		sortNewest: "Newest",
		sortName: "Name",
		sortLargest: "Largest",
		type: "Type",
		typeAll: "All types",
		typeImage: "Pictures",
		typeVideo: "Videos",
		typeAudio: "Sounds",
		typeDocument: "Documents",
		grid: "Grid",
		list: "List",
		upload: "Upload",
		uploadUrl: "From a web address",
		address: "Web address",
		uploading: "Uploading {name}",
		uploadingMany: "Uploading {name}, {left} more waiting",
		uploaded: "{count} uploaded",
		uploadFailed: "{name} was not uploaded",
		dropHere: "Drop to upload into {name}",
		newFolder: "New folder",
		create: "Create",
		name: "Name",
		rename: "Rename",
		move: "Move",
		moveTo: "Move to",
		moveHere: "Move here",
		duplicate: "Duplicate",
		delete: "Delete",
		deleteTitle: "Delete {name}?",
		deleteTitleMany: "Delete {count} files?",
		deleteText: "This can't be undone. A page that uses it will show a gap.",
		deleteFolderText: "Everything in the folder is deleted too. This can't be undone.",
		hiddenFile: "This also deletes 1 file of a type that is not shown here.",
		hiddenFiles: "This also deletes {count} files of types that are not shown here.",
		goOn: "Go on anyway",
		information: "Information",
		download: "Download",
		copyAddress: "Copy address",
		copied: "Copied",
		actions: "Actions for {name}",
		cancel: "Cancel",
		close: "Close",
		save: "Save",
		saveCopy: "Save as a copy",
		saved: "Saved",
		clear: "Clear",
		chosen: "{count} chosen",
		nothingChosen: "Nothing chosen",
		detailsHint: "Choose one file to see its details",
		insert: "Insert",
		insertMany: "Insert {count}",
		loadMore: "Show more",
		loading: "Loading",
		retry: "Try again",
		empty: "This folder is empty",
		emptyHint: "Drop files here, or choose Upload",
		nothingFound: "Nothing found",
		size: "Size",
		dimensions: "Dimensions",
		date: "Date",
		alt: "Description (alt text)",
		altHint: "What does the picture show?",
		caption: "Caption",
		editImage: "Edit picture",
		cropBox: "Crop. Arrow keys move it, with Shift they change its size",
		turnLeft: "Turn left",
		turnRight: "Turn right",
		mirror: "Mirror",
		flip: "Flip upside down",
		shape: "Shape",
		free: "Free",
		largest: "Longest side",
		keepSize: "Keep size",
		switchLanguage: "Tiếng Việt",
		errors: {
			access_denied: "You are not allowed to do this.",
			csrf: "The page is too old. Reload it.",
			disabled: "This is turned off.",
			not_found: "It is not there any more.",
			conflict: "That name exists already.",
			refused: "This was refused.",
			too_large: "The file is too large.",
			too_large_limit: "The file is too large. The limit is {limit}.",
			file_type: "This type of file is not allowed.",
			invalid_input: "Something is missing or not valid.",
			invalid_path: "This name can't be used.",
			image: "The picture can't be edited.",
			url_refused: "This web address can't be used.",
			network: "No connection to the server.",
			server: "The server has a problem. Its error log says what."
		}
	},
	vi: {
		library: "Thư viện",
		folders: "Thư mục",
		files: "Tệp",
		showFolders: "Mở danh sách thư mục",
		open: "Mở",
		openFolder: "Mở thư mục {name}",
		search: "Tìm trong {name}",
		sort: "Sắp xếp",
		sortNewest: "Mới nhất",
		sortName: "Tên",
		sortLargest: "Lớn nhất",
		type: "Loại",
		typeAll: "Tất cả",
		typeImage: "Ảnh",
		typeVideo: "Video",
		typeAudio: "Âm thanh",
		typeDocument: "Tài liệu",
		grid: "Dạng lưới",
		list: "Dạng danh sách",
		upload: "Tải lên",
		uploadUrl: "Tải từ địa chỉ web",
		address: "Địa chỉ web",
		uploading: "Đang tải lên {name}",
		uploadingMany: "Đang tải lên {name}, còn {left} tệp chờ",
		uploaded: "Đã tải lên {count} tệp",
		uploadFailed: "Không tải lên được {name}",
		dropHere: "Thả để tải lên {name}",
		newFolder: "Thư mục mới",
		create: "Tạo",
		name: "Tên",
		rename: "Đổi tên",
		move: "Di chuyển",
		moveTo: "Chuyển tới",
		moveHere: "Chuyển vào đây",
		duplicate: "Nhân bản",
		delete: "Xoá",
		deleteTitle: "Xoá {name}?",
		deleteTitleMany: "Xoá {count} tệp?",
		deleteText: "Không thể hoàn tác. Trang nào đang dùng tệp này sẽ bị thiếu.",
		deleteFolderText: "Mọi thứ trong thư mục cũng bị xoá. Không thể hoàn tác.",
		hiddenFile: "Thao tác này xoá cả 1 tệp thuộc loại không hiển thị ở đây.",
		hiddenFiles: "Thao tác này xoá cả {count} tệp thuộc loại không hiển thị ở đây.",
		goOn: "Vẫn tiếp tục",
		information: "Thông tin",
		download: "Tải về",
		copyAddress: "Chép địa chỉ",
		copied: "Đã chép",
		actions: "Thao tác với {name}",
		cancel: "Huỷ",
		close: "Đóng",
		save: "Lưu",
		saveCopy: "Lưu bản sao",
		saved: "Đã lưu",
		clear: "Bỏ chọn",
		chosen: "Đã chọn {count}",
		nothingChosen: "Chưa chọn tệp nào",
		detailsHint: "Chọn một tệp để xem chi tiết",
		insert: "Chèn",
		insertMany: "Chèn {count} tệp",
		loadMore: "Xem thêm",
		loading: "Đang tải",
		retry: "Thử lại",
		empty: "Thư mục trống",
		emptyHint: "Kéo thả tệp vào đây, hoặc bấm Tải lên",
		nothingFound: "Không tìm thấy gì",
		size: "Dung lượng",
		dimensions: "Kích thước",
		date: "Ngày",
		alt: "Mô tả ảnh (alt)",
		altHint: "Ảnh này có gì?",
		caption: "Chú thích",
		editImage: "Sửa ảnh",
		cropBox: "Vùng cắt. Phím mũi tên để di chuyển, giữ Shift để đổi cỡ",
		turnLeft: "Xoay trái",
		turnRight: "Xoay phải",
		mirror: "Lật ngang",
		flip: "Lật dọc",
		shape: "Tỉ lệ",
		free: "Tự do",
		largest: "Cạnh dài nhất",
		keepSize: "Giữ nguyên cỡ",
		switchLanguage: "English",
		errors: {
			access_denied: "Bạn không có quyền làm việc này.",
			csrf: "Trang đã mở quá lâu. Hãy tải lại trang.",
			disabled: "Chức năng này đang tắt.",
			not_found: "Mục này không còn nữa.",
			conflict: "Tên này đã có.",
			refused: "Thao tác này bị từ chối.",
			too_large: "Tệp quá lớn.",
			too_large_limit: "Tệp quá lớn. Tối đa {limit}.",
			file_type: "Loại tệp này không được phép.",
			invalid_input: "Thông tin còn thiếu hoặc chưa đúng.",
			invalid_path: "Không dùng được tên này.",
			image: "Không sửa được ảnh này.",
			url_refused: "Không dùng được địa chỉ web này.",
			network: "Không kết nối được máy chủ.",
			server: "Máy chủ gặp lỗi. Xem nhật ký lỗi của máy chủ."
		}
	}
};
function s0(e) {
	return e === "en" || e === "vi";
}
function c0(e, t, n = {}) {
	return f0(o0[e][t], n);
}
function l0(e, t) {
	return f0(o0[e].errors.too_large_limit, { limit: u0(e, t) });
}
function u0(e, t) {
	let n = [
		"byte",
		"kilobyte",
		"megabyte",
		"gigabyte"
	], r = t, i = 0;
	for (; r >= 1e3 && i < n.length - 1;) r /= 1024, i++;
	return new Intl.NumberFormat(e, {
		style: "unit",
		unit: n[i],
		maximumFractionDigits: +(r < 10 && i > 1)
	}).format(r);
}
function d0(e, t) {
	return new Intl.DateTimeFormat(e === "en" ? "en-GB" : "vi-VN", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(t * 1e3);
}
function f0(e, t) {
	return e.replace(/\{(\w+)\}/g, (e, n) => String(t[n] ?? e));
}
// src/core/library.ts
var p0 = {
	newest: {
		sort: "modified",
		descending: "1"
	},
	name: { sort: "name" },
	largest: {
		sort: "size",
		descending: "1"
	}
}, m0 = class {
	api;
	types;
	settings = null;
	folder = "";
	folders = [];
	files = [];
	can = [];
	canIn = null;
	total = 0;
	page = 1;
	pages = 1;
	search = "";
	kind = "";
	sort = "newest";
	chosen = [];
	asked = "";
	loading = !1;
	failure = null;
	foldersChanged = 0;
	latest = 0;
	saving = Promise.resolve();
	constructor(e, t = []) {
		this.api = e, this.types = t;
	}
	async start(e) {
		this.loading = !0, this.failure = null;
		try {
			this.settings = await this.api.settings();
		} catch (e) {
			this.failure = e, this.loading = !1;
			return;
		}
		this.folder = e, await this.load(), this.failure !== null && e !== "" && await this.open("");
	}
	async open(e) {
		this.folder = e, this.search = "", this.chosen = [], this.folders = [], this.files = [], await this.load();
	}
	async load(e = 1) {
		let t = ++this.latest;
		this.loading = !0, this.failure = null;
		try {
			let { folder: n } = this, r = await this.api.items({
				folder: n,
				search: this.search,
				type: this.kind === "" ? this.types.join(",") : this.kind,
				page: e,
				...p0[this.sort]
			});
			if (t !== this.latest) return;
			this.can = r.can, this.canIn = n, this.folders = r.folders, this.files = e === 1 ? r.files : h0([...this.files, ...r.files]), this.total = r.total, this.page = r.page, this.pages = r.pages, this.chosen = this.chosen.map((e) => this.files.find(({ id: t }) => t === e.id) ?? e);
		} catch (e) {
			t === this.latest && (this.failure = e);
		} finally {
			t === this.latest && (this.loading = !1);
		}
	}
	may(e) {
		return this.can.includes(e);
	}
	async permissionsIn(e) {
		return e === this.canIn ? this.can : (await this.api.items({
			folder: e,
			perPage: 1
		})).can;
	}
	isEditable(e) {
		return this.settings?.editable.includes(e.mime) ?? !1;
	}
	isChosen(e) {
		return this.chosen.some(({ id: t }) => t === e.id);
	}
	choose(e) {
		this.chosen = [e];
	}
	toggle(e) {
		this.chosen = this.isChosen(e) ? this.chosen.filter(({ id: t }) => t !== e.id) : [...this.chosen, e];
	}
	chooseRange(e) {
		let t = this.chosen.at(-1), n = this.files.findIndex(({ id: e }) => e === t?.id), r = this.files.findIndex(({ id: t }) => t === e.id);
		if (n === -1) {
			this.choose(e);
			return;
		}
		let i = this.files.slice(Math.min(n, r), Math.max(n, r) + 1);
		this.chosen = h0([...this.chosen, ...i]);
	}
	clear() {
		this.chosen = [];
	}
	async createFolder(e) {
		await this.api.createFolder(this.folder, e), this.foldersChanged++, await this.load();
	}
	async renameFile(e, t, n = !1) {
		let r = await this.api.rename(e.id, t, n);
		this.files = this.files.map((t) => t.id === e.id ? r : t), this.chooseChanged(e, r), await this.load();
	}
	async renameFolder(e, t, n = !1) {
		let r = await this.api.rename(e.id, t, n);
		await this.afterLeaving([e.id], () => r.id);
	}
	async move(e, t, n = !1) {
		let { moved: r } = await this.api.move(e, t, n);
		await this.afterLeaving(e, (e) => r.find(({ from: t }) => t === e)?.to ?? e);
	}
	async delete(e, t = !1) {
		await this.api.delete(e, t), await this.afterLeaving(e);
	}
	async duplicate(e) {
		await this.api.copy([e.id], d1(e.id)), await this.load();
	}
	async saveDetails(e, t, n) {
		let r = this.saving.then(() => this.api.saveDetails(e.id, t, n));
		this.saving = r.catch(() => void 0), this.replace(await r);
	}
	async editImage(e, t, n = !1) {
		let { folder: r } = this, i = await this.api.editImage(e.id, t, n);
		await this.load(), this.folder === r && this.chooseChanged(e, i);
	}
	async show(e) {
		let { folder: t } = this;
		await this.load(), this.folder === t && (this.chosen = e);
	}
	chooseChanged(e, t) {
		this.asked === e.id && (this.asked = t.id), this.chosen.length < 2 && (this.chosen = [t]);
	}
	async afterLeaving(e, t) {
		this.chosen = this.chosen.filter(({ id: t }) => !e.some((e) => p1(t, e))), e.some((e) => !this.files.some(({ id: t }) => t === e)) && this.foldersChanged++;
		let n = e.find((e) => p1(this.folder, e));
		n === void 0 ? await this.load() : await this.open(t === void 0 ? d1(n) : t(n) + this.folder.slice(n.length));
	}
	replace(e) {
		let t = (t) => t.id === e.id ? e : t;
		this.files = this.files.map(t), this.chosen = this.chosen.map(t);
	}
};
function h0(e) {
	return [...new Map(e.map((e) => [e.id, e])).values()];
}
// src/core/uploads.ts
var g0 = class {
	api;
	onFinished;
	current = "";
	percent = 0;
	waiting = 0;
	done = 0;
	failed = [];
	queue = [];
	running = null;
	constructor(e, t) {
		this.api = e, this.onFinished = t;
	}
	get active() {
		return this.current !== "";
	}
	add(e, t) {
		return this.active || (this.done = 0, this.failed = []), this.queue.push(...t.map((t) => ({
			folder: e,
			file: t
		}))), this.waiting = this.queue.length, this.running ??= this.run().finally(() => {
			this.running = null;
		}), this.running;
	}
	fail(e, t) {
		this.failed.push({
			name: e,
			reason: t
		});
	}
	dismiss() {
		this.done = 0, this.failed = [];
	}
	async run() {
		let e = /* @__PURE__ */ new Map();
		for (let t = this.queue.shift(); t !== void 0; t = this.queue.shift()) {
			this.current = t.file.name, this.waiting = this.queue.length, this.percent = 0;
			try {
				let n = await this.api.upload(t.folder, t.file, (e) => {
					this.percent = e;
				});
				e.set(t.folder, [...e.get(t.folder) ?? [], n]), this.done++;
			} catch (e) {
				this.fail(t.file.name, e);
			}
		}
		this.current = "", e.forEach((e, t) => this.onFinished(t, e));
	}
};
function _0(e, t, n) {
	let r = e.name.slice(e.name.lastIndexOf(".") + 1).toLowerCase(), i = Object.keys(t.types).find((e) => t.types[e]?.includes(r));
	return i === void 0 || n.length > 0 && !n.includes(i) && !n.includes(e.type) ? "file_type" : e.size > t.maxBytes ? "too_large" : null;
}
// src/app/memory.ts
var ev = "blockberg-media:";
function tv(e) {
	try {
		return window.localStorage.getItem(ev + e);
	} catch {
		return null;
	}
}
function nv(e, t) {
	try {
		window.localStorage.setItem(ev + e, t);
	} catch {}
}
// src/app/context.ts
var rv = Symbol("media");
function iv() {
	let e = fs(rv);
	if (e === void 0) throw Error("This component belongs inside App.vue.");
	return e;
}
// src/app/components/ActionButton.vue?vue&type=script&setup=true&lang.ts
var av = ["href"], ov = {
	key: 1,
	type: "button"
}, 
// src/app/components/ActionButton.vue
sv = /*@__PURE__*/ sc({
	__name: "ActionButton",
	props: { action: {} },
	setup(e) {
		let { t } = iv();
		return (n, r) => e.action.href === void 0 ? (G(), K("button", ov, [Y($, { name: e.action.icon }, null, 8, ["name"]), rm(j(R(t)(e.action.text)), 1)])) : (G(), K("a", {
			key: 0,
			href: e.action.href,
			download: ""
		}, [Y($, { name: e.action.icon }, null, 8, ["name"]), rm(j(R(t)(e.action.text)), 1)], 8, av));
	}
}), 
// src/app/components/ContextMenu.vue?vue&type=script&setup=true&lang.ts
cv = ["aria-label"], 
// src/app/components/ContextMenu.vue
lv = /*@__PURE__*/ sc({
	__name: "ContextMenu",
	props: { menu: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, { library: i } = iv(), a = /* @__PURE__ */ L(), o = /* @__PURE__ */ L({
			left: "0",
			top: "0"
		}), s = 0;
		function c() {
			return [...a.value?.children ?? []];
		}
		function l() {
			n.menu.from.focus({ preventScroll: !0 }), r("close", n.menu);
		}
		function u(e) {
			let t = c(), n = t.indexOf(document.activeElement), r = t.length - 1, i = {
				ArrowDown: n === r ? 0 : n + 1,
				ArrowUp: n <= 0 ? r : n - 1,
				Home: 0,
				End: r
			}[e.key];
			if (i !== void 0) t[i]?.focus();
			else if (e.key === "Enter" || e.key === " ") t[n]?.click();
			else if (e.key === "Escape" || e.key === "Tab") l();
			else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
				let r = d(e.key);
				[...t.slice(n + 1), ...t.slice(0, n + 1)].find((e) => d(e.textContent).startsWith(r))?.focus();
			} else return;
			e.preventDefault();
		}
		function d(e) {
			return e.trim().normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replaceAll("đ", "d");
		}
		function f(e) {
			a.value?.contains(e.relatedTarget) || r("close", n.menu);
		}
		function p(e) {
			e.target !== a.value && l();
		}
		return al(() => {
			(function() {
				if (a.value === void 0) return;
				let { offsetWidth: e, offsetHeight: t } = a.value, r = (e, t, n) => `${Math.max(8, Math.min(e + t > n - 8 ? e - t : e, n - t - 8))}px`;
				o.value = {
					left: r(n.menu.x, e, window.innerWidth),
					top: r(n.menu.y, t, window.innerHeight)
				};
			})(), n.menu.marked?.classList.add("has-menu"), (n.menu.byKey ? c()[0] : a.value)?.focus({ preventScroll: !0 }), s = requestAnimationFrame(() => window.addEventListener("scroll", p, !0)), window.addEventListener("resize", l);
		}), cl(() => {
			n.menu.marked?.classList.remove("has-menu"), cancelAnimationFrame(s), window.removeEventListener("scroll", p, !0), window.removeEventListener("resize", l);
		}), hs(() => [
			i.folder,
			i.foldersChanged,
			...i.can,
			...i.folders.map(({ id: e }) => e),
			...i.files.map(({ id: e }) => e),
			"",
			...i.chosen.map(({ id: e }) => e)
		].join("\n"), l), (t, n) => (G(), K("div", {
			ref_key: "list",
			ref: a,
			class: "menu is-floating",
			role: "menu",
			tabindex: "-1",
			"aria-label": e.menu.label,
			style: le(o.value),
			onKeydown: u,
			onFocusout: f,
			onContextmenu: n[1] ||= r1(() => {}, ["prevent", "stop"])
		}, [(G(!0), K(W, null, V(e.menu.actions, (e) => (G(), q(sv, {
			key: e.text,
			action: e,
			role: "menuitem",
			tabindex: "-1",
			onClick: (t) => function(e) {
				l(), e.run?.();
			}(e),
			onPointermove: n[0] ||= (e) => e.currentTarget.focus({ preventScroll: !0 })
		}, null, 8, ["action", "onClick"]))), 128))], 44, cv));
	}
}), 
// src/app/components/FilePreview.vue?vue&type=script&setup=true&lang.ts
uv = { class: "preview" }, dv = ["src"], fv = { class: "preview-type" }, 
// src/app/components/FilePreview.vue
pv = /*@__PURE__*/ sc({
	__name: "FilePreview",
	props: {
		file: {},
		size: {}
	},
	setup(e) {
		let t = e, { library: n } = iv(), r = /* @__PURE__ */ L(!1), i = Q(() => t.file.type === "image" ? n.isEditable(t.file) ? n.api.thumbnail(t.file, t.size) : t.file.url : null), a = Q(() => t.file.name.slice(t.file.name.lastIndexOf(".") + 1).toUpperCase());
		return hs(i, () => r.value = !1), (t, n) => (G(), K("span", uv, [i.value !== null && !r.value ? (G(), K("img", {
			key: i.value,
			src: i.value,
			alt: "",
			loading: "lazy",
			decoding: "async",
			onError: n[0] ||= (e) => r.value = !0
		}, null, 40, dv)) : (G(), K(W, { key: 1 }, [Y($, { name: e.file.type }, null, 8, ["name"]), J("span", fv, j(a.value), 1)], 64))]));
	}
}), 
// src/app/components/DetailsPanel.vue?vue&type=script&setup=true&lang.ts
mv = ["aria-label"], hv = { class: "details-head" }, gv = ["title"], _v = ["aria-label"], ey = ["src"], ty = ["src"], ny = {
	key: 3,
	class: "field"
}, ry = ["placeholder", "readonly"], iy = { class: "field" }, ay = ["readonly"], oy = { class: "details-actions" }, 
// src/app/components/DetailsPanel.vue
sy = /*@__PURE__*/ sc({
	__name: "DetailsPanel",
	props: {
		file: {},
		actions: {}
	},
	emits: ["close"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { library: a, locale: o, t: s, tell: c, attempt: l } = iv(), u = /* @__PURE__ */ L(""), d = /* @__PURE__ */ L(""), f = /* @__PURE__ */ L();
		t({ focus: () => f.value?.focus() });
		let p = null;
		hs(() => r.file, (e, t) => {
			e.id !== t?.id && (u.value = e.alt, d.value = e.caption, p = {
				alt: e.alt,
				caption: e.caption
			});
		}, { immediate: !0 });
		async function m() {
			let { file: e } = r, t = {
				alt: u.value,
				caption: d.value
			};
			if (t.alt === p?.alt && t.caption === p.caption) return;
			p = t;
			let n = await l(() => a.saveDetails(e, t.alt, t.caption));
			p === t && (n ? c(s("saved")) : p = null);
		}
		return (t, n) => (G(), K("aside", {
			ref_key: "panel",
			ref: f,
			class: "details",
			tabindex: "-1",
			"aria-label": e.file.name
		}, [
			J("div", hv, [J("h2", { title: e.file.name }, j(e.file.name), 9, gv), J("button", {
				type: "button",
				class: "button is-quiet is-square",
				"aria-label": R(s)("close"),
				onClick: n[0] ||= (e) => i("close")
			}, [Y($, { name: "close" })], 8, _v)]),
			e.file.type === "video" ? (G(), K("video", {
				key: e.file.url,
				src: e.file.url,
				controls: "",
				preload: "metadata"
			}, null, 8, ey)) : e.file.type === "audio" ? (G(), K("audio", {
				key: e.file.url,
				src: e.file.url,
				controls: "",
				preload: "metadata"
			}, null, 8, ty)) : (G(), q(pv, {
				key: 2,
				file: e.file,
				size: 640
			}, null, 8, ["file"])),
			(G(!0), K(W, null, V(e.actions, (e) => (G(), K(W, { key: e.text }, [e.text === "editImage" ? (G(), q(sv, {
				key: 0,
				class: "button is-main",
				action: e,
				onClick: (t) => e.run?.()
			}, null, 8, ["action", "onClick"])) : X("", !0)], 64))), 128)),
			J("dl", null, [
				J("dt", null, j(R(s)("size")), 1),
				J("dd", null, j(R(u0)(R(o), e.file.size)), 1),
				e.file.width && e.file.height ? (G(), K(W, { key: 0 }, [J("dt", null, j(R(s)("dimensions")), 1), J("dd", null, j(e.file.width) + " × " + j(e.file.height), 1)], 64)) : X("", !0),
				J("dt", null, j(R(s)("date")), 1),
				J("dd", null, j(R(d0)(R(o), e.file.modified)), 1)
			]),
			e.file.type === "image" ? (G(), K("label", ny, [rm(j(R(s)("alt")) + " ", 1), ls(J("textarea", {
				"onUpdate:modelValue": n[1] ||= (e) => u.value = e,
				class: "input",
				rows: "2",
				placeholder: R(s)("altHint"),
				readonly: !R(a).may("EditDetails"),
				onChange: m
			}, null, 40, ry), [[l_, u.value]])])) : X("", !0),
			J("label", iy, [rm(j(R(s)("caption")) + " ", 1), ls(J("input", {
				"onUpdate:modelValue": n[2] ||= (e) => d.value = e,
				class: "input",
				readonly: !R(a).may("EditDetails"),
				onChange: m
			}, null, 40, ay), [[l_, d.value]])]),
			J("div", oy, [(G(!0), K(W, null, V(e.actions, (e) => (G(), K(W, { key: e.text }, [e.text === "editImage" ? X("", !0) : (G(), q(sv, {
				key: 0,
				class: "button",
				action: e,
				onClick: (t) => e.run?.()
			}, null, 8, ["action", "onClick"]))], 64))), 128))])
		], 8, mv));
	}
}), 
// src/app/components/FileGrid.vue?vue&type=script&setup=true&lang.ts
cy = ["aria-label"], ly = [
	"aria-selected",
	"aria-label",
	"tabindex",
	"onClick",
	"onDblclick",
	"onContextmenu",
	"onFocus",
	"onKeydown"
], uy = { class: "tile-box" }, dy = ["title"], fy = { class: "tile-facts" }, 
// src/app/components/FileGrid.vue
py = /*@__PURE__*/ sc({
	__name: "FileGrid",
	emits: [
		"use",
		"delete",
		"menu"
	],
	setup(e, { expose: t, emit: n }) {
		let r = n, { library: i, locale: a, t: o } = iv();
		t({ focusFile: (e) => f(i.files.findIndex(({ id: t }) => t === e.id))?.focus({ preventScroll: !0 }) });
		let s = /* @__PURE__ */ L(), c = /* @__PURE__ */ L(""), l = Q(() => i.files.some(({ id: e }) => e === c.value) ? c.value : i.files[0]?.id);
		function u() {
			let e = [...s.value?.children ?? []];
			return Math.max(1, e.filter((t) => t.offsetTop === e[0]?.offsetTop).length);
		}
		async function d(e) {
			c.value = i.files[e]?.id ?? "", await go(), f(e)?.focus();
		}
		function f(e) {
			return s.value?.children[e];
		}
		return (e, t) => (G(), K("div", {
			ref_key: "list",
			ref: s,
			class: "tiles",
			role: "listbox",
			"aria-multiselectable": "true",
			"aria-label": R(o)("files")
		}, [(G(!0), K(W, null, V(R(i).files, (e, t) => (G(), K("div", {
			key: e.id,
			class: "tile",
			role: "option",
			"aria-selected": R(i).isChosen(e),
			"aria-label": e.name,
			tabindex: e.id === l.value ? 0 : -1,
			onClick: (t) => function(e, t) {
				let n = e.target instanceof Element && e.target.closest(".tile-box") !== null;
				e.shiftKey ? i.chooseRange(t) : n || e.ctrlKey || e.metaKey ? i.toggle(t) : i.choose(t);
			}(t, e),
			onDblclick: (t) => r("use", e),
			onContextmenu: (t) => r("menu", t, e),
			onFocus: (t) => c.value = e.id,
			onKeydown: (e) => function(e, t) {
				let n = i.files[t];
				if (n !== void 0) {
					if (e.key === " ") i.toggle(n);
					else if (e.key === "Enter") i.choose(n), r("use", n);
					else if (e.key === "Delete" && i.chosen.length > 0) r("delete");
					else {
						let n = function(e, t) {
							let n = i.files.length - 1, r = {
								ArrowLeft: t - 1,
								ArrowRight: t + 1,
								ArrowUp: t - u(),
								ArrowDown: t + u(),
								Home: 0,
								End: n
							}[e];
							return r === void 0 ? null : r < 0 || r > n ? t : r;
						}(e.key, t);
						if (n === null) return;
						d(n);
					}
					e.preventDefault();
				}
			}(e, t)
		}, [
			J("span", uy, [Y($, { name: "check" })]),
			Y(pv, {
				file: e,
				size: 320
			}, null, 8, ["file"]),
			J("span", {
				class: "tile-name",
				title: e.name
			}, j(e.name), 9, dy),
			J("span", fy, [e.width && e.height ? (G(), K(W, { key: 0 }, [rm(j(e.width) + " × " + j(e.height) + " · ", 1)], 64)) : X("", !0), rm(j(R(u0)(R(a), e.size)), 1)])
		], 40, ly))), 128))], 8, cy));
	}
}), 
// src/app/components/FolderCard.vue?vue&type=script&setup=true&lang.ts
my = [
	"aria-label",
	"aria-expanded",
	"aria-controls"
], hy = ["id"], 
// src/app/components/FolderCard.vue
gy = /*@__PURE__*/ sc({
	__name: "FolderCard",
	props: /*@__PURE__*/ ou({
		folder: {},
		actions: {}
	}, {
		expanded: {
			type: Boolean,
			required: !0
		},
		expandedModifiers: {}
	}),
	emits: /*@__PURE__*/ ou(["open", "menu"], ["update:expanded"]),
	setup(e, { emit: t }) {
		let n = t, r = id(e, "expanded"), { t: i } = iv(), a = /* @__PURE__ */ L(), o = cc();
		function s(e) {
			r.value && !a.value?.contains(e.relatedTarget) && (r.value = !1);
		}
		return (t, c) => (G(), K("div", {
			ref_key: "card",
			ref: a,
			class: "folder",
			onFocusout: s,
			onKeydown: c[2] ||= a1(r1((e) => r.value = !1, ["stop"]), ["esc"]),
			onContextmenu: c[3] ||= (e) => n("menu", e)
		}, [
			J("button", {
				type: "button",
				class: "folder-open",
				onClick: c[0] ||= (e) => n("open")
			}, [Y($, { name: "folder" }), J("span", null, j(e.folder.name), 1)]),
			e.actions.length > 0 ? (G(), K("button", {
				key: 0,
				type: "button",
				class: "folder-more",
				"aria-label": R(i)("actions", { name: e.folder.name }),
				"aria-expanded": r.value,
				"aria-controls": R(o),
				onClick: c[1] ||= (e) => r.value = !r.value
			}, [Y($, { name: "more" })], 8, my)) : X("", !0),
			r.value ? (G(), K("div", {
				key: 1,
				id: R(o),
				class: "menu"
			}, [(G(!0), K(W, null, V(e.actions, (e) => (G(), q(sv, {
				key: e.text,
				action: e,
				onClick: (t) => function(e) {
					r.value = !1, e.run?.();
				}(e)
			}, null, 8, ["action", "onClick"]))), 128))], 8, hy)) : X("", !0)
		], 544));
	}
}), 
// src/app/components/FolderNode.vue?vue&type=script&setup=true&lang.ts
_y = ["aria-expanded", "aria-label"], e2 = ["aria-current"], t2 = { key: 0 }, 
// src/app/components/FolderNode.vue
n2 = /*@__PURE__*/ sc({
	__name: "FolderNode",
	props: {
		path: {},
		name: {},
		selected: {},
		without: {},
		turn: {}
	},
	emits: ["select", "menu"],
	setup(e, { emit: t }) {
		let n = e, r = t, { library: i, t: a, attempt: o } = iv(), s = Q(() => n.path === ""), c = /* @__PURE__ */ L(s.value), l = /* @__PURE__ */ L(null), u = /* @__PURE__ */ L(0), d = Q(() => (l.value ?? []).filter(({ id: e }) => !n.without?.includes(e)));
		async function f() {
			await o(async () => {
				l.value = await i.api.folders(n.path), u.value++;
			});
		}
		return hs(c, (e) => e && l.value === null && f(), { immediate: !0 }), hs(() => n.turn ?? i.foldersChanged, () => l.value !== null && f()), hs(() => n.selected, (e) => {
			e !== n.path && p1(e, n.path) && (c.value = !0);
		}, { immediate: !0 }), (t, n) => {
			let i = function(e, t) {
				return gl(ml, e, !0, t) || e;
			}("FolderNode", !0);
			return G(), K("li", null, [J("div", {
				class: me(["node", { "is-current": e.selected === e.path }]),
				onContextmenu: n[2] ||= (t) => r("menu", t, {
					id: e.path,
					name: e.name
				})
			}, [!s.value && (l.value === null || d.value.length > 0) ? (G(), K("button", {
				key: 0,
				type: "button",
				class: me(["node-toggle", { "is-open": c.value }]),
				"aria-expanded": c.value,
				"aria-label": R(a)("openFolder", { name: e.name }),
				onClick: n[0] ||= (e) => c.value = !c.value
			}, [Y($, { name: "arrow" })], 10, _y)) : X("", !0), J("button", {
				type: "button",
				class: "node-name",
				"aria-current": e.selected === e.path ? "true" : void 0,
				onClick: n[1] ||= (t) => r("select", e.path)
			}, [Y($, { name: s.value ? "image" : "folder" }, null, 8, ["name"]), J("span", null, j(e.name), 1)], 8, e2)], 34), c.value && d.value.length > 0 ? (G(), K("ul", t2, [(G(!0), K(W, null, V(d.value, (t) => (G(), q(i, {
				key: t.id,
				path: t.id,
				name: t.name,
				selected: e.selected,
				without: e.without,
				turn: u.value,
				onSelect: n[3] ||= (e) => r("select", e),
				onMenu: (e, t) => r("menu", e, t)
			}, null, 8, [
				"path",
				"name",
				"selected",
				"without",
				"turn",
				"onMenu"
			]))), 128))])) : X("", !0)]);
		};
	}
}), 
// src/core/crop.ts
r2 = 16;
function i2(e, t) {
	if (t === 0) return {
		x: 0,
		y: 0,
		...e
	};
	let n = Math.min(e.width, e.height * t), r = n / t;
	return {
		x: (e.width - n) / 2,
		y: (e.height - r) / 2,
		width: n,
		height: r
	};
}
function a2(e, t, n, r) {
	return {
		...e,
		x: s2(e.x + t, 0, r.width - e.width),
		y: s2(e.y + n, 0, r.height - e.height)
	};
}
function o2(e, t, n, r, i, a) {
	let o = t.endsWith("w"), s = t.startsWith("n"), c = e.x + e.width, l = e.y + e.height, u = o ? c : i.width - e.x, d = s ? l : i.height - e.y, f = s2(e.width + (o ? -n : n), Math.min(r2, u), u), p = s2(e.height + (s ? -r : r), Math.min(r2, d), d);
	if (a !== 0) {
		let e = Math.abs(r) * a > Math.abs(n) ? p * a : f;
		f = Math.min(e, u, d * a), p = f / a;
	}
	return {
		x: o ? c - f : e.x,
		y: s ? l - p : e.y,
		width: f,
		height: p
	};
}
function s2(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
// src/app/questions.ts
var c2 = 500;
function l2() {
	let e = /* @__PURE__ */ L([]), t = /* @__PURE__ */ L(!1), n = 0;
	return {
		questions: e,
		isHeld: t,
		ask: (r) => (e.value = r instanceof n0 ? r.questions : [], e.value.length !== 0 && (window.clearTimeout(n), t.value = !0, n = window.setTimeout(() => t.value = !1, c2), !0))
	};
}
function u2(e, t) {
	return (e.length === 1 ? e[0]?.button : null) ?? t("goOn");
}
// src/app/components/QuestionList.vue?vue&type=script&setup=true&lang.ts
var d2 = {
	role: "alert",
	class: "questions"
}, f2 = { key: 0 }, p2 = ["href"], 
// src/app/components/QuestionList.vue
m2 = /*@__PURE__*/ sc({
	__name: "QuestionList",
	props: { questions: {} },
	setup(e) {
		let { t } = iv();
		function n({ text: e, code: n, count: r = 0 }) {
			return n === "hidden_files" ? t(r === 1 ? "hiddenFile" : "hiddenFiles", { count: r }) : e;
		}
		return (t, r) => (G(), K("div", d2, [(G(!0), K(W, null, V(e.questions, (e, t) => (G(), K(W, { key: t }, [J("p", null, j(n(e)), 1), e.lines.length > 0 ? (G(), K("ul", f2, [(G(!0), K(W, null, V(e.lines, (e, t) => (G(), K("li", { key: t }, [e.url === null ? (G(), K(W, { key: 1 }, [rm(j(e.text), 1)], 64)) : (G(), K("a", {
			key: 0,
			href: e.url,
			target: "_blank",
			rel: "noopener"
		}, j(e.text), 9, p2))]))), 128))])) : X("", !0)], 64))), 128))]));
	}
}), 
// src/app/components/ImageEditor.vue?vue&type=script&setup=true&lang.ts
h2 = ["aria-label"], g2 = { class: "editor-bar is-top" }, _2 = ["disabled"], e4 = ["disabled"], t4 = ["disabled"], n4 = {
	key: 2,
	role: "alert",
	class: "problem"
}, r4 = { class: "editor-stage" }, i4 = ["aria-label"], a4 = ["data-corner"], o4 = { class: "editor-bar" }, s4 = ["aria-label", "title"], c4 = ["aria-label", "title"], l4 = [
	"aria-label",
	"title",
	"aria-pressed"
], u4 = [
	"aria-label",
	"title",
	"aria-pressed"
], d4 = ["aria-label"], f4 = ["aria-pressed", "onClick"], p4 = { class: "select" }, m4 = ["aria-label"], h4 = { value: 0 }, g4 = ["value"], 
// src/app/components/ImageEditor.vue
_4 = /*@__PURE__*/ sc({
	__name: "ImageEditor",
	props: { file: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = e, r = t, i = [
			"nw",
			"ne",
			"sw",
			"se"
		], a = [
			{
				value: 0,
				name: ""
			},
			{
				value: 1,
				name: "1:1"
			},
			{
				value: 4 / 3,
				name: "4:3"
			},
			{
				value: 16 / 9,
				name: "16:9"
			}
		], o = [
			1920,
			1280,
			800
		], { library: s, t: c, explain: l } = iv(), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L({
			width: 1,
			height: 1
		}), p = /* @__PURE__ */ L(0), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(0), _ = /* @__PURE__ */ L(0), v = /* @__PURE__ */ L(!1), y = /* @__PURE__ */ L(), { questions: b, isHeld: x, ask: S } = l2(), C = Q(() => v.value && b.value.length > 0), w = /* @__PURE__ */ L(""), ee = `${n.file.url}${n.file.url.includes("?") ? "&" : "?"}v=${n.file.modified}-${n.file.size}`, te = {
			width: n.file.width ?? 1,
			height: n.file.height ?? 1
		}, T = Q(() => p.value % 180 != 0), E = Q(() => T.value ? {
			width: te.height,
			height: te.width
		} : te), D = /* @__PURE__ */ L(i2(te, 0)), ne = Q(() => Math.min(f.value.width / E.value.width, f.value.height / E.value.height)), O = Q(() => function(e, t) {
			let n = s2(Math.round(e.x), 0, t.width - 1), r = s2(Math.round(e.y), 0, t.height - 1), i = s2(Math.round(e.width), 1, t.width - n), a = s2(Math.round(e.height), 1, t.height - r);
			return i === t.width && a === t.height ? null : {
				x: n,
				y: r,
				width: i,
				height: a
			};
		}(D.value, E.value)), k = Q(() => {
			let { width: e, height: t } = O.value ?? E.value;
			return _.value > 0 && _.value < Math.max(e, t) ? _.value : null;
		}), re = Q(() => {
			let { width: e, height: t } = O.value ?? E.value, n = k.value === null ? 1 : k.value / Math.max(e, t);
			return `${Math.max(1, Math.round(e * n))} × ${Math.max(1, Math.round(t * n))}`;
		}), A = Q(() => p.value !== 0 || m.value || h.value || O.value !== null || k.value !== null), ie = (e) => `${e * ne.value}px`, ae = Q(() => ({
			width: ie(E.value.width),
			height: ie(E.value.height)
		})), oe = Q(() => ({
			left: ie(D.value.x),
			top: ie(D.value.y),
			width: ie(D.value.width),
			height: ie(D.value.height)
		})), se = Q(() => ({
			width: ie(te.width),
			height: ie(te.height),
			transform: `translate(-50%, -50%) scale(${m.value ? -1 : 1}, ${h.value ? -1 : 1}) rotate(${p.value}deg)`
		})), ce = new ResizeObserver(([e]) => {
			e && (f.value = {
				width: Math.max(1, e.contentRect.width),
				height: Math.max(1, e.contentRect.height)
			});
		});
		al(() => {
			u.value?.showModal(), window.addEventListener("keydown", ge), d.value && ce.observe(d.value);
		}), cl(() => {
			ce.disconnect(), window.removeEventListener("keydown", ge);
		});
		function ue(e) {
			p.value = (p.value + e + 360) % 360, de(g.value);
		}
		function de(e) {
			g.value = e, D.value = i2(E.value, e);
		}
		function fe(e) {
			let t = e.currentTarget, n = e.target.dataset.corner, r = D.value, i = {
				x: e.clientX,
				y: e.clientY
			}, a = (e) => {
				let t = (e.clientX - i.x) / ne.value, a = (e.clientY - i.y) / ne.value;
				D.value = n ? o2(r, n, t, a, E.value, g.value) : a2(r, t, a, E.value);
			}, o = () => {
				t.removeEventListener("pointermove", a), t.removeEventListener("pointerup", o), t.removeEventListener("pointercancel", o);
			};
			t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", a), t.addEventListener("pointerup", o), t.addEventListener("pointercancel", o);
		}
		function pe(e) {
			let t = {
				ArrowLeft: [-1, 0],
				ArrowRight: [1, 0],
				ArrowUp: [0, -1],
				ArrowDown: [0, 1]
			}[e.key];
			if (t === void 0) return;
			e.preventDefault();
			let n = Math.max(1, Math.round(Math.max(E.value.width, E.value.height) / 100)), [r = 0, i = 0] = t.map((e) => e * n);
			D.value = e.shiftKey ? o2(D.value, "se", r, i, E.value, g.value) : a2(D.value, r, i, E.value);
		}
		async function me(e) {
			v.value = !0, w.value = "";
			let t = {
				rotate: p.value,
				flipHorizontal: m.value,
				flipVertical: h.value,
				crop: O.value,
				maxWidth: k.value,
				maxHeight: k.value,
				asCopy: e
			};
			try {
				await s.editImage(n.file, t, !e && b.value.length > 0), u.value?.close();
			} catch (e) {
				S(e) || (w.value = l(e));
			} finally {
				v.value = !1;
			}
			b.value.length > 0 && (await go(), y.value?.focus());
		}
		function he(e) {
			b.value.length > 0 ? (e.preventDefault(), C.value || (b.value = [])) : e.type === "click" && u.value?.close();
		}
		function ge(e) {
			e.key === "Escape" && he(e);
		}
		return (t, n) => (G(), K("dialog", {
			ref_key: "dialog",
			ref: u,
			class: "editor",
			"aria-label": R(c)("editImage"),
			onCancel: he,
			onClose: n[7] ||= (e) => r("close")
		}, [
			J("div", g2, [
				J("strong", null, j(e.file.name), 1),
				J("button", {
					ref_key: "cancelButton",
					ref: y,
					type: "button",
					class: "button",
					disabled: C.value,
					onClick: he
				}, j(R(c)("cancel")), 9, _2),
				R(s).may("Copy") ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button",
					disabled: !A.value || v.value || R(x),
					onClick: n[0] ||= (e) => me(!0)
				}, j(R(c)("saveCopy")), 9, e4)) : X("", !0),
				J("button", {
					type: "button",
					class: "button is-main",
					disabled: !A.value || v.value || R(x),
					onClick: n[1] ||= (e) => me(!1)
				}, j(R(b).length > 0 ? R(u2)(R(b), R(c)) : R(c)("save")), 9, t4),
				R(b).length > 0 ? (G(), q(m2, {
					key: 1,
					questions: R(b)
				}, null, 8, ["questions"])) : X("", !0),
				w.value ? (G(), K("p", n4, j(w.value), 1)) : X("", !0)
			]),
			J("div", r4, [J("div", {
				ref_key: "stage",
				ref: d,
				class: "editor-room"
			}, [J("div", {
				class: "editor-frame",
				style: le(ae.value)
			}, [J("img", {
				src: ee,
				alt: "",
				style: le(se.value),
				draggable: "false"
			}, null, 4), J("div", {
				class: "crop",
				style: le(oe.value),
				tabindex: "0",
				role: "group",
				"aria-label": R(c)("cropBox"),
				onPointerdown: r1(fe, ["prevent"]),
				onKeydown: pe
			}, [(G(), K(W, null, V(i, (e) => J("i", {
				key: e,
				"data-corner": e
			}, null, 8, a4)), 64))], 44, i4)], 4)], 512)]),
			J("div", o4, [
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("turnLeft"),
					title: R(c)("turnLeft"),
					onClick: n[2] ||= (e) => ue(-90)
				}, [Y($, { name: "turnLeft" })], 8, s4),
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("turnRight"),
					title: R(c)("turnRight"),
					onClick: n[3] ||= (e) => ue(90)
				}, [Y($, { name: "turnRight" })], 8, c4),
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("mirror"),
					title: R(c)("mirror"),
					"aria-pressed": m.value,
					onClick: n[4] ||= (e) => m.value = !m.value
				}, [Y($, { name: "mirror" })], 8, l4),
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("flip"),
					title: R(c)("flip"),
					"aria-pressed": h.value,
					onClick: n[5] ||= (e) => h.value = !h.value
				}, [Y($, { name: "flip" })], 8, u4),
				J("span", {
					class: "editor-shapes",
					role: "group",
					"aria-label": R(c)("shape")
				}, [(G(), K(W, null, V(a, ({ value: e, name: t }) => J("button", {
					key: e,
					type: "button",
					class: "button",
					"aria-pressed": g.value === e,
					onClick: (t) => de(e)
				}, j(t || R(c)("free")), 9, f4)), 64))], 8, d4),
				J("span", p4, [ls(J("select", {
					"onUpdate:modelValue": n[6] ||= (e) => _.value = e,
					class: "input",
					"aria-label": R(c)("largest")
				}, [J("option", h4, j(R(c)("keepSize")), 1), (G(), K(W, null, V(o, (e) => J("option", {
					key: e,
					value: e
				}, j(e) + " px", 9, g4)), 64))], 8, m4), [[
					p_,
					_.value,
					void 0,
					{ number: !0 }
				]]), Y($, { name: "down" })]),
				J("output", null, j(re.value), 1)
			])
		], 40, h2));
	}
}), 
// src/app/components/AppDialog.vue?vue&type=script&setup=true&lang.ts
e3 = ["aria-labelledby"], t3 = ["id"], n3 = { class: "dialog-buttons" }, r3 = ["disabled"], i3 = ["disabled"], 
// src/app/components/AppDialog.vue
a3 = /*@__PURE__*/ sc({
	__name: "AppDialog",
	props: {
		title: {},
		action: {},
		busy: { type: Boolean },
		disabled: { type: Boolean },
		locked: { type: Boolean }
	},
	emits: ["confirm", "close"],
	setup(e, { expose: t, emit: n }) {
		let r = e, i = n, { t: a } = iv(), o = /* @__PURE__ */ L(), s = /* @__PURE__ */ L(), c = cc();
		t({
			close: () => o.value?.close(),
			focusCancel: () => s.value?.focus()
		}), al(() => {
			o.value?.showModal(), window.addEventListener("keydown", u);
			let e = o.value?.querySelector("input");
			if (e) {
				let t = e.value.lastIndexOf(".");
				e.focus(), e.setSelectionRange(0, t > 0 ? t : e.value.length);
			}
		}), cl(() => window.removeEventListener("keydown", u));
		function l(e) {
			r.locked && e.preventDefault();
		}
		function u(e) {
			e.key === "Escape" && l(e);
		}
		return (t, n) => (G(), K("dialog", {
			ref_key: "dialog",
			ref: o,
			class: "dialog",
			"aria-labelledby": R(c),
			onCancel: l,
			onClose: n[2] ||= (e) => i("close")
		}, [J("form", { onSubmit: n[1] ||= r1((e) => i("confirm"), ["prevent"]) }, [
			J("h2", { id: R(c) }, j(e.title), 9, t3),
			function(e, t, n, r, i, a) {
				if (n ??= {}, B.ce || B.parent && mc(B.parent) && B.parent.ce) {
					let e = n, t = Object.keys(e).length > 0;
					return G(), q(W, null, [Y("slot", e, r)], t ? -2 : 64);
				}
				let o = e[t];
				o && o._c && (o._d = !1);
				let s = up.length, c;
				G();
				try {
					let r = o && eu(o(n)), i = n.key || r && r.key;
					c = q(W, { key: (i && !_(i) ? i : `_${t}`) + "" }, r || [], r && e._ === 1 ? 64 : -2);
				} catch (e) {
					for (let e = up.length; e > s; e--) fp();
					throw e;
				} finally {
					o && o._c && (o._d = !0);
				}
				return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
			}(t.$slots, "default"),
			J("div", n3, [J("button", {
				ref_key: "cancel",
				ref: s,
				type: "button",
				class: "button",
				disabled: e.locked,
				onClick: n[0] ||= (e) => o.value?.close()
			}, j(R(a)("cancel")), 9, r3), J("button", {
				type: "submit",
				class: "button is-main",
				disabled: e.busy || e.disabled
			}, j(e.action), 9, i3)])
		], 32)], 40, e3));
	}
}), 
// src/app/components/ItemDialogs.vue?vue&type=script&setup=true&lang.ts
o3 = {
	key: 0,
	class: "tree dialog-tree"
}, s3 = { key: 1 }, c3 = {
	key: 2,
	class: "field"
}, l3 = ["type"], u3 = {
	key: 4,
	role: "alert",
	class: "problem"
}, 
// src/app/components/ItemDialogs.vue
d3 = /*@__PURE__*/ sc({
	__name: "ItemDialogs",
	props: { task: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, { library: r, t: i, explain: a } = iv(), o = e.task, s = /* @__PURE__ */ L(o.type === "rename" ? o.file.name : o.type === "renameFolder" ? o.folder.name : ""), c = o.type === "move" ? d1(o.paths[0] ?? "") : "", l = /* @__PURE__ */ L(c), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(!1), p = /* @__PURE__ */ L(""), { questions: m, isHeld: h, ask: g } = l2(), _ = 0;
		hs([s, l], () => {
			_++, m.value = [];
		}, { flush: "sync" });
		let v = Q(() => {
			switch (o.type) {
				case "create": return {
					title: i("newFolder"),
					action: i("create")
				};
				case "address": return {
					title: i("uploadUrl"),
					action: i("upload")
				};
				case "move": return {
					title: i("moveTo"),
					action: i("moveHere")
				};
				case "delete": return {
					title: o.paths.length > 1 ? i("deleteTitleMany", { count: o.paths.length }) : i("deleteTitle", { name: o.name }),
					action: i("delete")
				};
				default: return {
					title: i("rename"),
					action: i("save")
				};
			}
		});
		function y(e) {
			let t = s.value.trim();
			switch (o.type) {
				case "create": return r.createFolder(t);
				case "address": return r.api.uploadUrl(r.folder, t).then((e) => r.show([e]));
				case "rename": return r.renameFile(o.file, t, e);
				case "renameFolder": return r.renameFolder(o.folder, t, e);
				case "move": return r.move(o.paths, l.value, e);
				case "delete": return r.delete(o.paths, e);
			}
		}
		async function b() {
			d.value = !0, p.value = "";
			let e = _;
			f.value = m.value.length > 0;
			try {
				await y(f.value), u.value?.close();
			} catch (t) {
				g(t) ? e !== _ && (m.value = []) : p.value = a(t);
			} finally {
				d.value = !1, f.value = !1;
			}
			m.value.length > 0 && (await go(), u.value?.focusCancel());
		}
		return (e, t) => (G(), q(a3, {
			ref_key: "dialog",
			ref: u,
			title: v.value.title,
			action: R(m).length > 0 ? R(u2)(R(m), R(i)) : v.value.action,
			busy: d.value,
			locked: f.value,
			disabled: R(h) || R(o).type === "move" && l.value === R(c),
			onConfirm: b,
			onClose: t[2] ||= (e) => n("close")
		}, {
			default: cs(() => [
				R(o).type === "move" ? (G(), K("ul", o3, [Y(n2, {
					path: "",
					name: R(i)("library"),
					selected: l.value,
					without: R(o).paths,
					onSelect: t[0] ||= (e) => l.value = e
				}, null, 8, [
					"name",
					"selected",
					"without"
				])])) : R(o).type === "delete" ? (G(), K("p", s3, j(R(o).isFolder ? R(i)("deleteFolderText") : R(i)("deleteText")), 1)) : (G(), K("label", c3, [rm(j(R(o).type === "address" ? R(i)("address") : R(i)("name")) + " ", 1), ls(J("input", {
					"onUpdate:modelValue": t[1] ||= (e) => s.value = e,
					class: "input",
					type: R(o).type === "address" ? "url" : "text",
					required: "",
					autocomplete: "off"
				}, null, 8, l3), [[__, s.value]])])),
				R(m).length > 0 ? (G(), q(m2, {
					key: 3,
					questions: R(m)
				}, null, 8, ["questions"])) : X("", !0),
				p.value ? (G(), K("p", u3, j(p.value), 1)) : X("", !0)
			]),
			_: 1
		}, 8, [
			"title",
			"action",
			"busy",
			"locked",
			"disabled"
		]));
	}
}), 
// src/app/components/UploadStatus.vue?vue&type=script&setup=true&lang.ts
f3 = {
	key: 0,
	class: "uploads"
}, p3 = {
	key: 0,
	role: "status"
}, m3 = ["value"], h3 = {
	key: 1,
	role: "alert",
	class: "uploads-failed"
}, g3 = ["aria-label"], 
// src/app/components/UploadStatus.vue
_3 = /*@__PURE__*/ sc({
	__name: "UploadStatus",
	setup(e) {
		let { uploads: t, t: n, explain: r, tell: i } = iv();
		hs(() => t.active, (e) => {
			!e && t.done > 0 && i(n("uploaded", { count: t.done }));
		});
		let a = (e) => {
			t.active && e.preventDefault();
		};
		return window.addEventListener("beforeunload", a), cl(() => window.removeEventListener("beforeunload", a)), (e, i) => R(t).active || R(t).failed.length > 0 ? (G(), K("div", f3, [R(t).active ? (G(), K("div", p3, [rm(j(R(t).waiting > 0 ? R(n)("uploadingMany", {
			name: R(t).current,
			left: R(t).waiting
		}) : R(n)("uploading", { name: R(t).current })) + " ", 1), J("progress", {
			value: R(t).percent,
			max: "100"
		}, null, 8, m3)])) : X("", !0), R(t).failed.length > 0 ? (G(), K("div", h3, [J("ul", null, [(G(!0), K(W, null, V(R(t).failed, (e, t) => (G(), K("li", { key: t }, [J("strong", null, j(R(n)("uploadFailed", { name: e.name })), 1), rm(" " + j(typeof e.reason == "string" ? e.reason : R(r)(e.reason)), 1)]))), 128))]), R(t).active ? X("", !0) : (G(), K("button", {
			key: 0,
			type: "button",
			class: "button is-square",
			"aria-label": R(n)("close"),
			onClick: i[0] ||= (e) => R(t).dismiss()
		}, [Y($, { name: "close" })], 8, g3))])) : X("", !0)])) : X("", !0);
	}
}), 
// src/app/App.vue?vue&type=script&setup=true&lang.ts
e6 = { class: "head" }, t6 = ["aria-label", "aria-expanded"], n6 = { key: 0 }, r6 = ["src"], i6 = { class: "search" }, a6 = ["placeholder", "aria-label"], o6 = ["aria-label"], s6 = { class: "only-large" }, c6 = ["aria-label", "title"], l6 = ["accept"], u6 = ["aria-label"], d6 = ["aria-label"], f6 = {
	key: 0,
	class: "tree"
}, p6 = ["aria-busy"], m6 = { class: "bar" }, h6 = { class: "crumbs" }, g6 = { key: 1 }, _6 = { key: 0 }, eb = ["onClick"], tb = {
	key: 0,
	class: "select"
}, nb = ["aria-label"], rb = { value: "" }, ib = ["value"], ab = { class: "select" }, ob = ["aria-label"], sb = ["value"], cb = ["aria-label", "aria-pressed"], lb = ["aria-label", "aria-pressed"], ub = {
	key: 0,
	class: "empty",
	role: "alert"
}, db = { class: "folders" }, fb = ["disabled"], pb = {
	key: 2,
	class: "quiet",
	role: "status"
}, mb = {
	key: 3,
	class: "empty"
}, hb = {
	key: 4,
	class: "empty"
}, gb = { key: 0 }, _b = {
	key: 2,
	class: "details-place"
}, e8 = { class: "foot" }, t8 = [
	"aria-label",
	"title",
	"onClick"
], n8 = ["disabled"], r8 = {
	class: "notice-place",
	"aria-live": "polite"
}, i8 = {
	key: 3,
	class: "drop"
}, 
// src/app/App.vue
a8 = /*@__PURE__*/ sc({
	__name: "App",
	props: {
		address: {},
		folder: {},
		picker: {},
		look: {}
	},
	setup(e) {
		let t = e, n = function(e, t) {
			let n = new r0(e, t?.csrf ?? null), r = t?.types ?? [], i = /* @__PURE__ */ ta(new m0(n, r)), a = /* @__PURE__ */ L([
				document.documentElement.dataset.locale,
				tv("locale"),
				navigator.language.slice(0, 2)
			].find(s0) ?? "en"), o = /* @__PURE__ */ L(null), s = 0, c = /* @__PURE__ */ ta(new g0(n, (e, t) => {
				i.folder === e && i.search === "" && i.show(t);
			})), l = (e) => function(e, t) {
				let { errors: n } = o0[e];
				return t instanceof n0 ? (e === "en" || t.code === "refused") && t.message !== "" ? t.message : Object.hasOwn(n, t.code) ? n[t.code] : n.server : n.server;
			}(a.value, e), u = (e, t = !1) => {
				window.clearTimeout(s), o.value = {
					text: e,
					isError: t
				}, s = window.setTimeout(() => o.value = null, t ? 8e3 : 2500);
			}, d = {
				library: i,
				uploads: c,
				picker: t,
				locale: a,
				notice: o,
				explain: l,
				tell: u,
				t: (e, t) => c0(a.value, e, t),
				attempt: async (e) => {
					try {
						return await e(), !0;
					} catch (e) {
						return u(l(e), !0), !1;
					}
				},
				upload: (e) => {
					let { settings: t } = i;
					if (t === null || !i.may("Upload")) return;
					let n = [], o = [];
					for (let i of e) {
						let e = _0(i, t, r);
						e === null ? n.push(i) : o.push({
							name: i.name,
							reason: e === "too_large" ? l0(a.value, t.maxBytes) : l(new n0("file_type", ""))
						});
					}
					c.add(i.folder, n), o.forEach(({ name: e, reason: t }) => c.fail(e, t));
				},
				setLocale: (e) => {
					a.value = e, document.documentElement.lang = e, nv("locale", e);
				},
				insert: (e) => u1(window.parent, {
					type: "chosen",
					files: e
				}),
				leave: () => u1(window.parent, { type: "closed" })
			};
			return document.documentElement.lang = a.value, ds(rv, d), d;
		}(t.address, t.picker), { library: r, locale: i, notice: a, t: o, explain: s } = n, c = {
			image: "typeImage",
			video: "typeVideo",
			audio: "typeAudio",
			document: "typeDocument"
		}, l = {
			newest: "sortNewest",
			name: "sortName",
			largest: "sortLargest"
		}, u = /* @__PURE__ */ L(tv("view") === "list" ? "list" : "grid"), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L(0), m = /* @__PURE__ */ L(0), h = g1(n, A, ie), g = /* @__PURE__ */ ua(null, !0), _ = /* @__PURE__ */ L(""), v = /* @__PURE__ */ L(!1), y = /* @__PURE__ */ L(!1), b = /* @__PURE__ */ L(), x = /* @__PURE__ */ L(), S = /* @__PURE__ */ L(0), C = 0, w = 0, ee = Q(() => f1(r.folder) || o("library")), te = Q(() => t.look.title === null ? "Blockberg Media" : t.look.title || o("library")), T = Q(() => r.chosen.length === 1 ? r.chosen[0] : void 0), E = Q(() => r.files.find(({ id: e }) => e === r.asked) ?? T.value), D = /* @__PURE__ */ L(), ne = Q(() => r.chosen.length > 0 && (t.picker?.multiple === !0 || r.chosen.length === 1)), O = Q(() => r.types.length > 0 ? [] : Object.keys(r.settings?.types ?? {})), k = Q(() => Object.entries(r.settings?.types ?? {}).filter(([e]) => r.types.length === 0 || r.types.includes(e) || r.types.some((t) => t.startsWith(e + "/"))).flatMap(([, e]) => e.map((e) => "." + e)).join(",")), re = tv("sort");
		re !== null && re in l && (r.sort = re), r.start(t.folder), function(e, t) {
			return gs(e, null, t);
		}(() => {
			t.look.title === "" && (document.title = te.value);
		});
		function A(e) {
			ce(), d.value = e, p.value++;
		}
		function ie(e) {
			ce(), f.value = e, m.value++;
		}
		function ae() {
			d.value = null, le();
		}
		function oe() {
			f.value = null, le();
		}
		let se = !1;
		function ce() {
			se = (D.value?.$el)?.contains(document.activeElement) ?? !1;
		}
		async function le() {
			await go(), document.activeElement === document.body && (se ? D.value?.focus() : E.value && b.value?.focusFile(E.value));
		}
		function ue(e) {
			window.clearTimeout(C), v.value = !1, _.value = "", r.open(e);
		}
		function de() {
			window.clearTimeout(C), C = window.setTimeout(() => r.load(), 250);
		}
		function fe() {
			nv("sort", r.sort), r.load();
		}
		function pe(e) {
			u.value = e, nv("view", e);
		}
		function he(e) {
			t.picker === null ? r.isEditable(e) && r.may("EditImage") ? ie(e) : y.value = !1 : n.insert([e]);
		}
		function ge() {
			h.ofFiles(r.chosen).find(({ text: e }) => e === "delete")?.run?.();
		}
		function _e(e) {
			let t = e.target;
			n.upload(t.files ?? []), t.value = "";
		}
		function et(e) {
			e.dataTransfer?.types.includes("Files") && (e.preventDefault(), S.value++);
		}
		function tt(e) {
			S.value = 0, n.upload(e.dataTransfer?.files ?? []);
		}
		function nt(e) {
			e.key === "Escape" && (e.defaultPrevented || document.querySelector("dialog[open]") || (v.value ? v.value = !1 : t.picker !== null && n.leave()));
		}
		function rt(e) {
			(e.key === "ContextMenu" || e.key === "F10" && e.shiftKey) && document.activeElement?.dispatchEvent(new MouseEvent("contextmenu", {
				bubbles: !0,
				cancelable: !0
			})) === !1 && e.preventDefault();
		}
		al(() => {
			window.addEventListener("pointerdown", lt, !0), window.addEventListener("keydown", lt, !0), window.addEventListener("keydown", nt), window.addEventListener("keydown", rt);
		}), cl(() => {
			window.removeEventListener("pointerdown", lt, !0), window.removeEventListener("keydown", lt, !0), window.removeEventListener("keydown", nt), window.removeEventListener("keydown", rt);
		});
		function it(e) {
			e.preventDefault(), _.value = "";
			let t = e.currentTarget, { left: n, bottom: r } = t.getBoundingClientRect(), { button: i, ctrlKey: a, pointerType: o } = e, s = o !== "touch" && o !== "pen" && (i === -1 || i === 0 && !a && !o);
			return {
				item: t,
				x: s ? n : e.clientX,
				y: s ? r + 4 : e.clientY,
				from: t.querySelector(":scope > .folder-open, :scope > .node-name") ?? t,
				byKey: s
			};
		}
		function at(e, t, n, r = !1) {
			if (n.length > 0) {
				let { item: i, ...a } = it(e);
				g.value = {
					...a,
					key: ++w,
					label: t,
					actions: n,
					marked: r ? i : null
				};
			}
		}
		function ot(e, n) {
			let i = r.chosen.length > 1;
			if (i && r.isChosen(n)) {
				at(e, o("chosen", { count: r.chosen.length }), h.ofFiles(r.chosen));
				return;
			}
			let a = i && (t.picker?.multiple === !0 || e.pointerType === "touch");
			!a && !r.isChosen(n) && (r.choose(n), y.value ||= pt()), at(e, o("actions", { name: n.name }), [{
				text: "information",
				icon: "info",
				run: () => void ft(n)
			}, ...h.ofFile(n)], a);
		}
		function st(e, t) {
			return [{
				text: "open",
				icon: "folder",
				run: () => ue(e.id)
			}, ...h.ofFolder(e, t)];
		}
		async function ct(e, t) {
			let { item: n, ...i } = it(e), { top: a } = n.getBoundingClientRect(), s = ++w;
			g.value = null;
			let c = [], l = await Promise.race([r.permissionsIn(t.id).catch(() => c), new Promise((e) => window.setTimeout(e, 1e3, c))]);
			s === w && n.isConnected && n.getBoundingClientRect().top === a && (g.value = {
				...i,
				key: s,
				label: o("actions", { name: t.name }),
				actions: st(t, l),
				marked: n
			});
		}
		function M(e) {
			g.value?.key === e.key && (g.value = null);
		}
		function lt() {
			w++;
		}
		function ut(e) {
			let t = e.target;
			if (!(t.matches(".main, .folders, .tiles") || t.closest(".empty") !== null) || r.failure !== null || dt && window.getSelection()?.containsNode(t, !0)) return;
			let n = [];
			r.may("CreateFolder") && n.push({
				text: "newFolder",
				icon: "plus",
				run: () => A({ type: "create" })
			}), r.may("Upload") && n.push({
				text: "upload",
				icon: "upload",
				run: () => x.value?.click()
			}), at(e, o("actions", { name: ee.value }), n);
		}
		let dt = !1;
		function N() {
			dt = window.getSelection()?.isCollapsed === !1;
		}
		async function ft(e) {
			r.asked = e.id, y.value = !1, await go(), D.value?.focus();
		}
		hs(() => r.chosen.map(({ id: e }) => e).join("\n"), () => r.asked = "");
		function pt() {
			return window.matchMedia("(max-width: 1000px)").matches;
		}
		function mt(e) {
			let t = e.target instanceof Element && e.target.closest(".tile-box") !== null;
			y.value = t && (y.value || pt());
		}
		return (t, C) => (G(), K("div", {
			class: "media",
			onDragenter: et,
			onDragover: C[20] ||= r1(() => {}, ["prevent"]),
			onDragleave: C[21] ||= (e) => S.value = Math.max(0, S.value - 1),
			onDrop: r1(tt, ["prevent"])
		}, [
			J("header", e6, [
				J("button", {
					type: "button",
					class: "button is-quiet is-square only-small",
					"aria-label": R(o)("showFolders"),
					"aria-expanded": v.value,
					onClick: C[0] ||= (e) => v.value = !0
				}, [Y($, { name: "menu" })], 8, t6),
				e.look.title === null && e.look.logo === null ? (G(), K("h1", n6, "Blockberg Media")) : (G(), K("h1", {
					key: 1,
					class: me(["is-own", { "is-empty": e.look.title === "" && e.look.logo === null }])
				}, [e.look.logo === null ? X("", !0) : (G(), K("img", {
					key: 0,
					src: e.look.logo,
					alt: ""
				}, null, 8, r6)), J("span", { class: me({ offscreen: e.look.title === "" }) }, j(te.value), 3)], 2)),
				J("label", i6, [Y($, { name: "search" }), ls(J("input", {
					"onUpdate:modelValue": C[1] ||= (e) => R(r).search = e,
					type: "search",
					class: "input",
					placeholder: R(o)("search", { name: ee.value }),
					"aria-label": R(o)("search", { name: ee.value }),
					onInput: de
				}, null, 40, a6), [[l_, R(r).search]])]),
				e.picker === null && !e.look.hasFixedLocale ? (G(), K("button", {
					key: 2,
					type: "button",
					class: "button only-large",
					onClick: C[2] ||= (e) => R(n).setLocale(R(i) === "vi" ? "en" : "vi")
				}, j(R(o)("switchLanguage")), 1)) : X("", !0),
				R(r).may("CreateFolder") ? (G(), K("button", {
					key: 3,
					type: "button",
					class: "button",
					"aria-label": R(o)("newFolder"),
					onClick: C[3] ||= (e) => A({ type: "create" })
				}, [Y($, { name: "plus" }), J("span", s6, j(R(o)("newFolder")), 1)], 8, o6)) : X("", !0),
				R(r).may("Upload") ? (G(), K(W, { key: 4 }, [
					R(r).settings?.uploadFromUrl ? (G(), K("button", {
						key: 0,
						type: "button",
						class: "button is-square",
						"aria-label": R(o)("uploadUrl"),
						title: R(o)("uploadUrl"),
						onClick: C[4] ||= (e) => A({ type: "address" })
					}, [Y($, { name: "link" })], 8, c6)) : X("", !0),
					J("button", {
						type: "button",
						class: "button is-main",
						onClick: C[5] ||= (e) => x.value?.click()
					}, [Y($, { name: "upload" }), rm(j(R(o)("upload")), 1)]),
					J("input", {
						ref_key: "fileField",
						ref: x,
						type: "file",
						multiple: "",
						hidden: "",
						accept: k.value,
						onChange: _e
					}, null, 40, l6)
				], 64)) : X("", !0),
				e.picker !== null && !e.picker.hasFrame ? (G(), K("button", {
					key: 5,
					type: "button",
					class: "button is-quiet is-square",
					"aria-label": R(o)("close"),
					onClick: C[6] ||= (e) => R(n).leave()
				}, [Y($, { name: "close" })], 8, u6)) : X("", !0)
			]),
			J("nav", {
				class: me(["side", { "is-open": v.value }]),
				"aria-label": R(o)("folders")
			}, [R(r).settings === null ? X("", !0) : (G(), K("ul", f6, [Y(n2, {
				path: "",
				name: R(o)("library"),
				selected: R(r).folder,
				onSelect: ue,
				onMenu: ct
			}, null, 8, ["name", "selected"])])), e.picker === null && !e.look.hasFixedLocale ? (G(), K("button", {
				key: 1,
				type: "button",
				class: "button only-small",
				onClick: C[7] ||= (e) => R(n).setLocale(R(i) === "vi" ? "en" : "vi")
			}, j(R(o)("switchLanguage")), 1)) : X("", !0)], 10, d6),
			v.value ? (G(), K("div", {
				key: 0,
				class: "shade",
				onClick: C[8] ||= (e) => v.value = !1
			})) : X("", !0),
			J("main", {
				class: me(["main", {
					"is-list": u.value === "list",
					"has-many": R(r).chosen.length > 1
				}]),
				"aria-busy": R(r).loading,
				onPointerdown: N,
				onContextmenu: ut
			}, [J("div", m6, [
				J("nav", h6, [R(r).folder === "" ? (G(), K("strong", g6, j(R(o)("library")), 1)) : (G(), K("button", {
					key: 0,
					type: "button",
					onClick: C[9] ||= (e) => ue("")
				}, j(R(o)("library")), 1)), (G(!0), K(W, null, V(R(m1)(R(r).folder), (e) => (G(), K(W, { key: e }, [C[22] ||= J("span", { "aria-hidden": "true" }, "/", -1), e === R(r).folder ? (G(), K("strong", _6, j(R(f1)(e)), 1)) : (G(), K("button", {
					key: 1,
					type: "button",
					onClick: (t) => ue(e)
				}, j(R(f1)(e)), 9, eb))], 64))), 128))]),
				O.value.length > 1 ? (G(), K("span", tb, [ls(J("select", {
					"onUpdate:modelValue": C[10] ||= (e) => R(r).kind = e,
					class: "input",
					"aria-label": R(o)("type"),
					onChange: C[11] ||= (e) => R(r).load()
				}, [J("option", rb, j(R(o)("typeAll")), 1), (G(!0), K(W, null, V(O.value, (e) => (G(), K("option", {
					key: e,
					value: e
				}, j(R(o)(c[e])), 9, ib))), 128))], 40, nb), [[p_, R(r).kind]]), Y($, { name: "down" })])) : X("", !0),
				J("span", ab, [ls(J("select", {
					"onUpdate:modelValue": C[12] ||= (e) => R(r).sort = e,
					class: "input",
					"aria-label": R(o)("sort"),
					onChange: fe
				}, [(G(), K(W, null, V(l, (e, t) => J("option", {
					key: t,
					value: t
				}, j(R(o)(e)), 9, sb)), 64))], 40, ob), [[p_, R(r).sort]]), Y($, { name: "down" })]),
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("grid"),
					"aria-pressed": u.value === "grid",
					onClick: C[13] ||= (e) => pe("grid")
				}, [Y($, { name: "grid" })], 8, cb),
				J("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("list"),
					"aria-pressed": u.value === "list",
					onClick: C[14] ||= (e) => pe("list")
				}, [Y($, { name: "list" })], 8, lb)
			]), R(r).failure === null ? (G(), K(W, { key: 1 }, [R(r).folders.length > 0 ? (G(), K(W, { key: 0 }, [J("h2", null, j(R(o)("folders")), 1), J("div", db, [(G(!0), K(W, null, V(R(r).folders, (e) => (G(), q(gy, {
				key: e.id,
				folder: e,
				actions: R(h).ofFolder(e),
				expanded: _.value === e.id,
				"onUpdate:expanded": (t) => _.value = t ? e.id : "",
				onOpen: (t) => ue(e.id),
				onMenu: (t) => at(t, R(o)("actions", { name: e.name }), st(e), !0)
			}, null, 8, [
				"folder",
				"actions",
				"expanded",
				"onUpdate:expanded",
				"onOpen",
				"onMenu"
			]))), 128))])], 64)) : X("", !0), R(r).files.length > 0 ? (G(), K(W, { key: 1 }, [
				J("h2", null, j(R(o)("files")), 1),
				Y(py, {
					ref_key: "grid",
					ref: b,
					onUse: he,
					onDelete: ge,
					onMenu: ot,
					onClick: mt
				}, null, 512),
				R(r).page < R(r).pages ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button more",
					disabled: R(r).loading,
					onClick: C[16] ||= (e) => R(r).load(R(r).page + 1)
				}, j(R(o)("loadMore")), 9, fb)) : X("", !0)
			], 64)) : R(r).loading ? (G(), K("p", pb, j(R(o)("loading")) + "…", 1)) : R(r).search !== "" || R(r).kind !== "" ? (G(), K("div", mb, [J("p", null, j(R(o)("nothingFound")), 1)])) : R(r).folders.length === 0 ? (G(), K("div", hb, [
				Y($, { name: "upload" }),
				J("strong", null, j(R(o)("empty")), 1),
				R(r).may("Upload") ? (G(), K("p", gb, j(R(o)("emptyHint")), 1)) : X("", !0)
			])) : X("", !0)], 64)) : (G(), K("div", ub, [J("p", null, j(R(s)(R(r).failure)), 1), J("button", {
				type: "button",
				class: "button",
				onClick: C[15] ||= (e) => R(r).settings === null ? R(r).start(R(r).folder) : R(r).load()
			}, j(R(o)("retry")), 1)]))], 42, p6),
			E.value && !y.value ? (G(), q(sy, {
				ref_key: "details",
				ref: D,
				key: E.value.id,
				file: E.value,
				actions: R(h).ofFile(E.value),
				onClose: C[17] ||= (e) => function(e) {
					y.value = !0, r.asked = "", b.value?.focusFile(e);
				}(E.value)
			}, null, 8, ["file", "actions"])) : y.value ? X("", !0) : (G(), K("p", _b, j(R(o)("detailsHint")), 1)),
			J("footer", e8, [
				J("span", null, j(R(r).chosen.length > 0 ? R(o)("chosen", { count: R(r).chosen.length }) : R(o)("nothingChosen")), 1),
				R(r).chosen.length > 1 ? (G(!0), K(W, { key: 0 }, V(R(h).ofFiles(R(r).chosen), (e) => (G(), K("button", {
					key: e.text,
					type: "button",
					class: "button is-square",
					"aria-label": R(o)(e.text),
					title: R(o)(e.text),
					onClick: (t) => e.run?.()
				}, [Y($, { name: e.icon }, null, 8, ["name"])], 8, t8))), 128)) : X("", !0),
				R(r).chosen.length > 0 ? (G(), K("button", {
					key: 1,
					type: "button",
					class: "button",
					onClick: C[18] ||= (e) => R(r).clear()
				}, [Y($, { name: "close" }), rm(j(R(o)("clear")), 1)])) : X("", !0),
				e.picker === null ? X("", !0) : (G(), K("button", {
					key: 2,
					type: "button",
					class: "button is-main",
					disabled: !ne.value,
					onClick: C[19] ||= (e) => R(n).insert(R(r).chosen)
				}, j(R(r).chosen.length > 1 && e.picker.multiple ? R(o)("insertMany", { count: R(r).chosen.length }) : R(o)("insert")), 9, n8))
			]),
			Y(_3),
			J("div", r8, [R(a) ? (G(), K("p", {
				key: 0,
				class: me(["notice", { "is-error": R(a).isError }])
			}, j(R(a).text), 3)) : X("", !0)]),
			S.value > 0 && R(r).may("Upload") ? (G(), K("div", i8, j(R(o)("dropHere", { name: ee.value })), 1)) : X("", !0),
			g.value === null ? X("", !0) : (G(), q(lv, {
				key: g.value.key,
				menu: g.value,
				onClose: M
			}, null, 8, ["menu"])),
			d.value === null ? X("", !0) : (G(), q(d3, {
				key: p.value,
				task: d.value,
				onClose: ae
			}, null, 8, ["task"])),
			f.value === null ? X("", !0) : (G(), q(_4, {
				key: m.value,
				file: f.value,
				onClose: oe
			}, null, 8, ["file"]))
		], 32));
	}
}), 
// src/app/main.ts
o8 = (
// src/app/look.ts
function(e) {
	return {
		title: e.title ?? null,
		logo: e.logo ?? null,
		hasFixedLocale: e.fixedLocale !== void 0
	};
})(document.querySelector("#app")?.dataset ?? {}), s8 = new URL(window.location.href);
function c8(e) {
	let t = e?.folder ?? s8.searchParams.get("folder") ?? "";
	for (let e of [
		"r",
		"picker",
		"locale",
		"folder"
	]) s8.searchParams.delete(e);
	s8.hash = "", c1(a8, {
		address: s8.href,
		folder: t,
		picker: e,
		look: o8
	}).mount("#app");
}
if (s8.searchParams.has("picker") && window.parent !== window) {
	let e = (t) => {
		let n = function(e, t) {
			let n = e.data;
			return e.origin !== window.location.origin || t === null || e.source !== t ? null : typeof n == "object" && n && n.source === l1 ? n : null;
		}(t, window.parent);
		n?.type === "open" && (window.removeEventListener("message", e), c8(n.request));
	};
	window.addEventListener("message", e), u1(window.parent, { type: "ready" });
} else c8(null);
