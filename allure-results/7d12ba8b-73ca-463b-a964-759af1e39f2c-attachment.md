# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITest.spec.js >> Request chaining
- Location: tests\APITest.spec.js:283:6

# Error details

```
TypeError: response.header is not a function
```

# Test source

```ts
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
  237 | test('using bearer token', async ({ request }) => {
  238 |       // Step 1: Login API
  239 |     let loginresponse = await request.post(
  240 |         "https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login",
  241 |         {
  242 |             data: {
  243 |                 email: "document@gmail.com",
  244 |                 password: "Admin@123"
  245 |             }
  246 |         });                                
  247 |         // Step 2: Extract token            
  248 |         let responsebody = await loginresponse.json();
  249 |         console.log(responsebody)
  250 |         let accessToken = responsebody.accessToken;
  251 |         console.log(accessToken)
  252 | 
  253 |     // Step 3: Pass token to protected API
  254 |     const response = await request.get('https://example.com/api/users',
  255 |         {
  256 |             headers: {
  257 |                 Authorization: `Bearer ${token}`
  258 |             }
  259 |         }
  260 |     );
  261 |     // Step 4: Validate response
  262 |     expect(response.status()).toBe(200);
  263 |     const data = await response.json();
  264 |     console.log(data);
  265 | });
  266 | 
  267 | //-------------------------------------------------------------------------------------------------------------------------
  268 | // API key authentication
  269 | test('api authentication token',async({request})=>{
  270 |     let response = await request.get('https://api.thecatapi.com/v1/images/search',{
  271 |         headers:{//Sends the API key through the request header.
  272 |             'x-api-key': 'live_vZUBpk29SlNQgo1UEG3iKN2pJ2IPYsGSgNZYHQVlYvxRSEocJJTCqA80HoPy5OMK'
  273 |         }
  274 |     })
  275 |     await expect(response.status()).toBe(200);
  276 |     let data = await response.json()
  277 |     console.log(data)
  278 |     
  279 | })
  280 | 
  281 | //--------------------------------------------------------------------------------------------------------------------------
  282 | 
  283 | test.only('Request chaining',async({request})=>{
  284 |    let response = await request.post('https://pdms-lb-1935476243.ap-southeast-1.elb.amazonaws.com/pms_v1/login',{
  285 |         data:{
  286 |             pwd:"Admin@123",
  287 |             uname:"Superadmin"
  288 |         }
  289 |     })
  290 |     let responsebody = await response.json()
  291 |     await expect(response.status()).toBe(200);
> 292 |     console.log(await response.header());
      |                                ^ TypeError: response.header is not a function
  293 |     console.log(responsebody)
  294 |     
  295 | })
```