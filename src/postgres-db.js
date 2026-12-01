function rewriteSql(sql) {
  let out = '';
  let index = 1;
  let inSingle = false;
  for (let i = 0; i < sql.length; i += 1) {
    const ch = sql[i];
    if (ch === "'") {
      if (inSingle && sql[i + 1] === "'") {
        out += "''";
        i += 1;
        continue;
      }
      inSingle = !inSingle;
      out += ch;
      continue;
    }
    if (!inSingle && ch === '?') {
      out += '$' + index;
      index += 1;
      continue;
    }
    out += ch;
  }
  const trimmed = out.trim().replace(/;+\s*$/, '');
  if (/^INSERT\s+OR\s+IGNORE\s+INTO\s+/i.test(trimmed)) {
    return trimmed.replace(/^INSERT\s+OR\s+IGNORE\s+INTO\s+/i, 'INSERT INTO ') + ' ON CONFLICT DO NOTHING';
  }
  return trimmed;
}

const toResult = res => ({results: res?.rows ?? [], meta: {changes: Number(res?.rowCount ?? 0)}});

export function postgresBinding(pool) {
  return {
    prepare(sql) {
      const text = rewriteSql(sql);
      const wrap = args => ({
        sql: text,
        args,
        bind: (...newArgs) => wrap(newArgs),
        first: async () => (await pool.query(text, args)).rows?.[0] ?? null,
        all: async () => ({results: (await pool.query(text, args)).rows ?? []}),
        run: async () => toResult(await pool.query(text, args))
      });
      return wrap([]);
    },
    async batch(statements) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const settled = await Promise.all(statements.map(statement => client.query(statement.sql, statement.args)));
        await client.query('COMMIT');
        return settled.map(toResult);
      } catch (error) {
        await client.query('ROLLBACK').catch(() => {});
        throw error;
      } finally {
        client.release();
      }
    }
  };
}
