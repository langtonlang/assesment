import { Robot } from "../src/Robot";

describe("Robot turning", () => {
  it("should turn left correctly", () => {
    const robot = new Robot(0, 0, "N"); // facing North
    robot.turnLeft();
    expect(robot.direction).toBe("W"); // should now face West
  });
});
