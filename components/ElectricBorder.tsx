import React, { CSSProperties, PropsWithChildren, useCallback, useEffect, useId, useLayoutEffect, useRef } from 'react';
import './ElectricBorder.css';

type ElectricBorderProps = PropsWithChildren<{
  speed?: number;
  chaos?: number;
  thickness?: number;
  active?: boolean; // added active prop
  className?: string;
  style?: CSSProperties;
}>;

const ElectricBorder: React.FC<ElectricBorderProps> = ({
  children,
  speed = 1,
  chaos = 1,
  thickness = 2,
  active = false,
  className,
  style
}) => {
  const rawId = useId().replace(/[:]/g, '');
  const filterId = `turbulent-displace-${rawId}`;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const strokeRef = useRef<HTMLDivElement | null>(null);

  const updateAnim = useCallback(() => {
    if (!active) return;
    const svg = svgRef.current;
    const host = rootRef.current;
    if (!svg || !host) return;

    if (strokeRef.current) {
      strokeRef.current.style.filter = `url(#${filterId})`;
    }

    const width = Math.max(1, Math.round(host.clientWidth || host.getBoundingClientRect().width || 0));
    const height = Math.max(1, Math.round(host.clientHeight || host.getBoundingClientRect().height || 0));

    const dyAnims = Array.from(svg.querySelectorAll<SVGAnimateElement>('feOffset > animate[attributeName="dy"]'));
    if (dyAnims.length >= 2) {
      dyAnims[0].setAttribute('values', `${height}; 0`);
      dyAnims[1].setAttribute('values', `0; -${height}`);
    }

    const dxAnims = Array.from(svg.querySelectorAll<SVGAnimateElement>('feOffset > animate[attributeName="dx"]'));
    if (dxAnims.length >= 2) {
      dxAnims[0].setAttribute('values', `${width}; 0`);
      dxAnims[1].setAttribute('values', `0; -${width}`);
    }

    const baseDur = 6;
    const dur = Math.max(0.001, baseDur / speed);
    [...dyAnims, ...dxAnims].forEach(a => a.setAttribute('dur', `${dur}s`));

    const disp = svg.querySelector('feDisplacementMap');
    if (disp) disp.setAttribute('scale', String(30 * chaos));

    requestAnimationFrame(() => {
      [...dyAnims, ...dxAnims].forEach(a => {
        if (typeof a.beginElement === 'function') a.beginElement();
      });
    });
  }, [active, filterId, speed, chaos]);

  useEffect(() => {
    updateAnim();
  }, [speed, chaos, active, updateAnim]);

  useLayoutEffect(() => {
    if (!rootRef.current) return;
    const ro = new ResizeObserver(() => updateAnim());
    ro.observe(rootRef.current);
    updateAnim();
    return () => ro.disconnect();
  }, [active, updateAnim]);

  const vars: CSSProperties = {
    '--electric-border-color': active ? '#00FF7F' : 'transparent', // neon green when active
    '--eb-border-width': `${thickness}px`,
    ...style
  } as CSSProperties;

  return (
    <div ref={rootRef} className={`electric-border ${className ?? ''}`} style={vars}>
      <svg
        ref={svgRef}
        className="eb-svg"
        aria-hidden
        focusable="false"
      >
        <defs>
          <filter id={filterId} colorInterpolationFilters="sRGB">
            {/* keep your feTurbulence/feOffset/feComposite/feDisplacementMap setup */}
          </filter>
        </defs>
      </svg>

      <div className="eb-layers" style={{ opacity: active ? 1 : 0 }}>
        <div ref={strokeRef} className="eb-stroke" />
        <div className="eb-glow-1" />
        <div className="eb-glow-2" />
        <div className="eb-background-glow" />
      </div>

      <div className="eb-content">{children}</div>
    </div>
  );
};

export default ElectricBorder;
