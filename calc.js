// Pure calculations. Rule everywhere: positive = favorable (F), negative = unfavorable (U).
window.Calc = {
  // sq, aq = total quantities or hours; buy = quantity purchased (optional)
  direct({sq, sp, aq, ap, buy}) {
    const r = {total: sq*sp - aq*ap, price: (sp-ap)*aq, qty: (sq-aq)*sp};
    if (buy) r.purchase = (sp-ap)*buy;
    return r;
  },
  // items: [{sq, sp, aq, ap}] with sq = total standard quantity for actual output
  mix(items) {
    const S = items.reduce((t,i)=>t+i.sq,0), A = items.reduce((t,i)=>t+i.aq,0);
    const o = {price:0, qty:0, mix:0, yield:0, total:0};
    o.rows = items.map(i => {
      const r = {sm:i.sq/S, am:i.aq/A, price:(i.sp-i.ap)*i.aq, qty:(i.sq-i.aq)*i.sp,
        mix:A*(i.sq/S-i.aq/A)*i.sp, yield:(S-A)*(i.sq/S)*i.sp, total:i.sq*i.sp-i.aq*i.ap};
      for (const k in o) if (typeof o[k]==='number') o[k]+=r[k];
      return r;
    });
    return Object.assign(o,{S,A});
  },
  overhead({cap, bv, bf, sh, ah, av, af}) {
    const vr=bv/cap, fr=bf/cap, tr=vr+fr, alloc=sh*tr, fbs=bf+sh*vr, fba=bf+ah*vr, act=av+af;
    return {vr, fr, tr, alloc, fbs, fba, act, total:alloc-act, control:fbs-act, volume:alloc-fbs,
      spend:fba-act, eff:fbs-fba, vspend:ah*vr-av, fspend:bf-af};
  },
  // One period, no opening inventory; fixed overhead absorbed on units produced
  income({made, sold, price, vc, fmo, vm, fa}) {
    const f=fmo/made;
    return {f, abs:sold*(price-vc-f-vm)-fa, vari:sold*(price-vc-vm)-fmo-fa, diff:(made-sold)*f};
  }
};
