import{test, expect} from '@playwright/test';
import bookingApiRequestBody from '../test-data/post_dynamic_request_body.json';
import { stringFormat } from '../utilis/common.js';
import tokenRequestBody from '../test-data/token_request_body.json';
import putApiRequestBody from '../test-data/put_request_body.json';

test('Create PUT API Request Using Dynamic JSON file', async ({request}) => {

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
    console.log("..........put request...............");
    // Update booking details using PUT request
    
     const putApiResponse = await request.put(`/booking/${bookingId}`, {
        
        headers: {
            Cookie: `token=${tokenNo}`,
            "Content-Type": "application/json"
        }, 
        data: putApiRequestBody
    });

    expect(putApiResponse).toBeOK();
    const putApiResponseBody = await putApiResponse.json();
    expect(putApiResponseBody).toHaveProperty('firstname', 'UpdatedJam');
    expect(putApiResponseBody).toHaveProperty('lastname', 'UpdatedBrown');
    expect(putApiResponseBody).toHaveProperty('additionalneeds', 'Lunch');
    console.log("putResponseBody");
    console.log(putApiResponseBody);
});