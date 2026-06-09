import postgres from "postgres";

const sql = postgres(
  "postgresql://postgres.elgvrwuxmustptjjflzn:[ArDp_1895@@Av]@aws-1-sa-east-1.pooler.supabase.com:5432/postgres",
);

export default sql;
