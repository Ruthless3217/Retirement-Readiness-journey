import React from "react";
import { cn } from "../utils/cn";

const StepEssentials = ({ step, selections, onSelect, stepIndex = 3 }) => {
    const currentSelection = selections[step.id] || [];

    return (
        <div className="flex flex-col items-center justify-start w-full">

            <div className="relative z-10 w-full max-w-md px-6 pt-12 pb-10">

                <div className="flex justify-center mb-6">
                    <div className="px-6 py-2 bg-blue-500 text-white rounded-full text-sm font-semibold">
                        Step {stepIndex} of 5
                    </div>
                </div>

                <h2 className="text-3xl font-extrabold text-slate-900 text-center mb-6">
                    {step.title}
                </h2>

                <div className="flex flex-col gap-5">
                    {step.options.map((option) => {
                        const isSelected = currentSelection.includes(option.id);

                        return (
                            <button
                                key={option.id}
                                onClick={() => {
                                    const next = isSelected
                                        ? currentSelection.filter(id => id !== option.id)
                                        : [...currentSelection, option.id];
                                    onSelect(step.id, next);
                                }}
                                className={cn(
                                    "flex items-center p-6 rounded-2xl bg-white/90 shadow-lg backdrop-blur-xl transition-all hover:-translate-y-1",
                                    isSelected && "ring-2 ring-blue-500"
                                )}
                            >
                                <img
                                    src={option.image}
                                    alt={option.label}
                                    className="w-20 h-20 rounded-lg object-cover mr-5 shadow-sm flex-shrink-0"
                                />
                                <div className="flex-1">
                                    <h3 className="text-lg font-bold text-slate-900 leading-tight">
                                        {option.label}
                                    </h3>
                                    <p className="text-sm text-slate-500 mt-1">
                                        {option.sublabel}
                                    </p>
                                </div>

                                <div className="ml-2 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-blue-400">
                                    →
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default StepEssentials;
