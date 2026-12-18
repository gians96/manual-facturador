import React, {type ReactNode} from 'react';
import AskManual from '@site/src/components/AskManual';

// Envuelve todo el sitio para dejar el botón «Pregúntale al manual» en todas las páginas.
export default function Root({children}: {children: ReactNode}): ReactNode {
  return (
    <>
      {children}
      <AskManual />
    </>
  );
}
