const dns = require("dns");

dns.resolveSrv(
  "_mongodb._tcp.expense-tracker.hpy67pe.mongodb.net",
  (err, records) => {
    if (err) {
      console.error(err);
    } else {
      console.log(records);
    }
  }
);