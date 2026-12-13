import React from 'react';
import { AyuProvider, useAyuStore } from './context/AyuStore';
import { EvaluatorBar } from './components/EvaluatorBar';
import { PhoneFrame } from './components/PhoneFrame';
import { Screen0VolunteerHome } from './screens/Screen0VolunteerHome';
import { Screen1DonorPost } from './screens/Screen1DonorPost';
import { Screen2WindowFeed } from './screens/Screen2WindowFeed';
import { Screen3SoftClaim } from './screens/Screen3SoftClaim';
import { Screen4TrustHandoff } from './screens/Screen4TrustHandoff';
import { Screen5KitchenSms } from './screens/Screen5KitchenSms';
import { Screen6ImpactLedger } from './screens/Screen6ImpactLedger';

const AyuShell: React.FC = () => {
  const { state } = useAyuStore();

  const renderScreen = () => {
    switch (state.screen) {
      case 0:
        return <Screen0VolunteerHome />;
      case 1:
        return <Screen1DonorPost />;
      case 2:
        return <Screen2WindowFeed />;
      case 3:
        return <Screen3SoftClaim />;
      case 4:
        return <Screen4TrustHandoff />;
      case 5:
        return <Screen5KitchenSms />;
      case 6:
        return <Screen6ImpactLedger />;
      default:
        return <Screen1DonorPost />;
    }
  };

  return (
    <div className="h-dvh overflow-hidden sm:h-auto sm:min-h-dvh sm:overflow-visible flex flex-col bg-white">
      <EvaluatorBar />
      <PhoneFrame>{renderScreen()}</PhoneFrame>
    </div>
  );
};

export function App() {
  return (
    <AyuProvider>
      <AyuShell />
    </AyuProvider>
  );
}

export default App;
