# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITest.spec.js >> Basic authentication
- Location: tests\APITest.spec.js:220:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 502
```

# Test source

```ts
  135 | 
  136 | //----------------------------------------------------------------------------------------------------------
  137 | //route.abort() - Blocks the request; it will not reach the actual server.
  138 | //Once you call route.abort(), you should not call route.continue() for the same route.
  139 | test('interceptions',async({page})=>{
  140 | //Intercepts requests matching the specified URL pattern.
  141 | //Whenever the browser requests this config.json file, the callback executes.
  142 |     await page.route('**/appointment/assets/config.json',async(route)=>{
  143 |        //await route.continue()//Allows the request to reach the actual server.
  144 |        await route.abort()//blocks the API request.(**/appointment/assets/config.json)
  145 |     })
  146 | 
  147 | await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login")
  148 | 
  149 | })
  150 | 
  151 | //-----------------------------------------------------------------------------------------------------------
  152 | //route.fulfill() - Instead of sending the request to the actual server, Playwright provides a fake response 
  153 | //directly to the browser.
  154 | test('using fullfill',async({page})=>{
  155 | //Intercepts requests matching the specified URL pattern.
  156 | //Whenever the browser requests this config.json file, the callback executes.
  157 |     await page.route('**/appointment/assets/config.json',async(route)=>{
  158 |          await route.fulfill({
  159 |            status: 401,
  160 |         contentType: 'application/json',
  161 |         body: JSON.stringify({
  162 |             message: "Unauthorized"
  163 |         })
  164 |     });
  165 |     })
  166 | 
  167 | await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login")
  168 | 
  169 | })
  170 | 
  171 | //----------------------------------------------------------------------------------------------------------------------
  172 | 
  173 | //Schema Testing
  174 | import Ajv from "ajv"; //Imports the AJV library.
  175 | 
  176 | test('schema api testing',async({request})=>{
  177 |     let response = await request.get('https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewAllAdmin?role=ADMIN')
  178 | 
  179 |     await expect(response.status()).toBe(200);
  180 |     let finalresponse =await response.json();
  181 |      // Define expected schema
  182 |     const schema = {
  183 |         type: "array",
  184 |         items: {
  185 |             type: "object",
  186 |             properties: {
  187 |                 id: { type: "number" },
  188 |                 email: { type: "string" },
  189 |                 name: { type: "string" },
  190 |                 password: { type: "string" },
  191 |                 role: { type: "string" },
  192 |                 counter: {
  193 |                     type: ["string", "null"]
  194 |                 },
  195 |                 encodingCenter: { type: "string" },
  196 |                 encodingCenterId: { type: "string" }
  197 |             },
  198 |             required: [ //defines which fields must be present. 
  199 |                 "id",
  200 |                 "email",
  201 |                 "name",
  202 |                 "password",
  203 |                 "role",
  204 |                 "counter",
  205 |                 "encodingCenter",
  206 |                 "encodingCenterId"
  207 |             ]
  208 |         }
  209 |     };
  210 |     //creates an AJV instance.
  211 |    let ajv = new Ajv();//ajv is the object we use to perform schema validation.
  212 |    let validate = ajv.compile(schema)//We are preparing the validator before checking the actual API data.
  213 |    let isvalid = validate(finalresponse);//validate(data) compares your API response with the expected schema.
  214 |    console.log(validate.errors)
  215 |    await expect(isvalid).toBe(true)
  216 | })
  217 | 
  218 | //--------------------------------------------------------------------------------------------------------------
  219 | 
  220 | test.only('Basic authentication', async ({ request }) => {
  221 | 
  222 |     const credentials = Buffer
  223 |         .from('Superadmint:Admin@123')
  224 |         .toString('base64');
  225 | 
  226 |     const response = await request.get(
  227 |         'https://pdms-lb-1935476243.ap-southeast-1.elb.amazonaws.com/PDMS_v1/assets/config.json',
  228 |         {
  229 |             headers: {
  230 |                 Authorization: `Basic ${credentials}`
  231 |             }
  232 |         }
  233 |     );
  234 | 
> 235 |     expect(response.status()).toBe(200);
      |                               ^ Error: expect(received).toBe(expected) // Object.is equality
  236 |     console.log('URL:', response.url());
  237 |     console.log('Response headers:', response.headers());
  238 |     console.log('Response body:', await response.text());
  239 | 
  240 | });
```