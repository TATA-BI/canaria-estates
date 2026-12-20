import {useCallback, useState} from 'react';
import {ArchitectureSection} from './components/ArchitectureSection';
import {DossierDrawer} from './components/DossierDrawer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {ResidencesSection} from './components/ResidencesSection';
import {ViewingModal, type ModalContext} from './components/ViewingModal';
import type {IslandKey, Residence, ViewingFormat} from './data/residences';

export default function App() {
  const [activeIsland, setActiveIsland] = useState<IslandKey>('all');
  const [inspectedResidence, setInspectedResidence] = useState<Residence | null>(null);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    context: ModalContext;
    format: ViewingFormat;
    residenceId: string;
  }>({
    isOpen: false,
    context: 'viewing',
    format: 'video',
    residenceId: 'portfolio',
  });

  const openModal = useCallback(
    (options?: {
      context?: ModalContext;
      format?: ViewingFormat;
      residenceId?: string;
    }) => {
      setModalState({
        isOpen: true,
        context: options?.context ?? 'viewing',
        format: options?.format ?? 'video',
        residenceId: options?.residenceId ?? 'portfolio',
      });
    },
    []
  );

  const closeModal = useCallback(() => {
    setModalState((prev) => ({...prev, isOpen: false}));
  }, []);

  const handleBookViewing = useCallback(
    (residenceId: string, format: ViewingFormat = 'in-person') => {
      openModal({
        context: 'viewing',
        format,
        residenceId,
      });
    },
    [openModal]
  );

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#161514] text-[#F5F2EC]">
      <Header onOpenModal={openModal} />

      <main>
        {/* Screen 1: Volcanic & Oceanfront Hero */}
        <HeroSection
          onOpenConcierge={(format = 'video') =>
            openModal({context: 'concierge', format, residenceId: 'portfolio'})
          }
        />

        {/* Screen 2: Architectural Serenity */}
        <ArchitectureSection
          onOpenBriefing={(format = 'video') =>
            openModal({context: 'concierge', format, residenceId: 'villa-mirador-del-sur'})
          }
        />

        {/* Screen 3: Signature Residences */}
        <ResidencesSection
          activeIsland={activeIsland}
          onSelectIsland={setActiveIsland}
          onBookViewing={handleBookViewing}
          onInspectResidence={setInspectedResidence}
          onOpenModal={openModal}
        />
      </main>

      <ViewingModal
        isOpen={modalState.isOpen}
        context={modalState.context}
        initialFormat={modalState.format}
        initialResidenceId={modalState.residenceId}
        onClose={closeModal}
      />

      <DossierDrawer
        residence={inspectedResidence}
        onClose={() => setInspectedResidence(null)}
        onBookViewing={handleBookViewing}
      />
    </div>
  );
}
