// Straight round duct, standard air. Same math as the duct server in RevitMEPTransparent (AltshulTsal.cs).
// cfm, inches, feet, roughness in feet
window.ductDrop = function (Q, dIn, L, eps) {
  var D = dIn / 12, A = Math.PI * D * D / 4, V = Q / A, Pv = Math.pow(V / 4005, 2), Re = V / 60 * D / 1.57e-4, f, rule;
  if (Re < 2300) { f = 64 / Re; rule = 'laminar'; }
  else {
    f = 0.11 * Math.pow(eps / D + 68 / Re, 0.25); rule = 'plain';
    if (f < 0.018) { f = 0.85 * f + 0.0028; rule = 'corrected'; }
  }
  var dP = f * (L / D) * Pv;
  return { A: A, V: V, Pv: Pv, Re: Re, f: f, rule: rule, dP: dP, rate: dP / L * 100 };
};
