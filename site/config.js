// LEC Digital Membership — backend address.
// This is the club's ONE production Apps Script deployment (/exec URL).
// Only change this if the deployment is ever recreated.
window.LEC_API = "https://script.google.com/macros/s/AKfycbyrM4M-LnX6hJ_aq6s2tIFl8x4dL3VZ_1JVr-T30WjktoWunNRslvuFPXKBs1rmzVQpYQ/exec";

// Small helper every page uses.
window.lecApi = async function (params) {
  const url = window.LEC_API + "?api=1&" + new URLSearchParams(params).toString();
  const r = await fetch(url);
  if (!r.ok) throw new Error("network");
  return r.json();
};
