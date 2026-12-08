import{test, expect} from '@playwright/test';
import bookingApiRequestBody from '../test-data/post_dynamic_request_body.json';
import { stringFormat } from '../utilis/common.js';
 test('query parameters request', async ({request}) => {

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
    // Get booking details using query parameters
    const getApiResponse = await request.get('/booking', {
        params: { firstname: 'Jam', lastname: 'Brown' }
    });
    console.log("..............................");
    expect(getApiResponse).toBeOK();
    console.log(await getApiResponse.json());
})