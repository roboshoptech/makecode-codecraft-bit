#include "pxt.h"

// V2 motor driver. All four L293DD inputs stay on PWM module 3, which the micro:bit runtime does not use:
// 0 = analogWrite and servo, 1 = sound, 2 = reserved for NeoPixel. Servo and fan signals are never disturbed.
#if MICROBIT_CODAL
#define CCB_TOP 16000 // 16 MHz clock / 16000 = 1 ms period
static uint16_t ccbCompare[4];
static bool ccbReady = false;

static void ccbInit() {
    if (ccbReady)
        return;
    ccbReady = true;

    MicroBitPin *pins[4] = {&uBit.io.P15, &uBit.io.P16, &uBit.io.P12, &uBit.io.P14};
    NRF_PWM3->ENABLE = 0;
    for (int i = 0; i < 4; i++) {
        ccbCompare[i] = CCB_TOP; // compare at TOP = pin stays low
        pins[i]->setDigitalValue(0);
        NRF_PWM3->PSEL.OUT[i] = pins[i]->name;
    }
    NRF_PWM3->MODE = PWM_MODE_UPDOWN_Up;
    NRF_PWM3->PRESCALER = 0;
    NRF_PWM3->COUNTERTOP = CCB_TOP;
    NRF_PWM3->LOOP = 0;
    NRF_PWM3->SHORTS = 0;
    NRF_PWM3->DECODER = (PWM_DECODER_LOAD_Individual << PWM_DECODER_LOAD_Pos) |
                        (PWM_DECODER_MODE_RefreshCount << PWM_DECODER_MODE_Pos);
    NRF_PWM3->SEQ[0].PTR = (uint32_t)ccbCompare;
    NRF_PWM3->SEQ[0].CNT = 4;
    NRF_PWM3->SEQ[0].REFRESH = 0;
    NRF_PWM3->SEQ[0].ENDDELAY = 0;
    NRF_PWM3->ENABLE = 1;
}
#endif

namespace codecraftbit {

// motor: 0 = M1, 1 = M2. inA and inB: duty 0..100 for each motor input.
//%
void v2MotorWrite(int motor, int inA, int inB) {
#if MICROBIT_CODAL
    if (motor < 0 || motor > 1)
        return;
    ccbInit();
    ccbCompare[motor * 2] = CCB_TOP - max(0, min(100, inA)) * (CCB_TOP / 100);
    ccbCompare[motor * 2 + 1] = CCB_TOP - max(0, min(100, inB)) * (CCB_TOP / 100);
    NRF_PWM3->TASKS_SEQSTART[0] = 1;
#else
    target_panic(PANIC_VARIANT_NOT_SUPPORTED);
#endif
}

} // namespace codecraftbit
