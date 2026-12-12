import { Color } from '../color/color.model';
import { ColorToLab } from '../color/lab.model';

const DEG_PER_RAD = 180 / Math.PI;
const RAD_PER_DEG = Math.PI / 180;
const POW_25_7 = 25 ** 7;

export interface Matching {
    name: string;
    delta(c1: Color, c2: Color): number;
}

class Euclidean {
    name = 'Euclidean';

    delta(c1: Color, c2: Color): number {
        const dr = c1.r - c2.r;
        const dg = c1.g - c2.g;
        const db = c1.b - c2.b;
        const da = c1.a - c2.a;
        return Math.sqrt(dr * dr + dg * dg + db * db + da * da);
    }
}

class DeltaECIE94 {
    name = 'DeltaE (CIE94)';

    delta(ca: Color, cb: Color): number {
        const l1 = ColorToLab(ca);
        const l2 = ColorToLab(cb);

        const deltaL = l1.l - l2.l;
        const deltaA = l1.a - l2.a;
        const deltaB = l1.b - l2.b;
        const c1 = Math.sqrt(l1.a * l1.a + l1.b * l1.b);
        const c2 = Math.sqrt(l2.a * l2.a + l2.b * l2.b);
        const deltaC = c1 - c2;
        let deltaH = deltaA * deltaA + deltaB * deltaB - deltaC * deltaC;
        deltaH = deltaH < 0 ? 0 : Math.sqrt(deltaH);
        const sc = 1.0 + 0.045 * c1;
        const sh = 1.0 + 0.015 * c1;
        const deltaLKlsl = deltaL / 1.0;
        const deltaCkcsc = deltaC / sc;
        const deltaHkhsh = deltaH / sh;
        const i =
            deltaLKlsl * deltaLKlsl +
            deltaCkcsc * deltaCkcsc +
            deltaHkhsh * deltaHkhsh;
        return i < 0 ? 0 : Math.sqrt(i);
    }
}

class DeltaECIE2000 {
    name = 'DeltaE (CIE2000)';

    degree(radian: number): number {
        return radian * DEG_PER_RAD;
    }
    radian(degree: number): number {
        return degree * RAD_PER_DEG;
    }

    delta(ca: Color, cb: Color): number {
        const l1 = ColorToLab(ca);
        const l2 = ColorToLab(cb);

        /*
         * All credit goes to G.Sharma himself
         * The following code as dummy as follow :
         * duping each columns found in the Excell test suite into a variable for readability purpose
         * http://www2.ece.rochester.edu/~gsharma/ciede2000/
         */

        const C1 = Math.sqrt(l1.a * l1.a + l1.b * l1.b);
        const C2 = Math.sqrt(l2.a * l2.a + l2.b * l2.b);
        const C_ave = (C1 + C2) / 2;
        const cAve2 = C_ave * C_ave;
        const cAve7 = cAve2 * cAve2 * cAve2 * C_ave;
        const G = 0.5 * (1 - Math.sqrt(cAve7 / (cAve7 + POW_25_7)));
        const L1p = l1.l;
        const a1p = (1 + G) * l1.a;
        const b1p = l1.b;
        const L2p = l2.l;
        const a2p = (1 + G) * l2.a;
        const b2p = l2.b;
        const C1p = Math.sqrt(a1p * a1p + b1p * b1p);
        const C2p = Math.sqrt(a2p * a2p + b2p * b2p);
        const rawH1p = a1p === 0 && b1p === 0 ? 0 : Math.atan2(b1p, a1p) * DEG_PER_RAD;
        const h1p = b1p >= 0 || (a1p === 0 && b1p === 0) ? rawH1p : rawH1p + 360;
        const rawH2p = a2p === 0 && b2p === 0 ? 0 : Math.atan2(b2p, a2p) * DEG_PER_RAD;
        const h2p = b2p >= 0 || (a2p === 0 && b2p === 0) ? rawH2p : rawH2p + 360;
        const hDiff = h2p - h1p;
        const dhp = hDiff > 180 ? hDiff - 360 : hDiff < -180 ? hDiff + 360 : hDiff;
        const dLp = L2p - L1p;
        const dCp = C2p - C1p;
        const dHp = 2 * Math.sqrt(C1p * C2p) * Math.sin((dhp / 2) * RAD_PER_DEG);
        const Lp_ave = (L1p + L2p) / 2;
        const Cp_ave = (C1p + C2p) / 2;
        const hSum = h1p + h2p;
        const hp_ave =
            C1p * C2p === 0
                ? hSum
                : Math.abs(hDiff) <= 180
                ? hSum / 2
                : hSum < 360
                ? 180 + hSum / 2
                : -180 + hSum / 2;
        const lpDiff = Lp_ave - 50;
        const lpDiffSq = lpDiff * lpDiff;
        const SL = 1 + (0.015 * lpDiffSq) / Math.sqrt(20 + lpDiffSq);
        const SC = 1 + 0.045 * Cp_ave;
        const T =
            1 -
            0.17 * Math.cos((hp_ave - 30) * RAD_PER_DEG) +
            0.24 * Math.cos((2 * hp_ave) * RAD_PER_DEG) +
            0.32 * Math.cos((3 * hp_ave + 6) * RAD_PER_DEG) -
            0.2 * Math.cos((4 * hp_ave - 63) * RAD_PER_DEG);
        const SH = 1 + 0.015 * Cp_ave * T;
        const thetaRatio = (hp_ave - 275) / 25;
        const dTheta = 30 * Math.exp(-(thetaRatio * thetaRatio));
        const cpAve2 = Cp_ave * Cp_ave;
        const cpAve7 = cpAve2 * cpAve2 * cpAve2 * Cp_ave;
        const RC = 2 * Math.sqrt(cpAve7 / (cpAve7 + POW_25_7));
        const RT = -Math.sin((2 * dTheta) * RAD_PER_DEG) * RC;

        const dLpSl = dLp / SL;
        const dCpSc = dCp / SC;
        const dHpSh = dHp / SH;

        return Math.sqrt(
            dLpSl * dLpSl +
                dCpSc * dCpSc +
                dHpSh * dHpSh +
                RT * dCpSc * dHpSh
        );
    }
}

export const MATCHINGS = {
    EUCLIDEAN: new Euclidean(),
    DELTA_E_CIE94: new DeltaECIE94(),
    DELTA_E_CIE2000: new DeltaECIE2000(),
};
