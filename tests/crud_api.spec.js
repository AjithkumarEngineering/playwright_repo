import {test, expect} from "@playwright/test";

const BASE_URL="https://reqres.in"


test("Create the user using POST method", async({request})=>{

const postResponse=await request.post(`${BASE_URL}/api/users`, {

    headers:{
        "Content-Type": "application/json"
    },
    data: {
        "name":"morpheus",
        "job":"leader"
    }
});


const postResponseBody=await postResponse.json();
console.log(postResponseBody);
console.log(postResponse.status())
expect(postResponse.status()).toBe(201);
const text=await postResponse.text();
console.log(text);
expect(text).toContain("morpheus");
// expect(postResponseBody.data.id).toBe(2)
})

test("fetch the user using GET method", async({request})=>{

const getResponse=await request.get(`${BASE_URL}/api/users/2`);
const Resbody=await getResponse.json();
console.log(Resbody);
expect(getResponse.status()).toBe(200);
const text=await getResponse.text();
console.log(text);
expect(text).toContain("Janet");
expect(Resbody.data.id).toBe(2)
})