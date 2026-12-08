import{test, expect} from '@playwright/test';
import bookingApiRequestBody from '../test-data/post_dynamic_request_body.json';
import { stringFormat } from '../utilis/common.js';
test('Create POST API Request Using Dynamic JSON file', async ({request}) => {

    const dynamicRequestBody = stringFormat(JSON.stringify(bookingApiRequestBody), 'Jam', 'Brown', 'Breakfast');

    const postApiResponse = await request.post('/booking', {
        data: JSON.parse(dynamicRequestBody)

    })

    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);
    expect(postApiResponse).toBeOK();
    expect(postApiResponseBody.booking).toHaveProperty('firstname', 'Jam');
    expect(postApiResponseBody.booking).toHaveProperty('lastname', 'Brown');
    expect(postApiResponseBody.booking).toHaveProperty('totalprice', 111);
    expect(postApiResponseBody.booking).toHaveProperty('depositpaid', true);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');
    expect(postApiResponseBody.booking).toHaveProperty('additionalneeds', 'Breakfast');

})