# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: APITest.spec.js >> using put
- Location: tests\APITest.spec.js:69:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 200
Received: 405
```

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "arunkrishna1410@gmailll.com"
Received: undefined
```

# Test source

```ts
  1   | // import {test,expect} from '@playwright/test'
  2   | 
  3   | // test('Get Method', async({request})=>{ //Playwright provides the API request fixture
  4   | 
  5   | //     //Sends an HTTP GET request directly to the server.
  6   | //     let output = await request.get('https://www.epassport.gov.mw/MalawiIMSService/mis/findTheApplicantSummary?refId=N8000030000119440')
  7   | 
  8   | //     console.log(JSON.stringify(await output.json(),null,1));
  9   | //                 //(/Converts that object into a JSON string(Reads the API response as a JavaScript object,No custom conversion,2 spaces per level))             
  10  |                 
  11  |                                                     
  12  | //     await expect(output.status()).toBe(200) //Checks whether the actual result matches the expected result.
  13  | // })
  14  | 
  15  | // test('Post Method', async ({request})=>{
  16  | //    let output =  await request.post('https://www.epassport.gov.mw/card-malawi-service/api/generate/passportNo',
  17  | //         {
  18  | //             data:{"rids": ["A008622","A008623","A008624","A008627","A008628","A008629","A008630"]},//This is the data you are sending to the server.
  19  | //             headers:{'Accept': 'application/json'}, //This tells the server that your client prefers to receive JSON. 
  20  |             
  21  | //         });
  22  |      
  23  | //     console.log(JSON.stringify(await output.text(),null,2))
  24  | 
  25  | //     await expect.soft(output.status()).toBe(200)
  26  | // })
  27  | 
  28  | 
  29  | // test('Put Method', async ({request})=>{
  30  | //    let output =  await request.put('https://www.epassport.gov.mw/card-malawi-service/api/generate/passportNo',
  31  | //         {
  32  | //             data:{"rids": ["A008622","A008623","A008688","A008688","A008628","A008629","A008630"]},
  33  | //             headers:{'Accept': 'application/json'},
  34  |             
  35  | //         });
  36  |      
  37  | //     console.log(JSON.stringify(await output.text(),null,2))
  38  | 
  39  | //     await expect.soft(output.status()).toBe(200)
  40  | // })
  41  | 
  42  | //-------------------------------------------------------------------------------------------------------------------------
  43  | //GET
  44  | import {test,expect} from "@playwright/test"
  45  | 
  46  | test('get user api',async ({request})=>{// here we are using request fixture
  47  |     let response = await request.get("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewAllAdmin?role=ADMIN")
  48  | console.log(JSON.stringify(await response.json(),null,1));
  49  | //Converts that object into a JSON string(Reads the API response as a JavaScript object,No custom conversion,2 spaces per level))
  50  |     await expect(response.status()).toBe(200)
  51  | })
  52  | 
  53  | //---------------------------------------------------------------------------------------------------------------------------
  54  | //POST
  55  | 
  56  | test('using post',async({request})=>{
  57  |     let response = await request.post("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/create",{
  58  |         data:{
  59  |             email: "arunkrishna1410@gmailll.com",encodingCenter:"20010 - Dubai, UAE",encodingCenterId:"20010",
  60  |             name:"Arun ",password:"Admin@123",role:"ADMIN"
  61  |         },
  62  |     })
  63  | 
  64  |     console.log(await response.text())//Prints the response body as text.
  65  | })
  66  | 
  67  | //-----------------------------------------------------------------------------------------------------------------------
  68  | 
  69  | test('using put',async({request})=>{
  70  |     let response = await request.put("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/create",{
  71  |         data:{
  72  |             email: "arunkrish1410@gmailll.com",
  73  |             name:"Sanjay "
  74  |         },
  75  |     })
  76  | 
  77  |     console.log(await response.text())//Prints the response body as text.
  78  |     //types of validation we have.
  79  |     await expect.soft(response.status()).toBe(200);
  80  |     expect (typeof response).toBe('object')
> 81  |     expect (response.email).toBe('arunkrishna1410@gmailll.com')
      |                             ^ Error: expect(received).toBe(expected) // Object.is equality
  82  |     expect (response.name).toBeDefined();
  83  |     expect (typeof response)
  84  | })
  85  | 
  86  | //-----------------------------------------------------------------------------------------------------------------------
  87  | 
  88  | test('using delete',async({request})=>{
  89  |     let response = await request.delete("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewUserbyLocation?locationId=10002")
  90  |     console.log(response.status())
  91  | })
  92  | 
  93  | //------------------------------------------------------------------------------------------------------------------------
  94  | //HEADERS CONCEPT
  95  | 
  96  | test('using headers',async({request})=>{
  97  |    let response =  await request.put('https://jsonplaceholder.typicode.com/users/1',{
  98  |         headers:{
  99  |             'content-type':'application/json',//Type of data being sent by
  100 |             'Accept':'application/json'//Type of data expected
  101 |         },
  102 |         data:{
  103 |               "name": "Arun king",
  104 |                 "username": "Arun",
  105 |         }
  106 |     })
  107 | 
  108 |     await expect(response.status()).toBe(200)
  109 |     console.log(response.headers())//it will print the header detials
  110 |     await expect(response.headers()['content-type']).toBeDefined();
  111 |     await expect(response.headers()['content-type']).toContain('application/json');
  112 | 
  113 | })
  114 | 
  115 | //----------------------------------------------------------------------------------------------------------------
  116 | //NETWORK INTERCEPTION CONCEPT
  117 | //route.request and route.continue
  118 | test('basic interception',async ({page})=>{
  119 |     await page.route('**/appointment/assets/config.json',async(route)=>{
  120 | //page.route() intercepts network requests.//It looks for a request URL matching **/appointment/assets/config.json.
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
```