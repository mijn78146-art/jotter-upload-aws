import { app } from "./app";
import 'dotenv/config'

const port: number = Number(process.env.PORT) || 3000;
app.listen(port,'0.0.0.0', () => {
  console.log(`server is running at http://localhost:${port}`);
});
