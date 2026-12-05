// import {test,expect} from '@playwright/test'

// test('Get Method', async({request})=>{ //Playwright provides the API request fixture

//     //Sends an HTTP GET request directly to the server.
//     let output = await request.get('https://www.epassport.gov.mw/MalawiIMSService/mis/findTheApplicantSummary?refId=N8000030000119440')

//     console.log(JSON.stringify(await output.json(),null,1));
//                 //(/Converts that object into a JSON string(Reads the API response as a JavaScript object,No custom conversion,2 spaces per level))             
                
                                                    
//     await expect(output.status()).toBe(200) //Checks whether the actual result matches the expected result.
// })

// test('Post Method', async ({request})=>{
//    let output =  await request.post('https://www.epassport.gov.mw/card-malawi-service/api/generate/passportNo',
//         {
//             data:{"rids": ["A008622","A008623","A008624","A008627","A008628","A008629","A008630"]},//This is the data you are sending to the server.
//             headers:{'Accept': 'application/json'}, //This tells the server that your client prefers to receive JSON. 
            
//         });
     
//     console.log(JSON.stringify(await output.text(),null,2))

//     await expect.soft(output.status()).toBe(200)
// })


// test('Put Method', async ({request})=>{
//    let output =  await request.put('https://www.epassport.gov.mw/card-malawi-service/api/generate/passportNo',
//         {
//             data:{"rids": ["A008622","A008623","A008688","A008688","A008628","A008629","A008630"]},
//             headers:{'Accept': 'application/json'},
            
//         });
     
//     console.log(JSON.stringify(await output.text(),null,2))

//     await expect.soft(output.status()).toBe(200)
// })

//-------------------------------------------------------------------------------------------------------------------------
//GET
import {test,expect} from "@playwright/test"

test('get user api',async ({request})=>{// here we are using request fixture
    let response = await request.get("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewAllAdmin?role=ADMIN")
console.log(JSON.stringify(await response.json(),null,1));
//Converts that object into a JSON string(Reads the API response as a JavaScript object,No custom conversion,2 spaces per level))
    await expect(response.status()).toBe(200)
})

//---------------------------------------------------------------------------------------------------------------------------
//POST

test('using post',async({request})=>{
    let response = await request.post("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/create",{
        data:{
            email: "arunkrishna1410@gmailll.com",encodingCenter:"20010 - Dubai, UAE",encodingCenterId:"20010",
            name:"Arun ",password:"Admin@123",role:"ADMIN"
        },
    })

    console.log(await response.text())//Prints the response body as text.
})

//-----------------------------------------------------------------------------------------------------------------------

test('using put',async({request})=>{
    let response = await request.put("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/create",{
        data:{
            email: "arunkrish1410@gmailll.com",
            name:"Sanjay "
        },
    })

    console.log(await response.text())//Prints the response body as text.
    //types of validation we have.
    await expect.soft(response.status()).toBe(200);
    expect (typeof response).toBe('object')
    expect (response.email).toBe('arunkrishna1410@gmailll.com')
    expect (response.name).toBeDefined();
    expect (typeof response)
})

//-----------------------------------------------------------------------------------------------------------------------

test('using delete',async({request})=>{
    let response = await request.delete("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewUserbyLocation?locationId=10002")
    console.log(response.status())
})

//------------------------------------------------------------------------------------------------------------------------
//HEADERS CONCEPT

test('using headers',async({request})=>{
   let response =  await request.put('https://jsonplaceholder.typicode.com/users/1',{
        headers:{
            'content-type':'application/json',//Type of data being sent by
            'Accept':'application/json'//Type of data expected
        },
        data:{
              "name": "Arun king",
                "username": "Arun",
        }
    })

    await expect(response.status()).toBe(200)
    console.log(response.headers())//it will print the header detials
    await expect(response.headers()['content-type']).toBeDefined();
    await expect(response.headers()['content-type']).toContain('application/json');

})

//----------------------------------------------------------------------------------------------------------------
//NETWORK INTERCEPTION CONCEPT
//route.request and route.continue
test('basic interception',async ({page})=>{
    await page.route('**/appointment/assets/config.json',async(route)=>{
//page.route() intercepts network requests.//It looks for a request URL matching **/appointment/assets/config.json.
//** means any characters can appear before that URL path.
        console.log("Interception happened")

        let result = route.request();//returns the intercepted request object.

        console.log(`Headers :`, result.headers());//Print request headers
        console.log(`url :`, result.url())//Print request URL
        console.log(`method :` , result.method())//Print HTTP method
        await route.continue();//Send the request to the actual server
    })

    await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login");
     
})

//----------------------------------------------------------------------------------------------------------
//route.abort() - Blocks the request; it will not reach the actual server.
//Once you call route.abort(), you should not call route.continue() for the same route.
test('interceptions',async({page})=>{
//Intercepts requests matching the specified URL pattern.
//Whenever the browser requests this config.json file, the callback executes.
    await page.route('**/appointment/assets/config.json',async(route)=>{
       //await route.continue()//Allows the request to reach the actual server.
       await route.abort()//blocks the API request.(**/appointment/assets/config.json)
    })

await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login")

})

//-----------------------------------------------------------------------------------------------------------
//route.fulfill() - Instead of sending the request to the actual server, Playwright provides a fake response 
//directly to the browser.
test('using fullfill',async({page})=>{
//Intercepts requests matching the specified URL pattern.
//Whenever the browser requests this config.json file, the callback executes.
    await page.route('**/appointment/assets/config.json',async(route)=>{
         await route.fulfill({
           status: 401,
        contentType: 'application/json',
        body: JSON.stringify({
            message: "Unauthorized"
        })
    });
    })

await page.goto("https://apps.uat.mspsandbox.com/appointment/#/login")

})

//----------------------------------------------------------------------------------------------------------------------

//Schema Testing
import Ajv from "ajv"; //Imports the AJV library.

test('schema api testing',async({request})=>{
    let response = await request.get('https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewAllAdmin?role=ADMIN')

    await expect(response.status()).toBe(200);
    let finalresponse =await response.json();
     // Define expected schema
    const schema = {
        type: "array",
        items: {
            type: "object",
            properties: {
                id: { type: "number" },
                email: { type: "string" },
                name: { type: "string" },
                password: { type: "string" },
                role: { type: "string" },
                counter: {
                    type: ["string", "null"]
                },
                encodingCenter: { type: "string" },
                encodingCenterId: { type: "string" }
            },
            required: [ //defines which fields must be present. 
                "id",
                "email",
                "name",
                "password",
                "role",
                "counter",
                "encodingCenter",
                "encodingCenterId"
            ]
        }
    };
    //creates an AJV instance.
   let ajv = new Ajv();//ajv is the object we use to perform schema validation.
   let validate = ajv.compile(schema)//We are preparing the validator before checking the actual API data.
   let isvalid = validate(finalresponse);//validate(data) compares your API response with the expected schema.
   console.log(validate.errors)
   await expect(isvalid).toBe(true)
})

//--------------------------------------------------------------------------------------------------------------
//basic authentication 
test('authentication', async({request})=>{
                                //Pass username and password    //Convert credentials into Base64
    const basic = Buffer.from('document@gmail2.com:Admin@123').toString('base64')

    let response = await request.post('https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login',{
        //Playwright sends the request with the Authorization header.
        headers:{
            //The server checks whether the credentials are valid.
            Authorization: `Basic ${basic}`
        }
    })
    await expect.soft(response.status()).toBe(200)
})

//-------------------------------------------------------------------------------------------------------------
//BEARER TOKEN

test('using bearer token', async ({ request }) => {
      // Step 1: Login API
    let loginresponse = await request.post(
        "https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login",
        {
            data: {
                email: "document@gmail.com",
                password: "Admin@123"
            }
        });                                
        // Step 2: Extract token            
        let responsebody = await loginresponse.json();
        console.log(responsebody)
        let accessToken = responsebody.accessToken;
        console.log(accessToken)

    // Step 3: Pass token to protected API
    const response = await request.get('https://example.com/api/users',
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );
    // Step 4: Validate response
    expect(response.status()).toBe(200);
    const data = await response.json();
    console.log(data);
});

//-------------------------------------------------------------------------------------------------------------------------
// API key authentication
test('api authentication token',async({request})=>{
    let response = await request.get('https://api.thecatapi.com/v1/images/search',{
        headers:{//Sends the API key through the request header.
            'x-api-key': 'live_vZUBpk29SlNQgo1UEG3iKN2pJ2IPYsGSgNZYHQVlYvxRSEocJJTCqA80HoPy5OMK'
        }
    })
    await expect(response.status()).toBe(200);
    let data = await response.json()
    console.log(data)
    
})

//--------------------------------------------------------------------------------------------------------------------------

test.only('Request chaining',async({request})=>{
   let response = await request.post('https://apps.uat.mspsandbox.com/v1/tokenpass/auth/login',{
        data:{
            email: "superadmin@gmail.com",
            password:"Admin@123"
        }
    })
    let responsebody = await response.json()
    await expect(response.status()).toBe(200);
    let token = responsebody.token;
    console.log(responsebody)
    console.log(token)
    
})