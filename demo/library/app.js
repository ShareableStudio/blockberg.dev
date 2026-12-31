/*! Blockberg Media | (c) 2026 Shareable.Studio | Yang <yang@shareable.studio> | https://blockberg.dev | MIT | Contains Vue, (c) Evan You, MIT: see NOTICE.md */
// node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function e(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var T = {}, _e = [], ai = () => {}, i = () => !1, a = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), o = (e) => e.startsWith("onUpdate:"), s = Object.assign, c = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, l = Object.prototype.hasOwnProperty, u = (e, t) => l.call(e, t), d = Array.isArray, f = (e) => x(e) === "[object Map]", p = (e) => x(e) === "[object Set]", m = (e) => x(e) === "[object Date]", h = (e) => typeof e == "function", g = (e) => typeof e == "string", _ = (e) => typeof e == "symbol", v = (e) => typeof e == "object" && !!e, y = (e) => (v(e) || h(e)) && h(e.then) && h(e.catch), b = Object.prototype.toString, x = (e) => b.call(e), S = (e) => x(e).slice(8, -1), C = (e) => x(e) === "[object Object]", w = (e) => g(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, ee = /* @__PURE__ */ e(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), te = 1e4, t = (e) => {
	let t = /* @__PURE__ */ Object.create(null), n = 0;
	return ((r) => {
		let i = t[r];
		return i === void 0 ? (++n > te && (t = /* @__PURE__ */ Object.create(null), n = 1), t[r] = e(r)) : i;
	});
}, ne = /-\w/g, E = /* @__PURE__ */ t((e) => e.replace(ne, (e) => e.slice(1).toUpperCase())), re = /\B([A-Z])/g, ie = /* @__PURE__ */ t((e) => e.replace(re, "-$1").toLowerCase()), D = /* @__PURE__ */ t((e) => e.charAt(0).toUpperCase() + e.slice(1)), ae = /* @__PURE__ */ t((e) => e ? `on${D(e)}` : ""), O = (e, t) => !Object.is(e, t), oe = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, se = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ce = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, le, ue = () => le ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
function de(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = g(r) ? he(r) : de(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (g(e) || v(e)) return e;
}
var fe = /;(?![^(]*\))/g, pe = /:([^]+)/, me = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function he(e) {
	let t = {};
	return e.replace(me, (e) => e.startsWith("/*") ? "" : e).split(fe).forEach((e) => {
		if (e) {
			let n = e.split(pe);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function ge(e) {
	let t = "";
	if (g(e)) t = e;
	else if (d(e)) for (let n = 0; n < e.length; n++) {
		let r = ge(e[n]);
		r && (t += r + " ");
	}
	else if (v(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
var n = "itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly", et = /* @__PURE__ */ e(n);
n + "";
function tt(e) {
	return !!e || e === "";
}
function nt(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = at(e[i], t[i], n);
	return r;
}
function rt(e, t, n) {
	let r = f(e), i = f(t);
	if (r || i || (r = p(e), i = p(t), r || i)) return r && i ? function(e, t, n) {
		if (e.size !== t.size) return !1;
		let r = Array.from(t), i = new Uint8Array(r.length);
		for (let t of e) {
			let e = -1;
			for (let a = 0; a < r.length; a++) if (!i[a] && at(t, r[a], n)) {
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
		if (i && !a || !i && a || !at(e[r], t[r], n)) return !1;
	}
	return st(e) === st(t);
}
function it(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function at(e, t, n) {
	if (e === t) return !0;
	let r = m(e), i = m(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = _(e), i = _(t), r || i ? e === t : (r = d(e), i = d(t), r || i ? r && i ? it(e, t, n, nt) : !1 : (r = v(e), i = v(t), r || i ? !r || !i ? !1 : it(e, t, n, rt) : String(e) === String(t))));
}
function ot(e, t) {
	return e.findIndex((e) => at(e, t));
}
function st(e) {
	return Object.getPrototypeOf(e) === null && e[Symbol.toPrimitive] == null && typeof e.toString != "function" && typeof e.valueOf != "function" ? x(e) : String(e);
}
var ct = (e) => !!(e && e.__v_isRef === !0), k = (e) => g(e) ? e : e == null ? "" : d(e) || v(e) && (e.toString === b || !h(e.toString)) ? ct(e) ? k(e.value) : JSON.stringify(e, lt, 2) : String(e), lt = (e, t) => ct(t) ? lt(e, t.value) : f(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[ut(t, r) + " =>"] = n, e), {}) } : p(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => ut(e)) } : _(t) ? ut(t) : v(t) && !d(t) && !C(t) ? String(t) : t, ut = (e, t = "") => _(e) ? `Symbol(${e.description ?? t})` : e, 
// node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
A, dt = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && A && (A.active ? (this.parent = A, this.index = (A.scopes || (A.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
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
			let t = A;
			try {
				return A = this, e();
			} finally {
				A = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = A, A = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (A === this) A = this.prevScope;
			else {
				let e = A;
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
function ft() {
	return A;
}
function pt(e, t = !1) {
	A && (A.active ? A.cleanups.push(e) : e());
}
var j, mt = /* @__PURE__ */ new WeakSet(), ht = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, A && (A.active ? A.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, mt.has(this) && (mt.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || tn(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, hn(this), an(this);
		let e = j, t = dn;
		j = this, dn = !0;
		try {
			return this.fn();
		} finally {
			on(this), j = e, dn = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) ln(e);
			this.deps = this.depsTail = void 0, hn(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? mt.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		sn(this) && this.run();
	}
	get dirty() {
		return sn(this);
	}
}, gt = 0, _t, en;
function tn(e, t = !1) {
	e.flags |= 8, t ? (e.next = en, en = e) : (e.next = _t, _t = e);
}
function nn() {
	gt++;
}
function rn() {
	if (--gt > 0) return;
	if (en) {
		let e = en;
		for (en = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; _t;) {
		let t = _t;
		for (_t = void 0; t;) {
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
function an(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function on(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), ln(r), un(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function sn(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (cn(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function cn(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === gn) || (e.globalVersion = gn, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !sn(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = j, r = dn;
	j = e, dn = !0;
	try {
		an(e);
		let n = e.fn(e._value);
		(t.version === 0 || O(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		j = n, dn = r, on(e), e.flags &= -3;
	}
}
function ln(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) ln(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function un(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
var dn = !0, fn = [];
function pn() {
	fn.push(dn), dn = !1;
}
function mn() {
	let e = fn.pop();
	dn = e === void 0 || e;
}
function hn(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = j;
		j = void 0;
		try {
			t();
		} finally {
			j = e;
		}
	}
}
var gn = 0, _n = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, er = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!j || !dn || j === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== j) t = this.activeLink = new _n(j, this), j.deps ? (t.prevDep = j.depsTail, j.depsTail.nextDep = t, j.depsTail = t) : j.deps = j.depsTail = t, tr(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = j.depsTail, t.nextDep = void 0, j.depsTail.nextDep = t, j.depsTail = t, j.deps === t && (j.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, gn++, this.notify(e);
	}
	notify(e) {
		nn();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			rn();
		}
	}
};
function tr(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) tr(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var nr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ Symbol(""), ir = /* @__PURE__ */ Symbol(""), ar = /* @__PURE__ */ Symbol("");
function M(e, t, n) {
	if (dn && j) {
		let t = nr.get(e);
		t || nr.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new er()), r.map = t, r.key = n), r.track();
	}
}
function or(e, t, n, r, i, a) {
	let o = nr.get(e);
	if (!o) {
		gn++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (nn(), t === "clear") o.forEach(s);
	else {
		let i = d(e), a = i && w(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === ar || !_(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(ar)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(rr)), f(e) && s(o.get(ir)));
				break;
			case "delete":
				i || (s(o.get(rr)), f(e) && s(o.get(ir)));
				break;
			case "set": f(e) && s(o.get(rr));
		}
	}
	rn();
}
function sr(e) {
	let t = /* @__PURE__ */ P(e);
	return t === e || (M(t, "iterate", ar), /* @__PURE__ */ N(e)) ? t : /* @__PURE__ */ sa(e) ? /* @__PURE__ */ oa(e) ? t.map((e) => la(F(e))) : t.map(la) : t.map(F);
}
function cr(e) {
	return M(e = /* @__PURE__ */ P(e), "iterate", ar), e;
}
var lr = (e) => la(F(e));
function ur(e) {
	return /* @__PURE__ */ sa(e) ? /* @__PURE__ */ oa(e) ? lr : la : F;
}
var dr = {
	__proto__: null,
	[Symbol.iterator]() {
		return fr(this, Symbol.iterator, ur(this));
	},
	concat(...e) {
		return sr(this).concat(...e.map((e) => d(e) ? sr(e) : e));
	},
	entries() {
		let e = ur(this);
		return fr(this, "entries", (t) => (t[1] = e(t[1]), t));
	},
	every(e, t) {
		return hr(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return hr(this, "filter", e, t, (e) => e.map(ur(this)), arguments);
	},
	find(e, t) {
		return hr(this, "find", e, t, (e) => ur(this)(e), arguments);
	},
	findIndex(e, t) {
		return hr(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return hr(this, "findLast", e, t, (e) => ur(this)(e), arguments);
	},
	findLastIndex(e, t) {
		return hr(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return hr(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return _r(this, "includes", e);
	},
	indexOf(...e) {
		return _r(this, "indexOf", e);
	},
	join(e) {
		return sr(this).join(e);
	},
	lastIndexOf(...e) {
		return _r(this, "lastIndexOf", e);
	},
	map(e, t) {
		return hr(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return ei(this, "pop");
	},
	push(...e) {
		return ei(this, "push", e);
	},
	reduce(e, ...t) {
		return gr(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return gr(this, "reduceRight", e, t);
	},
	shift() {
		return ei(this, "shift");
	},
	some(e, t) {
		return hr(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return ei(this, "splice", e);
	},
	toReversed() {
		return sr(this).toReversed();
	},
	toSorted(e) {
		return sr(this).toSorted(e);
	},
	toSpliced(...e) {
		return sr(this).toSpliced(...e);
	},
	unshift(...e) {
		return ei(this, "unshift", e);
	},
	values() {
		return fr(this, "values", ur(this));
	}
};
function fr(e, t, n) {
	let r = cr(e), i = r[t], a = i.call(r);
	if (r !== e && !/* @__PURE__ */ N(e)) {
		if (a[Symbol.toStringTag] === "Array Iterator") {
			let e = Object.create(Object.getPrototypeOf(a));
			return e.next = () => pr(a.next(), n), i !== mr[t] && Object.defineProperties(e, {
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
		a._next = a.next, a.next = () => pr(a._next(), n);
	}
	return a;
}
function pr(e, t) {
	return e.done || (e.value = t(e.value)), e;
}
var mr = Array.prototype;
function hr(e, t, n, r, i, a) {
	let o = cr(e), s = o !== e && !/* @__PURE__ */ N(e), c = o[t];
	if (c !== mr[t]) {
		let t = c.apply(e, a);
		return s ? F(t) : t;
	}
	let l = n;
	if (o !== e) {
		if (s) {
			let t = ur(e);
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
function gr(e, t, n, r) {
	let i = cr(e), a = i !== e && !/* @__PURE__ */ N(e), o = n, s = !1;
	if (i !== e) {
		if (a) {
			let t = ur(e);
			s = r.length === 0, o = function(r, i, a) {
				return s && (s = !1, r = t(r)), n.call(this, r, t(i), a, e);
			};
		} else n.length > 3 && (o = function(t, r, i) {
			return n.call(this, t, r, i, e);
		});
	}
	let c = i[t](o, ...r);
	return s ? ur(e)(c) : c;
}
function _r(e, t, n) {
	let r = /* @__PURE__ */ P(e);
	M(r, "iterate", ar);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ ca(n[0]) ? (n[0] = /* @__PURE__ */ P(n[0]), r[t](...n)) : i;
}
function ei(e, t, n = []) {
	pn(), nn();
	let r = (/* @__PURE__ */ P(e))[t].apply(e, n);
	return rn(), mn(), r;
}
var ti = /* @__PURE__ */ e("__proto__,__v_isRef,__isVue"), ni = /* @__PURE__ */ new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(_));
function ri(e) {
	_(e) || (e = String(e));
	let t = /* @__PURE__ */ P(this);
	return M(t, "has", e), t.hasOwnProperty(e);
}
var ii = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? na : ta : i ? ea : _i).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = d(e);
		if (!r) {
			let e;
			if (a && (e = dr[t])) return e;
			if (t === "hasOwnProperty") return ri;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ I(e) ? e : n);
		if ((_(t) ? ni.has(t) : ti(t)) || (r || M(e, "get", t), i)) return o;
		if (/* @__PURE__ */ I(o)) {
			let e = a && w(t) ? o : o.value;
			return r && v(e) ? /* @__PURE__ */ ia(e) : e;
		}
		return v(o) ? r ? /* @__PURE__ */ ia(o) : /* @__PURE__ */ ra(o) : o;
	}
}, r = class extends ii {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = d(e) && w(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ sa(i);
			if (!/* @__PURE__ */ N(n) && !/* @__PURE__ */ sa(n) && (i = /* @__PURE__ */ P(i), n = /* @__PURE__ */ P(n)), !a && /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : u(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ I(e) ? e : r);
		return e === /* @__PURE__ */ P(r) && s && (o ? O(n, i) && or(e, "set", t, n, i) : or(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = u(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && or(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return _(t) && ni.has(t) || M(e, "has", t), n;
	}
	ownKeys(e) {
		return M(e, "iterate", d(e) ? "length" : rr), Reflect.ownKeys(e);
	}
}, oi = class extends ii {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, si = /* @__PURE__ */ new r(), ci = /* @__PURE__ */ new oi(), li = /* @__PURE__ */ new r(!0), ui = (e) => e, di = (e) => Reflect.getPrototypeOf(e);
function fi(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function pi(e, t) {
	let n = function(e, t) {
		let n = {
			get(n) {
				let r = this.__v_raw, i = /* @__PURE__ */ P(r), a = /* @__PURE__ */ P(n);
				e || (O(n, a) && M(i, "get", n), M(i, "get", a));
				let { has: o } = di(i), s = t ? ui : e ? la : F;
				if (o.call(i, n)) return s(r.get(n));
				if (o.call(i, a)) return s(r.get(a));
				r !== i && r.get(n);
			},
			get size() {
				let t = this.__v_raw;
				return !e && M(/* @__PURE__ */ P(t), "iterate", rr), t.size;
			},
			has(t) {
				let n = this.__v_raw, r = /* @__PURE__ */ P(n), i = /* @__PURE__ */ P(t);
				return e || (O(t, i) && M(r, "has", t), M(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
			},
			forEach(n, r) {
				let i = this, a = i.__v_raw, o = /* @__PURE__ */ P(a), s = t ? ui : e ? la : F;
				return !e && M(o, "iterate", rr), a.forEach((e, t) => n.call(r, s(e), s(t), i));
			}
		};
		return s(n, e ? {
			add: fi("add"),
			set: fi("set"),
			delete: fi("delete"),
			clear: fi("clear")
		} : {
			add(e) {
				let n = /* @__PURE__ */ P(this), r = di(n), i = /* @__PURE__ */ P(e), a = !t && !/* @__PURE__ */ N(e) && !/* @__PURE__ */ sa(e) ? i : e;
				return r.has.call(n, a) || O(e, a) && r.has.call(n, e) || O(i, a) && r.has.call(n, i) || (n.add(a), or(n, "add", a, a)), this;
			},
			set(e, n) {
				t || /* @__PURE__ */ N(n) || /* @__PURE__ */ sa(n) || (n = /* @__PURE__ */ P(n));
				let r = /* @__PURE__ */ P(this), { has: i, get: a } = di(r), o = i.call(r, e);
				o ||= (e = /* @__PURE__ */ P(e), i.call(r, e));
				let s = a.call(r, e);
				return r.set(e, n), o ? O(n, s) && or(r, "set", e, n, s) : or(r, "add", e, n), this;
			},
			delete(e) {
				let t = /* @__PURE__ */ P(this), { has: n, get: r } = di(t), i = n.call(t, e);
				i ||= (e = /* @__PURE__ */ P(e), n.call(t, e));
				let a = r ? r.call(t, e) : void 0, o = t.delete(e);
				return i && or(t, "delete", e, void 0, a), o;
			},
			clear() {
				let e = /* @__PURE__ */ P(this), t = e.size !== 0, n = e.clear();
				return t && or(e, "clear", void 0, void 0, void 0), n;
			}
		}), [
			"keys",
			"values",
			"entries",
			Symbol.iterator
		].forEach((r) => {
			n[r] = function(e, t, n) {
				return function(...r) {
					let i = this.__v_raw, a = /* @__PURE__ */ P(i), o = f(a), c = e === "entries" || e === Symbol.iterator && o, l = e === "keys" && o, u = i[e](...r), d = n ? ui : t ? la : F;
					return !t && M(a, "iterate", l ? ir : rr), s(Object.create(u), { next() {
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
var mi = { get: /* @__PURE__ */ pi(!1, !1) }, hi = { get: /* @__PURE__ */ pi(!1, !0) }, gi = { get: /* @__PURE__ */ pi(!0, !1) }, _i = /* @__PURE__ */ new WeakMap(), ea = /* @__PURE__ */ new WeakMap(), ta = /* @__PURE__ */ new WeakMap(), na = /* @__PURE__ */ new WeakMap();
// @__NO_SIDE_EFFECTS__
function ra(e) {
	return /* @__PURE__ */ sa(e) ? e : aa(e, !1, si, mi, _i);
}
// @__NO_SIDE_EFFECTS__
function ia(e) {
	return aa(e, !0, ci, gi, ta);
}
function aa(e, t, n, r, i) {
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
function oa(e) {
	return /* @__PURE__ */ sa(e) ? /* @__PURE__ */ oa(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function sa(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function N(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function ca(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ P(t) : e;
}
var F = (e) => v(e) ? /* @__PURE__ */ ra(e) : e, la = (e) => v(e) ? /* @__PURE__ */ ia(e) : e;
// @__NO_SIDE_EFFECTS__
function I(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function L(e) {
	return /* @__PURE__ */ I(e) ? e : new ua(e, !1);
}
var ua = class {
	constructor(e, t) {
		this.dep = new er(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ P(e), this._value = t ? e : F(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ N(e) || /* @__PURE__ */ sa(e);
		e = n ? e : /* @__PURE__ */ P(e), O(e, t) && (this._rawValue = e, this._value = n ? e : F(e), this.dep.trigger());
	}
};
function R(e) {
	return /* @__PURE__ */ I(e) ? e.value : e;
}
var da = {
	get: (e, t, n) => t === "__v_raw" ? e : R(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ I(i) && !/* @__PURE__ */ I(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function fa(e) {
	return /* @__PURE__ */ oa(e) ? e : new Proxy(e, da);
}
var pa = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new er(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = gn - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && j !== this) return tn(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return cn(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function ma(e, t, n = !1) {
	let r, i;
	return h(e) ? r = e : (r = e.get, i = e.set), new pa(r, i, n);
}
var ha = {}, ga = /* @__PURE__ */ new WeakMap(), _a = void 0;
function eo(e, t = !1, n = _a) {
	if (n) {
		let t = ga.get(n);
		t || ga.set(n, t = []), t.push(e);
	}
}
function to(e, t, n = T) {
	let { immediate: r, deep: i, once: a, scheduler: o, augmentJob: s, call: l, onStop: u } = n, f = (e) => i ? e : /* @__PURE__ */ N(e) || i === !1 || i === 0 ? no(e, 1) : no(e), p, m, g, _, v = !1, y = !1;
	if (/* @__PURE__ */ I(e) ? (m = () => e.value, v = /* @__PURE__ */ N(e)) : /* @__PURE__ */ oa(e) ? (m = () => f(e), v = !0) : d(e) ? (y = !0, v = e.some((e) => /* @__PURE__ */ oa(e) || /* @__PURE__ */ N(e)), m = () => e.map((e) => {
		if (/* @__PURE__ */ I(e)) return e.value;
		if (/* @__PURE__ */ oa(e)) return f(e);
		if (h(e)) return l ? l(e, 2) : e();
	})) : m = h(e) ? t ? l ? () => l(e, 2) : e : () => {
		if (g) {
			pn();
			try {
				g();
			} finally {
				mn();
			}
		}
		let t = _a;
		_a = p;
		try {
			return l ? l(e, 3, [_]) : e(_);
		} finally {
			_a = t;
		}
	} : ai, t && i) {
		let e = m, t = i === !0 ? 1e400 : i;
		m = () => no(e(), y ? t + 1 : t);
	}
	let b = ft(), x = () => {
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
	let C = y ? Array(e.length).fill(ha) : ha, w = (e) => {
		if (!S && p.flags & 1 && (p.dirty || e)) {
			if (t) {
				let n = p.run();
				if (e || i || v || (y ? n.some((e, t) => O(e, C[t])) : O(n, C))) {
					let e = _a;
					pn();
					try {
						g && g(), _a = p;
						let e = [
							n,
							C === ha ? void 0 : y && C[0] === ha ? [] : C,
							_
						];
						C = n, l ? l(t, 3, e) : t(...e);
					} finally {
						_a = e, mn();
					}
				}
			} else p.run();
		}
	};
	return s && s(w), p = new ht(m), p.scheduler = o ? () => o(w, !1) : w, _ = (e) => eo(e, !1, p), g = p.onStop = () => {
		let e = ga.get(p);
		if (e) {
			if (l) l(e, 4);
			else for (let t of e) t();
			ga.delete(p);
		}
	}, u && (p.onStop = () => {
		g(), u();
	}), t ? r ? w(!0) : C = p.run() : o ? o(w.bind(null, !0), !0) : p.run(), x.pause = p.pause.bind(p), x.resume = p.resume.bind(p), x.stop = x, x;
}
function no(e, t = 1e400, n) {
	if (t <= 0 || !v(e) || e.__v_skip || ((n ||= /* @__PURE__ */ new Map()).get(e) || 0) >= t) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ I(e)) no(e.value, t, n);
	else if (d(e)) {
		if (/* @__PURE__ */ oa(e) && !/* @__PURE__ */ sa(e) && !/* @__PURE__ */ N(e)) {
			let r = /* @__PURE__ */ P(e);
			M(r, "iterate", ar);
			for (let e = 0; e < r.length; e++) {
				let i = r[e];
				no(/* @__PURE__ */ I(i) ? i : F(i), t, n);
			}
		} else for (let r = 0; r < e.length; r++) no(e[r], t, n);
	} else if (p(e) || f(e)) e.forEach((e) => {
		no(e, t, n);
	});
	else if (C(e)) {
		for (let r in e) no(e[r], t, n);
		let r = /* @__PURE__ */ P(e);
		for (let i of Object.getOwnPropertySymbols(r)) Object.prototype.propertyIsEnumerable.call(r, i) && no(e[i], t, n);
	}
	return e;
}
// node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
function ro(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		ao(e, t, n);
	}
}
function io(e, t, n, r) {
	if (h(e)) {
		let i = ro(e, t, n, r);
		return i && y(i) && i.catch((e) => {
			ao(e, t, n, void 0, !0);
		}), i;
	}
	if (d(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(io(e[a], t, n, r));
		return i;
	}
}
function ao(e, t, n, r = !0, i = !1) {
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
			pn(), ro(o, null, 10, [
				e,
				a,
				s
			]), mn();
			return;
		}
	}
	oo(e, n, a, r, s);
}
function oo(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var z = [], so = -1, co = [], lo = null, uo = 0, fo = /* @__PURE__ */ Promise.resolve(), po = null;
function mo(e) {
	let t = po || fo;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function ho(e) {
	if (!(e.flags & 1)) {
		let t = ns(e), n = z[z.length - 1];
		!n || !(e.flags & 2) && t >= ns(n) ? z.push(e) : z.splice(function(e) {
			let t = so + 1, n = z.length;
			for (; t < n;) {
				let r = t + n >>> 1, i = z[r], a = ns(i);
				a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
			}
			return t;
		}(t), 0, e), e.flags |= 1, go();
	}
}
function go() {
	po ||= fo.then(rs);
}
function _o(e, t, n, r = so + 1) {
	for (; r < z.length; r++) {
		let n = z[r];
		if (n && n.flags & 2) {
			if (e && n.id !== e.uid || t !== void 0 && !(n.id >= t)) continue;
			z.splice(r, 1), r = e ? r - 1 : so, n.flags & 4 && (n.flags &= -2), n(), n.flags & 4 || (n.flags &= -2);
		}
	}
}
function es(e, t, n = 0) {
	if (co.length) {
		let e = co, r = 0;
		if (t) {
			e = [];
			for (let i = 0; i < co.length; i++) {
				let a = co[i];
				(a.i === void 0 ? t.has(a) : !a.i || a.i.uid < n) ? co[r++] = a : e.push(a);
			}
		}
		let i = [...new Set(e)].sort((e, t) => ns(e) - ns(t));
		if (co.length = r, lo) {
			for (let e = 0; e < i.length; e++) lo.push(i[e]);
			return;
		}
		for (lo = i, uo = 0; uo < lo.length; uo++) {
			let e = lo[uo];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		lo = null, uo = 0;
	}
}
var ts = !1, ns = (e) => e.id == null ? e.flags & 2 ? -1 : 1e400 : e.id;
function rs(e) {
	try {
		for (so = 0; so < z.length; so++) {
			let e = z[so];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), ro(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; so < z.length; so++) {
			let e = z[so];
			e && (e.flags &= -2);
		}
		so = -1, z.length = 0, es(e), po = null, (z.length || co.length) && rs(e);
	}
}
var B = null, is = null;
function as(e) {
	let t = B;
	return B = e, is = e && e.type.__scopeId || null, t;
}
function os(e, t = B, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && up(-1);
		let i = as(t), a = sp.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = sp.length; e > a; e--) cp();
			as(i), r._d && up(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function ss(e, t) {
	if (B === null) return e;
	let n = th(B), r = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let i = t[e], a = i[0], o = i[1], s = i[2], c = i[3] === void 0 ? T : i[3];
		a && (h(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && no(o), r.push({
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
function cs(e, t, n, r) {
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
		u && (pn(), io(u, n, 8, [
			e.el,
			l,
			i,
			t
		]), mn());
	}
}
function ls(e, t) {
	if (Z) {
		let n = Z.provides, r = Z.parent && Z.parent.provides;
		r === n && (n = Z.provides = Object.create(r)), n[e] = t;
	}
}
function us(e, t, n = !1) {
	let r = sm();
	if (r || td) {
		let i = td ? td._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && h(t) ? t.call(r && r.proxy) : t;
	}
}
var ds = /* @__PURE__ */ Symbol.for("v-scx"), fs = () => us(ds);
function ps(e, t, n) {
	return ms(e, t, n);
}
function ms(e, t, n = T) {
	let { immediate: r, deep: i, flush: a, once: o } = n, c = s({}, n), l = t && r || !t && a !== "post", u;
	if (pm) {
		if (a === "sync") {
			let e = fs();
			u = e.__watcherHandles ||= [];
		} else if (!l) {
			let e = () => {};
			return e.stop = ai, e.resume = ai, e.pause = ai, e;
		}
	}
	let d = Z, f;
	if (d && ft() !== d.scope) {
		if (d.scope.active) {
			let e = d.scope.run(() => new dt());
			e.run(() => pt(() => Promise.resolve().then(() => {
				d = null, f && (f.i = null);
			}))), c.onStop = () => e.stop();
		} else d = null;
	}
	c.call = (e, t, n) => io(e, d, t, n);
	let p = !1;
	a === "post" ? c.scheduler = (e) => {
		e.i = d, H(e, d && d.suspense);
	} : a !== "sync" && (p = !0, c.scheduler = (e, t) => {
		t ? e() : ho(e);
	}), c.augmentJob = (e) => {
		f = e, t && (e.flags |= 4), p && (e.flags |= 2, d && (e.id = d.uid, e.i = d));
	};
	let m = to(e, t, c);
	return pm && (u ? u.push(m) : l && m()), m;
}
function hs(e, t, n) {
	let r = this.proxy, i = g(e) ? e.includes(".") ? gs(r, e) : () => r[e] : e.bind(r, r), a;
	h(t) ? a = t : (a = t.handler, n = t);
	let o = um(this), s = ms(i, a.bind(r), n);
	return o(), s;
}
function gs(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var _s = /* @__PURE__ */ Symbol("_vte"), ec = (e) => e.__isTeleport, tc = /* @__PURE__ */ Symbol("_leaveCb");
function nc(e) {
	if (!pc(e)) return ec(e.type) && e.children ? function(e) {
		let t = e[0];
		if (e.length > 1) {
			for (let n of e) if (n.type !== ap) {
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
function rc(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		rc(ec(n.type) && nc(n) || n, t);
	} else if (e.shapeFlag & 128) {
		let n = e.suspense;
		if (n) {
			let e = n.isHydrating ? n.pendingBranch : n.activeBranch;
			e && rc(e, t.clone(e));
		} else e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback);
	} else if (e.transition = t, e.type === U && d(e.children)) {
		let n = cd(e.children, !1);
		n && rc(n, t);
	}
}
function ic(e) {
	if (e.component) return ic(e.component.subTree);
	if (e.type === U) {
		let t = d(e.children) && cd(e.children, !1);
		return t ? ic(t) : void 0;
	}
	if (e.type !== ap) return e;
}
// @__NO_SIDE_EFFECTS__
function ac(e, t) {
	return h(e) ? /* @__PURE__ */ s({ name: e.name }, t, { setup: e }) : e;
}
function oc() {
	let e = sm();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function sc(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function cc(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var lc = /* @__PURE__ */ new WeakMap();
function uc(e, t, n, r, a = !1) {
	if (d(e)) {
		e.forEach((e, i) => uc(e, t && (d(t) ? t[i] : t), n, r, a));
		return;
	}
	if (fc(r) && !a) {
		r.shapeFlag & 512 && r.type.__asyncResolved && r.component.subTree.component && uc(e, t, n, r.component.subTree);
		return;
	}
	let o = r.shapeFlag & 4 ? th(r.component) : r.el, s = a ? null : o, { i: l, r: f } = e, p = t && t.r, m = l.refs === T ? l.refs = {} : l.refs, _ = l.setupState, v = /* @__PURE__ */ P(_), y = _ === T ? i : (e) => !cc(m, e) && u(v, e), b = (e, t) => !(t && cc(m, t));
	if (p != null && p !== f && (dc(t), g(p) ? (m[p] = null, y(p) && (_[p] = null)) : /* @__PURE__ */ I(p) && (b(p, t.k) && (p.value = null), t.k && (m[t.k] = null))), h(f)) ro(f, l, 12, [s, m]);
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
					i(), lc.delete(e);
				};
				t.id = -1, lc.set(e, t), H(t, n);
			} else dc(e), i();
		}
	}
}
function dc(e) {
	let t = lc.get(e);
	t && (t.flags |= 8, lc.delete(e));
}
ue().requestIdleCallback, ue().cancelIdleCallback;
var fc = (e) => !!e.type.__asyncLoader, pc = (e) => e.type.__isKeepAlive;
function mc(e, t) {
	gc(e, "a", t);
}
function hc(e, t) {
	gc(e, "da", t);
}
function gc(e, t, n = Z) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (el(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) pc(e.parent.vnode) && _c(r, t, n, e), e = e.parent;
	}
}
function _c(e, t, n, r) {
	let i = el(t, e, r, !0), a = el("um", () => c(r[t], i), n);
	a.flags = 16;
}
function el(e, t, n = Z, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			pn();
			let i = um(n), a = io(t, n, e, r);
			return i(), mn(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var tl = (e) => (t, n = Z) => {
	pm && e !== "sp" || el(e, (...e) => t(...e), n);
}, nl = tl("bm"), rl = tl("m"), il = tl("bu"), al = tl("u"), ol = tl("bum"), sl = tl("um"), cl = tl("sp"), ll = tl("rtg"), ul = tl("rtc");
function dl(e, t = Z) {
	el("ec", e, t);
}
var fl = "components", pl = /* @__PURE__ */ Symbol.for("v-ndc");
function ml(e, t, n = !0, r = !1) {
	let i = B || Z;
	if (i) {
		let n = i.type;
		if (e === fl) {
			let e = nh(n, !1);
			if (e && (e === t || e === E(t) || e === D(E(t)))) return n;
		}
		let a = hl(i[e] || n[e], t) || hl(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function hl(e, t) {
	return e && (e[t] || e[E(t)] || e[D(E(t))]);
}
function gl(e, t, n, r) {
	let i, a = n && n[r], o = d(e);
	if (o || g(e)) {
		let n = o && /* @__PURE__ */ oa(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ N(e), s = /* @__PURE__ */ sa(e), e = cr(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? la(F(e[n])) : F(e[n]) : e[n], n, void 0, a && a[n]);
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
function _l(e) {
	return e.some((e) => !pp(e) || !(e.type === ap || e.type === U && !_l(e.children))) ? e : null;
}
var eu = (e) => e ? fm(e) ? th(e) : eu(e.parent) : null, tu = /* @__PURE__ */ s(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => eu(e.parent),
	$root: (e) => eu(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => uu(e),
	$forceUpdate: (e) => e.f ||= () => {
		ho(e.update);
	},
	$nextTick: (e) => e.n ||= mo.bind(e.proxy),
	$watch: (e) => hs.bind(e)
}), nu = (e, t) => e !== T && !e.__isScriptSetup && u(e, t), ru = {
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
			else if (nu(r, t)) return o[t] = 1, r[t];
			else if (i !== T && u(i, t)) return o[t] = 2, i[t];
			else if (u(a, t)) return o[t] = 3, a[t];
			else if (n !== T && u(n, t)) return o[t] = 4, n[t];
			else au && (o[t] = 0);
		}
		let l = tu[t], d, f;
		if (l) return t === "$attrs" && M(e.attrs, "get", ""), l(e);
		if ((d = s.__cssModules) && (d = d[t])) return d;
		if (n !== T && u(n, t)) return o[t] = 4, n[t];
		if (f = c.config.globalProperties, u(f, t)) return f[t];
	},
	set({ _: e }, t, n) {
		let { data: r, setupState: i, ctx: a } = e;
		return nu(i, t) ? (i[t] = n, !0) : r !== T && u(r, t) ? (r[t] = n, !0) : u(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (a[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: r, appContext: i, props: a, type: o } }, s) {
		let c;
		return !!(n[s] || e !== T && s[0] !== "$" && u(e, s) || nu(t, s) || u(a, s) || u(r, s) || u(tu, s) || u(i.config.globalProperties, s) || (c = o.__cssModules) && c[s]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? u(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
};
function iu(e) {
	return d(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
var au = !0;
function ou(e) {
	let t = uu(e), n = e.proxy, r = e.ctx;
	au = !1, t.beforeCreate && cu(t.beforeCreate, e, "bc");
	let { data: i, computed: a, methods: o, watch: s, provide: c, inject: l, created: u, beforeMount: f, mounted: p, beforeUpdate: m, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: x, destroyed: S, unmounted: C, render: w, renderTracked: ee, renderTriggered: te, errorCaptured: T, serverPrefetch: ne, expose: E, inheritAttrs: re, components: ie, directives: D, filters: ae } = t;
	if (l && su(l, r, null), o) for (let e in o) {
		let t = o[e];
		h(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		v(t) && (e.data = /* @__PURE__ */ ra(t));
	}
	if (au = !0, a) for (let e in a) {
		let t = a[e], i = Q({
			get: h(t) ? t.bind(n, n) : h(t.get) ? t.get.bind(n, n) : ai,
			set: !h(t) && h(t.set) ? t.set.bind(n) : ai
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (s) for (let e in s) lu(s[e], r, n, e);
	if (c) {
		let e = h(c) ? c.call(n) : c;
		Reflect.ownKeys(e).forEach((t) => {
			ls(t, e[t]);
		});
	}
	function O(e, t) {
		d(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (u && cu(u, e, "c"), O(nl, f), O(rl, p), O(il, m), O(al, g), O(mc, _), O(hc, y), O(dl, T), O(ul, ee), O(ll, te), O(ol, x), O(sl, C), O(cl, ne), d(E)) {
		if (E.length) {
			let t = e.exposed ||= {};
			E.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	w && e.render === ai && (e.render = w), re != null && (e.inheritAttrs = re), ie && (e.components = ie), D && (e.directives = D), ne && sc(e);
}
function su(e, t, n = ai) {
	d(e) && (e = mu(e));
	for (let n in e) {
		let r = e[n], i;
		i = v(r) ? "default" in r ? us(r.from || n, r.default, !0) : us(r.from || n) : us(r), /* @__PURE__ */ I(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function cu(e, t, n) {
	io(d(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function lu(e, t, n, r) {
	let i = r.includes(".") ? gs(n, r) : () => n[r];
	if (g(e)) {
		let n = t[e];
		h(n) && ps(i, n);
	} else if (h(e)) ps(i, e.bind(n));
	else if (v(e)) {
		if (d(e)) e.forEach((e) => lu(e, t, n, r));
		else {
			let r = h(e.handler) ? e.handler.bind(n) : t[e.handler];
			h(r) && ps(i, r, e);
		}
	}
}
function uu(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => du(c, e, o, !0)), du(c, t, o)), v(t) && a.set(t, c), c;
}
function du(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && du(e, a, n, !0), i && i.forEach((t) => du(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = fu[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var fu = {
	data: pu,
	props: gu,
	emits: gu,
	methods: hu,
	computed: hu,
	beforeCreate: V,
	created: V,
	beforeMount: V,
	mounted: V,
	beforeUpdate: V,
	updated: V,
	beforeDestroy: V,
	beforeUnmount: V,
	destroyed: V,
	unmounted: V,
	activated: V,
	deactivated: V,
	errorCaptured: V,
	serverPrefetch: V,
	components: hu,
	directives: hu,
	watch: function(e, t) {
		if (!e) return t;
		if (!t) return e;
		let n = s(/* @__PURE__ */ Object.create(null), e);
		for (let r in t) n[r] = V(e[r], t[r]);
		return n;
	},
	provide: pu,
	inject: function(e, t) {
		return hu(mu(e), mu(t));
	}
};
function pu(e, t) {
	return t ? e ? function() {
		return s(h(e) ? e.call(this, this) : e, h(t) ? t.call(this, this) : t);
	} : t : e;
}
function mu(e) {
	if (d(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function V(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function hu(e, t) {
	return e ? s(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function gu(e, t) {
	return e ? d(e) && d(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : s(/* @__PURE__ */ Object.create(null), iu(e), iu(t ?? {})) : t;
}
function _u() {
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
var ed = 0, td = null, nd = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${E(t)}Modifiers`] || e[`${ie(t)}Modifiers`];
function rd(e, t, ...n) {
	if (e.isUnmounted) return;
	let r = e.vnode.props || T, i = n, a = t.startsWith("update:"), o = a && nd(r, t.slice(7));
	o && (o.trim && (i = n.map((e) => g(e) ? e.trim() : e)), o.number && (i = i.map(ce)));
	let s, c = r[s = ae(t)] || r[s = ae(E(t))];
	!c && a && (c = r[s = ae(ie(t))]), c && io(c, e, 6, i);
	let l = r[s + "Once"];
	if (l) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[s]) return;
		e.emitted[s] = !0, io(l, e, 6, i);
	}
}
var id = /* @__PURE__ */ new WeakMap();
function ad(e, t, n = !1) {
	let r = n ? id : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, c = !1;
	if (!h(e)) {
		let r = (e) => {
			let n = ad(e, t, !0);
			n && (c = !0, s(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !c ? (v(e) && r.set(e, null), null) : (d(a) ? a.forEach((e) => o[e] = null) : s(o, a), v(e) && r.set(e, o), o);
}
function od(e, t) {
	return !e || !a(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), u(e, t[0].toLowerCase() + t.slice(1)) || u(e, ie(t)) || u(e, t));
}
function sd(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: s, attrs: c, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = as(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r;
			v = em(u.call(e, e, d, f, m, p, h)), y = c;
		} else {
			let e = t;
			v = em(e.length > 1 ? e(f, {
				attrs: c,
				slots: s,
				emit: l
			}) : e(f, null)), y = t.props ? c : ld(c);
		}
	} catch (t) {
		sp.length = 0, ao(t, e, 1), v = J(ap);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(o) && (y = ud(y, a)), b = _p(b, y, !1, !0));
	}
	return n.dirs && (b = _p(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && rc(ec(b.type) && nc(b) || b, n.transition), v = b, as(_), v;
}
function cd(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (pp(r)) {
			if (r.type !== ap || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var ld = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || a(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, ud = (e, t) => {
	let n = {};
	for (let r in e) o(r) && r.slice(9) in t || (n[r] = e[r]);
	return n;
};
function dd(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (!u(e, a) || fd(t, e, a) && !od(n, a)) return !0;
	}
	return !1;
}
function fd(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && v(r) && v(i) ? !at(r, i) : r !== i;
}
function pd({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var md = {}, hd = () => Object.create(md), gd = (e) => Object.getPrototypeOf(e) === md;
function _d(e, t, n, r = !1) {
	let i = {}, a = hd();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), ef(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ function(e) {
		return aa(e, !1, li, hi, ea);
	}(i) : e.type.props ? i : a, e.attrs = a;
}
function ef(e, t, n, r) {
	let [i, a] = e.propsOptions, o = !1, s;
	if (t) for (let c in t) {
		if (ee(c)) continue;
		let l = t[c], d;
		i && u(i, d = E(c)) ? !a || !a.includes(d) ? n[d] = l : (s ||= {})[d] = l : od(e.emitsOptions, c) || c in r && l === r[c] || (r[c] = l, o = !0);
	}
	if (a) {
		let t = /* @__PURE__ */ P(n), r = s || T;
		for (let o = 0; o < a.length; o++) {
			let s = a[o];
			n[s] = tf(i, t, s, r[s], e, !u(r, s));
		}
	}
	return o;
}
function tf(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = u(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && h(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = um(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === ie(n)) && (r = !0));
	}
	return r;
}
var nf = /* @__PURE__ */ new WeakMap();
function rf(e, t, n = !1) {
	let r = n ? nf : t.propsCache, i = r.get(e);
	if (i) return i;
	let a = e.props, o = {}, c = [], l = !1;
	if (!h(e)) {
		let r = (e) => {
			l = !0;
			let [n, r] = rf(e, t, !0);
			s(o, n), r && c.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!a && !l) return v(e) && r.set(e, _e), _e;
	if (d(a)) for (let e = 0; e < a.length; e++) {
		let t = E(a[e]);
		af(t) && (o[t] = T);
	}
	else if (a) for (let e in a) {
		let t = E(e);
		if (af(t)) {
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
function af(e) {
	return e[0] !== "$" && !ee(e);
}
var of = (e) => e === "_" || e === "_ctx" || e === "$stable", sf = (e) => d(e) ? e.map(em) : [em(e)], cf = (e, t, n) => {
	if (t._n) return t;
	let r = os((...e) => sf(t(...e)), n);
	return r._c = !1, r;
}, lf = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (of(n)) continue;
		let i = e[n];
		if (h(i)) t[n] = cf(n, i, r);
		else if (i != null) {
			let e = sf(i);
			t[n] = () => e;
		}
	}
}, uf = (e, t) => {
	let n = sf(t);
	e.slots.default = () => n;
}, df = (e, t, n) => {
	for (let r in t) (n || !of(r)) && (e[r] = t[r]);
}, ff = (e, t, n) => {
	let r = e.slots = hd();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (df(r, t, n), n && se(r, "_", e, !0)) : lf(t, r);
	} else t && uf(e, t);
}, pf = (e, t, n) => {
	let { vnode: r, slots: i } = e, a = !0, o = T;
	if (r.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? a = !1 : df(i, t, n) : (a = !t.$stable, lf(t, i)), o = t;
	} else t && (uf(e, t), o = { default: 1 });
	if (a) for (let e in i) !of(e) && o[e] == null && delete i[e];
}, H = function(e, t) {
	t && t.pendingBranch ? d(e) ? t.effects.push(...e) : t.effects.push(e) : function(e) {
		if (!d(e)) lo && e.id === -1 ? lo.splice(uo + 1, 0, e) : e.flags & 1 || (co.push(e), e.flags |= 1);
		else for (let t = 0; t < e.length; t++) co.push(e[t]);
		go();
	}(e);
};
function mf({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function hf({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function gf(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (d(r) && d(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = tm(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && gf(t, a)), a.type === ip && (a.patchFlag === -1 && (a = i[e] = tm(a)), a.el = t.el), a.type === op && (a = i[e] = tm(a), a.el = t.el, a.anchor = t.anchor), a.type === ap && !a.el && (a.el = t.el);
	}
}
function _f(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : _f(t);
}
function ep(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function tp(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	if (t) return tp(t.subTree);
	let n = e.suspense;
	return n && n.activeBranch ? tp(n.activeBranch) : null;
}
var np = (e) => e.__isSuspense, rp = /* @__PURE__ */ Symbol("_deferredEnter"), U = /* @__PURE__ */ Symbol.for("v-fgt"), ip = /* @__PURE__ */ Symbol.for("v-txt"), ap = /* @__PURE__ */ Symbol.for("v-cmt"), op = /* @__PURE__ */ Symbol.for("v-stc"), sp = [], W = null;
function G(e = !1) {
	sp.push(W = e ? null : []);
}
function cp() {
	sp.pop(), W = sp[sp.length - 1] || null;
}
var lp = 1;
function up(e, t = !1) {
	lp += e, e < 0 && W && t && (W.hasOnce = !0);
}
function dp(e) {
	return e.dynamicChildren = lp > 0 ? W || _e : null, cp(), lp > 0 && W && W.push(e), e;
}
function K(e, t, n, r, i, a) {
	return dp(q(e, t, n, r, i, a, !0));
}
function fp(e, t, n, r, i) {
	return dp(J(e, t, n, r, i, !0));
}
function pp(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function mp(e, t) {
	return e.type === t.type && e.key === t.key;
}
var hp = ({ key: e }) => e ?? null, gp = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : g(e) || /* @__PURE__ */ I(e) || h(e) ? {
	i: B,
	r: e,
	k: t,
	f: !!n
} : e);
function q(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && hp(t),
		ref: t && gp(t),
		scopeId: is,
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
	return s ? (nm(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= g(n) ? 8 : 16), lp > 0 && !o && W && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && W.push(c), c;
}
var J = function(e, t = null, n = null, r = 0, i = null, a = !1) {
	var o;
	if (e && e !== pl || (e = ap), pp(e)) {
		let r = _p(e, t, !0);
		if (n && nm(r, n), lp > 0 && !a && W) {
			let t = r.shapeFlag & 6 ? W.indexOf(e) : -1;
			t > -1 ? W[t] = r : W.push(r);
		}
		return r.patchFlag = -2, r;
	}
	if (o = e, h(o) && "__vccOpts" in o && (e = e.__vccOpts), t) {
		t = function(e) {
			return e ? /* @__PURE__ */ ca(e) ? s({}, e) : gd(e) ? s({}, e[_m] || e) : e : null;
		}(t);
		let { class: e, style: n } = t;
		e && !g(e) && (t.class = ge(e)), v(n) && (/* @__PURE__ */ ca(n) && !d(n) && (n = s({}, n)), t.style = de(n));
	}
	let c = g(e) ? 1 : np(e) ? 128 : ec(e) ? 64 : v(e) ? 4 : h(e) ? 2 : 0;
	return q(e, t, n, r, i, c, a, !0);
};
function _p(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? rm(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && hp(l),
		ref: t && t.ref ? n && a ? d(a) ? a.concat(gp(t)) : [a, gp(t)] : gp(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && _p(e.ssContent),
		ssFallback: e.ssFallback && _p(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && rc(u, c.clone(u)), u;
}
function Y(e = " ", t = 0) {
	return J(ip, null, e, t);
}
function X(e = "", t = !1) {
	return t ? (G(), fp(ap, null, e)) : J(ap, null, e);
}
function em(e) {
	return e == null || typeof e == "boolean" ? J(ap) : d(e) ? J(U, null, e.slice()) : pp(e) ? tm(e) : J(ip, null, String(e));
}
function tm(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : _p(e);
}
function nm(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (d(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), nm(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !gd(t) ? t._ctx = B : r === 3 && B && (B.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (h(t)) {
		if (r & 65) {
			nm(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: B
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [Y(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function rm(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = ge([t.class, r.class]));
		else if (e === "style") t.style = de([t.style, r.style]);
		else if (a(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(d(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !o(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function im(e, t, n, r = null) {
	io(e, t, 7, [n, r]);
}
var am = /* @__PURE__ */ _u(), om = 0, Z = null, sm = () => Z || B, cm, lm;
{
	let e = ue(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	cm = t("__VUE_INSTANCE_SETTERS__", (e) => Z = e), lm = t("__VUE_SSR_SETTERS__", (e) => pm = e);
}
var um = (e) => {
	let t = Z;
	return cm(e), e.scope.on(), () => {
		e.scope.off(), cm(t);
	};
}, dm = () => {
	Z && Z.scope.off(), cm(null);
};
function fm(e) {
	return e.vnode.shapeFlag & 4;
}
var pm = !1;
function mm(e, t = !1, n = !1) {
	t && lm(t);
	let { props: r, children: i } = e.vnode, a = fm(e);
	_d(e, r, a, t), ff(e, i, n || t);
	let o = a ? function(e, t) {
		let n = e.type;
		e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ru);
		let { setup: r } = n;
		if (r) {
			pn();
			let n = e.setupContext = r.length > 1 ? function(e) {
				return {
					attrs: new Proxy(e.attrs, eh),
					slots: e.slots,
					emit: e.emit,
					expose: (t) => {
						e.exposed = t || {};
					}
				};
			}(e) : null, i = um(e), a = ro(r, e, 0, [e.props, n]), o = y(a);
			if (mn(), i(), (o || e.sp) && !fc(e) && sc(e), o) {
				if (a.then(dm, dm), t) return a.then((n) => {
					lm(!0);
					try {
						hm(e, n, t);
					} finally {
						lm(!1);
					}
				}).catch((t) => {
					ao(t, e, 0, void 0, !0), e.ssrRender = (e, t) => t("<!---->");
				});
				e.asyncDep = a;
			} else hm(e, a, t);
		} else gm(e, t);
	}(e, t) : void 0;
	return t && lm(!1), o;
}
function hm(e, t, n) {
	h(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : v(t) && (e.setupState = fa(t)), gm(e, n);
}
function gm(e, t, n) {
	let r = e.type;
	e.render ||= r.render || ai;
	{
		let t = um(e);
		pn();
		try {
			ou(e);
		} finally {
			mn(), t();
		}
	}
}
var _m = /* @__PURE__ */ Symbol(), eh = { get(e, t) {
	return M(e, "get", ""), t === _m ? e : e[t];
} };
function th(e) {
	var t;
	return e.exposed ? e.exposeProxy ||= new Proxy(fa((t = e.exposed, !u(t, "__v_skip") && Object.isExtensible(t) && se(t, "__v_skip", !0), t)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in tu) return tu[n](e);
		},
		has(e, t) {
			return t in e || t in tu;
		}
	}) : e.proxy;
}
function nh(e, t = !0) {
	return h(e) ? e.displayName || e.name : e.name || t && e.__name;
}
var Q = (e, t) => /* @__PURE__ */ ma(e, t, pm), rh = "3.5.48", 
// node_modules/@vue/runtime-dom/dist/runtime-dom.esm-bundler.js
ih = void 0, ah = typeof window < "u" && window.trustedTypes;
if (ah) try {
	ih = /* @__PURE__ */ ah.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var oh = ih ? (e) => ih.createHTML(e) : (e) => e, sh = "http://www.w3.org/2000/svg", ch = "http://www.w3.org/1998/Math/MathML", lh = typeof document < "u" ? document : null, uh = lh && /* @__PURE__ */ lh.createElement("template"), dh = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? lh.createElementNS(sh, e) : t === "mathml" ? lh.createElementNS(ch, e) : n ? lh.createElement(e, { is: n }) : lh.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => lh.createTextNode(e),
	createComment: (e) => lh.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => lh.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			uh.innerHTML = oh(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = uh.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, fh = /* @__PURE__ */ Symbol("_vtc"), ph = /* @__PURE__ */ Symbol("_vod"), mh = /* @__PURE__ */ Symbol("_vsh"), hh = /* @__PURE__ */ Symbol(""), gh = /(?:^|;)\s*display\s*:/, _h = /\s*!important$/;
function eg(e, t, n) {
	if (d(n)) n.forEach((n) => eg(e, t, n));
	else if (n ??= "", t.startsWith("--")) _h.test(n) ? e.setProperty(t, n.replace(_h, ""), "important") : e.setProperty(t, n);
	else {
		let r = function(e, t) {
			let n = ng[t];
			if (n) return n;
			let r = E(t);
			if (r !== "filter" && r in e) return ng[t] = r;
			r = D(r);
			for (let n = 0; n < tg.length; n++) {
				let i = tg[n] + r;
				if (i in e) return ng[t] = i;
			}
			return t;
		}(e, t);
		_h.test(n) ? e.setProperty(ie(r), n.replace(_h, ""), "important") : e[r] = n;
	}
}
var tg = [
	"Webkit",
	"Moz",
	"ms"
], ng = {};
function rg(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && g(r) && n === r;
}
var ig = "http://www.w3.org/1999/xlink";
function ag(e, t, n, r, i, a = et(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ig, t.slice(6, t.length)) : e.setAttributeNS(ig, t, n) : n == null || a && !tt(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : _(n) ? String(n) : n);
}
function og(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? oh(n) : n);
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
		r === "boolean" ? n = tt(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function sg(e, t, n, r) {
	e.addEventListener(t, n, r);
}
var cg = /* @__PURE__ */ Symbol("_vei");
function lg(e, t, n, r, i = null) {
	let a = e[cg] || (e[cg] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = function(e) {
			let t, n;
			for (; (n = e.match(ug)) && !dg.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
			return [e[2] === ":" ? e.slice(3) : ie(e.slice(2)), t];
		}(t);
		r ? sg(e, n, a[t] = function(e, t) {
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
						e && io(e, t, 5, a);
					}
				} else io(r, t, 5, [e]);
			};
			return n.value = e, n.attached = mg(), n;
		}(r, i), s) : o && (function(e, t, n, r) {
			e.removeEventListener(t, n, r);
		}(e, n, o, s), a[t] = void 0);
	}
}
var ug = /(Once|Passive|Capture)$/, dg = /^on:?(?:Once|Passive|Capture)$/, fg = 0, pg = /* @__PURE__ */ Promise.resolve(), mg = () => fg ||= (pg.then(() => fg = 0), Date.now()), hg = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, gg = (e, t, n, r, i, s) => {
	let c = i === "svg";
	t === "class" ? function(e, t, n) {
		let r = e[fh];
		r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
	}(e, r, c) : t === "style" ? function(e, t, n) {
		let r = e.style, i = g(n), a = !1;
		if (n && !i) {
			if (t) {
				if (g(t)) for (let e of t.split(";")) {
					let t = e.slice(0, e.indexOf(":")).trim();
					n[t] ?? eg(r, t, "");
				}
				else for (let e in t) n[e] ?? eg(r, e, "");
			}
			for (let i in n) {
				i === "display" && (a = !0);
				let o = n[i];
				o == null ? eg(r, i, "") : rg(e, i, !g(t) && t ? t[i] : void 0, o) || eg(r, i, o);
			}
		} else if (i) {
			if (t !== n) {
				let e = r[hh];
				e && (n += ";" + e), r.cssText = n, a = gh.test(n);
			}
		} else t && e.removeAttribute("style");
		ph in e && (i && t === n || (e[ph] = a ? r.display : ""), e[mh] && (r.display = "none"));
	}(e, n, r) : a(t) ? o(t) || lg(e, t, n, r, s) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : function(e, t, n, r) {
		if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && hg(t) && h(n));
		if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
		if (t === "width" || t === "height") {
			let t = e.tagName;
			if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
		}
		return hg(t) && g(n) ? !1 : t in e;
	}(e, t, r, c)) ? (og(e, t, r), e.tagName.includes("-") || t !== "value" && t !== "checked" && t !== "selected" || ag(e, t, r, c, s, t !== "value")) : e._isVueCE && (function(e, t) {
		let n = e._def.props;
		if (!n) return !1;
		let r = E(t);
		return Array.isArray(n) ? n.some((e) => E(e) === r) : Object.keys(n).some((e) => E(e) === r);
	}(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !g(r))) ? og(e, E(t), r, s, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), ag(e, t, r, c));
}, _g = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return d(t) ? (e) => oe(t, e) : t;
};
function e_(e) {
	e.target.composing = !0;
}
function t_(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var n_ = /* @__PURE__ */ Symbol("_assign"), r_ = /* @__PURE__ */ Symbol("_initialValue");
function i_(e, t, n) {
	return t && (e = e.trim()), n && (e = ce(e)), e;
}
var a_ = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[r_] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[r_] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[n_] = _g(i);
		let a = r || i.props && i.props.type === "number";
		sg(e, t ? "change" : "input", (t) => {
			t.target.composing || e[n_](i_(e.value, n, a));
		}), (n || a) && sg(e, "change", () => {
			e.value = i_(e.value, n, a);
		}), t || (sg(e, "compositionstart", e_), sg(e, "compositionend", t_), sg(e, "change", t_));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[r_];
		delete e[r_], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[n_](i_(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[n_] = _g(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ce(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, o_ = {
	deep: !0,
	created(e, t, n) {
		e[n_] = _g(n), sg(e, "change", () => {
			let t = e._modelValue, n = d_(e), r = e.checked, i = e[n_];
			if (d(t)) {
				let e = ot(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (p(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(f_(e, r));
		});
	},
	mounted: s_,
	beforeUpdate(e, t, n) {
		e[n_] = _g(n), s_(e, t, n);
	}
};
function s_(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (d(t)) i = ot(t, r.props.value) > -1;
	else if (p(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = at(t, f_(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var c_ = {
	created(e, { value: t }, n) {
		e.checked = at(t, n.props.value), e[n_] = _g(n), sg(e, "change", () => {
			e[n_](d_(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[n_] = _g(r), t !== n && (e.checked = at(t, r.props.value));
	}
}, l_ = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, sg(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ce(d_(e)) : d_(e)), r = e.multiple, i = r ? p(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? d(i) ? t.slice() : t : i];
			try {
				e[n_](i);
			} finally {
				mo(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[n_] = _g(r);
	},
	mounted(e, { value: t, modifiers: { number: n } }) {
		u_(e, t, n);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[n_] = _g(n);
	},
	updated(e, { value: t, modifiers: { number: n } }) {
		let r = e._pendingValue;
		e._pendingValue = void 0, r && r[0] === e.multiple && function(e, t, n) {
			if (!n || d(e)) return at(e, t);
			if (p(e)) {
				if (e.size !== t.length) return !1;
				for (let n of t) if (!e.has(n)) return !1;
				return !0;
			}
			return !1;
		}(t, r[1], r[0]) || u_(e, t, n);
	}
};
function u_(e, t, n = !1) {
	let r = e.multiple, i = d(t);
	if (!r || i || p(t)) {
		for (let a = 0, o = e.options.length; a < o; a++) {
			let o = e.options[a], s = d_(o);
			if (r) {
				if (i) {
					let e = typeof s;
					o.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(s)) : ot(t, s) > -1;
				} else o.selected = t.has(s) || n && typeof s == "string" && t.has(ce(s));
			} else if (at(d_(o), t)) {
				e.selectedIndex !== a && (e.selectedIndex = a);
				return;
			}
		}
		!r && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function d_(e) {
	return "_value" in e ? e._value : e.value;
}
function f_(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var p_ = {
	created(e, t, n) {
		m_(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		m_(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		m_(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		m_(e, t, n, r, "updated");
	}
};
function m_(e, t, n, r, i) {
	let a = function(e, t) {
		switch (e) {
			case "SELECT": return l_;
			case "TEXTAREA": return a_;
			default: switch (t) {
				case "checkbox": return o_;
				case "radio": return c_;
				default: return a_;
			}
		}
	}(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
var h_ = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], g_ = {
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
	exact: (e, t) => h_.some((n) => e[`${n}Key`] && !t.includes(n))
}, __ = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = g_[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, e1 = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, t1 = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join("."), i = n[r];
	if (i) return i;
	let a = t.some((e) => e === "left" || e === "right");
	return n[r] = ((n) => {
		if (!("key" in n)) return a ? e(n) : void 0;
		let r = ie(n.key);
		if (t.some((e) => e === r || e1[e] === r)) return e(n);
	});
}, n1 = /* @__PURE__ */ s({ patchProp: gg }, dh), r1, i1 = ((...e) => {
	let t = (r1 ||= function(e) {
		return function(e, t) {
			let n = ue();
			n.__VUE__ = !0;
			let { insert: r, remove: i, patchProp: a, createElement: o, createText: c, createComment: l, setText: d, setElementText: f, parentNode: p, nextSibling: m, setScopeId: g = ai, insertStaticContent: _ } = e, y = (e, t, n, r = null, i = null, a = null, o = void 0, s = null, c = !!t.dynamicChildren) => {
				if (e === t) return;
				e && !mp(e, t) && (r = st(e), nt(e, i, a, !0), e = null), t.patchFlag === -2 && (c = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === _e && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
				let { type: l, ref: u, shapeFlag: d } = t;
				switch (l) {
					case ip:
						b(e, t, n, r);
						break;
					case ap:
						x(e, t, n, r);
						break;
					case op:
						e ?? S(t, n, r, o);
						break;
					case U:
						ce(e, t, n, r, i, a, o, s, c);
						break;
					default: d & 1 ? te(e, t, n, r, i, a, o, s, c) : d & 6 ? le(e, t, n, r, i, a, o, s, c) : (d & 64 || d & 128) && l.process(e, t, n, r, i, a, o, s, c, k);
				}
				u != null && i ? uc(u, e && e.ref, a, t || e, !t) : u == null && e && e.ref != null && uc(e.ref, null, a, e, !0);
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
				if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ne(t, n, r, i, a, o, s, c);
				else {
					let n = e.el && e.el._isVueCE ? e.el : null;
					try {
						n && n._beginPatch(), ae(e, t, i, a, o, s, c);
					} finally {
						n && n._endPatch();
					}
				}
			}, ne = (e, t, n, i, s, c, l, u) => {
				let d, p, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
				if (d = e.el = o(e.type, c, m && m.is, m), h & 8 ? f(d, e.children) : h & 16 && D(e.children, d, null, i, s, mf(e, c), l, u), _ && cs(e, null, i, "created"), re(d, e, e.scopeId, l, i), m) {
					for (let e in m) e !== "value" && !ee(e) && a(d, e, null, m[e], c, i);
					"value" in m && a(d, "value", null, m.value, c), (p = m.onVnodeBeforeMount) && im(p, i, e);
				}
				_ && cs(e, null, i, "beforeMount");
				let v = function(e, t) {
					return (!e || e && !e.pendingBranch) && t && !t.persisted;
				}(s, g);
				v ? g.beforeEnter(d) : g && !g.persisted && (d[rp] = !0), r(d, t, n), ((p = m && m.onVnodeMounted) || v || _) && H(() => {
					p && im(p, i, e), v && g.enter(d), _ && cs(e, null, i, "mounted");
				}, s);
			}, re = (e, t, n, r, i) => {
				if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
				if (i) {
					let n = i.subTree;
					if (t === n || np(n.type) && (n.ssContent === t || n.ssFallback === t)) {
						let t = i.vnode;
						re(e, t, t.scopeId, t.slotScopeIds, i.parent);
					}
				}
			}, D = (e, t, n, r, i, a, o, s, c = 0) => {
				for (let l = c; l < e.length; l++) {
					let c = e[l] = s ? tm(e[l]) : em(e[l]);
					y(null, c, t, n, r, i, a, o, s);
				}
			}, ae = (e, t, n, r, i, o, s) => {
				let c = t.el = e.el, { patchFlag: l, dynamicChildren: u, dirs: d } = t;
				l |= e.patchFlag & 16;
				let p = e.props || T, m = t.props || T, h;
				if (n && hf(n, !1), (h = m.onVnodeBeforeUpdate) && im(h, n, t, e), d && cs(t, e, n, "beforeUpdate"), n && hf(n, !0), u && (!e.dynamicChildren || e.dynamicChildren.length !== u.length) && (l = 0, s = !1, u = null), (p.innerHTML && m.innerHTML == null || p.textContent && m.textContent == null) && f(c, ""), u ? O(e.dynamicChildren, u, c, n, r, mf(t, i), o) : s || he(e, t, c, null, n, r, mf(t, i), o, !1), l > 0) {
					if (l & 16) se(c, p, m, n, i);
					else if (l & 2 && p.class !== m.class && a(c, "class", null, m.class, i), l & 4 && a(c, "style", p.style, m.style, i), l & 8) {
						let e = t.dynamicProps;
						for (let t = 0; t < e.length; t++) {
							let r = e[t], o = p[r], s = m[r];
							(s !== o || r === "value") && a(c, r, o, s, i, n);
						}
					}
					l & 1 && e.children !== t.children && f(c, t.children);
				} else !s && u == null && se(c, p, m, n, i);
				((h = m.onVnodeUpdated) || d) && H(() => {
					h && im(h, n, t, e), d && cs(t, e, n, "updated");
				}, r);
			}, O = (e, t, n, r, i, a, o) => {
				for (let s = 0; s < t.length; s++) {
					let c = e[s], l = t[s], u = c.el || tp(c), d = u && (c.type === U || !mp(c, l) || c.shapeFlag & 198) ? p(u) : n;
					y(c, l, d, null, r, i, a, o, !0);
				}
			}, se = (e, t, n, r, i) => {
				if (t !== n) {
					if (t !== T) for (let o in t) !ee(o) && !(o in n) && a(e, o, t[o], null, i, r);
					for (let o in n) {
						if (ee(o)) continue;
						let s = n[o], c = t[o];
						s !== c && o !== "value" && a(e, o, c, s, i, r);
					}
					"value" in n && a(e, "value", t.value, n.value, i);
				}
			}, ce = (e, t, n, i, a, o, s, l, u) => {
				let d = t.el = e ? e.el : c(""), f = t.anchor = e ? e.anchor : c(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
				h && (l = l ? l.concat(h) : h), e == null ? (r(d, n, i), r(f, n, i), D(t.children || [], n, f, a, o, s, l, u)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (O(e.dynamicChildren, m, n, a, o, s, l), (t.key != null || a && t === a.subTree) && gf(e, t, !0)) : he(e, t, n, f, a, o, s, l, u);
			}, le = (e, t, n, r, i, a, o, s, c) => {
				t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : de(t, n, r, i, a, o, c) : fe(e, t, c);
			}, de = (e, t, n, r, i, a, o) => {
				let s = e.component = function(e, t, n) {
					let r = e.type, i = (t ? t.appContext : e.appContext) || am, a = {
						uid: om++,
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
						scope: new dt(!0),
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
						propsOptions: rf(r, i),
						emitsOptions: ad(r, i),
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
					return a.ctx = { _: a }, a.root = t ? t.root : a, a.emit = rd.bind(null, a), e.ce && e.ce(a), a;
				}(e, r, i);
				if (pc(e) && (s.ctx.renderer = k), mm(s, !1, o), s.asyncDep) {
					if (i && i.registerDep(s, pe, o, a), !e.el) {
						let r = s.subTree = J(ap);
						x(null, r, t, n), e.placeholder = r.el;
					}
				} else pe(s, e, t, n, i, a, o);
			}, fe = (e, t, n) => {
				let r = t.component = e.component;
				if (function(e, t, n) {
					let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
					if (t.dirs || t.transition) return !0;
					if (n && c >= 0) {
						if (c & 1024) return !0;
						if (c & 16) return r ? dd(r, o, l) : !!o;
						if (c & 8) {
							let e = t.dynamicProps;
							for (let t = 0; t < e.length; t++) {
								let n = e[t];
								if (fd(o, r, n) && !od(l, n)) return !0;
							}
						}
					} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || dd(r, o, l) : !!o;
					return !1;
				}(e, t, n)) {
					if (r.asyncDep && !r.asyncResolved) {
						t.el = e.el, t.placeholder = e.placeholder, me(r, t, n);
						return;
					}
					r.next = t, r.update();
				} else t.el = e.el, t.placeholder = e.placeholder, r.vnode = t;
			}, pe = (e, t, n, r, i, a, o) => {
				let s = () => {
					if (e.isMounted) {
						let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
						{
							let n = _f(e);
							if (n) {
								t && (t.el = c.el, me(e, t, o)), n.asyncDep.then(() => {
									let t = () => {
										e.job.flags & 8 || (i && i.pendingBranch ? H(t, i) : l());
									};
									t.flags = 48, H(t, i);
								});
								return;
							}
						}
						let u = t, d;
						hf(e, !1), t ? (t.el = c.el, me(e, t, o)) : t = c, n && oe(n), (d = t.props && t.props.onVnodeBeforeUpdate) && im(d, s, t, c), hf(e, !0);
						let f = sd(e), m = e.subTree;
						e.subTree = f, y(m, f, p(m.el || tp(m)), st(m), e, i, a), t.el = f.el, u === null && pd(e, f.el), r && H(r, i), (d = t.props && t.props.onVnodeUpdated) && H(() => im(d, s, t, c), i);
					} else {
						let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = fc(t);
						if (hf(e, !1), l && oe(l), !m && (o = c && c.onVnodeBeforeMount) && im(o, d, t), hf(e, !0), s && ut) {
							let t = () => {
								e.subTree = sd(e), ut(s, e.subTree, e, i, null);
							};
							m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
						} else {
							f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
							let o = e.subTree = sd(e);
							y(null, o, n, r, e, i, a), t.el = o.el;
						}
						if (u && H(u, i), !m && (o = c && c.onVnodeMounted)) {
							let e = t;
							H(() => im(o, d, e), i);
						}
						(t.shapeFlag & 256 || d && fc(d.vnode) && d.vnode.shapeFlag & 256) && e.a && H(e.a, i), e.isMounted = !0, t = n = r = null;
					}
				};
				e.scope.on();
				let c = e.effect = new ht(s);
				e.scope.off();
				let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
				u.i = e, u.id = e.uid, c.scheduler = () => ho(u), hf(e, !0), l();
			}, me = (e, t, n) => {
				t.component = e;
				let r = e.vnode.props;
				e.vnode = t, e.next = null, function(e, t, n, r) {
					let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ P(i), [c] = e.propsOptions, l = !1;
					if ((r || o > 0) && !(o & 16)) {
						if (o & 8) {
							let n = e.vnode.dynamicProps;
							for (let r = 0; r < n.length; r++) {
								let o = n[r];
								if (od(e.emitsOptions, o)) continue;
								let d = t[o];
								if (c) {
									if (u(a, o)) d !== a[o] && (a[o] = d, l = !0);
									else {
										let t = E(o);
										i[t] = tf(c, s, t, d, e, !1);
									}
								} else d !== a[o] && (a[o] = d, l = !0);
							}
						}
					} else {
						ef(e, t, i, a) && (l = !0);
						let r;
						for (let a in s) t && (u(t, a) || (r = ie(a)) !== a && u(t, r)) || (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = tf(c, s, a, void 0, e, !0)) : delete i[a]);
						if (a !== s) for (let e in a) t && u(t, e) || (delete a[e], l = !0);
					}
					l && or(e.attrs, "set", "");
				}(e, t.props, r, n), pf(e, t.children, n), pn(), _o(e), mn();
			}, he = (e, t, n, r, i, a, o, s, c = !1) => {
				let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: p, shapeFlag: m } = t;
				if (p > 0) {
					if (p & 128) {
						et(l, d, n, r, i, a, o, s, c);
						return;
					}
					if (p & 256) {
						ge(l, d, n, r, i, a, o, s, c);
						return;
					}
				}
				m & 8 ? (u & 16 && ot(l, i, a), d !== l && f(n, d)) : u & 16 ? m & 16 ? et(l, d, n, r, i, a, o, s, c) : ot(l, i, a, !0) : (u & 8 && f(n, ""), m & 16 && D(d, n, r, i, a, o, s, c));
			}, ge = (e, t, n, r, i, a, o, s, c) => {
				e ||= _e, t ||= _e;
				let l = e.length, u = t.length, d = Math.min(l, u), f = 0;
				for (; f < d; f++) {
					let r = t[f] = c ? tm(t[f]) : em(t[f]);
					y(e[f], r, n, null, i, a, o, s, c);
				}
				l > u ? ot(e, i, a, !0, !1, d) : D(t, n, r, i, a, o, s, c, d);
			}, et = (e, t, n, r, i, a, o, s, c) => {
				let l = 0, u = t.length, d = e.length - 1, f = u - 1;
				for (; l <= d && l <= f;) {
					let r = e[l], u = t[l] = c ? tm(t[l]) : em(t[l]);
					if (mp(r, u)) y(r, u, n, null, i, a, o, s, c);
					else break;
					l++;
				}
				for (; l <= d && l <= f;) {
					let r = e[d], l = t[f] = c ? tm(t[f]) : em(t[f]);
					if (mp(r, l)) y(r, l, n, null, i, a, o, s, c);
					else break;
					d--, f--;
				}
				if (l > d) {
					if (l <= f) {
						let e = f + 1, d = e < u ? t[e].el : r;
						for (; l <= f;) y(null, t[l] = c ? tm(t[l]) : em(t[l]), n, d, i, a, o, s, c), l++;
					}
				} else if (l > f) for (; l <= d;) nt(e[l], i, a, !0), l++;
				else {
					let p = l, m = l, h = /* @__PURE__ */ new Map();
					for (l = m; l <= f; l++) {
						let e = t[l] = c ? tm(t[l]) : em(t[l]);
						e.key != null && h.set(e.key, l);
					}
					let g, _ = 0, v = f - m + 1, b = !1, x = 0, S = Array(v);
					for (l = 0; l < v; l++) S[l] = 0;
					for (l = p; l <= d; l++) {
						let r = e[l], u;
						if (_ >= v) nt(r, i, a, !0);
						else {
							if (r.key != null) u = h.get(r.key);
							else for (g = m; g <= f; g++) if (S[g - m] === 0 && mp(r, t[g])) {
								u = g;
								break;
							}
							u === void 0 ? nt(r, i, a, !0) : (S[u - m] = l + 1, u >= x ? x = u : b = !0, y(r, t[u], n, null, i, a, o, s, c), _++);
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
					}(S) : _e;
					for (g = C.length - 1, l = v - 1; l >= 0; l--) {
						let e = m + l, d = t[e], f = t[e + 1], p = e + 1 < u ? f.el || tp(f) : r;
						S[l] === 0 ? y(null, d, n, p, i, a, o, s, c) : b && (g < 0 || l !== C[g] ? tt(d, n, p, 2) : g--);
					}
				}
			}, tt = (e, t, n, a, o = null) => {
				let { el: s, type: c, transition: l, children: u, shapeFlag: d } = e;
				if (d & 6) tt(e.component.subTree, t, n, a);
				else if (d & 128) e.suspense.move(t, n, a);
				else if (d & 64) c.move(e, t, n, k);
				else if (c === U) {
					r(s, t, n);
					for (let e = 0; e < u.length; e++) tt(u[e], t, n, a);
					r(e.anchor, t, n);
				} else if (c === op) C(e, t, n);
				else if (a !== 2 && d & 1 && l) {
					if (a === 0) l.persisted && !s[tc] ? r(s, t, n) : (l.beforeEnter(s), r(s, t, n), H(() => l.enter(s), o));
					else {
						let { leave: a, delayLeave: o, afterLeave: c } = l, u = () => {
							e.ctx.isUnmounted ? i(s) : r(s, t, n);
						}, d = () => {
							let e = s._isLeaving || !!s[tc];
							s._isLeaving && s[tc](!0), l.persisted && !e ? u() : a(s, () => {
								u(), c && c();
							});
						};
						o ? o(s, u, d) : d();
					}
				} else r(s, t, n);
			}, nt = (e, t, n, r = !1, i = !1) => {
				let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
				if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (pn(), uc(s, null, n, e, !0), mn()), p == null || e.ctx && e.ctx !== t || (t.renderCache[p] = void 0), u & 256 && t.ctx.deactivate(e)) return;
				let h = u & 1 && f, g = !fc(e), _;
				if (g && (_ = o && o.onVnodeBeforeUnmount) && im(_, t, e), u & 6) at(e.component, n, r);
				else {
					if (u & 128) {
						e.suspense.unmount(n, r);
						return;
					}
					h && cs(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, k, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? ot(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && ot(c, t, n), r && rt(e);
				}
				let v = m != null && p == null;
				(g && (_ = o && o.onVnodeUnmounted) || h || v) && H(() => {
					_ && im(_, t, e), h && cs(e, null, t, "unmounted"), v && (e.el = null);
				}, n);
			}, rt = (e) => {
				let { type: t, el: n, anchor: r, transition: a } = e, o = t === U;
				if (o && !a) {
					it(n, r);
					return;
				}
				if (t === op) {
					w(e), a && !a.persisted && a.afterLeave && a.afterLeave();
					return;
				}
				let s = o ? ic(e) : e, c = () => {
					o ? p(n) && it(n, r) : i(n), a && !a.persisted && a.afterLeave && a.afterLeave();
				};
				if (s && s.shapeFlag & 1 && a && !a.persisted) {
					let { leave: e, delayLeave: t } = a, n = s.el, r = () => e(n, c);
					t ? t(n, c, r) : r();
				} else c();
			}, it = (e, t) => {
				let n;
				for (; e !== t;) n = m(e), i(e), e = n;
				i(t);
			}, at = (e, t, n) => {
				let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
				ep(c), ep(l), r && oe(r), i.stop(), a ? (a.flags |= 8, nt(o, e, t, n)) : o && (o.transition = e.vnode.transition, nt(o, e, t, n)), s && H(s, t);
				let u = () => {
					e.isUnmounted = !0;
				};
				u.flags = 16, H(u, t);
			}, ot = (e, t, n, r = !1, i = !1, a = 0) => {
				for (let o = a; o < e.length; o++) nt(e[o], t, n, r, i);
			}, st = (e) => {
				if (e.shapeFlag & 6) return st(e.component.subTree);
				if (e.shapeFlag & 128) return e.suspense.next();
				let t = m(e.anchor || e.el), n = t && t[_s];
				return n ? m(n) : t;
			}, ct = (e, t, n) => {
				(function(e, t) {
					if (ts) {
						e();
						return;
					}
					let n = t === void 0 ? void 0 : new Set(co);
					e(), ts = !0;
					try {
						_o(void 0, t), es(void 0, n, t);
					} finally {
						ts = !1;
					}
				})(() => {
					e == null ? t._vnode && nt(t._vnode, null, null, !0) : y(t._vnode || null, e, t, null, null, null, n), t._vnode = e;
				}, e && t._vnode ? void 0 : e && e.component ? e.component.uid : om);
			}, k = {
				p: y,
				um: nt,
				m: tt,
				r: rt,
				mt: de,
				mc: D,
				pc: he,
				pbc: O,
				n: st,
				o: e
			}, lt, ut;
			return {
				render: ct,
				hydrate: lt,
				createApp: function(e, t) {
					return function(t, n = null) {
						h(t) || (t = s({}, t)), n != null && !v(n) && (n = null);
						let r = _u(), i = /* @__PURE__ */ new WeakSet(), a = [], o = !1, c = r.app = {
							_uid: ed++,
							_component: t,
							_props: n,
							_container: null,
							_context: r,
							_instance: null,
							version: rh,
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
									let a = c._ceVNode || J(t, n);
									return a.appContext = r, s === !0 ? s = "svg" : s === !1 && (s = void 0), e(a, i, s), o = !0, c._container = i, i.__vue_app__ = c, th(a.component);
								}
							},
							onUnmount(e) {
								a.push(e);
							},
							unmount() {
								o && (io(a, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
							},
							provide(e, t) {
								return r.provides[e] = t, c;
							},
							runWithContext(e) {
								let t = td;
								td = c;
								try {
									return e();
								} finally {
									td = t;
								}
							}
						};
						return c;
					};
				}(ct, lt)
			};
		}(e);
	}(n1)).createApp(...e), { mount: n } = t;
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
a1 = "blockberg-media";
function o1(e, t) {
	e.postMessage({
		source: a1,
		...JSON.parse(JSON.stringify(t))
	}, window.location.origin);
}
// src/core/paths.ts
function s1(e) {
	return e.includes("/") ? e.slice(0, e.lastIndexOf("/")) : "";
}
function c1(e) {
	return e.slice(e.lastIndexOf("/") + 1);
}
function l1(e, t) {
	return t === "" || e === t || e.startsWith(t + "/");
}
function u1(e) {
	let t = e === "" ? [] : e.split("/");
	return t.map((e, n) => t.slice(0, n + 1).join("/"));
}
// src/app/components/AppIcon.vue?vue&type=script&setup=true&lang.ts
var d1 = {
	class: "icon",
	viewBox: "0 0 24 24",
	"aria-hidden": "true"
}, f1 = ["d"], 
// src/app/components/AppIcon.vue
$ = /*@__PURE__*/ ac({
	__name: "AppIcon",
	props: { name: {} },
	setup(e) {
		let t = {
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
			more: "M5 12h.01M12 12h.01M19 12h.01",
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
		};
		return (n, r) => (G(), K("svg", d1, [q("path", { d: t[e.name] }, null, 8, f1)]));
	}
}), p1 = {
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
}, m1 = {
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
}, 
// src/core/api.ts
h1 = class extends Error {
	code;
	constructor(e, t) {
		super(t), this.code = e;
	}
}, g1 = class {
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
	rename(e, t) {
		return this.post("rename", {
			path: e,
			name: t
		});
	}
	move(e, t) {
		return this.post("move", {
			paths: e,
			target: t
		});
	}
	copy(e, t) {
		return this.post("copy", {
			paths: e,
			target: t
		});
	}
	delete(e) {
		return this.post("delete", { paths: e });
	}
	saveDetails(e, t, n) {
		return this.post("details", {
			path: e,
			alt: t,
			caption: n
		});
	}
	editImage(e, t) {
		let n = Object.entries({
			path: e,
			...t
		}).filter(([, e]) => e !== null);
		return this.post("image/edit", Object.fromEntries(n));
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
			if (!(t instanceof h1) || t.code !== "csrf") throw t;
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
			throw new h1("network", "");
		}
		return e0(n.status, r);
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
			}, o.onerror = () => i(new h1("network", "")), o.onload = () => {
				try {
					r(e0(o.status, o.responseText));
				} catch (e) {
					i(e);
				}
			}, o.send(a);
		});
	}
};
function _1(e) {
	return {
		401: "access_denied",
		403: "access_denied",
		413: "too_large",
		419: "csrf"
	}[e] ?? "server";
}
function e0(e, t) {
	let n;
	try {
		n = JSON.parse(t);
	} catch {
		throw new h1(_1(e), "");
	}
	if (e >= 200 && e < 300) return n;
	let { error: r, code: i } = n ?? {};
	throw new h1(typeof i == "string" ? i : _1(e), typeof r == "string" ? r : "");
}
// src/core/i18n.ts
var t0 = {
	en: p1,
	vi: m1
};
function n0(e) {
	return e === "en" || e === "vi";
}
function r0(e, t, n = {}) {
	return s0(t0[e][t], n);
}
function i0(e, t) {
	return s0(t0[e].errors.too_large_limit, { limit: a0(e, t) });
}
function a0(e, t) {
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
function o0(e, t) {
	return new Intl.DateTimeFormat(e === "en" ? "en-GB" : "vi-VN", {
		dateStyle: "medium",
		timeStyle: "short"
	}).format(t * 1e3);
}
function s0(e, t) {
	return e.replace(/\{(\w+)\}/g, (e, n) => String(t[n] ?? e));
}
// src/app/clipboard.ts
async function c0(e) {
	if (window.isSecureContext) try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	let t = document.createElement("textarea"), n = document.activeElement;
	t.value = e, t.className = "offscreen", document.body.append(t), t.select();
	let r = document.execCommand("copy");
	return t.remove(), n instanceof HTMLElement && n.focus(), r;
}
// src/core/library.ts
var l0 = {
	newest: {
		sort: "modified",
		descending: "1"
	},
	name: { sort: "name" },
	largest: {
		sort: "size",
		descending: "1"
	}
}, u0 = class {
	api;
	types;
	settings = null;
	folder = "";
	folders = [];
	files = [];
	can = [];
	total = 0;
	page = 1;
	pages = 1;
	search = "";
	kind = "";
	sort = "newest";
	chosen = [];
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
			let n = await this.api.items({
				folder: this.folder,
				search: this.search,
				type: this.kind === "" ? this.types.join(",") : this.kind,
				page: e,
				...l0[this.sort]
			});
			if (t !== this.latest) return;
			this.can = n.can, this.folders = n.folders, this.files = e === 1 ? n.files : d0([...this.files, ...n.files]), this.total = n.total, this.page = n.page, this.pages = n.pages, this.chosen = this.chosen.map((e) => this.files.find(({ id: t }) => t === e.id) ?? e);
		} catch (e) {
			t === this.latest && (this.failure = e);
		} finally {
			t === this.latest && (this.loading = !1);
		}
	}
	may(e) {
		return this.can.includes(e);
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
		this.chosen = d0([...this.chosen, ...i]);
	}
	clear() {
		this.chosen = [];
	}
	async createFolder(e) {
		await this.api.createFolder(this.folder, e), this.foldersChanged++, await this.load();
	}
	async renameFile(e, t) {
		let n = await this.api.rename(e.id, t);
		this.chosen = [n], await this.load();
	}
	async renameFolder(e, t) {
		await this.api.rename(e.id, t), this.foldersChanged++, await this.load();
	}
	async move(e, t) {
		await this.api.move(e, t), await this.afterLeaving(e);
	}
	async delete(e) {
		await this.api.delete(e), await this.afterLeaving(e);
	}
	async duplicate(e) {
		await this.api.copy([e.id], s1(e.id)), await this.load();
	}
	async saveDetails(e, t, n) {
		let r = this.saving.then(() => this.api.saveDetails(e.id, t, n));
		this.saving = r.catch(() => void 0), this.replace(await r);
	}
	async editImage(e, t) {
		this.chosen = [await this.api.editImage(e.id, t)], await this.load();
	}
	async show(e) {
		await this.load(), this.chosen = e;
	}
	async afterLeaving(e) {
		this.chosen = this.chosen.filter(({ id: t }) => !e.some((e) => l1(t, e))), e.some((e) => !this.files.some(({ id: t }) => t === e)) && this.foldersChanged++, await this.load();
	}
	replace(e) {
		let t = (t) => t.id === e.id ? e : t;
		this.files = this.files.map(t), this.chosen = this.chosen.map(t);
	}
};
function d0(e) {
	return [...new Map(e.map((e) => [e.id, e])).values()];
}
// src/core/uploads.ts
var f0 = class {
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
		let e = [], t = "";
		for (let n = this.queue.shift(); n !== void 0; n = this.queue.shift()) {
			t = n.folder, this.current = n.file.name, this.waiting = this.queue.length, this.percent = 0;
			try {
				e.push(await this.api.upload(n.folder, n.file, (e) => {
					this.percent = e;
				})), this.done++;
			} catch (e) {
				this.fail(n.file.name, e);
			}
		}
		this.current = "", e.length > 0 && this.onFinished(t, e);
	}
};
function p0(e, t, n) {
	let r = e.name.slice(e.name.lastIndexOf(".") + 1).toLowerCase(), i = Object.keys(t.types).find((e) => t.types[e]?.includes(r));
	return i === void 0 || n.length > 0 && !n.includes(i) && !n.includes(e.type) ? "file_type" : e.size > t.maxBytes ? "too_large" : null;
}
// src/app/memory.ts
var m0 = "blockberg-media:";
function h0(e) {
	try {
		return window.localStorage.getItem(m0 + e);
	} catch {
		return null;
	}
}
function g0(e, t) {
	try {
		window.localStorage.setItem(m0 + e, t);
	} catch {}
}
// src/app/context.ts
var _0 = Symbol("media");
function ev() {
	let e = us(_0);
	if (e === void 0) throw Error("This component belongs inside App.vue.");
	return e;
}
// src/app/components/FilePreview.vue?vue&type=script&setup=true&lang.ts
var tv = { class: "preview" }, nv = ["src"], rv = { class: "preview-type" }, 
// src/app/components/FilePreview.vue
iv = /*@__PURE__*/ ac({
	__name: "FilePreview",
	props: {
		file: {},
		size: {}
	},
	setup(e) {
		let t = e, { library: n } = ev(), r = /* @__PURE__ */ L(!1), i = Q(() => t.file.type === "image" ? n.isEditable(t.file) ? n.api.thumbnail(t.file, t.size) : t.file.url : null), a = Q(() => t.file.name.slice(t.file.name.lastIndexOf(".") + 1).toUpperCase());
		return ps(i, () => r.value = !1), (t, n) => (G(), K("span", tv, [i.value !== null && !r.value ? (G(), K("img", {
			key: i.value,
			src: i.value,
			alt: "",
			loading: "lazy",
			decoding: "async",
			onError: n[0] ||= (e) => r.value = !0
		}, null, 40, nv)) : (G(), K(U, { key: 1 }, [J($, { name: e.file.type }, null, 8, ["name"]), q("span", rv, k(a.value), 1)], 64))]));
	}
}), 
// src/app/components/DetailsPanel.vue?vue&type=script&setup=true&lang.ts
av = ["aria-label"], ov = { class: "details-head" }, sv = ["aria-label"], cv = ["src"], lv = ["src"], uv = {
	key: 4,
	class: "field"
}, dv = ["placeholder", "readonly"], fv = { class: "field" }, pv = ["readonly"], mv = { class: "details-actions" }, hv = ["href"], 
// src/app/components/DetailsPanel.vue
gv = /*@__PURE__*/ ac({
	__name: "DetailsPanel",
	props: { file: {} },
	emits: [
		"close",
		"edit",
		"rename",
		"move",
		"delete"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { library: i, locale: a, t: o, tell: s, attempt: c } = ev(), l = /* @__PURE__ */ L(""), u = /* @__PURE__ */ L(""), d = Q(() => i.isEditable(n.file) && i.may("EditImage") && (n.file.width ?? 0) > 0), f = null;
		ps(() => n.file, (e, t) => {
			e.id !== t?.id && (l.value = e.alt, u.value = e.caption, f = {
				alt: e.alt,
				caption: e.caption
			});
		}, { immediate: !0 });
		async function p() {
			let { file: e } = n, t = {
				alt: l.value,
				caption: u.value
			};
			if (t.alt === f?.alt && t.caption === f.caption) return;
			f = t;
			let r = await c(() => i.saveDetails(e, t.alt, t.caption));
			f === t && (r ? s(o("saved")) : f = null);
		}
		async function m() {
			let e = new URL(n.file.url, window.location.href).href, t = await c0(e);
			s(t ? o("copied") : e);
		}
		return (t, n) => (G(), K("aside", {
			class: "details",
			"aria-label": e.file.name
		}, [
			q("div", ov, [q("h2", null, k(e.file.name), 1), q("button", {
				type: "button",
				class: "button is-quiet is-square",
				"aria-label": R(o)("close"),
				onClick: n[0] ||= (e) => r("close")
			}, [J($, { name: "close" })], 8, sv)]),
			e.file.type === "video" ? (G(), K("video", {
				key: e.file.url,
				src: e.file.url,
				controls: "",
				preload: "metadata"
			}, null, 8, cv)) : e.file.type === "audio" ? (G(), K("audio", {
				key: e.file.url,
				src: e.file.url,
				controls: "",
				preload: "metadata"
			}, null, 8, lv)) : (G(), fp(iv, {
				key: 2,
				file: e.file,
				size: 640
			}, null, 8, ["file"])),
			d.value ? (G(), K("button", {
				key: 3,
				type: "button",
				class: "button is-main",
				onClick: n[1] ||= (e) => r("edit")
			}, [J($, { name: "crop" }), Y(k(R(o)("editImage")), 1)])) : X("", !0),
			q("dl", null, [
				q("dt", null, k(R(o)("size")), 1),
				q("dd", null, k(R(a0)(R(a), e.file.size)), 1),
				e.file.width && e.file.height ? (G(), K(U, { key: 0 }, [q("dt", null, k(R(o)("dimensions")), 1), q("dd", null, k(e.file.width) + " × " + k(e.file.height), 1)], 64)) : X("", !0),
				q("dt", null, k(R(o)("date")), 1),
				q("dd", null, k(R(o0)(R(a), e.file.modified)), 1)
			]),
			e.file.type === "image" ? (G(), K("label", uv, [Y(k(R(o)("alt")) + " ", 1), ss(q("textarea", {
				"onUpdate:modelValue": n[2] ||= (e) => l.value = e,
				class: "input",
				rows: "2",
				placeholder: R(o)("altHint"),
				readonly: !R(i).may("EditDetails"),
				onChange: p
			}, null, 40, dv), [[a_, l.value]])])) : X("", !0),
			q("label", fv, [Y(k(R(o)("caption")) + " ", 1), ss(q("input", {
				"onUpdate:modelValue": n[3] ||= (e) => u.value = e,
				class: "input",
				readonly: !R(i).may("EditDetails"),
				onChange: p
			}, null, 40, pv), [[a_, u.value]])]),
			q("div", mv, [
				q("button", {
					type: "button",
					class: "button",
					onClick: m
				}, [J($, { name: "copy" }), Y(k(R(o)("copyAddress")), 1)]),
				q("a", {
					class: "button",
					href: R(i).api.download(e.file),
					download: ""
				}, [J($, { name: "download" }), Y(k(R(o)("download")), 1)], 8, hv),
				R(i).may("Rename") ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button",
					onClick: n[4] ||= (e) => r("rename")
				}, [J($, { name: "rename" }), Y(k(R(o)("rename")), 1)])) : X("", !0),
				R(i).may("Move") ? (G(), K("button", {
					key: 1,
					type: "button",
					class: "button",
					onClick: n[5] ||= (e) => r("move")
				}, [J($, { name: "move" }), Y(k(R(o)("move")), 1)])) : X("", !0),
				R(i).may("Copy") ? (G(), K("button", {
					key: 2,
					type: "button",
					class: "button",
					onClick: n[6] ||= (t) => R(c)(() => R(i).duplicate(e.file))
				}, [J($, { name: "duplicate" }), Y(k(R(o)("duplicate")), 1)])) : X("", !0),
				R(i).may("Delete") ? (G(), K("button", {
					key: 3,
					type: "button",
					class: "button",
					onClick: n[7] ||= (e) => r("delete")
				}, [J($, { name: "delete" }), Y(k(R(o)("delete")), 1)])) : X("", !0)
			])
		], 8, av));
	}
}), 
// src/app/components/FileGrid.vue?vue&type=script&setup=true&lang.ts
_v = ["aria-label"], ey = [
	"aria-selected",
	"aria-label",
	"tabindex",
	"onClick",
	"onDblclick",
	"onFocus",
	"onKeydown"
], ty = { class: "tile-box" }, ny = ["title"], ry = { class: "tile-facts" }, 
// src/app/components/FileGrid.vue
iy = /*@__PURE__*/ ac({
	__name: "FileGrid",
	emits: ["use", "delete"],
	setup(e, { emit: t }) {
		let n = t, { library: r, locale: i, t: a } = ev(), o = /* @__PURE__ */ L(), s = /* @__PURE__ */ L(""), c = Q(() => r.files.some(({ id: e }) => e === s.value) ? s.value : r.files[0]?.id);
		function l() {
			let e = [...o.value?.children ?? []];
			return Math.max(1, e.filter((t) => t.offsetTop === e[0]?.offsetTop).length);
		}
		async function u(e) {
			s.value = r.files[e]?.id ?? "", await mo(), (o.value?.children[e])?.focus();
		}
		return (e, t) => (G(), K("div", {
			ref_key: "list",
			ref: o,
			class: "tiles",
			role: "listbox",
			"aria-multiselectable": "true",
			"aria-label": R(a)("files")
		}, [(G(!0), K(U, null, gl(R(r).files, (e, t) => (G(), K("div", {
			key: e.id,
			class: "tile",
			role: "option",
			"aria-selected": R(r).isChosen(e),
			"aria-label": e.name,
			tabindex: e.id === c.value ? 0 : -1,
			onClick: (t) => function(e, t) {
				let n = e.target instanceof Element && e.target.closest(".tile-box") !== null;
				e.shiftKey ? r.chooseRange(t) : n || e.ctrlKey || e.metaKey ? r.toggle(t) : r.choose(t);
			}(t, e),
			onDblclick: (t) => n("use", e),
			onFocus: (t) => s.value = e.id,
			onKeydown: (e) => function(e, t) {
				let i = r.files[t];
				if (i !== void 0) {
					if (e.key === " ") r.toggle(i);
					else if (e.key === "Enter") r.choose(i), n("use", i);
					else if (e.key === "Delete" && r.chosen.length > 0) n("delete");
					else {
						let n = function(e, t) {
							let n = r.files.length - 1, i = {
								ArrowLeft: t - 1,
								ArrowRight: t + 1,
								ArrowUp: t - l(),
								ArrowDown: t + l(),
								Home: 0,
								End: n
							}[e];
							return i === void 0 ? null : i < 0 || i > n ? t : i;
						}(e.key, t);
						if (n === null) return;
						u(n);
					}
					e.preventDefault();
				}
			}(e, t)
		}, [
			q("span", ty, [J($, { name: "check" })]),
			J(iv, {
				file: e,
				size: 320
			}, null, 8, ["file"]),
			q("span", {
				class: "tile-name",
				title: e.name
			}, k(e.name), 9, ny),
			q("span", ry, [e.width && e.height ? (G(), K(U, { key: 0 }, [Y(k(e.width) + " × " + k(e.height) + " · ", 1)], 64)) : X("", !0), Y(k(R(a0)(R(i), e.size)), 1)])
		], 40, ey))), 128))], 8, _v));
	}
}), 
// src/app/components/FolderCard.vue?vue&type=script&setup=true&lang.ts
ay = [
	"aria-label",
	"aria-expanded",
	"aria-controls"
], oy = ["id"], 
// src/app/components/FolderCard.vue
sy = /*@__PURE__*/ ac({
	__name: "FolderCard",
	props: { folder: {} },
	emits: [
		"open",
		"rename",
		"move",
		"delete"
	],
	setup(e, { emit: t }) {
		let n = t, { library: r, t: i } = ev(), a = /* @__PURE__ */ L(), o = /* @__PURE__ */ L(!1), s = oc();
		function c(e) {
			o.value = !1, e();
		}
		function l(e) {
			a.value?.contains(e.relatedTarget) || (o.value = !1);
		}
		return (t, u) => (G(), K("div", {
			ref_key: "card",
			ref: a,
			class: "folder",
			onFocusout: l,
			onKeydown: u[5] ||= t1(__((e) => o.value = !1, ["stop"]), ["esc"])
		}, [
			q("button", {
				type: "button",
				class: "folder-open",
				onClick: u[0] ||= (e) => n("open")
			}, [J($, { name: "folder" }), q("span", null, k(e.folder.name), 1)]),
			R(r).may("Rename") || R(r).may("Move") || R(r).may("Delete") ? (G(), K("button", {
				key: 0,
				type: "button",
				class: "folder-more",
				"aria-label": R(i)("actions", { name: e.folder.name }),
				"aria-expanded": o.value,
				"aria-controls": R(s),
				onClick: u[1] ||= (e) => o.value = !o.value
			}, [J($, { name: "more" })], 8, ay)) : X("", !0),
			o.value ? (G(), K("div", {
				key: 1,
				id: R(s),
				class: "menu"
			}, [
				R(r).may("Rename") ? (G(), K("button", {
					key: 0,
					type: "button",
					onClick: u[2] ||= (e) => c(() => n("rename"))
				}, [J($, { name: "rename" }), Y(k(R(i)("rename")), 1)])) : X("", !0),
				R(r).may("Move") ? (G(), K("button", {
					key: 1,
					type: "button",
					onClick: u[3] ||= (e) => c(() => n("move"))
				}, [J($, { name: "move" }), Y(k(R(i)("move")), 1)])) : X("", !0),
				R(r).may("Delete") ? (G(), K("button", {
					key: 2,
					type: "button",
					onClick: u[4] ||= (e) => c(() => n("delete"))
				}, [J($, { name: "delete" }), Y(k(R(i)("delete")), 1)])) : X("", !0)
			], 8, oy)) : X("", !0)
		], 544));
	}
}), 
// src/app/components/FolderNode.vue?vue&type=script&setup=true&lang.ts
cy = ["aria-expanded", "aria-label"], ly = ["aria-current"], uy = { key: 0 }, 
// src/app/components/FolderNode.vue
dy = /*@__PURE__*/ ac({
	__name: "FolderNode",
	props: {
		path: {},
		name: {},
		selected: {},
		without: {}
	},
	emits: ["select"],
	setup(e, { emit: t }) {
		let n = e, r = t, { library: i, t: a, attempt: o } = ev(), s = Q(() => n.path === ""), c = /* @__PURE__ */ L(s.value), l = /* @__PURE__ */ L(null), u = Q(() => (l.value ?? []).filter(({ id: e }) => !n.without?.includes(e)));
		async function d() {
			await o(async () => {
				l.value = await i.api.folders(n.path);
			});
		}
		return ps(c, (e) => e && l.value === null && d(), { immediate: !0 }), ps(() => i.foldersChanged, () => l.value !== null && d()), ps(() => n.selected, (e) => {
			e !== n.path && l1(e, n.path) && (c.value = !0);
		}, { immediate: !0 }), (t, n) => {
			let i = function(e, t) {
				return ml(fl, e, !0, t) || e;
			}("FolderNode", !0);
			return G(), K("li", null, [q("div", { class: ge(["node", { "is-current": e.selected === e.path }]) }, [!s.value && (l.value === null || u.value.length > 0) ? (G(), K("button", {
				key: 0,
				type: "button",
				class: ge(["node-toggle", { "is-open": c.value }]),
				"aria-expanded": c.value,
				"aria-label": R(a)("openFolder", { name: e.name }),
				onClick: n[0] ||= (e) => c.value = !c.value
			}, [J($, { name: "arrow" })], 10, cy)) : X("", !0), q("button", {
				type: "button",
				class: "node-name",
				"aria-current": e.selected === e.path ? "true" : void 0,
				onClick: n[1] ||= (t) => r("select", e.path)
			}, [J($, { name: s.value ? "image" : "folder" }, null, 8, ["name"]), q("span", null, k(e.name), 1)], 8, ly)], 2), c.value && u.value.length > 0 ? (G(), K("ul", uy, [(G(!0), K(U, null, gl(u.value, (t) => (G(), fp(i, {
				key: t.id,
				path: t.id,
				name: t.name,
				selected: e.selected,
				without: e.without,
				onSelect: n[2] ||= (e) => r("select", e)
			}, null, 8, [
				"path",
				"name",
				"selected",
				"without"
			]))), 128))])) : X("", !0)]);
		};
	}
}), 
// src/core/crop.ts
fy = 16;
function py(e, t) {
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
function my(e, t, n, r) {
	return {
		...e,
		x: gy(e.x + t, 0, r.width - e.width),
		y: gy(e.y + n, 0, r.height - e.height)
	};
}
function hy(e, t, n, r, i, a) {
	let o = t.endsWith("w"), s = t.startsWith("n"), c = e.x + e.width, l = e.y + e.height, u = o ? c : i.width - e.x, d = s ? l : i.height - e.y, f = gy(e.width + (o ? -n : n), Math.min(fy, u), u), p = gy(e.height + (s ? -r : r), Math.min(fy, d), d);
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
function gy(e, t, n) {
	return Math.max(t, Math.min(e, n));
}
// src/app/components/ImageEditor.vue?vue&type=script&setup=true&lang.ts
var _y = ["aria-label"], e2 = { class: "editor-bar is-top" }, t2 = ["disabled"], n2 = ["disabled"], r2 = { class: "editor-stage" }, i2 = ["aria-label"], a2 = ["data-corner"], o2 = { class: "editor-bar" }, s2 = ["aria-label", "title"], c2 = ["aria-label", "title"], l2 = [
	"aria-label",
	"title",
	"aria-pressed"
], u2 = [
	"aria-label",
	"title",
	"aria-pressed"
], d2 = ["aria-label"], f2 = ["aria-pressed", "onClick"], p2 = ["aria-label"], m2 = { value: 0 }, h2 = ["value"], 
// src/app/components/ImageEditor.vue
g2 = /*@__PURE__*/ ac({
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
		], { library: s, t: c, attempt: l } = ev(), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(), f = /* @__PURE__ */ L({
			width: 1,
			height: 1
		}), p = /* @__PURE__ */ L(0), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(!1), g = /* @__PURE__ */ L(0), _ = /* @__PURE__ */ L(0), v = /* @__PURE__ */ L(!1), y = `${n.file.url}${n.file.url.includes("?") ? "&" : "?"}v=${n.file.modified}-${n.file.size}`, b = {
			width: n.file.width ?? 1,
			height: n.file.height ?? 1
		}, x = Q(() => p.value % 180 != 0), S = Q(() => x.value ? {
			width: b.height,
			height: b.width
		} : b), C = /* @__PURE__ */ L(py(b, 0)), w = Q(() => Math.min(f.value.width / S.value.width, f.value.height / S.value.height)), ee = Q(() => function(e, t) {
			let n = gy(Math.round(e.x), 0, t.width - 1), r = gy(Math.round(e.y), 0, t.height - 1), i = gy(Math.round(e.width), 1, t.width - n), a = gy(Math.round(e.height), 1, t.height - r);
			return i === t.width && a === t.height ? null : {
				x: n,
				y: r,
				width: i,
				height: a
			};
		}(C.value, S.value)), te = Q(() => {
			let { width: e, height: t } = ee.value ?? S.value;
			return _.value > 0 && _.value < Math.max(e, t) ? _.value : null;
		}), T = Q(() => {
			let { width: e, height: t } = ee.value ?? S.value, n = te.value === null ? 1 : te.value / Math.max(e, t);
			return `${Math.max(1, Math.round(e * n))} × ${Math.max(1, Math.round(t * n))}`;
		}), ne = Q(() => p.value !== 0 || m.value || h.value || ee.value !== null || te.value !== null), E = (e) => `${e * w.value}px`, re = Q(() => ({
			width: E(S.value.width),
			height: E(S.value.height)
		})), ie = Q(() => ({
			left: E(C.value.x),
			top: E(C.value.y),
			width: E(C.value.width),
			height: E(C.value.height)
		})), D = Q(() => ({
			width: E(b.width),
			height: E(b.height),
			transform: `translate(-50%, -50%) scale(${m.value ? -1 : 1}, ${h.value ? -1 : 1}) rotate(${p.value}deg)`
		})), ae = new ResizeObserver(([e]) => {
			e && (f.value = {
				width: Math.max(1, e.contentRect.width),
				height: Math.max(1, e.contentRect.height)
			});
		});
		rl(() => {
			u.value?.showModal(), d.value && ae.observe(d.value);
		}), ol(() => ae.disconnect());
		function O(e) {
			p.value = (p.value + e + 360) % 360, oe(g.value);
		}
		function oe(e) {
			g.value = e, C.value = py(S.value, e);
		}
		function se(e) {
			let t = e.currentTarget, n = e.target.dataset.corner, r = C.value, i = {
				x: e.clientX,
				y: e.clientY
			}, a = (e) => {
				let t = (e.clientX - i.x) / w.value, a = (e.clientY - i.y) / w.value;
				C.value = n ? hy(r, n, t, a, S.value, g.value) : my(r, t, a, S.value);
			}, o = () => {
				t.removeEventListener("pointermove", a), t.removeEventListener("pointerup", o), t.removeEventListener("pointercancel", o);
			};
			t.setPointerCapture(e.pointerId), t.addEventListener("pointermove", a), t.addEventListener("pointerup", o), t.addEventListener("pointercancel", o);
		}
		function ce(e) {
			let t = {
				ArrowLeft: [-1, 0],
				ArrowRight: [1, 0],
				ArrowUp: [0, -1],
				ArrowDown: [0, 1]
			}[e.key];
			if (t === void 0) return;
			e.preventDefault();
			let n = Math.max(1, Math.round(Math.max(S.value.width, S.value.height) / 100)), [r = 0, i = 0] = t.map((e) => e * n);
			C.value = e.shiftKey ? hy(C.value, "se", r, i, S.value, g.value) : my(C.value, r, i, S.value);
		}
		async function le(e) {
			v.value = !0;
			let t = await l(() => s.editImage(n.file, {
				rotate: p.value,
				flipHorizontal: m.value,
				flipVertical: h.value,
				crop: ee.value,
				maxWidth: te.value,
				maxHeight: te.value,
				asCopy: e
			}));
			v.value = !1, t && u.value?.close();
		}
		return (t, n) => (G(), K("dialog", {
			ref_key: "dialog",
			ref: u,
			class: "editor",
			"aria-label": R(c)("editImage"),
			onClose: n[8] ||= (e) => r("close")
		}, [
			q("div", e2, [
				q("strong", null, k(e.file.name), 1),
				q("button", {
					type: "button",
					class: "button",
					onClick: n[0] ||= (e) => u.value?.close()
				}, k(R(c)("cancel")), 1),
				R(s).may("Copy") ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button",
					disabled: !ne.value || v.value,
					onClick: n[1] ||= (e) => le(!0)
				}, k(R(c)("saveCopy")), 9, t2)) : X("", !0),
				q("button", {
					type: "button",
					class: "button is-main",
					disabled: !ne.value || v.value,
					onClick: n[2] ||= (e) => le(!1)
				}, k(R(c)("save")), 9, n2)
			]),
			q("div", r2, [q("div", {
				ref_key: "stage",
				ref: d,
				class: "editor-room"
			}, [q("div", {
				class: "editor-frame",
				style: de(re.value)
			}, [q("img", {
				src: y,
				alt: "",
				style: de(D.value),
				draggable: "false"
			}, null, 4), q("div", {
				class: "crop",
				style: de(ie.value),
				tabindex: "0",
				role: "group",
				"aria-label": R(c)("cropBox"),
				onPointerdown: __(se, ["prevent"]),
				onKeydown: ce
			}, [(G(), K(U, null, gl(i, (e) => q("i", {
				key: e,
				"data-corner": e
			}, null, 8, a2)), 64))], 44, i2)], 4)], 512)]),
			q("div", o2, [
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("turnLeft"),
					title: R(c)("turnLeft"),
					onClick: n[3] ||= (e) => O(-90)
				}, [J($, { name: "turnLeft" })], 8, s2),
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("turnRight"),
					title: R(c)("turnRight"),
					onClick: n[4] ||= (e) => O(90)
				}, [J($, { name: "turnRight" })], 8, c2),
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("mirror"),
					title: R(c)("mirror"),
					"aria-pressed": m.value,
					onClick: n[5] ||= (e) => m.value = !m.value
				}, [J($, { name: "mirror" })], 8, l2),
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(c)("flip"),
					title: R(c)("flip"),
					"aria-pressed": h.value,
					onClick: n[6] ||= (e) => h.value = !h.value
				}, [J($, { name: "flip" })], 8, u2),
				q("span", {
					class: "editor-shapes",
					role: "group",
					"aria-label": R(c)("shape")
				}, [(G(), K(U, null, gl(a, ({ value: e, name: t }) => q("button", {
					key: e,
					type: "button",
					class: "button",
					"aria-pressed": g.value === e,
					onClick: (t) => oe(e)
				}, k(t || R(c)("free")), 9, f2)), 64))], 8, d2),
				ss(q("select", {
					"onUpdate:modelValue": n[7] ||= (e) => _.value = e,
					class: "input",
					"aria-label": R(c)("largest")
				}, [q("option", m2, k(R(c)("keepSize")), 1), (G(), K(U, null, gl(o, (e) => q("option", {
					key: e,
					value: e
				}, k(e) + " px", 9, h2)), 64))], 8, p2), [[
					l_,
					_.value,
					void 0,
					{ number: !0 }
				]]),
				q("output", null, k(T.value), 1)
			])
		], 40, _y));
	}
}), 
// src/app/components/AppDialog.vue?vue&type=script&setup=true&lang.ts
_2 = ["aria-labelledby"], e4 = ["id"], t4 = { class: "dialog-buttons" }, n4 = ["disabled"], 
// src/app/components/AppDialog.vue
r4 = /*@__PURE__*/ ac({
	__name: "AppDialog",
	props: {
		title: {},
		action: {},
		busy: { type: Boolean },
		disabled: { type: Boolean }
	},
	emits: ["confirm", "close"],
	setup(e, { expose: t, emit: n }) {
		let r = n, { t: i } = ev(), a = /* @__PURE__ */ L(), o = oc();
		return t({ close: () => a.value?.close() }), rl(() => {
			a.value?.showModal();
			let e = a.value?.querySelector("input");
			if (e) {
				let t = e.value.lastIndexOf(".");
				e.focus(), e.setSelectionRange(0, t > 0 ? t : e.value.length);
			}
		}), (t, n) => (G(), K("dialog", {
			ref_key: "dialog",
			ref: a,
			class: "dialog",
			"aria-labelledby": R(o),
			onClose: n[2] ||= (e) => r("close")
		}, [q("form", { onSubmit: n[1] ||= __((e) => r("confirm"), ["prevent"]) }, [
			q("h2", { id: R(o) }, k(e.title), 9, e4),
			function(e, t, n, r, i, a) {
				if (n ??= {}, B.ce || B.parent && fc(B.parent) && B.parent.ce) {
					let e = n, t = Object.keys(e).length > 0;
					return G(), fp(U, null, [J("slot", e, r)], t ? -2 : 64);
				}
				let o = e[t];
				o && o._c && (o._d = !1);
				let s = sp.length, c;
				G();
				try {
					let r = o && _l(o(n)), i = n.key || r && r.key;
					c = fp(U, { key: (i && !_(i) ? i : `_${t}`) + "" }, r || [], r && e._ === 1 ? 64 : -2);
				} catch (e) {
					for (let e = sp.length; e > s; e--) cp();
					throw e;
				} finally {
					o && o._c && (o._d = !0);
				}
				return c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
			}(t.$slots, "default"),
			q("div", t4, [q("button", {
				type: "button",
				class: "button",
				onClick: n[0] ||= (e) => a.value?.close()
			}, k(R(i)("cancel")), 1), q("button", {
				type: "submit",
				class: "button is-main",
				disabled: e.busy || e.disabled
			}, k(e.action), 9, n4)])
		], 32)], 40, _2));
	}
}), 
// src/app/components/ItemDialogs.vue?vue&type=script&setup=true&lang.ts
i4 = {
	key: 0,
	class: "tree dialog-tree"
}, a4 = { key: 1 }, o4 = {
	key: 2,
	class: "field"
}, s4 = ["type"], c4 = {
	key: 3,
	role: "alert",
	class: "problem"
}, 
// src/app/components/ItemDialogs.vue
l4 = /*@__PURE__*/ ac({
	__name: "ItemDialogs",
	props: { task: {} },
	emits: ["close"],
	setup(e, { emit: t }) {
		let n = t, { library: r, t: i, explain: a } = ev(), o = e.task, s = /* @__PURE__ */ L(o.type === "rename" ? o.file.name : o.type === "renameFolder" ? o.folder.name : ""), c = o.type === "move" ? s1(o.paths[0] ?? "") : "", l = /* @__PURE__ */ L(c), u = /* @__PURE__ */ L(), d = /* @__PURE__ */ L(!1), f = /* @__PURE__ */ L(""), p = Q(() => {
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
		function m() {
			let e = s.value.trim();
			switch (o.type) {
				case "create": return r.createFolder(e);
				case "address": return r.api.uploadUrl(r.folder, e).then((e) => r.show([e]));
				case "rename": return r.renameFile(o.file, e);
				case "renameFolder": return r.renameFolder(o.folder, e);
				case "move": return r.move(o.paths, l.value);
				case "delete": return r.delete(o.paths);
			}
		}
		async function h() {
			d.value = !0, f.value = "";
			try {
				await m(), u.value?.close();
			} catch (e) {
				f.value = a(e);
			} finally {
				d.value = !1;
			}
		}
		return (e, t) => (G(), fp(r4, {
			ref_key: "dialog",
			ref: u,
			title: p.value.title,
			action: p.value.action,
			busy: d.value,
			disabled: R(o).type === "move" && l.value === R(c),
			onConfirm: h,
			onClose: t[2] ||= (e) => n("close")
		}, {
			default: os(() => [R(o).type === "move" ? (G(), K("ul", i4, [J(dy, {
				path: "",
				name: R(i)("library"),
				selected: l.value,
				without: R(o).paths,
				onSelect: t[0] ||= (e) => l.value = e
			}, null, 8, [
				"name",
				"selected",
				"without"
			])])) : R(o).type === "delete" ? (G(), K("p", a4, k(R(o).isFolder ? R(i)("deleteFolderText") : R(i)("deleteText")), 1)) : (G(), K("label", o4, [Y(k(R(o).type === "address" ? R(i)("address") : R(i)("name")) + " ", 1), ss(q("input", {
				"onUpdate:modelValue": t[1] ||= (e) => s.value = e,
				class: "input",
				type: R(o).type === "address" ? "url" : "text",
				required: "",
				autocomplete: "off"
			}, null, 8, s4), [[p_, s.value]])])), f.value ? (G(), K("p", c4, k(f.value), 1)) : X("", !0)]),
			_: 1
		}, 8, [
			"title",
			"action",
			"busy",
			"disabled"
		]));
	}
}), 
// src/app/components/UploadStatus.vue?vue&type=script&setup=true&lang.ts
u4 = {
	key: 0,
	class: "uploads"
}, d4 = {
	key: 0,
	role: "status"
}, f4 = ["value"], p4 = {
	key: 1,
	role: "alert",
	class: "uploads-failed"
}, m4 = ["aria-label"], 
// src/app/components/UploadStatus.vue
h4 = /*@__PURE__*/ ac({
	__name: "UploadStatus",
	setup(e) {
		let { uploads: t, t: n, explain: r, tell: i } = ev();
		ps(() => t.active, (e) => {
			!e && t.done > 0 && i(n("uploaded", { count: t.done }));
		});
		let a = (e) => {
			t.active && e.preventDefault();
		};
		return window.addEventListener("beforeunload", a), ol(() => window.removeEventListener("beforeunload", a)), (e, i) => R(t).active || R(t).failed.length > 0 ? (G(), K("div", u4, [R(t).active ? (G(), K("div", d4, [Y(k(R(t).waiting > 0 ? R(n)("uploadingMany", {
			name: R(t).current,
			left: R(t).waiting
		}) : R(n)("uploading", { name: R(t).current })) + " ", 1), q("progress", {
			value: R(t).percent,
			max: "100"
		}, null, 8, f4)])) : X("", !0), R(t).failed.length > 0 ? (G(), K("div", p4, [q("ul", null, [(G(!0), K(U, null, gl(R(t).failed, (e, t) => (G(), K("li", { key: t }, [q("strong", null, k(R(n)("uploadFailed", { name: e.name })), 1), Y(" " + k(typeof e.reason == "string" ? e.reason : R(r)(e.reason)), 1)]))), 128))]), R(t).active ? X("", !0) : (G(), K("button", {
			key: 0,
			type: "button",
			class: "button is-square",
			"aria-label": R(n)("close"),
			onClick: i[0] ||= (e) => R(t).dismiss()
		}, [J($, { name: "close" })], 8, m4))])) : X("", !0)])) : X("", !0);
	}
}), 
// src/app/App.vue?vue&type=script&setup=true&lang.ts
g4 = { class: "head" }, _4 = ["aria-label", "aria-expanded"], e3 = { class: "search" }, t3 = ["placeholder", "aria-label"], n3 = ["aria-label"], r3 = { class: "only-large" }, i3 = ["aria-label", "title"], a3 = ["accept"], o3 = ["aria-label"], s3 = ["aria-label"], c3 = {
	key: 0,
	class: "tree"
}, l3 = ["aria-busy"], u3 = { class: "bar" }, d3 = { class: "crumbs" }, f3 = { key: 1 }, p3 = { key: 0 }, m3 = ["onClick"], h3 = ["aria-label"], g3 = { value: "" }, _3 = ["value"], e6 = ["aria-label"], t6 = ["value"], n6 = ["aria-label", "aria-pressed"], r6 = ["aria-label", "aria-pressed"], i6 = {
	key: 0,
	class: "empty",
	role: "alert"
}, a6 = { class: "folders" }, o6 = ["disabled"], s6 = {
	key: 2,
	class: "quiet",
	role: "status"
}, c6 = {
	key: 3,
	class: "empty"
}, l6 = {
	key: 4,
	class: "empty"
}, u6 = { key: 0 }, d6 = {
	key: 2,
	class: "details-place"
}, f6 = { class: "foot" }, p6 = ["aria-label", "title"], m6 = ["aria-label", "title"], h6 = ["disabled"], g6 = {
	class: "notice-place",
	"aria-live": "polite"
}, _6 = {
	key: 3,
	class: "drop"
}, 
// src/app/App.vue
eb = /*@__PURE__*/ ac({
	__name: "App",
	props: {
		address: {},
		folder: {},
		picker: {}
	},
	setup(e) {
		let t = e, n = function(e, t) {
			let n = new g1(e, t?.csrf ?? null), r = t?.types ?? [], i = /* @__PURE__ */ ra(new u0(n, r)), a = /* @__PURE__ */ L([
				document.documentElement.dataset.locale,
				h0("locale"),
				navigator.language.slice(0, 2)
			].find(n0) ?? "en"), o = /* @__PURE__ */ L(null), s = 0, c = /* @__PURE__ */ ra(new f0(n, (e, t) => {
				i.folder === e && i.search === "" && i.show(t);
			})), l = (e) => function(e, t) {
				let { errors: n } = t0[e];
				return t instanceof h1 ? e === "en" && t.message !== "" ? t.message : Object.hasOwn(n, t.code) ? n[t.code] : n.server : n.server;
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
				t: (e, t) => r0(a.value, e, t),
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
						let e = p0(i, t, r);
						e === null ? n.push(i) : o.push({
							name: i.name,
							reason: e === "too_large" ? i0(a.value, t.maxBytes) : l(new h1("file_type", ""))
						});
					}
					c.add(i.folder, n), o.forEach(({ name: e, reason: t }) => c.fail(e, t));
				},
				setLocale: (e) => {
					a.value = e, document.documentElement.lang = e, g0("locale", e);
				},
				insert: (e) => o1(window.parent, {
					type: "chosen",
					files: e
				}),
				leave: () => o1(window.parent, { type: "closed" })
			};
			return document.documentElement.lang = a.value, ls(_0, d), d;
		}(t.address, t.picker), { library: r, locale: i, notice: a, t: o, explain: s } = n, c = {
			image: "typeImage",
			video: "typeVideo",
			audio: "typeAudio",
			document: "typeDocument"
		}, l = {
			newest: "sortNewest",
			name: "sortName",
			largest: "sortLargest"
		}, u = /* @__PURE__ */ L(h0("view") === "list" ? "list" : "grid"), d = /* @__PURE__ */ L(null), f = /* @__PURE__ */ L(null), p = /* @__PURE__ */ L(!1), m = /* @__PURE__ */ L(!1), h = /* @__PURE__ */ L(), g = /* @__PURE__ */ L(0), _ = 0, v = Q(() => c1(r.folder) || o("library")), y = Q(() => r.chosen.length === 1 ? r.chosen[0] : void 0), b = Q(() => r.chosen.length > 0 && (t.picker?.multiple === !0 || r.chosen.length === 1)), x = Q(() => r.types.length > 0 ? [] : Object.keys(r.settings?.types ?? {})), S = Q(() => Object.entries(r.settings?.types ?? {}).filter(([e]) => r.types.length === 0 || r.types.includes(e) || r.types.some((t) => t.startsWith(e + "/"))).flatMap(([, e]) => e.map((e) => "." + e)).join(",")), C = h0("sort");
		function w(e) {
			window.clearTimeout(_), p.value = !1, r.open(e);
		}
		function ee() {
			window.clearTimeout(_), _ = window.setTimeout(() => r.load(), 250);
		}
		function te() {
			g0("sort", r.sort), r.load();
		}
		function T(e) {
			u.value = e, g0("view", e);
		}
		function ne(e) {
			t.picker === null ? r.isEditable(e) && r.may("EditImage") ? f.value = e : m.value = !1 : n.insert([e]);
		}
		function E() {
			let [e] = r.chosen;
			e && r.may("Delete") && (d.value = {
				type: "delete",
				paths: r.chosen.map(({ id: e }) => e),
				name: e.name,
				isFolder: !1
			});
		}
		function re(e) {
			let t = e.target;
			n.upload(t.files ?? []), t.value = "";
		}
		function ie(e) {
			e.dataTransfer?.types.includes("Files") && (e.preventDefault(), g.value++);
		}
		function D(e) {
			g.value = 0, n.upload(e.dataTransfer?.files ?? []);
		}
		function ae(e) {
			e.key === "Escape" && (e.defaultPrevented || document.querySelector("dialog[open]") || (p.value ? p.value = !1 : t.picker !== null && n.leave()));
		}
		C !== null && C in l && (r.sort = C), r.start(t.folder), rl(() => window.addEventListener("keydown", ae)), ol(() => window.removeEventListener("keydown", ae));
		function O(e) {
			let t = e.target instanceof Element && e.target.closest(".tile-box") !== null;
			m.value = t && window.matchMedia("(max-width: 1000px)").matches;
		}
		return (t, _) => (G(), K("div", {
			class: "media",
			onDragenter: ie,
			onDragover: _[25] ||= __(() => {}, ["prevent"]),
			onDragleave: _[26] ||= (e) => g.value = Math.max(0, g.value - 1),
			onDrop: __(D, ["prevent"])
		}, [
			q("header", g4, [
				q("button", {
					type: "button",
					class: "button is-quiet is-square only-small",
					"aria-label": R(o)("showFolders"),
					"aria-expanded": p.value,
					onClick: _[0] ||= (e) => p.value = !0
				}, [J($, { name: "menu" })], 8, _4),
				_[27] ||= q("h1", null, "Blockberg Media", -1),
				q("label", e3, [J($, { name: "search" }), ss(q("input", {
					"onUpdate:modelValue": _[1] ||= (e) => R(r).search = e,
					type: "search",
					class: "input",
					placeholder: R(o)("search", { name: v.value }),
					"aria-label": R(o)("search", { name: v.value }),
					onInput: ee
				}, null, 40, t3), [[a_, R(r).search]])]),
				e.picker === null ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button only-large",
					onClick: _[2] ||= (e) => R(n).setLocale(R(i) === "vi" ? "en" : "vi")
				}, k(R(o)("switchLanguage")), 1)) : X("", !0),
				R(r).may("CreateFolder") ? (G(), K("button", {
					key: 1,
					type: "button",
					class: "button",
					"aria-label": R(o)("newFolder"),
					onClick: _[3] ||= (e) => d.value = { type: "create" }
				}, [J($, { name: "plus" }), q("span", r3, k(R(o)("newFolder")), 1)], 8, n3)) : X("", !0),
				R(r).may("Upload") ? (G(), K(U, { key: 2 }, [
					R(r).settings?.uploadFromUrl ? (G(), K("button", {
						key: 0,
						type: "button",
						class: "button is-square",
						"aria-label": R(o)("uploadUrl"),
						title: R(o)("uploadUrl"),
						onClick: _[4] ||= (e) => d.value = { type: "address" }
					}, [J($, { name: "link" })], 8, i3)) : X("", !0),
					q("button", {
						type: "button",
						class: "button is-main",
						onClick: _[5] ||= (e) => h.value?.click()
					}, [J($, { name: "upload" }), Y(k(R(o)("upload")), 1)]),
					q("input", {
						ref_key: "fileField",
						ref: h,
						type: "file",
						multiple: "",
						hidden: "",
						accept: S.value,
						onChange: re
					}, null, 40, a3)
				], 64)) : X("", !0),
				e.picker === null ? X("", !0) : (G(), K("button", {
					key: 3,
					type: "button",
					class: "button is-quiet is-square",
					"aria-label": R(o)("close"),
					onClick: _[6] ||= (e) => R(n).leave()
				}, [J($, { name: "close" })], 8, o3))
			]),
			q("nav", {
				class: ge(["side", { "is-open": p.value }]),
				"aria-label": R(o)("folders")
			}, [R(r).settings === null ? X("", !0) : (G(), K("ul", c3, [J(dy, {
				path: "",
				name: R(o)("library"),
				selected: R(r).folder,
				onSelect: w
			}, null, 8, ["name", "selected"])]))], 10, s3),
			p.value ? (G(), K("div", {
				key: 0,
				class: "shade",
				onClick: _[7] ||= (e) => p.value = !1
			})) : X("", !0),
			q("main", {
				class: ge(["main", {
					"is-list": u.value === "list",
					"has-many": R(r).chosen.length > 1
				}]),
				"aria-busy": R(r).loading
			}, [q("div", u3, [
				q("nav", d3, [R(r).folder === "" ? (G(), K("strong", f3, k(R(o)("library")), 1)) : (G(), K("button", {
					key: 0,
					type: "button",
					onClick: _[8] ||= (e) => w("")
				}, k(R(o)("library")), 1)), (G(!0), K(U, null, gl(R(u1)(R(r).folder), (e) => (G(), K(U, { key: e }, [_[28] ||= q("span", { "aria-hidden": "true" }, "/", -1), e === R(r).folder ? (G(), K("strong", p3, k(R(c1)(e)), 1)) : (G(), K("button", {
					key: 1,
					type: "button",
					onClick: (t) => w(e)
				}, k(R(c1)(e)), 9, m3))], 64))), 128))]),
				x.value.length > 1 ? ss((G(), K("select", {
					key: 0,
					"onUpdate:modelValue": _[9] ||= (e) => R(r).kind = e,
					class: "input",
					"aria-label": R(o)("type"),
					onChange: _[10] ||= (e) => R(r).load()
				}, [q("option", g3, k(R(o)("typeAll")), 1), (G(!0), K(U, null, gl(x.value, (e) => (G(), K("option", {
					key: e,
					value: e
				}, k(R(o)(c[e])), 9, _3))), 128))], 40, h3)), [[l_, R(r).kind]]) : X("", !0),
				ss(q("select", {
					"onUpdate:modelValue": _[11] ||= (e) => R(r).sort = e,
					class: "input",
					"aria-label": R(o)("sort"),
					onChange: te
				}, [(G(), K(U, null, gl(l, (e, t) => q("option", {
					key: t,
					value: t
				}, k(R(o)(e)), 9, t6)), 64))], 40, e6), [[l_, R(r).sort]]),
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("grid"),
					"aria-pressed": u.value === "grid",
					onClick: _[12] ||= (e) => T("grid")
				}, [J($, { name: "grid" })], 8, n6),
				q("button", {
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("list"),
					"aria-pressed": u.value === "list",
					onClick: _[13] ||= (e) => T("list")
				}, [J($, { name: "list" })], 8, r6)
			]), R(r).failure === null ? (G(), K(U, { key: 1 }, [R(r).folders.length > 0 ? (G(), K(U, { key: 0 }, [q("h2", null, k(R(o)("folders")), 1), q("div", a6, [(G(!0), K(U, null, gl(R(r).folders, (e) => (G(), fp(sy, {
				key: e.id,
				folder: e,
				onOpen: (t) => w(e.id),
				onRename: (t) => d.value = {
					type: "renameFolder",
					folder: e
				},
				onMove: (t) => d.value = {
					type: "move",
					paths: [e.id]
				},
				onDelete: (t) => d.value = {
					type: "delete",
					paths: [e.id],
					name: e.name,
					isFolder: !0
				}
			}, null, 8, [
				"folder",
				"onOpen",
				"onRename",
				"onMove",
				"onDelete"
			]))), 128))])], 64)) : X("", !0), R(r).files.length > 0 ? (G(), K(U, { key: 1 }, [
				q("h2", null, k(R(o)("files")), 1),
				J(iy, {
					onUse: ne,
					onDelete: E,
					onClick: O
				}),
				R(r).page < R(r).pages ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button more",
					disabled: R(r).loading,
					onClick: _[15] ||= (e) => R(r).load(R(r).page + 1)
				}, k(R(o)("loadMore")), 9, o6)) : X("", !0)
			], 64)) : R(r).loading ? (G(), K("p", s6, k(R(o)("loading")) + "…", 1)) : R(r).search !== "" || R(r).kind !== "" ? (G(), K("div", c6, [q("p", null, k(R(o)("nothingFound")), 1)])) : R(r).folders.length === 0 ? (G(), K("div", l6, [
				J($, { name: "upload" }),
				q("strong", null, k(R(o)("empty")), 1),
				R(r).may("Upload") ? (G(), K("p", u6, k(R(o)("emptyHint")), 1)) : X("", !0)
			])) : X("", !0)], 64)) : (G(), K("div", i6, [q("p", null, k(R(s)(R(r).failure)), 1), q("button", {
				type: "button",
				class: "button",
				onClick: _[14] ||= (e) => R(r).settings === null ? R(r).start(R(r).folder) : R(r).load()
			}, k(R(o)("retry")), 1)]))], 10, l3),
			y.value && !m.value ? (G(), fp(gv, {
				key: y.value.id,
				file: y.value,
				onClose: _[16] ||= (e) => m.value = !0,
				onEdit: _[17] ||= (e) => f.value = y.value,
				onRename: _[18] ||= (e) => d.value = {
					type: "rename",
					file: y.value
				},
				onMove: _[19] ||= (e) => d.value = {
					type: "move",
					paths: [y.value.id]
				},
				onDelete: E
			}, null, 8, ["file"])) : m.value ? X("", !0) : (G(), K("p", d6, k(R(o)("detailsHint")), 1)),
			q("footer", f6, [
				q("span", null, k(R(r).chosen.length > 0 ? R(o)("chosen", { count: R(r).chosen.length }) : R(o)("nothingChosen")), 1),
				R(r).chosen.length > 1 ? (G(), K(U, { key: 0 }, [R(r).may("Move") ? (G(), K("button", {
					key: 0,
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("move"),
					title: R(o)("move"),
					onClick: _[20] ||= (e) => d.value = {
						type: "move",
						paths: R(r).chosen.map(({ id: e }) => e)
					}
				}, [J($, { name: "move" })], 8, p6)) : X("", !0), R(r).may("Delete") ? (G(), K("button", {
					key: 1,
					type: "button",
					class: "button is-square",
					"aria-label": R(o)("delete"),
					title: R(o)("delete"),
					onClick: E
				}, [J($, { name: "delete" })], 8, m6)) : X("", !0)], 64)) : X("", !0),
				R(r).chosen.length > 0 ? (G(), K("button", {
					key: 1,
					type: "button",
					class: "button",
					onClick: _[21] ||= (e) => R(r).clear()
				}, [J($, { name: "close" }), Y(k(R(o)("clear")), 1)])) : X("", !0),
				e.picker === null ? X("", !0) : (G(), K("button", {
					key: 2,
					type: "button",
					class: "button is-main",
					disabled: !b.value,
					onClick: _[22] ||= (e) => R(n).insert(R(r).chosen)
				}, k(R(r).chosen.length > 1 && e.picker.multiple ? R(o)("insertMany", { count: R(r).chosen.length }) : R(o)("insert")), 9, h6))
			]),
			J(h4),
			q("div", g6, [R(a) ? (G(), K("p", {
				key: 0,
				class: ge(["notice", { "is-error": R(a).isError }])
			}, k(R(a).text), 3)) : X("", !0)]),
			g.value > 0 && R(r).may("Upload") ? (G(), K("div", _6, k(R(o)("dropHere", { name: v.value })), 1)) : X("", !0),
			d.value === null ? X("", !0) : (G(), fp(l4, {
				key: d.value.type,
				task: d.value,
				onClose: _[23] ||= (e) => d.value = null
			}, null, 8, ["task"])),
			f.value === null ? X("", !0) : (G(), fp(g2, {
				key: 5,
				file: f.value,
				onClose: _[24] ||= (e) => f.value = null
			}, null, 8, ["file"]))
		], 32));
	}
}), 
// src/app/main.ts
tb = new URL(window.location.href);
function nb(e) {
	let t = e?.folder ?? tb.searchParams.get("folder") ?? "";
	for (let e of [
		"r",
		"picker",
		"locale",
		"folder"
	]) tb.searchParams.delete(e);
	tb.hash = "", i1(eb, {
		address: tb.href,
		folder: t,
		picker: e
	}).mount("#app");
}
if (tb.searchParams.has("picker") && window.parent !== window) {
	let e = (t) => {
		let n = function(e, t) {
			let n = e.data;
			return e.origin !== window.location.origin || t === null || e.source !== t ? null : typeof n == "object" && n && n.source === a1 ? n : null;
		}(t, window.parent);
		n?.type === "open" && (window.removeEventListener("message", e), nb(n.request));
	};
	window.addEventListener("message", e), o1(window.parent, { type: "ready" });
} else nb(null);
