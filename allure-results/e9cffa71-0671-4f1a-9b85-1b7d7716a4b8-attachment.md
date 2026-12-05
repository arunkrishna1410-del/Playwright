# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITest.spec.js >> authentication
- Location: tests\APITest.spec.js:220:6

# Error details

```
TypeError: response.status is not a function
```

```
Error: apiRequestContext.get: headers[0].value: expected string, got object
```

# Test source

```ts
  121 | //** means any characters can appear before that URL path.
  122 |         console.log("Interception happened")
  123 | 
  124 |         let result = route.request();//returns the intercepted request object.
  125 | 
  126 |         console.log(`Headers :`, result.headers());//Print request headers
  127 |         console.log(`url :`, result.url())//Print request URL
  128 |         console.log(`method :` , result.method())//Print HTTP method
  129 |         await route.continue();//Send the request to the actual server
  130 |     })
  131 | 
  132 |     await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login");
  133 |      
  134 | })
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
  220 | test.only('authentication', async ({request})=>{
> 221 |    let response = request.get('https://pdms-lb-1935476243.ap-southeast-1.elb.amazonaws.com/PDMS_v1/assets/config.json',{
      |                           ^ Error: apiRequestContext.get: headers[0].value: expected string, got object
  222 |         headers:{
  223 |             Authorization:{
  224 |                 'Basic': 
  225 |                 Buffer.from('Superadmin:Admin@123').toString('base64')
  226 |             }
  227 |         }
  228 |     })
  229 |     await expect(response.status()).toBe(200)
  230 | })
```