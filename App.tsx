import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { LandValueSection } from './components/LandValueSection';
import { ConstructionValueSection } from './components/ConstructionValueSection';
import { ValuationReport, performStatisticalValuation } from './components/ValuationReport';
import { Footer } from './components/Footer';
import { AuthorInfo } from './components/AuthorInfo';
import { ConclusionsSection } from './components/ConclusionsSection';
import { COMPARABLE_PROPERTIES, SUBJECT_PROPERTY } from './constants';
import { ValuationResult } from './types';

const App: React.FC = () => {
  const [valuationResult, setValuationResult] = useState<ValuationResult | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const result = performStatisticalValuation(COMPARABLE_PROPERTIES, SUBJECT_PROPERTY);
    setTimeout(() => {
      setValuationResult(result);
      setLoading(false);
    }, 500);
  }, []);

  const reportIntro = {
    salutation: "Estimado Cliente,",
    mainParagraph: "A continuación, se presenta el informe de avalúo para una Casa Unifamiliar. El análisis utiliza dos metodologías complementarias: el método de costo de reposición para determinar el valor de la construcción, y el método comparativo de mercado para establecer el valor con base en ofertas concretadas, desde el año 2.025 en adelante y una sola oferta de venta activa. El objetivo es proporcionar una estimación de valor precisa y doblemente justificada"
  };

  const technicalValue = 17342.67 + 32542.74; // Land Value + Construction Value

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 p-2 sm:p-6">
      <Header 
        logoUrl="https://ledezmaasesores.com/plantilla/img/logo.webp" 
        reportTitle="Informe de Avalúo de Mercado"
        reportContextSubtitle="Casa en la Calle Cuyuní, a 80 metros de la Av. Jesús Soto, Ciudad Bolívar"
        reportSubtitle="(2 de marzo de 2026)"
        introductoryText={reportIntro}
      />
      <main className="max-w-6xl mx-auto space-y-12 mt-6">
        <LandValueSection />
        <ConstructionValueSection />
        <ValuationReport
          comparables={COMPARABLE_PROPERTIES}
          subjectProperty={SUBJECT_PROPERTY}
          valuationResult={valuationResult}
          loading={loading}
        />
        <ConclusionsSection 
          technicalValue={technicalValue}
          marketValue={valuationResult?.stats.median}
          loading={loading}
        />
        <AuthorInfo />
      </main>
      <Footer />
    </div>
  );
};

export default App;