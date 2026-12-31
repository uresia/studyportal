import init from "sql.js";
import wasm from "sql.js/dist/sql-wasm.wasm?url";
const sql = init({ locateFile: () => wasm });
self.onmessage = async (e) => {
  try {
    const db = new (await sql).Database();
    db.run(
      "CREATE TABLE customers(id INTEGER PRIMARY KEY,name TEXT);CREATE TABLE orders(id INTEGER PRIMARY KEY, customer_id INTEGER); INSERT INTO customers VALUES(1,'Asha'),(2,'Ben'),(3,'Chen');INSERT INTO orders VALUES(101,1),(102,1),(103,3);",
    );
    if (e.data.ben) db.run("INSERT INTO orders VALUES(104,2)");
    const out = db.exec(e.data.q).at(-1);
    self.postMessage(
      out
        ? {
            columns: out.columns,
            values: out.values.slice(0, 100),
            total: out.values.length,
          }
        : { message: "Done. No rows returned." },
    );
    db.close();
  } catch (error) {
    self.postMessage({ message: String(error) });
  }
};
