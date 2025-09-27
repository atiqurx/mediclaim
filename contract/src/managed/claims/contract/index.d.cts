import type * as __compactRuntime from '@midnight-ntwrk/compact-runtime';

export enum ClaimStatus { PENDING = 0, APPROVED = 1, REJECTED = 2 }

export type Claim = { patient: string;
                      treatment: string;
                      cost: bigint;
                      status: ClaimStatus
                    };

export type Witnesses<T> = {
  VERIFY_DOCTOR_SIGNATURE(context: __compactRuntime.WitnessContext<Ledger, T>,
                          claimId_0: bigint,
                          doctorPubKey_0: Uint8Array,
                          sigR8x_0: Uint8Array,
                          sigR8y_0: Uint8Array,
                          sigS_0: Uint8Array): [T, boolean];
}

export type ImpureCircuits<T> = {
  submitClaim(context: __compactRuntime.CircuitContext<T>,
              patient_0: string,
              treatment_0: string,
              cost_0: bigint): __compactRuntime.CircuitResults<T, bigint>;
  doctorAttestClaim(context: __compactRuntime.CircuitContext<T>,
                    claimId_0: bigint,
                    doctorPubKey_0: Uint8Array,
                    sigR8x_0: Uint8Array,
                    sigR8y_0: Uint8Array,
                    sigS_0: Uint8Array): __compactRuntime.CircuitResults<T, []>;
  approveClaim(context: __compactRuntime.CircuitContext<T>, id_0: bigint): __compactRuntime.CircuitResults<T, []>;
  rejectClaim(context: __compactRuntime.CircuitContext<T>, id_0: bigint): __compactRuntime.CircuitResults<T, []>;
}

export type PureCircuits = {
}

export type Circuits<T> = {
  submitClaim(context: __compactRuntime.CircuitContext<T>,
              patient_0: string,
              treatment_0: string,
              cost_0: bigint): __compactRuntime.CircuitResults<T, bigint>;
  doctorAttestClaim(context: __compactRuntime.CircuitContext<T>,
                    claimId_0: bigint,
                    doctorPubKey_0: Uint8Array,
                    sigR8x_0: Uint8Array,
                    sigR8y_0: Uint8Array,
                    sigS_0: Uint8Array): __compactRuntime.CircuitResults<T, []>;
  approveClaim(context: __compactRuntime.CircuitContext<T>, id_0: bigint): __compactRuntime.CircuitResults<T, []>;
  rejectClaim(context: __compactRuntime.CircuitContext<T>, id_0: bigint): __compactRuntime.CircuitResults<T, []>;
}

export type Ledger = {
  readonly sequence: bigint;
  claims: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: bigint): boolean;
    lookup(key_0: bigint): Claim;
    [Symbol.iterator](): Iterator<[bigint, Claim]>
  };
  claimAttested: {
    isEmpty(): boolean;
    size(): bigint;
    member(key_0: bigint): boolean;
    lookup(key_0: bigint): boolean;
    [Symbol.iterator](): Iterator<[bigint, boolean]>
  };
}

export type ContractReferenceLocations = any;

export declare const contractReferenceLocations : ContractReferenceLocations;

export declare class Contract<T, W extends Witnesses<T> = Witnesses<T>> {
  witnesses: W;
  circuits: Circuits<T>;
  impureCircuits: ImpureCircuits<T>;
  constructor(witnesses: W);
  initialState(context: __compactRuntime.ConstructorContext<T>): __compactRuntime.ConstructorResult<T>;
}

export declare function ledger(state: __compactRuntime.StateValue): Ledger;
export declare const pureCircuits: PureCircuits;
