export function sqliteBinding(database) {
  return {
    prepare(sql) {
      const stmt = database.prepare(sql);
      const wrap = args => ({
        bind:(...newArgs) => wrap(newArgs),
        first:async () => stmt.get(...args) ?? null,
        all:async () => ({results:stmt.all(...args)}),
        run:async () => ({meta:stmt.run(...args)}),
        runSync:() => ({meta:stmt.run(...args)})
      });
      return wrap([]);
    },
    async batch(statements) {
      database.exec('BEGIN');
      try {
        const results = statements.map(statement => statement.runSync());
        database.exec('COMMIT');
        return results;
      } catch (error) {
        database.exec('ROLLBACK');
        throw error;
      }
    }
  };
}
