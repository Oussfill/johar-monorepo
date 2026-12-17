import { ROUTE_ARGS_METADATA } from "@nestjs/common/constants";
import { CurrentUser } from "../common/decorators/current-user.decorator";

function makeCtx(user: unknown) {
  return {
    switchToHttp: () => ({
      getRequest: () => ({ user }),
    }),
  } as any;
}

/**
 * Invoke a Nest param decorator's underlying factory the way the framework
 * does at request time: apply the decorator to a method, read the recorded
 * metadata, and execute the stored factory with (paramData, ctx).
 */
function factoryOf(decorator: (data?: unknown) => any, data: unknown, ctx: any) {
  const target = class TestTarget {};
  const key = "handler";
  decorator(data)(target.prototype, key, 0);
  const metadata = Reflect.getMetadata(ROUTE_ARGS_METADATA, target, key);
  const entry = metadata[Object.keys(metadata)[0]];
  return entry.factory(data, ctx);
}

describe("CurrentUser decorator", () => {
  const user = { id: "u-1", sessionId: "s-1", email: "a@b.c", roles: ["SUPER_ADMIN"] };

  it("returns the whole user when no data key is requested", () => {
    const value = factoryOf(CurrentUser, undefined, makeCtx(user));
    expect(value).toEqual(user);
  });

  it("returns the requested field when a data key is given", () => {
    expect(factoryOf(CurrentUser, "id", makeCtx(user))).toBe("u-1");
    expect(factoryOf(CurrentUser, "sessionId", makeCtx(user))).toBe("s-1");
  });

  it("falls back to the whole user when the requested key is missing", () => {
    expect(factoryOf(CurrentUser, "missingKey", makeCtx(user))).toEqual(user);
  });

  it("returns undefined when no user is attached", () => {
    expect(factoryOf(CurrentUser, "id", makeCtx(undefined))).toBeUndefined();
    expect(factoryOf(CurrentUser, undefined, makeCtx(undefined))).toBeUndefined();
  });
});