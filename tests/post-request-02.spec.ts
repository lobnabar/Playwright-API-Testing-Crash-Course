import{test, expect} from '@playwright/test';
import bookingApiRequestBody from '../test-data/post_request_body.json';
test('Create POST API Request Using Static jason file', async ({request}) => {

    const postApiResponse = await request.post('/booking', {
        data: bookingApiRequestBody

    })
    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);
    expect(postApiResponse.status()).toBe(200);
    expect(postApiResponseBody.booking).toHaveProperty('firstname', 'Jam');
    expect(postApiResponseBody.booking).toHaveProperty('lastname', 'Brown');
    expect(postApiResponseBody.booking).toHaveProperty('totalprice', 111);
    expect(postApiResponseBody.booking).toHaveProperty('depositpaid', true);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');
    expect(postApiResponseBody.booking).toHaveProperty('additionalneeds', 'Breakfast');

})
