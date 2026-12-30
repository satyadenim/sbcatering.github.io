import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { guestSettings } from '@/config/guestSettings';
import type {
  CartDishItem,
  CartPackageCustomization,
  EventDraft,
  EventTypeId,
  FoodPreferenceId,
  ServiceStyleId,
} from '@/types/catering';

const emptyCustomization: CartPackageCustomization = {
  removedDishIds: [],
  replacedDishes: [],
  addedDishIds: [],
};

const defaultEventDraft: EventDraft = {
  eventType: 'wedding',
  foodPreference: 'pure-veg',
  serviceStyle: 'buffet',
  eventDate: '',
  servingTime: '19:30',
  eventLocation: '',
  dietaryRequirements: '',
  allergyInfo: '',
  specialInstructions: '',
};

export interface CateringState {
  guestCount: number;
  selectedPackageId: string | null;
  packageCustomization: CartPackageCustomization;
  aLaCarteItems: CartDishItem[];
  selectedServiceIds: string[];
  eventDraft: EventDraft;
  cartDrawerOpen: boolean;

  setGuestCount: (count: number) => void;
  setCartDrawerOpen: (open: boolean) => void;
  selectPackage: (packageId: string | null) => void;
  toggleRemovePackageDish: (dishId: string) => void;
  replacePackageDish: (originalDishId: string, replacementDishId: string) => void;
  togglePackageExtraDish: (dishId: string) => void;
  resetPackageCustomization: () => void;

  addDish: (dishId: string, multiplier?: number) => void;
  removeDish: (dishId: string) => void;
  updateDishMultiplier: (dishId: string, multiplier: number) => void;
  hasDish: (dishId: string) => boolean;

  toggleService: (serviceId: string) => void;
  updateEventDraft: (patch: Partial<EventDraft>) => void;
  setEventType: (eventType: EventTypeId) => void;
  setFoodPreference: (foodPreference: FoodPreferenceId) => void;
  setServiceStyle: (serviceStyle: ServiceStyleId) => void;

  clearCart: () => void;
  getTotalItemCount: () => number;
}

export const useCateringStore = create<CateringState>()(
  persist(
    (set, get) => ({
      guestCount: guestSettings.defaultGuests,
      selectedPackageId: null,
      packageCustomization: { ...emptyCustomization },
      aLaCarteItems: [],
      selectedServiceIds: [],
      eventDraft: { ...defaultEventDraft },
      cartDrawerOpen: false,

      setGuestCount: (count) => {
        const clamped = Math.max(
          guestSettings.minimumGuests,
          Math.min(guestSettings.maximumGuests, Math.round(count))
        );
        set({ guestCount: clamped });
      },

      setCartDrawerOpen: (open) => set({ cartDrawerOpen: open }),

      selectPackage: (packageId) =>
        set({
          selectedPackageId: packageId,
          packageCustomization: { ...emptyCustomization },
        }),

      toggleRemovePackageDish: (dishId) =>
        set((state) => {
          const exists = state.packageCustomization.removedDishIds.includes(dishId);
          return {
            packageCustomization: {
              ...state.packageCustomization,
              removedDishIds: exists
                ? state.packageCustomization.removedDishIds.filter((id) => id !== dishId)
                : [...state.packageCustomization.removedDishIds, dishId],
              replacedDishes: exists
                ? state.packageCustomization.replacedDishes
                : state.packageCustomization.replacedDishes.filter(
                    (r) => r.originalDishId !== dishId
                  ),
            },
          };
        }),

      replacePackageDish: (originalDishId, replacementDishId) =>
        set((state) => {
          const filtered = state.packageCustomization.replacedDishes.filter(
            (r) => r.originalDishId !== originalDishId
          );
          if (!replacementDishId || replacementDishId === originalDishId) {
            return {
              packageCustomization: {
                ...state.packageCustomization,
                replacedDishes: filtered,
              },
            };
          }
          return {
            packageCustomization: {
              ...state.packageCustomization,
              removedDishIds: state.packageCustomization.removedDishIds.filter(
                (id) => id !== originalDishId
              ),
              replacedDishes: [
                ...filtered,
                { originalDishId, replacementDishId },
              ],
            },
          };
        }),

      togglePackageExtraDish: (dishId) =>
        set((state) => {
          const exists = state.packageCustomization.addedDishIds.includes(dishId);
          return {
            packageCustomization: {
              ...state.packageCustomization,
              addedDishIds: exists
                ? state.packageCustomization.addedDishIds.filter((id) => id !== dishId)
                : [...state.packageCustomization.addedDishIds, dishId],
            },
          };
        }),

      resetPackageCustomization: () =>
        set({ packageCustomization: { ...emptyCustomization } }),

      addDish: (dishId, multiplier = 1) =>
        set((state) => {
          const existing = state.aLaCarteItems.find((i) => i.dishId === dishId);
          if (existing) {
            return {
              aLaCarteItems: state.aLaCarteItems.map((i) =>
                i.dishId === dishId
                  ? { ...i, quantityMultiplier: Math.max(0.5, multiplier) }
                  : i
              ),
            };
          }
          return {
            aLaCarteItems: [
              ...state.aLaCarteItems,
              { dishId, quantityMultiplier: Math.max(0.5, multiplier) },
            ],
          };
        }),

      removeDish: (dishId) =>
        set((state) => ({
          aLaCarteItems: state.aLaCarteItems.filter((i) => i.dishId !== dishId),
        })),

      updateDishMultiplier: (dishId, multiplier) =>
        set((state) => ({
          aLaCarteItems: state.aLaCarteItems.map((i) =>
            i.dishId === dishId
              ? { ...i, quantityMultiplier: Math.max(0.5, Math.min(10, multiplier)) }
              : i
          ),
        })),

      hasDish: (dishId) => get().aLaCarteItems.some((i) => i.dishId === dishId),

      toggleService: (serviceId) =>
        set((state) => {
          const exists = state.selectedServiceIds.includes(serviceId);
          return {
            selectedServiceIds: exists
              ? state.selectedServiceIds.filter((id) => id !== serviceId)
              : [...state.selectedServiceIds, serviceId],
          };
        }),

      updateEventDraft: (patch) =>
        set((state) => ({
          eventDraft: { ...state.eventDraft, ...patch },
        })),

      setEventType: (eventType) =>
        set((state) => ({ eventDraft: { ...state.eventDraft, eventType } })),

      setFoodPreference: (foodPreference) =>
        set((state) => ({ eventDraft: { ...state.eventDraft, foodPreference } })),

      setServiceStyle: (serviceStyle) =>
        set((state) => ({ eventDraft: { ...state.eventDraft, serviceStyle } })),

      clearCart: () =>
        set({
          selectedPackageId: null,
          packageCustomization: { ...emptyCustomization },
          aLaCarteItems: [],
          selectedServiceIds: [],
        }),

      getTotalItemCount: () => {
        const s = get();
        return (
          (s.selectedPackageId ? 1 : 0) +
          s.aLaCarteItems.length +
          s.packageCustomization.addedDishIds.length +
          s.selectedServiceIds.length
        );
      },
    }),
    {
      name: 'royal-indian-catering-cart-v1',
      partialize: (state) => ({
        guestCount: state.guestCount,
        selectedPackageId: state.selectedPackageId,
        packageCustomization: state.packageCustomization,
        aLaCarteItems: state.aLaCarteItems,
        selectedServiceIds: state.selectedServiceIds,
        eventDraft: state.eventDraft,
      }),
    }
  )
);
