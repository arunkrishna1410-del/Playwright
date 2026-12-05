# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITest.spec.js >> using bearer token
- Location: tests\APITest.spec.js:237:6

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 401
```

# Test source

```ts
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
  219 | //basic authentication 
  220 | test('authentication', async({request})=>{
  221 |                                 //Pass username and password    //Convert credentials into Base64
  222 |     const basic = Buffer.from('document@gmail2.com:Admin@123').toString('base64')
  223 | 
  224 |     let response = await request.post('https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login',{
  225 |         //Playwright sends the request with the Authorization header.
  226 |         headers:{
  227 |             //The server checks whether the credentials are valid.
  228 |             Authorization: `Basic ${basic}`
  229 |         }
  230 |     })
  231 |     await expect.soft(response.status()).toBe(200)
  232 | })
  233 | 
  234 | //-------------------------------------------------------------------------------------------------------------
  235 | //BEARER TOKEN
  236 | 
  237 | test.only('using bearer token',async ({request})=>{
  238 |     let loginresponse = await request.post("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login",{
  239 |         data:{
  240 |             username:"document@gmail",
  241 |             password:"Admin@123"
  242 |         }
  243 |     })
  244 |     
> 245 |     await expect(loginresponse.status()).toBe(200);
      |                                          ^ Error: expect(received).toBe(expected) // Object.is equality
  246 |     let responsebody = await loginresponse.json();
  247 |     console.log(responsebody)
  248 |     let accessToken = responsebody.accessToken;
  249 |     console.log(`access Token : `, accessToken) 
  250 | })
```