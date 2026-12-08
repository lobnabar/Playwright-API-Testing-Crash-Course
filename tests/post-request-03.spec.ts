import { faker } from '@faker-js/faker';
import{test, expect} from '@playwright/test';
import { DateTime } from 'luxon';
test('Create POST API Request Using dynamic Request Body', async ({request}) => {
    const firstName = faker.person.firstName();
    const lastName = faker.person.lastName();
    const totalprice = faker.number.int({ min: 100, max: 500 });
    const checkin = DateTime.now().toFormat('yyyy-MM-dd');
    const checkout = DateTime.now().plus({ days: 1 }).toFormat('yyyy-MM-dd');
    const postApiResponse = await request.post('/booking', {
        data: {
    "firstname" : firstName,
    "lastname" : lastName,
    "totalprice" : totalprice,
    "depositpaid" : true,
    "bookingdates" : {
        "checkin" : checkin,
        "checkout" : checkout
    },
    "additionalneeds" : "Breakfast"}

    })
    const postApiResponseBody = await postApiResponse.json();
    console.log(postApiResponseBody);
    expect(postApiResponse.status()).toBe(200);
    expect(postApiResponseBody.booking).toHaveProperty('firstname', firstName);
    expect(postApiResponseBody.booking).toHaveProperty('lastname', lastName);
    expect(postApiResponseBody.booking).toHaveProperty('totalprice', totalprice);
    expect(postApiResponseBody.booking).toHaveProperty('depositpaid', true);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkin', checkin);
    expect(postApiResponseBody.booking.bookingdates).toHaveProperty('checkout', checkout);
    expect(postApiResponseBody.booking).toHaveProperty('additionalneeds', 'Breakfast');

})