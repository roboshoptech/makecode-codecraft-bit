// Runs when this extension is opened on its own. Shows a tick if every check passes.
// Real board: use battery power with SWITCH1 on, and fit the POT/P3 jumper.
codecraftbit.v2RunMotor(CCBIT2_Motor.M1, 50)
codecraftbit.v2RunMotor(CCBIT2_Motor.M2, -150) // out of range, must be limited to -100
basic.pause(1000)
codecraftbit.v2BrakeMotor(CCBIT2_Motors.Both)
basic.pause(500)

// Servos must hold their positions while the motors keep reversing.
codecraftbit.setServo(CCBIT_Servos.PeaZero, 0)
codecraftbit.setServo(CCBIT_Servos.PeaOne, 90)
codecraftbit.setServo(CCBIT_Servos.PeaTwo, 180)
codecraftbit.v2SetFanSpeed(50)
for (let i = 0; i < 10; i++) {
    codecraftbit.v2RunMotor(CCBIT2_Motor.M1, i % 2 ? 60 : -60)
    codecraftbit.v2RunMotor(CCBIT2_Motor.M2, i % 2 ? -60 : 60)
    basic.pause(500)
}
codecraftbit.v2StopMotor(CCBIT2_Motors.Both)
codecraftbit.v2SwitchFan(true)
basic.pause(1000)
codecraftbit.v2SwitchFan(false)

const pot = codecraftbit.v2PotentiometerValue()
control.assert(pot >= 0 && pot <= 1023, "potentiometer out of range")
basic.showIcon(IconNames.Yes)
