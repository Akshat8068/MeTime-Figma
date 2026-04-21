import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

interface PageHeaderProps {
    onBack?: () => void;
    backTo?: string;
    right?: React.ReactNode;
    title?: string;
}

/**
 * PageHeader
 * @param {function} onBack   - back button click handler (optional)
 * @param {string}   backTo   - Link `to` path, used if onBack not provided (optional)
 * @param {node}     right    - optional right-side element
 * @param {string}   title    - center title, defaults to "MeTime"
 */
const PageHeader = ({ onBack, backTo, right, title = "MeTime" }: PageHeaderProps) => (
    <div className="flex items-center justify-center relative mb-6">
        {(onBack || backTo) && (
            backTo
                ? <Link to={backTo} className="absolute left-0 text-gray-800"><ArrowLeft size={22} /></Link>
                : <button onClick={onBack} className="absolute left-0 text-gray-800"><ArrowLeft size={22} /></button>
        )}
        <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900">{title}</span>
        {right && <div className="absolute right-0">{right}</div>}
    </div>
);

export default PageHeader;
