// Liv Springer

"use strict";

import { lambdaHandler } from "../../app.mjs";
import { expect } from "chai";
import * as app from "../../app.mjs";
var event, context;

describe("Tests index", function () {
  it("verifies intentional deployment failure", async () => {
    let caughtError;

    try {
      await app.lambdaHandler({}, {});
    } catch (err) {
      caughtError = err;
    }

    expect(caughtError).to.be.an("error");
    expect(caughtError.message).to.equal(
      "This will cause a deployment rollback"
    );
  });
});
