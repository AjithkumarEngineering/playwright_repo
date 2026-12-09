import { test, expect } from '@playwright/test';

const BASE_URL = 'https://restful-booker.herokuapp.com';

test.describe('API Automation', () => {
  let BookingID;
  let Token;
  test.beforeAll('Create auth token', async ({ request }) => {
    // 1. Generate Auth Token
    const authRes = await request.post(`${BASE_URL}/auth`, {
      data: { username: 'admin', password: 'password123' },
    });

    expect(authRes.status()).toBe(200);
    const authbody = await authRes.json();
    Token = await authbody.token;
    console.log(`Token is : ${Token}`);
    expect(authbody.token).toBeTruthy();

    // 2. Create Initial Booking
    const bookingData = {
      firstname: 'Ajithkumar',
      lastname: 'Velmurugan',
      totalprice: 211,
      depositpaid: true,
      bookingdates: { checkin: '2026-12-10', checkout: '2026-12-15' },
      additionalneeds: 'Breakfast',
    };

    const res = await request.post(`${BASE_URL}/booking`, { data: bookingData });

    expect(res.status()).toBe(200);
    const body = await res.json();
    expect(body.bookingid).toBeTruthy();
    expect(body.booking).toMatchObject(bookingData);
    BookingID = await body.bookingid;
    console.log(`Booking ID is : ${BookingID}`)

  });

  test("Update the booking", async ({ request }) => {

    const putres = await request.put(`${BASE_URL}/booking/${BookingID}`, {

      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${Token}`,
      },
      data: {
        "firstname": "MURGESHWARI",
        "lastname": "VELMURUGAN",
        "totalprice": 134,
        "depositpaid": true,
        "bookingdates": {
          "checkin": "2019-01-01",
          "checkout": "2026-01-01",
        },
        "additionalneeds": "DINNER",
      }
    })

    expect(putres.status()).toBe(200);
    const body = await putres.json();
    console.log(body)
    expect(body.firstname).toBe('MURGESHWARI');
    expect(body.totalprice).toBe(134);

  })

  test("partial Update in this data" , async({request})=>{

    const patchResponse=await request.patch(`${BASE_URL}/booking/${BookingID}`, {
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "Cookie": `token=${Token}`,
      },
      data: {
        "firstname": "SUMO",
        "lastname": "BENZ",
        },
      }
    )
    expect(patchResponse.status()).toBe(200);
    const patchBody=await patchResponse.json();
    console.log(patchBody)

  })

  test('delete request',async({request})=>{

      const deleteResponse=await request.delete(`${BASE_URL}/booking/${BookingID}`, {
      headers: {
        'Content-Type': 'application/json',
        Cookie: `token=${Token}`,
      },
    });

    // Restful-Booker returns 201 on successful deletion
    expect(deleteResponse.status()).toBe(201);

    // 2. Verify the booking no longer exists
    const getResponse = await request.get(`${BASE_URL}/booking/${BookingID}`);
    expect(getResponse.status()).toBe(404);

  })


    // test('Auth fails with wrong password', async ({ request }) => {
    //   const res = await request.post(`${BASE_URL}/auth`, {
    //     data: { username: 'admin', password: 'wrong' },
    //   });

    //   const body = await res.json();
    //   expect(body.token).toBeUndefined();
    //   expect(body.reason).toBe('Bad credentials');
    // });
});