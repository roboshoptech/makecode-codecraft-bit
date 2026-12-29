// Blocks for the version 2 board (micro:bit V2). The blocks in codecraftbit.ts are for the first board.

enum CCBIT2_Motor {
  //% block="M1"
  M1 = 0,
  //% block="M2"
  M2 = 1,
}

enum CCBIT2_Motors {
  //% block="M1"
  M1 = 0,
  //% block="M2"
  M2 = 1,
  //% block="both"
  Both = 2,
}

namespace codecraftbit {
  // Does nothing in the simulator.
  //% shim=codecraftbit::v2MotorWrite
  function v2MotorWrite(motor: number, inA: number, inB: number): void {
    return;
  }

  function v2WriteMotors(motor: CCBIT2_Motors, level: number): void {
    if (motor != CCBIT2_Motors.M2) v2MotorWrite(0, level, level);
    if (motor != CCBIT2_Motors.M1) v2MotorWrite(1, level, level);
  }

  /**
   * Run a motor. A negative speed runs it in reverse. Needs battery power with SWITCH1 on.
   * @param motor the motor to run
   * @param speed speed from -100 to 100, eg: 50
   */
  //% blockId=codecraftbit_v2_motor_run
  //% block="run motor $motor at speed $speed \\%"
  //% subcategory=Actuators group="DC Motor V2" weight=100
  //% speed.min=-100 speed.max=100 speed.defl=50
  export function v2RunMotor(motor: CCBIT2_Motor, speed: number): void {
    const s = Math.round(Math.constrain(speed, -100, 100));
    v2MotorWrite(motor, Math.max(s, 0), Math.max(-s, 0));
  }

  /**
   * Let a motor slow down and stop freely.
   * @param motor the motor to stop
   */
  //% blockId=codecraftbit_v2_motor_stop
  //% block="stop motor $motor"
  //% subcategory=Actuators group="DC Motor V2" weight=90
  export function v2StopMotor(motor: CCBIT2_Motors): void {
    v2WriteMotors(motor, 0);
  }

  /**
   * Stop a motor quickly and hold it.
   * @param motor the motor to brake
   */
  //% blockId=codecraftbit_v2_motor_brake
  //% block="brake motor $motor"
  //% subcategory=Actuators group="DC Motor V2" weight=80
  export function v2BrakeMotor(motor: CCBIT2_Motors): void {
    v2WriteMotors(motor, 100);
  }

  /**
   * Turn the fan on or off.
   * @param on true to turn the fan on
   */
  //% blockId=codecraftbit_v2_fan_switch
  //% block="turn fan $on"
  //% subcategory=Actuators group="Fan" weight=70
  //% on.shadow="toggleOnOff" on.defl=true
  export function v2SwitchFan(on: boolean): void {
    v2SetFanSpeed(on ? 100 : 0);
  }

  /**
   * Set the fan speed.
   * @param speed speed from 0 to 100, eg: 50
   */
  //% blockId=codecraftbit_v2_fan_speed
  //% block="set fan speed $speed \\%"
  //% subcategory=Actuators group="Fan" weight=60
  //% speed.min=0 speed.max=100 speed.defl=50
  export function v2SetFanSpeed(speed: number): void {
    // Always analog, even for on and off: switching P8 to digital and back can take a servo's PWM channel.
    pins.analogWritePin(
      AnalogPin.P8,
      Math.round((Math.constrain(speed, 0, 100) * 1023) / 100),
    );
  }

  /**
   * Read the potentiometer, from 0 to 1023. Needs the POT/P3 jumper.
   * P3 is shared with the LED screen, so the screen turns off for a moment and is then turned on.
   */
  //% blockId=codecraftbit_v2_pot_value
  //% block="potentiometer value"
  //% subcategory=Sensors group="Potentiometer" weight=50
  export function v2PotentiometerValue(): number {
    led.enable(false);
    pins.analogReadPin(AnalogPin.P3); // connect P3 to the analog reader
    control.waitMicros(5000); // samples arrive in the background: wait for one taken with the screen off
    const value = pins.analogReadPin(AnalogPin.P3);
    led.enable(true);
    return value;
  }
}
