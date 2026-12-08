import{test, expect} from '@playwright/test';
import bookingApiRequestBody from '../test-data/post_dynamic_request_body.json';
import { stringFormat } from '../utilis/common.js';
import tokenRequestBody from '../test-data/token_request_body.json';
import patchApiRequestBody from '../test-data/patch_request_body.json';

test('Create PATCH and DELETE API Request', async ({request}) => {

    const dynamicRequestBody = stringFormat(JSON.stringify(bookingApiRequestBody), 'Jam', 'Brown', 'Breakfast');

    const postApiResponse = await request.post('/booking', {
        data: JSON.parse(dynamicRequestBody)

    })

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);
    const bookingId = postApiResponseBody.bookingid;
    expect(postApiResponse).toBeOK();
    expect(postApiResponseBody.booking).toHaveProperty('firstname', 'Jam');
    expect(postApiResponseBody.booking).toHaveProperty('lastname', 'Brown');
    expect(postApiResponseBody.booking).toHaveProperty('totalprice', 111);
    expect(postApiResponseBody.booking).toHaveProperty('depositpaid', true);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');
    expect(postApiResponseBody.booking).toHaveProperty('additionalneeds', 'Breakfast');
    //get request to get the booking details using booking id
    const getApiResponse = await request.get(`/booking/${bookingId}`);
    console.log(".........get request..........");
    expect(getApiResponse).toBeOK();
    console.log(await getApiResponse.json());
    //generate token for put request
     const tokenResponse = await request.post('/auth', {data: tokenRequestBody});
    expect(tokenResponse).toBeOK();
     const tokenApiResponseBody = await tokenResponse.json();
     const tokenNo = tokenApiResponseBody.token;
     console.log(".......token................");
    console.log("Token No Is: " + tokenNo);
    console.log("..........patch request...............");
    // Update booking details using PATCH request
    
     const patchApiResponse = await request.patch(`/booking/${bookingId}`, {
        
        headers: {
            Cookie: `token=${tokenNo}`,
            "Content-Type": "application/json"
        }, 
        data: patchApiRequestBody
    });

    expect(patchApiResponse).toBeOK();
    const patchApiResponseBody = await patchApiResponse.json();
    expect(patchApiResponseBody).toHaveProperty('firstname', 'UpdatedJack');
    expect(patchApiResponseBody).toHaveProperty('lastname', 'Brown');
    expect(patchApiResponseBody).toHaveProperty('additionalneeds', 'Breakfast');
    console.log(patchApiResponseBody);
    console.log(".........delete request..........");
    // Delete booking details using DELETE request
    const deleteApiResponse = await request.delete(`/booking/${bookingId}`, {
        headers: {
            Cookie: `token=${tokenNo}`,
            "Content-Type": "application/json"
        }
    });
    expect(deleteApiResponse).toBeOK();
    expect(deleteApiResponse.status()).toBe(201);
    console.log("Booking Deleted Successfully");
});