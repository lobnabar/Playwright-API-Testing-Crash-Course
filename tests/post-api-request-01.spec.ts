import{test, expect} from '@playwright/test';

test('Create POST API Request Using Static Request Body', async ({request}) => {

    const postApiResponse = await request.post('/booking', {
        data: {
    "firstname" : "Jim",
    "lastname" : "Brown",
    "totalprice" : 111,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : "2018-01-01",
        "checkout" : "2019-01-01"
    },
    "additionalneeds" : "Breakfast"}

    })
    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);
    expect(postApiResponse.status()).toBe(200);
    expect(postApiResponseBody.booking).toHaveProperty('firstname', 'Jim');
    expect(postApiResponseBody.booking).toHaveProperty('lastname', 'Brown');
    expect(postApiResponseBody.booking).toHaveProperty('totalprice', 111);
    expect(postApiResponseBody.booking).toHaveProperty('depositpaid', true);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkin', '2018-01-01');
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkout', '2019-01-01');
    expect(postApiResponseBody.booking).toHaveProperty('additionalneeds', 'Breakfast');

})











