# Playwright JavaScript Utilities

These files use JavaScript ES Modules (`.js`), not TypeScript.

## Install required packages

```bash
npm install @faker-js/faker mysql2 dotenv csv-parse xlsx
```

## Files

- `helper.js` — fixed helper values and price conversion.
- `dataGenerator.js` — Faker-based test data and FakeStore-style API payloads.
- `dbClient.js` — MySQL query execution using environment variables.
- `DataReader.js` — JSON, CSV, and Excel readers.

## MySQL environment variables

Create a `.env` file in the project root:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=your_user
DB_PASSWORD=your_password
DB_NAME=your_database
```

Do not commit `.env` or real credentials to Git.

## Example usage

```js
import { Helper } from "./helper.js";
import { RandomDataUtil } from "./dataGenerator.js";
import { executeQuery } from "./dbClient.js";
import { DataProvider } from "./DataReader.js";

console.log(Helper.convertPriceToNumber("$602.00"));
console.log(RandomDataUtil.getEmail());
console.log(RandomDataUtil.generateProductPayload());
console.log(DataProvider.readJson("./test-data/data.json"));

// Example only: use your own table and query.
// const rows = await executeQuery("SELECT * FROM users WHERE id = ?", [1]);
```

Ensure your `package.json` contains:

```json
{
  "type": "module"
}
```
