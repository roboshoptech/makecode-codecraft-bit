# makecode-codecraft-bit

Makecode Micro:bit extension for Roboshop Codecraft:bit

## Version 2 board (micro:bit V2)

On the version 2 board, use these blocks:

- **Actuators**: the **DC Motor V2** and **Fan** groups
- **Sensors**: **potentiometer value**, in the **Potentiometer** group

The **DC Motor** group and **read potentiometer** are for the first board. Do not mix them with the version 2 blocks in one project, because they share pins. The servo block works with both.

```blocks
input.onButtonPressed(Button.A, function () {
    codecraftbit.v2RunMotor(CCBIT2_Motor.M1, 50)
    codecraftbit.v2SetFanSpeed(80)
})
input.onButtonPressed(Button.B, function () {
    codecraftbit.v2BrakeMotor(CCBIT2_Motors.Both)
    codecraftbit.v2SwitchFan(false)
})
basic.forever(function () {
    serial.writeValue("pot", codecraftbit.v2PotentiometerValue())
    basic.pause(100)
})
```

| Block | What it does | Pins |
| --- | --- | --- |
| run motor (M1, M2) at speed % | -100 to 100. A negative speed runs in reverse | M1: P15, P16. M2: P12, P14 |
| stop motor (M1, M2, both) | Lets the motor slow down freely | same as above |
| brake motor (M1, M2, both) | Stops the motor quickly | same as above |
| turn fan (on, off) | Full speed or off | P8 |
| set fan speed % | 0 to 100 | P8 |
| potentiometer value | 0 to 1023 | P3 |

Good to know:

- The motor blocks need a micro:bit V2. A micro:bit V1 shows error 927.
- Motors need battery or DC power with SWITCH1 on. USB alone will not run them.
- Motor M1 and the Grove UART port share P15 and P16, so do not use them together.
- The potentiometer needs the POT/P3 jumper. P3 is shared with the LED screen, so each reading turns the screen off for a moment and then on. Add a short pause between readings to reduce flicker.
- The fan and servos on P0, P1 and P2 can run together. They use all four normal PWM channels, so do not add another analog output.
- The motors do not move in the simulator.

## Usage (first board)

```blocks
codecraftbit.spinMotor(CCBIT_Motors.CCB_M1, 50);
basic.pause(2000);
codecraftbit.spinMotor(CCBIT_Motors.CCB_M1, -50);
basic.pause(2000);
```

## License

MIT

## Supported targets

- for PXT/microbit
