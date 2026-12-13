'use client';

import { useId, useState } from 'react';
import type { SiteLocale } from '@/lib/i18n/locales';
import type { PegboardCalculatorCopy } from '@/lib/guides/pegboard-calculator-copy';
import { getPegboardCalculation, PEGBOARD_FIELDS, type PegboardInputs } from '@/lib/guides/pegboard-calculator';

export default function PegboardCalculator({ locale = 'en', copy }: { locale?: SiteLocale; copy: PegboardCalculatorCopy }) {
    const labels = copy;
    const id = useId();
    const [inputs, setInputs] = useState<PegboardInputs>({ patternWidth: '40', patternHeight: '60', boardWidth: '29', boardHeight: '29' });
    const { layout, invalidFields } = getPegboardCalculation(inputs);
    const format = new Intl.NumberFormat(locale).format;

    return <section id="pegboard-calculator" aria-labelledby={`${id}-heading`} className="mt-10 border-y border-[#d9ded5] py-8 sm:mt-14 sm:py-10">
        <h2 id={`${id}-heading`} className="section-heading">{labels.title}</h2>
        <p className="mt-4 text-base leading-7 text-[#43564d]">{labels.intro}</p>
        <p id={`${id}-range`} className="mt-3 text-sm leading-6 text-[#59685d]">{labels.range}</p>
        <div className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2">
            {PEGBOARD_FIELDS.map(field => {
                const invalid = invalidFields.includes(field);
                const inputId = `${id}-${field}`;
                return <div key={field}>
                    <label htmlFor={inputId} className="block text-sm font-semibold leading-6 text-[#243e36]">{labels.fields[field]}</label>
                    <input
                        id={inputId}
                        name={field}
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        value={inputs[field]}
                        onChange={event => setInputs(previous => ({ ...previous, [field]: event.target.value }))}
                        aria-invalid={invalid}
                        aria-describedby={`${id}-range${invalid ? ` ${inputId}-error` : ''}`}
                        className={`mt-2 w-full rounded-md border bg-white px-3 py-2.5 text-base text-[#243e36] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28614e] ${invalid ? 'border-[#a2372b]' : 'border-[#b8c6bc]'}`}
                    />
                    {invalid && <p id={`${inputId}-error`} className="mt-2 text-sm leading-6 text-[#a2372b]">{labels.error}</p>}
                </div>;
            })}
        </div>
        <div aria-live="polite" aria-atomic="true" className="mt-7 rounded-lg bg-[#f2f4ed] px-5 py-5 sm:px-6">
            {layout ? <>
                <p className="text-sm font-semibold text-[#43564d]">{labels.total}</p>
                <p className="mt-1 text-3xl font-semibold tabular-nums tracking-tight text-[#243e36]">{format(layout.totalBoards)}</p>
                <dl className="mt-5 grid gap-4 sm:grid-cols-3">
                    <div><dt className="text-sm leading-6 text-[#59685d]">{labels.across}</dt><dd className="mt-1 font-semibold tabular-nums text-[#243e36]">{format(layout.boardsAcross)}</dd></div>
                    <div><dt className="text-sm leading-6 text-[#59685d]">{labels.down}</dt><dd className="mt-1 font-semibold tabular-nums text-[#243e36]">{format(layout.boardsDown)}</dd></div>
                    <div><dt className="text-sm leading-6 text-[#59685d]">{labels.coverage}</dt><dd className="mt-1 font-semibold tabular-nums text-[#243e36]">{format(layout.coverageWidth)} × {format(layout.coverageHeight)}<span className="mt-1 block text-xs font-normal leading-5 text-[#59685d]">{labels.positions}</span></dd></div>
                </dl>
            </> : <p className="text-base leading-7 text-[#43564d]">{labels.invalidResult}</p>}
        </div>
        <p className="mt-5 text-sm leading-6 text-[#59685d]">{labels.assumption}</p>
        <p className="mt-3 text-sm leading-6 text-[#59685d]">{labels.coverageNote}</p>
    </section>;
}
