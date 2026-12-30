const ROLLERS = Array.from({ length: 24 }, (_, i) => 680 + i * 60)

export function Mark() {
  return (
    <svg width="38" height="28" viewBox="0 0 38 28" aria-hidden="true"><path d="M1 27V3l12 9V3l12 9V3l12 9v15z" fill="#c8402c"/></svg>
  )
}

export function AylluLogo() {
  return (
    <svg width="72" height="72" viewBox="0 0 100 100" role="img" aria-label="Logo Ayllu"><rect width="100" height="100" rx="23" fill="#18181b"/><g fill="none" strokeWidth="12" strokeLinecap="round" stroke="#ffd500"><path d="M19 77l8-22M37 66l8-22M55 55l8-22"/><path d="M73 44l8-22" stroke="#ffffff"/></g></svg>
  )
}

export function Factory({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 1200 430" role="img" aria-label={label} className="factory">
      <circle cx="980" cy="150" r="62" fill="#fff3c4"/>
      <path d="M-900 300C-600 240-160 390 0 330C160 270 300 300 460 290S820 250 960 290s180 10 240-10C1260 260 1700 330 2100 290v140H-900z" fill="#8fcbe0"/>
      <path d="M-900 350C-600 330-200 412 0 372c200-40 420-6 620-22s380-34 580 0C1400 384 1700 330 2100 360v70H-900z" fill="#74b7cf"/>
      <g fill="#ffffff"><circle cx="604" cy="62" r="24"/><circle cx="636" cy="46" r="32"/><circle cx="676" cy="56" r="26"/><rect x="600" y="58" width="82" height="28" rx="14"/></g>
      <g className="products">
      <g>
      <rect x="690" y="226" width="78" height="140" rx="13" fill="#1d1a22"/><rect x="696" y="232" width="66" height="128" rx="8" fill="#ffd500"/>
      <g fill="none" strokeWidth="5" strokeLinecap="round" stroke="#1d1a22"><path d="M711 274l5-14M721 268l5-14M731 262l5-14"/><path d="M741 256l5-14" stroke="#ffffff"/></g>
      <path d="M706 340c6-26 18-8 24-26s14-18 22-10" fill="none" stroke="#1d1a22" strokeWidth="4" strokeLinecap="round"/><circle cx="706" cy="340" r="5" fill="#ffffff" stroke="#1d1a22" strokeWidth="3"/>
      </g>
      <g><rect x="808" y="246" width="172" height="120" rx="7" fill="#1d1a22"/><path d="M813 264h162v92a5 5 0 0 1-5 5H818a5 5 0 0 1-5-5z" fill="#ffffff"/><g fill="#ffffff"><circle cx="820" cy="255" r="3"/><circle cx="830" cy="255" r="3"/><circle cx="840" cy="255" r="3"/></g><rect x="825" y="276" width="66" height="12" fill="#1d1a22"/><rect x="825" y="296" width="54" height="6" fill="#a7a4ae"/><rect x="825" y="308" width="60" height="6" fill="#a7a4ae"/><rect x="825" y="326" width="38" height="16" rx="3" fill="#c8402c"/><rect x="903" y="276" width="60" height="70" fill="#a9dcee"/><path d="M903 346v-20l20-18 16 14 10-8 14 12v20z" fill="#74b7cf"/></g>
      <g><rect x="1024" y="226" width="106" height="140" rx="10" fill="#1d1a22"/><rect x="1031" y="234" width="92" height="124" rx="4" fill="#ffffff"/><rect x="1041" y="246" width="50" height="10" fill="#1d1a22"/><g fill="#74b7cf"><rect x="1041" y="312" width="14" height="34"/><rect x="1060" y="292" width="14" height="54"/><rect x="1079" y="300" width="14" height="46"/></g><rect x="1098" y="272" width="14" height="74" fill="#c8402c"/></g>
      </g>
      <rect x="560" y="366" width="1540" height="16" fill="#1d1a22"/>
      <g fill="#e9e7ec" stroke="#1d1a22" strokeWidth="4">{ROLLERS.map((x) => <circle key={x} cx={x} cy="388" r="9" />)}</g>
      <path d="M566 366V96h44v270z" fill="#9c2c1e"/><path d="M560 90h56v16h-56z" fill="#1d1a22"/>
      <path d="M70 410V130l140 90V130l140 90V130l140 90V130l150 96v184z" fill="#c8402c"/>
      <path d="M210 220v-90l14 9v90zM350 220v-90l14 9v90zM490 220v-90l14 9v90zM70 410V130l14 9v271z" fill="#e2604b"/>
      <g fill="#ffe9a8"><path d="M100 170v44h68z"/><path d="M240 170v44h68z"/><path d="M380 170v44h68z"/><path d="M520 170v44h68z"/></g>
      <text className="sign" x="300" y="300" textAnchor="middle" fontSize="58" fontWeight="780" fill="#ffffff">WebFabrik</text>
      <g fill="#ffe9a8"><rect x="112" y="336" width="54" height="40"/><rect x="182" y="336" width="54" height="40"/><rect x="252" y="336" width="54" height="40"/><rect x="322" y="336" width="54" height="40"/><rect x="392" y="336" width="54" height="40"/></g>
      <path d="M504 410V262h136v148z" fill="#1d1a22"/><path d="M504 262h136v20H504z" fill="#ffd500"/><path d="M514 262l-10 20h18l10-20zM550 262l-10 20h18l10-20zM586 262l-10 20h18l10-20zM622 262l-10 20h18l10-20z" fill="#1d1a22"/>
      <rect x="-900" y="406" width="3000" height="24" fill="#1d1a22"/>
    </svg>
  )
}

export function SketchDrawing() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true"><rect x="3" y="3" width="164" height="114" rx="6" fill="none" stroke="#1d1a22" strokeWidth="4" strokeDasharray="9 8"/><path d="M22 34h60M22 52h46M22 66h52M100 30h48v56h-48zM100 86l48-56" fill="none" stroke="#1d1a22" strokeWidth="4" strokeLinecap="round"/></svg>
  )
}

export function BuildDrawing() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true"><path d="M85 3H9a6 6 0 0 0-6 6v108h82z" fill="#ffffff" stroke="#1d1a22" strokeWidth="4"/><path d="M85 3h76a6 6 0 0 1 6 6v108H85" fill="none" stroke="#1d1a22" strokeWidth="4" strokeDasharray="9 8"/><path d="M3 9a6 6 0 0 1 6-6h76v17H3z" fill="#1d1a22"/><rect x="18" y="36" width="54" height="12" fill="#1d1a22"/><rect x="18" y="58" width="42" height="6" fill="#a7a4ae"/><rect x="18" y="70" width="50" height="6" fill="#a7a4ae"/><rect x="18" y="88" width="36" height="16" rx="3" fill="#c8402c"/><path d="M102 36h48v52h-48z" fill="none" stroke="#1d1a22" strokeWidth="4" strokeDasharray="9 8"/></svg>
  )
}

export function FinishedDrawing() {
  return (
    <svg viewBox="0 0 200 120" aria-hidden="true"><rect x="1" y="1" width="168" height="119" rx="7" fill="#1d1a22"/><rect x="6" y="20" width="158" height="96" fill="#ffffff"/><rect x="18" y="36" width="54" height="12" fill="#1d1a22"/><rect x="18" y="58" width="42" height="6" fill="#a7a4ae"/><rect x="18" y="70" width="50" height="6" fill="#a7a4ae"/><rect x="18" y="88" width="36" height="16" rx="3" fill="#c8402c"/><rect x="90" y="34" width="62" height="68" fill="#a9dcee"/><path d="M90 102V80l20-18 16 16 10-8 16 14v18z" fill="#74b7cf"/></svg>
  )
}
