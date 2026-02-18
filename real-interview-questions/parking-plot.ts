
enum VehicleType {
    TWO_WHEELER,
    FOUR_WHEELER
  }
  
  interface Vehicle {
    getNumber(): string;
    getType(): VehicleType;
  }
  
  class TwoWheeler implements Vehicle {
    constructor(private number: string) {}
    
    getNumber() {
      return this.number
    }
    
    getType() {
      return VehicleType.TWO_WHEELER;
    }
  }
  
  class FourWheeler implements Vehicle {
    constructor(private number: string) {}
    
    getNumber() {
      return this.number
    }
    
    getType() {
      return VehicleType.FOUR_WHEELER;
    }
  }
  
  // use strategy pattern
  
  interface PricingStrategy {
    calculate(start: Date, end: Date): number;
  }
  
  class TwoWheelerPricing implements PricingStrategy {
    calculate(start: Date, end: Date): number {
      const hours = Math.ceil((end.getTime() - start.getTime()) / 1000 * 60 * 60);
      return hours * 20;
    }
  }
  
  class FourWheelerPricing implements PricingStrategy {
    calculate(start: Date, end: Date): number {
      const hours = Math.ceil((end.getTime() - start.getTime()) / 3600000);
      return hours * 50;
    }
  }
  
  
  class ParkingSlot() {
    constructor(
      public slotId: string,
      public type: VehicleType
      )
  }
  
  
  class ParkingLot {
    private availableSlots = new Map<VehicleType, ParkingSlot[]>();
    private occupiedSlots = new Map<string, ParkingSlot>();
    
    constructor() {
      this.availableSlots.set(VehicleType.TWO_WHEELER, []);
      this.availableSlots.set(VehicleType.FOUR_WHEELER, []);
    }
    
    park(vehicle: vehicle): ParkingSlot | null {
      const slots = this.availableSlots.get(vehicle.getType());
      if (!slots || slots.length == 0) return null;
      
      const slot = slots.pop()!;
      this.occupiedSlots.set(vehicle.getNumber(), slot);
      return slot;
    }
    
    unpark(vehicleNumber: string): ParkingSlot | null {
      const slot = this.occupiedSlots.get(vehicleNumber);
      if (!slot) return null;
      
      this.occupiedSlots.delete(vehicleNumber);
      this.availableSlots.get(slot.type)!.push(slot);
      return slot
    }
  }
  