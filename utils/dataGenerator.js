import { faker } from "@faker-js/faker";

export class RandomDataUtil {
  // Person details
  static getFirstName() {
    return faker.person.firstName();
  }

  static getLastName() {
    return faker.person.lastName();
  }

  static getFullName() {
    return faker.person.fullName();
  }

  static getEmail() {
    return faker.internet.email();
  }

  static getPhoneNumber() {
    return faker.phone.number();
  }

  static getUsername() {
    return faker.internet.username();
  }

  static getPassword(length = 10) {
    return faker.internet.password({ length });
  }

  // Address details
  static getCountry() {
    return faker.location.country();
  }

  static getState() {
    return faker.location.state();
  }

  static getCity() {
    return faker.location.city();
  }

  static getStreet() {
    return faker.location.street();
  }

  static getStreetAddress() {
    return faker.location.streetAddress();
  }

  static getZipCode() {
    return faker.location.zipCode();
  }

  static getLatitude() {
    return faker.location.latitude().toString();
  }

  static getLongitude() {
    return faker.location.longitude().toString();
  }

  // Date details
  static getCurrentDate() {
    return faker.date.recent({ days: 0 }).toISOString().split("T")[0];
  }

  static getRecentDate(days = 10) {
    return faker.date.recent({ days }).toISOString().split("T")[0];
  }

  static getFutureDate(years = 1) {
    return faker.date.future({ years }).toISOString().split("T")[0];
  }

  static getPastDate(years = 1) {
    return faker.date.past({ years }).toISOString().split("T")[0];
  }

  // Commerce details
  static getProductName() {
    return faker.commerce.productName();
  }

  static getProductDescription() {
    return faker.commerce.productDescription();
  }

  static getProductPrice() {
    return faker.commerce.price({ min: 1, max: 500, dec: 2 });
  }

  static getDepartment() {
    return faker.commerce.department();
  }

  static getProductImageUrl() {
    return faker.image.url();
  }

  static getRandomNumber() {
    return faker.number.int({ min: 1, max: 999 });
  }

  // FakeStore API payloads
  static generateInvalidLoginPayload() {
    return {
      username: faker.internet.username(),
      password: faker.internet.password(),
    };
  }

  static generateProductPayload() {
    return {
      title: this.getProductName(),
      price: Number(this.getProductPrice()),
      description: this.getProductDescription(),
      image: this.getProductImageUrl(),
      category: this.getDepartment(),
    };
  }

  static generateUpdatedProductPayload() {
    return {
      title: `Updated ${this.getProductName()}`,
      price: Number(this.getProductPrice()),
      description: this.getProductDescription(),
      image: this.getProductImageUrl(),
      category: this.getDepartment(),
    };
  }

  static generateUserPayload() {
    return {
      email: this.getEmail(),
      username: this.getUsername(),
      password: this.getPassword(),
      name: {
        firstname: this.getFirstName(),
        lastname: this.getLastName(),
      },
      address: {
        city: this.getCity(),
        street: this.getStreet(),
        number: this.getRandomNumber(),
        zipcode: this.getZipCode(),
        geolocation: {
          lat: this.getLatitude(),
          long: this.getLongitude(),
        },
      },
      phone: this.getPhoneNumber(),
    };
  }

  static generateUserUpdatePayload() {
    return {
      ...this.generateUserPayload(),
      username: `updated-${this.getUsername()}`,
    };
  }

  static generateCartPayload() {
    return {
      userId: this.getRandomNumber(),
      date: this.getCurrentDate(),
      products: [
        {
          productId: this.getRandomNumber(),
          quantity: this.getRandomNumber(),
        },
      ],
    };
  }

  static generateUpdatedCartPayload() {
    return {
      ...this.generateCartPayload(),
      date: this.getCurrentDate(),
    };
  }
}
