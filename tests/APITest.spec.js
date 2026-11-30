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
    await expect.soft(response.status()).toBe(201);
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
    await expect.soft(response.status()).toBe(200);
})

//-----------------------------------------------------------------------------------------------------------------------

test.only('using delete',async({request})=>{
    let response = await request.delete("https://apps.uat.mspsandbox.com/v1/tokenpass/auth/viewUserbyLocation?locationId=10002")
    console.log(response.status())
})