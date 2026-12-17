/// <reference types="./functions" />

/*
 * Named game natives of AmericasM 3.5.0, from https://americasm.tech/api/v1/sdk.json.
 * Data: NativeDB, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), changed.
 *
 * The americasm-compat-fivem resource installs these globals; without it they are undefined at runtime.
 */

/** Native `0x18C604751D80CE34`. */
declare function AbsolvePedFromWitnesses(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xA2BD4F18E965537B`. */
declare function AcquireScopedResourceKey(p0: number): number;

/** Native `0x45D148872FEFFA2D`. */
declare function ActivateAudioSlowmoMode(p0: number): void;

/** Native `0xEE3128C6E8B2F554`. */
declare function ActivateInteriorEntitySet(p0: number, p1: number, p2: number, p3: boolean): void;

/** Native `0x0F1DF8CF8EFCEE52`. */
declare function ActivatePhysics(entity: AmericasmEntity): void;

/** Native `0x6B1BD1794A92BE59`. */
declare function AddAmbientAvoidanceRestriction(
  p0: number,
  hash: number | string,
  p2: number,
  hash2: number | string,
  hash3: number | string,
  hash4: number | string,
  p6: number,
  p7: boolean
): void;

/** Native `0x59FEB2B005D13387`. */
declare function AddBloodPool(x: number, y: number, z: number, p1: boolean): void;

/** Native `0x8A54239508F7D679`. */
declare function AddBloodPool_2(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: number,
  p4: boolean,
  p5: number,
  p6: boolean
): void;

/** Native `0x0C1416C020317316`. */
declare function AddBloodPoolsForPed(entity: AmericasmEntity): void;

/** Native `0x9105B6B43CB611E1`. */
declare function AddBloodPoolsForPedWithParams(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x7D72588C91F2C3C0`. */
declare function AddBoundsToAggregateVolume(p0: number, p1: number): void;

/** Native `0xF7BDEBD95D2A5D9D`. */
declare function AddDispatchSpawnBlockingArea(p0: number): number;

/** Native `0x6601767FEAC68C54`. */
declare function AddEntityToAudioMixGroup(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0xEACAFCDC3907E032`. */
declare function AddEntityToEntityMask(entity: AmericasmEntity, p1: number): void;

/** Native `0xCAC3F6CA6A721426`. */
declare function AddEntityToEntityMaskWithIntensity(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): void;

/** Native `0xAFC7210CE526DD54`. */
declare function AddEntityTrackingTrails(entity: AmericasmEntity): void;

/** Native `0x6256DACF8290A709`. */
declare function AddExplosion(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0xC5985661AC45DA60`. */
declare function AddExplosionWithUserVfx(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: number
): void;

/** Native `0x312C8DA5170E5A4B`. */
declare function AddFleeTargetCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0x48226A6B6C29437C`. */
declare function AddInteractionActionFlag(p0: number, hash: number | string): void;

/** Native `0xCD4EDA6803090AFB`. */
declare function AddInteractionPromptFlag(p0: number, hash: number | string): void;

/** Native `0xCB938A84ADA7AA53`. */
declare function AddInventoryItemToPed(
  entity: AmericasmEntity,
  p1: number,
  p2: unknown,
  p3: number
): number;

/** Native `0xEB259A73699446F5`. */
declare function AddMapStateRequest(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: number,
  p7: number
): void;

/** Native `0x9BB568019F752C95`. */
declare function AddModelToEventMonitor(hash: number | string, p1: boolean, p2: boolean): void;

/** Native `0x91AFD0A5032A371F`. */
declare function AddNavmeshBlockingObject(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: boolean,
  p4: number
): number;

/** Native `0xD0DD7829E638A982`. */
declare function AddNavmeshBlockingVolume(p0: number, p1: number): boolean;

/** Native `0x3C5403F730DEC5A0`. */
declare function AddNavmeshRequiredRegion(p0: number, p1: number, p2: number): void;

/** Native `0x5002B783FE5F3AED`. */
declare function AddPedBehaviorTag(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x84CC840F164E97AD`. */
declare function AddPedStayOutVolume(entity: AmericasmEntity, p1: number): number;

/** Native `0x5EBF4ADCC6B66A5A`. */
declare function AddPedTargetReference(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xBBC6A9186A260B43`. */
declare function AddPedToConversation(p0: number, entity: AmericasmEntity, p2: number): void;

/** Native `0x2FC2D1758CCAB049`. */
declare function AddPetrolTrailDecalInfo(x: number, y: number, z: number, p1: number): void;

/** Native `0x65D1A91527F0506E`. */
declare function AddPropSetForVehicle(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x57744004EC6DEFA2`. */
declare function AddPropToMinimap(
  hash: number | string,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0xD6A6DBC9C781CF9A`. */
declare function AddRelationshipGroup(p0: number): [boolean, number];

/** Native `0x1A24ECD6B3C636A5`. */
declare function AddScenarioBlockingVolume(p0: number, p1: boolean, p2: number): number;

/** Native `0x88FE2CC95483DAE3`. */
declare function AddToClockTime(p0: number, p1: number, p2: number): void;

/** Native `0xA88BA18B05AF086D`. */
declare function AddVegModifierSphere(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: number,
  entity: AmericasmEntity
): number;

/** Native `0xE17466CC42CCDBD7`. */
declare function AddVegModifierZone(
  p0: number,
  p1: number,
  p2: number,
  entity: AmericasmEntity
): number;

/** Native `0xF8D9720AB9633C40`. */
declare function AddVehicleCustomItem(entity: AmericasmEntity, p1: number): void;

/** Native `0x8077C1877E7F2923`. */
declare function AddVolumeKey(p0: number, p1: number): void;

/** Native `0x1772F4E2FE7B8AF5`. */
declare function AdvanceClockTimeTo(p0: number, p1: number, p2: number): void;

/** Native `0xD1FA2EF6BD12A94F`. */
declare function AllowMotionBlurDecay(p0: number, p1: boolean): void;

/** Native `0x6E0032647BD3336B`. */
declare function AnimpostfxGetStackhash(p0: number): number;

/** Native `0x651F95D81107C58A`. */
declare function AnimpostfxIsStackhashPlaying(hash: number | string): boolean;

/** Native `0x4750A74C6472A2B3`. */
declare function AnimpostfxPlayTag(hash: number | string): void;

/** Native `0xD4042B270C1FC6CD`. */
declare function AnimpostfxPreloadPostfxByStackhash(hash: number | string): void;

/** Native `0xE923AD9F068D0F54`. */
declare function AnimpostfxSetPotency(p0: number, p1: number, p2: number): void;

/** Native `0xA4D48DB9354B22D2`. */
declare function AnimpostfxSetStrength(p0: number, p1: number): void;

/** Native `0xB39B02DE99A9F5F2`. */
declare function AnimpostfxStopAll(): void;

/** Native `0x0A91EC79125A3413`. */
declare function AnimpostfxStopStackhashPostfx(hash: number | string): void;

/** Native `0xABE54678528B3DD5`. */
declare function AnimpostfxStopTag(p0: number): void;

/** Native `0x395269F19E3F424E`. */
declare function ApplyControlFlagUpdate(
  p0: unknown,
  p1: boolean,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x29C0E72B968EA831`. */
declare function ApplyDamageToPed(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  entity2: AmericasmEntity,
  p4: boolean,
  hash: number | string
): void;

/** Native `0xCCC0F63B0EA170A2`. */
declare function ApplyForceToEntity(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p4: number,
  p5: boolean,
  p6: boolean,
  p7: boolean,
  p8: boolean,
  p9: boolean
): void;

/** Native `0xACCB24C8CE258313`. */
declare function ApplyForceToEntityCenterOfMass(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: boolean
): void;

/** Native `0x4D5D9DF525455468`. */
declare function ApplyPedBloodDamageByZone(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x7734F6C0B9206E78`. */
declare function ApplyPedDamagePack(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: number
): void;

/** Native `0xD061D7EC020433E7`. */
declare function ApplyPendingStageRequests(p0: boolean): void;

/** Native `0xD83ECC83805F6A82`. */
declare function ApplyPresetToScriptArea(p0: number, hash: number | string): boolean;

/** Native `0x6641A3E95C5A9BCF`. */
declare function ApplyVehiclePresetByHash(entity: AmericasmEntity, p1: number): void;

/** Native `0x6C11AB8DA1BDF00D`. */
declare function AreAllAmbientPedReservationsReady(): boolean;

/** Native `0xE6B5C5157BEA26A4`. */
declare function AreAllNavmeshRegionsLoaded(): boolean;

/** Native `0xD8FBD72A131C3CB4`. */
declare function AreAnyLawPedsInvestigating(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xA5E49BD65F5BDBAF`. */
declare function AreAnyVehicleSeatsFree(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x9CA6B8E35DD3B90E`. */
declare function AreLawPedsEnabledForTrain(entity: AmericasmEntity): boolean;

/** Native `0x5D6E3ED8190FB1A0`. */
declare function ArePlaneControlPanelsIntact(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x4563A26F481C4259`. */
declare function AreWingsOfPlaneIntact(entity: AmericasmEntity): boolean;

/** Native `0xD7790B74961E7E88`. */
declare function AreWitnessesActive(entity: AmericasmEntity): boolean;

/** Native `0x48E9D1E42AFFD287`. */
declare function AssistedMovementSetRouteProperties(p0: number, p1: number): void;

/** Native `0xB3B3ABAD40F11A62`. */
declare function AssociateScriptContextKeys(
  hash: number | string,
  hash2: number | string,
  p2: number
): void;

/** Native `0x48A2E72C85A0662A`. */
declare function AttachBinkAudioToEntity(p0: number, entity: AmericasmEntity, p2: number): void;

/** Native `0x904F5A6D023F2080`. */
declare function AttachCamToEntity(
  p0: number,
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: boolean
): void;

/** Native `0xB3FCDB35203E1B5B`. */
declare function AttachCamToPedBone(
  p0: number,
  entity: AmericasmEntity,
  p2: number,
  x: number,
  y: number,
  z: number,
  p4: boolean
): void;

/** Native `0x3834F382E4AF4596`. */
declare function AttachContainerToHandlerFrameWhenLinedUp(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): void;

/** Native `0x54F86920946442C7`. */
declare function AttachEntityToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p5: boolean,
  p6: boolean,
  p7: boolean,
  p8: boolean,
  p9: number
): void;

/** Native `0x5E9BCB7E49D65BC3`. */
declare function AttachEntityToEntityPhysically(entity: AmericasmEntity, p1: number): void;

/** Native `0x7423906E9A963923`. */
declare function AttachVehicleToTrailer(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x7587D23F83FF303B`. */
declare function AttachVolumeToEntity(
  p0: number,
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p4: number,
  p5: boolean
): void;

/** Native `0xB01105C17BA003C5`. */
declare function AudioIsMusicPlaying(): boolean;

/** Native `0x07F708582FFBA237`. */
declare function BakeVehicleSetupFromData(p0: number, p1: number, p2: unknown): number;

/** Native `0x9A94E2D4E005DF1F`. */
declare function BeginCreateMissionCreatorPhotoPreview(): boolean;

/** Native `0x5FE4CB1E5EA4003F`. */
declare function BeginTakeHighQualityPhoto(): boolean;

/** Native `0x09692FFDAAB262AC`. */
declare function BlipAddForCoords(hash: number | string, x: number, y: number, z: number): number;

/** Native `0x2591839EDC08B3D0`. */
declare function BlipAddForEntity(
  hash: number | string,
  entity: AmericasmEntity,
  hash2: number | string,
  p3: number,
  x: number,
  y: number,
  z: number,
  p5: boolean
): number;

/** Native `0x15C345EFBC2ED6F4`. */
declare function BlipAddForRadius(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean
): number;

/** Native `0x3D69D139C1A6C206`. */
declare function BlipAddForStyle(hash: number | string): number;

/** Native `0x5CBBC18F5910F3AB`. */
declare function BlipAddForVolume(hash: number | string, p1: number, p2: boolean): number;

/** Native `0x40E921D099D2C9B5`. */
declare function BlipAddModifier(p0: number, hash: number | string): boolean;

/** Native `0x665C250F429D2678`. */
declare function BlipAddStyle(p0: number, hash: number | string): boolean;

/** Native `0xC2873E904FA62842`. */
declare function BlipRemoveModifier(p0: number, hash: number | string): boolean;

/** Native `0x67B53D6E12269B48`. */
declare function BlipSetStyle(p0: number, hash: number | string): boolean;

/** Native `0xEE61E22EAF3EBCD7`. */
declare function BlockPickupObjectLight(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x091CF70CD19B72E9`. */
declare function BreakEntityGlass(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  x2: number,
  y2: number,
  z2: number,
  p4: number,
  p5: number,
  p6: boolean
): void;

/** Native `0x61CD95DFD9F4170F`. */
declare function BringVehicleToHalt(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x209EC5DE7DC4084E`. */
declare function BusyspinnerIsOn(): boolean;

/** Native `0xF157B2F9A70BBE46`. */
declare function BusyspinnerOff(): void;

/** Native `0x33BAC61B8087328A`. */
declare function BusyspinnerSetText(text: string): void;

/** Native `0x5C4FE9FEF1561534`. */
declare function CanPedHearTargetPed(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0x9EF2F8DE152BD21C`. */
declare function CanPedInCombatSeeTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x7D27C5CF626B8C34`. */
declare function CanPedSeePedCached(entity: AmericasmEntity, entity2: AmericasmEntity): number;

/** Native `0x898F4E904B06F050`. */
declare function CancelAllPoliceReports(): void;

/** Native `0x6E17E8E6D54EB2D2`. */
declare function CancelScriptCallback(p0: unknown): void;

/** Native `0x30A139CBBDC97C89`. */
declare function CancelStageRequest(p0: number, p1: boolean, p2: boolean): void;

/** Native `0x68691478FB253C6D`. */
declare function ChalIsGoalActive(hash: number | string, hash2: number | string): boolean;

/** Native `0x964F8E147088502A`. */
declare function ChalMissionIsGoalComplete(hash: number | string, hash2: number | string): boolean;

/** Native `0x3F1794613C2B48AB`. */
declare function ChangePedStamina(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x0AB768C90340657C`. */
declare function ChangePlayerToPed(
  p0: number,
  entity: AmericasmEntity,
  p2: boolean,
  p3: boolean,
  p4: boolean
): boolean;

/** Native `0xCB47A028930DA6E8`. */
declare function CleanupBakedVehicleSetup(p0: number): void;

/** Native `0x6DD87725A9C60415`. */
declare function ClearAllSeatPreferenceSlots(entity: AmericasmEntity): void;

/** Native `0x15882A4EC477D569`. */
declare function ClearArea(x: number, y: number, z: number, p1: number, p2: number): void;

/** Native `0xD1E674FEFE46D735`. */
declare function ClearBlip(p0: number): boolean;

/** Native `0x22C463A247D0F0B6`. */
declare function ClearCharacterStateFlag_1a0ByName(hash: number | string): void;

/** Native `0xADC134C21B0AB75D`. */
declare function ClearControlOverride(p0: unknown, p1: boolean): void;

/** Native `0xE34E91B0CC2AE07F`. */
declare function ClearConversationHistory(): void;

/** Native `0xCADBD4B810AEDBD1`. */
declare function ClearConversationHistoryForScriptedConversation(p0: number): void;

/** Native `0xB23102F044E65382`. */
declare function ClearEntityLastDamageEntity(entity: AmericasmEntity): void;

/** Native `0xE114E7D08D9DA933`. */
declare function ClearFacialIdleAnimOverride(entity: AmericasmEntity): void;

/** Native `0x1B6C104179335083`. */
declare function ClearFocus(): void;

/** Native `0xB1AD8D7227C4DDBC`. */
declare function ClearHdArea(): void;

/** Native `0x1E2183CFA8476A5B`. */
declare function ClearInteractionActionFlagBit_1(p0: number): void;

/** Native `0x9D6986B2C94D16FD`. */
declare function ClearInteractionActionFlagBit_5(p0: number): void;

/** Native `0x2BE0C75F0255927C`. */
declare function ClearInteractionPromptFlagBit_1(p0: number): void;

/** Native `0xF6411EB9DF5B40F1`. */
declare function ClearItemset(p0: number): void;

/** Native `0x9001C33C7F5C670E`. */
declare function ClearOverrideWeather(): void;

/** Native `0xBFD357D58360B320`. */
declare function ClearPausemapCoords(): void;

/** Native `0x5A5BA7E8701DD98A`. */
declare function ClearPedBloodDamage(entity: AmericasmEntity): void;

/** Native `0xABF7260BA91C4873`. */
declare function ClearPedBloodDamageByZone(entity: AmericasmEntity, p1: number): void;

/** Native `0xD7CD496F877EA03A`. */
declare function ClearPedCombatStyle(entity: AmericasmEntity, p1: number): void;

/** Native `0x32834DC6E05ECD34`. */
declare function ClearPedCombatStyleMod(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x07956039D15A7F34`. */
declare function ClearPedCombatTargets(entity: AmericasmEntity): void;

/** Native `0xE938BD84E5FBA373`. */
declare function ClearPedComponent_2aFlag_620ByIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0x14D76F7A8AFEFF04`. */
declare function ClearPedControllerFlag(entity: AmericasmEntity, p1: number): void;

/** Native `0x1033B5D5ADC38651`. */
declare function ClearPedDamageDecalByZone(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x2705DD77A70824A4`. */
declare function ClearPedDesiredLocoMotionType(entity: AmericasmEntity): void;

/** Native `0x597BAD5A9A7A26AA`. */
declare function ClearPedEnvDirt(entity: AmericasmEntity): void;

/** Native `0x39A0971BF78270B4`. */
declare function ClearPedLastWeaponDamage(entity: AmericasmEntity): void;

/** Native `0xA69A47FF7FACE4E7`. */
declare function ClearPedLawRecordsForFaction(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x06DF28F8E8931309`. */
declare function ClearPedSecondaryTask(entity: AmericasmEntity): void;

/** Native `0xE9500D321E10C3ED`. */
declare function ClearPedTasks(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x834CDF67555CB075`. */
declare function ClearPedTasksImmediately(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x255BC181638DF889`. */
declare function ClearPedWetness(entity: AmericasmEntity): void;

/** Native `0x6D738559B1B46693`. */
declare function ClearPlayerWantedLevel(entity: AmericasmEntity): void;

/** Native `0x302FF5B42792EFE0`. */
declare function ClearRagdollBlockingFlags(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x4035EC575E89D2A4`. */
declare function ClearRoomForEntity(entity: AmericasmEntity): void;

/** Native `0x06F0F25CE8AA699A`. */
declare function ClearScenarioSpawnHistory(): void;

/** Native `0x920E2B0799F57078`. */
declare function ClearScriptSpeechOption(p0: number): void;

/** Native `0x63B77273C7BEBDD1`. */
declare function ClearSequenceTask(): number;

/** Native `0x29CB6E04F1C0B50D`. */
declare function ClearTimecycleModifier(): void;

/** Native `0x7283AAD6EBE439B3`. */
declare function ClearVehicleTasks(entity: AmericasmEntity): void;

/** Native `0xF5A0B2E8145DF7E1`. */
declare function ClearVehicleTasksSecondary(entity: AmericasmEntity): void;

/** Native `0xC681A377D032AD75`. */
declare function ClearVolumeArea(p0: number, p1: number): void;

/** Native `0xECE1B51627A201A3`. */
declare function ClearWeatherTypePersist(): void;

/** Native `0xDCF3A5ED52848F08`. */
declare function CloseAllUiapps(): boolean;

/** Native `0x619C9F34C618D436`. */
declare function CloseSequenceTask(p0: number): void;

/** Native `0x9D152BCB9D354824`. */
declare function CollectableCategoryGetNumCollectables(
  hash: number | string,
  hash2: number | string
): number;

/** Native `0x2FF01EA5AB9E37DE`. */
declare function CollectableCategoryGetNumFound(
  hash: number | string,
  hash2: number | string
): number;

/** Native `0xB6EC5FB8C59A0B7B`. */
declare function CollectableCategoryGetNumTurnedIn(
  hash: number | string,
  hash2: number | string
): number;

/** Native `0xE5A161098DA2AD0D`. */
declare function CollectableGetCategory(hash: number | string): number;

/** Native `0xB2C37E9607C2C225`. */
declare function CollectableGetNumFound(hash: number | string): number;

/** Native `0x2BB9115365FC0DD5`. */
declare function CollectableGetNumTurnedIn(hash: number | string): number;

/** Native `0x99A897B09FAD4B21`. */
declare function CollectableGetSubcategory(hash: number | string): number;

/** Native `0x0C793668C159D1A9`. */
declare function CollectableIncrementNumFound(hash: number | string, p1: number): void;

/** Native `0xF9862919B940D57E`. */
declare function ComputePedMoveBlendRatioForMaxSpeed(entity: AmericasmEntity, p1: number): number;

/** Native `0xB50C7619AE6B8700`. */
declare function CopyPedOutfitToCollection(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x72FB8748ABF848D7`. */
declare function CountPedsInCombatWithTarget(
  entity: AmericasmEntity,
  hash: number | string
): number;

/** Native `0xF54FF834CC94C2DF`. */
declare function CountPedsInCombatWithTargetWithinRadius(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number
): number;

/** Native `0xEA99CA4EF14873D4`. */
declare function CreateAntiGriefVolume(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number,
  p4: boolean
): number;

/** Native `0x15B993B9A8320786`. */
declare function CreateCamera(hash: number | string, p1: boolean): number;

/** Native `0xD81D29F467466460`. */
declare function CreateCameraWithParams(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: boolean,
  p5: number
): number;

/** Native `0xCDE1A593D6456087`. */
declare function CreateFootpathTrail(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: number,
  p4: number,
  p5: boolean,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: boolean,
  p11: boolean
): boolean;

/** Native `0xF011E5C26FC8F141`. */
declare function CreateGroup(p0: number): AmericasmEntity;

/** Native `0x9DB8A12CF2B48817`. */
declare function CreateGuardZoneForEntity(p0: number, x: number, y: number, z: number): boolean;

/** Native `0xD3CF049D2B06083D`. */
declare function CreateInteractionPromptWithParams(
  p0: unknown,
  p1: unknown,
  p2: unknown,
  p3: unknown,
  p4: unknown,
  p5: unknown,
  p6: unknown,
  p7: unknown,
  p8: unknown,
  p9: unknown,
  p10: unknown,
  p11: unknown,
  p12: unknown,
  p13: unknown,
  p14: unknown,
  p15: unknown,
  p16: unknown,
  p17: unknown
): number;

/** Native `0xCCDFF9A55E50E9F7`. */
declare function CreateItemset(p0: boolean): number;

/** Native `0x5B81B0768A340DF4`. */
declare function CreateLawDispatchResponseForCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  hash: number | string,
  p5: number,
  p6: boolean
): number;

/** Native `0x04C3BBD9F967B74C`. */
declare function CreateModelHide(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x65554E822EC9F6F5`. */
declare function CreateModelHideExcludingScriptObjects(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: boolean
): void;

/** Native `0xDF490A53EF4DDE7C`. */
declare function CreateModelSwap(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  hash2: number | string,
  p4: boolean
): void;

/** Native `0x9A7C26AEB0891C98`. */
declare function CreatePersistentCharacter(hash: number | string): AmericasmEntity;

/** Native `0xC22A05A7045F73AF`. */
declare function CreatePickup(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  hash2: number | string,
  p3: number,
  p4: boolean,
  hash3: number | string,
  p6: number,
  p7: number,
  entity: AmericasmEntity,
  p9: number
): AmericasmEntity;

/** Native `0xBE24A75E6B48BA31`. */
declare function CreateScenarioPointHash(
  entity: AmericasmEntity,
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: unknown,
  p5: number,
  p6: boolean
): AmericasmEntity;

/** Native `0x658BF9B286B54EC8`. */
declare function CreateScenarioPointHashAttachedToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p4: number,
  p5: unknown,
  p6: number,
  p7: boolean
): AmericasmEntity;

/** Native `0x51891F834418971C`. */
declare function CreateSpeedVolume(
  p0: unknown,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number,
  p4: unknown,
  p5: unknown,
  p6: unknown,
  p7: boolean,
  p8: boolean
): number;

/** Native `0xA839634604BFA34C`. */
declare function CreateTrackedPoint(): number;

/** Native `0x2ED60EF9A6090A3E`. */
declare function CreateVolumeAggregate(): number;

/** Native `0xE5062379AFDFDD05`. */
declare function CreateVolumeByHash(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number
): number;

/** Native `0x69182E8B867EFC85`. */
declare function CuffPed(entity: AmericasmEntity): void;

/** Native `0x19A22EB794602C16`. */
declare function CutGameplayCamToRelativeHeadingAndPitch(p0: number, p1: number): void;

/** Native `0x406466F555530CC3`. */
declare function DamageObjectFragmentByIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0xD1358F29436A2C51`. */
declare function DatabindingAddDataBoolByHash(
  p0: number,
  hash: number | string,
  p2: boolean
): number;

/** Native `0xA4497DA86744EBCB`. */
declare function DatabindingAddDataContainerByHash(p0: number, hash: number | string): number;

/** Native `0x8717141B28246B54`. */
declare function DatabindingAddDataContainerFromPathByHash(
  text: string,
  hash: number | string
): number;

/** Native `0x0BCAF521D9806AD8`. */
declare function DatabindingAddDataIntByHash(p0: number, hash: number | string, p2: number): number;

/** Native `0x92832914A11042B4`. */
declare function DatabindingReadDataBool(p0: number): boolean;

/** Native `0xFABE0D25F5166C72`. */
declare function DatabindingRemoveDataEntry(hash: number | string): void;

/** Native `0x6EFB988F547774B4`. */
declare function DatabindingWriteDataBool(p0: number, p1: boolean): void;

/** Native `0x14EA256C20AFB413`. */
declare function DatabindingWriteDataFloat(p0: number, p1: number): void;

/** Native `0xC8994726CCA3C094`. */
declare function DatabindingWriteDataInt(p0: number, p1: number): void;

/** Native `0x4CD9D3A92239CA2A`. */
declare function DeactivateAudioSlowmoMode(p0: number): void;

/** Native `0xF85AE000CC47E5D3`. */
declare function DeactivateInteriorEntitySet(p0: number, p1: number, p2: boolean): void;

/** Native `0xCB9B2320262E3240`. */
declare function DecorExistOn(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x8E544E68210C0E4F`. */
declare function DecorGetBool(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x889D0264BB249D8D`. */
declare function DecorGetInt(entity: AmericasmEntity, p1: number): number;

/** Native `0x3F960D8D8DCAAD87`. */
declare function DecorIsRegisteredAsType(p0: number, p1: number): boolean;

/** Native `0xB1C3C94CF4DAC29B`. */
declare function DecorRegister(p0: number, p1: number): void;

/** Native `0x973E4D2E393FF19E`. */
declare function DecorRegisterLock(): void;

/** Native `0x7748093DBA78C8B0`. */
declare function DecorRegisterNetworked(p0: number, p1: number, p2: boolean): void;

/** Native `0x85F775E2D4580A78`. */
declare function DecorRemove(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xD7B73299BFA908E6`. */
declare function DecorSetTime(entity: AmericasmEntity, p1: number, p2: number): boolean;

/** Native `0x1F0EAFD4F24BE2A6`. */
declare function DecrementEntityCounter(entity: AmericasmEntity): void;

/** Native `0x7A0E80085CEDF5EC`. */
declare function DeleteAllTrains(): void;

/** Native `0x9551F511A302F0F2`. */
declare function DeleteIncident(p0: number): void;

/** Native `0xB2A0083F03883A4B`. */
declare function DeletePerschar(entity: AmericasmEntity): void;

/** Native `0xAA26284BA753E8C5`. */
declare function DeletePropSet(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0xA3B9C5ACBC079810`. */
declare function DeleteVolume(p0: number): void;

/** Native `0x2802AEBAB1981F49`. */
declare function DestroyCam(p0: number, p1: boolean): void;

/** Native `0xEFAB646D8ED43960`. */
declare function DestroyItemset(p0: number): void;

/** Native `0xEF6070E3C85A66DD`. */
declare function DestroyTrackedPoint(p0: number): void;

/** Native `0x14AA6AA9FA4BE224`. */
declare function DetachCam(p0: number): void;

/** Native `0x7E308D8712FF28D0`. */
declare function DetachCarriableEntity(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x4071352C9B321629`. */
declare function DetachEntity(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0xE41AC3D7E6368A47`. */
declare function DetachVolumeFromEntity(p0: number, entity: AmericasmEntity): void;

/** Native `0x577DA37A39233D5C`. */
declare function DisableAmbientRoadPopulation(p0: boolean, p1: boolean): void;

/** Native `0xDF8B1477D845EC92`. */
declare function DisableCinematicSlowMoThisUpdate(entity: AmericasmEntity): boolean;

/** Native `0xF863094301664992`. */
declare function DisableControlAction(p0: number, hash: number | string, p2: boolean): void;

/** Native `0x5C23C2F2A366875D`. */
declare function DisableEntitymask(): void;

/** Native `0x953D811632D7B1D0`. */
declare function DisableFarArtificialLights(p0: boolean): void;

/** Native `0xD23837F020F51507`. */
declare function DisablePedHeatscaleOverride(entity: AmericasmEntity): void;

/** Native `0x31DD415D8CC3782B`. */
declare function DisablePedInjuredOnGroundBehaviour(entity: AmericasmEntity): void;

/** Native `0x2A060376D68F6D60`. */
declare function DisablePlayerFiring(p0: unknown, p1: boolean): void;

/** Native `0xBDA0EE0E3985B6EF`. */
declare function DisablePlayerInteractiveFocusPreset(p0: number, p1: number): void;

/** Native `0xB0584804833510A0`. */
declare function DisableWorldLayer(p0: number, p1: number, p2: number): boolean;

/** Native `0xF280EAF2AC80BB34`. */
declare function DoesAnimDictExist(p0: number): boolean;

/** Native `0xBF7F4C4E327D05E8`. */
declare function DoesBlipExist(p0: number): boolean;

/** Native `0x89B028FBEAC52BA8`. */
declare function DoesCamExist(p0: number): boolean;

/** Native `0x9AD9ECF1F2C77EED`. */
declare function DoesCharacterScriptBindingMatch(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): boolean;

/** Native `0x686575CC36EAAA0C`. */
declare function DoesContextExistForThisPed(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean
): boolean;

/** Native `0x341ECCCD9DD4E67F`. */
declare function DoesEntityBelongToThisScript(entity: AmericasmEntity): boolean;

/** Native `0xD1F0E9882BD42914`. */
declare function DoesEntityExist(entity: AmericasmEntity): boolean;

/** Native `0x5650E9B5DFB780F2`. */
declare function DoesEntityHaveDrawable(entity: AmericasmEntity): boolean;

/** Native `0x4D5F4AE35AED4C0E`. */
declare function DoesEntityHavePhysics(entity: AmericasmEntity): boolean;

/** Native `0x935E617EC43B0E02`. */
declare function DoesEntityOverlapVolumeBounds(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): boolean;

/** Native `0xAEB48D53CC973E22`. */
declare function DoesEntityOverlapVolumeById(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): boolean;

/** Native `0xC1E644041A135A95`. */
declare function DoesEntityReferenceExist(p0: number): boolean;

/** Native `0x060BF4418394F3DD`. */
declare function DoesGroupExist(entity: AmericasmEntity): boolean;

/** Native `0x36387E8742391C9B`. */
declare function DoesItemHaveValidBase(p0: number): boolean;

/** Native `0x9A14672A29C1B934`. */
declare function DoesLatestBriefStringExist(p0: number): boolean;

/** Native `0xB4ECDC66F1514F24`. */
declare function DoesNavmeshBlockingObjectExist(p0: number): boolean;

/** Native `0x0BE8DEC0405B71D0`. */
declare function DoesObjectOfTypeExistAtCoords(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: boolean
): boolean;

/** Native `0x9E1770D5622A500A`. */
declare function DoesParticleFxLoopedExist(p0: number): boolean;

/** Native `0x52BF8B2E503E358A`. */
declare function DoesPickupExist(entity: AmericasmEntity): boolean;

/** Native `0x0825515C26104924`. */
declare function DoesPickupObjectExist(entity: AmericasmEntity): boolean;

/** Native `0x0045375EEF69681D`. */
declare function DoesPlayerVehHaveRadio(): boolean;

/** Native `0xC965D763891674AD`. */
declare function DoesScenarioGroupExistHash(hash: number | string): boolean;

/** Native `0xA30F4C78C1697E9D`. */
declare function DoesScriptExist(p0: number): boolean;

/** Native `0x609D7D7B5CB1768B`. */
declare function DoesScriptWithNameHashExist(hash: number | string): boolean;

/** Native `0xAAE34B2F8AF34C8E`. */
declare function DoesScriptedCoverPointExistAtCoords(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x883D2D2F45FE9C4D`. */
declare function DoesStreamedTxdExist(hash: number | string): boolean;

/** Native `0xF272CA4D7752933E`. */
declare function DoesThreadOwnThisEntity(entity: AmericasmEntity): boolean;

/** Native `0x124CCD5C6D5872F4`. */
declare function DoesVolumeExist(p0: number): boolean;

/** Native `0x4F3FC8D791D557F4`. */
declare function DoorSystemCheckActionFlag(hash: number | string, p1: number): boolean;

/** Native `0x03F702CB2068322B`. */
declare function DoorSystemGetIsPhysicsLoaded(p0: unknown): boolean;

/** Native `0xC55C0C33D58CEC75`. */
declare function DrawBinkMovie(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number,
  p9: number
): void;

/** Native `0xF206D80B2D261FB3`. */
declare function DrawLightWithRange(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0x16949799D9A3FD3A`. */
declare function DropAmbientProp(entity: AmericasmEntity): void;

/** Native `0x1ADD715E436F420B`. */
declare function EnableAmbientRoadPopulation(): void;

/** Native `0x06270AD55E098FD2`. */
declare function EnableCharacterByName(hash: number | string): void;

/** Native `0xA29B3EAACAEDDFDA`. */
declare function EnableControlAction(p0: number, hash: number | string, p2: boolean): void;

/** Native `0xB59B3DEC8EFBB72B`. */
declare function EnableDispatchLaw_2(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x85AB03EB0552DC21`. */
declare function EnableEntitymask(): void;

/** Native `0xCBF612621AD6D7E4`. */
declare function EnableMovieSubtitles(p0: boolean): void;

/** Native `0xE7A3904D7ED3EA9C`. */
declare function EnableProcobjCreation(): void;

/** Native `0x9808304D3EA6F829`. */
declare function EnableStallWarningSounds(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x7191C011FD1040FD`. */
declare function EnableWorldLayer(p0: number, p1: number, p2: number): boolean;

/** Native `0x6CC0C4A9F1ED9551`. */
declare function EndPetrolTrailDecals(): void;

/** Native `0x391E1C575270DBDB`. */
declare function EventFlushAllEventTrackers(entity: AmericasmEntity): void;

/** Native `0x315A427E7DD5FFE4`. */
declare function EventGetSourceEntityFromEvent(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: number
): AmericasmEntity;

/** Native `0x916B012A395823AB`. */
declare function EventGetTimeSinceEvent(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: number
): number;

/** Native `0x13A896288A231261`. */
declare function ExplodeVehicle(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  entity2: AmericasmEntity
): void;

/** Native `0xA7167B7E74C34F7E`. */
declare function FakeSetPedLocoInjured(entity: AmericasmEntity, p1: boolean, p2: number): void;

/** Native `0xC5BC713F4A53174D`. */
declare function FindAllAttachedCarriableEntities(entity: AmericasmEntity, p1: number): void;

/** Native `0x3197B0F710D26128`. */
declare function FindEntityLootingPed(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xE6BEECFBD2FD1986`. */
declare function FindInteractionActionByInput(p0: number, hash: number | string): number;

/** Native `0xBBCCC7479BF59946`. */
declare function FindInteractionActionByName(p0: number, hash: number | string): number;

/** Native `0x068F2E6F0ACC2970`. */
declare function FindScenarioOfTypeHash(
  x: number,
  y: number,
  z: number,
  hash: number | string,
  p2: number,
  p3: boolean,
  p4: boolean
): AmericasmEntity;

/** Native `0xD502D51366AA74F3`. */
declare function FindScriptAreaAtCoords(x: number, y: number, z: number): number;

/** Native `0xF6C8012824E056C7`. */
declare function FindScriptEntityRecordId(entity: AmericasmEntity): number;

/** Native `0xB83742EA063E97EC`. */
declare function FixObjectFragment(entity: AmericasmEntity): void;

/** Native `0x093C2D7884DFB077`. */
declare function ForceDespawnPerschar(entity: AmericasmEntity): void;

/** Native `0xC2B0E577B36169B8`. */
declare function ForceEntityAiAndAnimationUpdate(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x03A0BBFA38903B3D`. */
declare function ForceExposureReadback(p0: number): void;

/** Native `0x0592F83B12C38952`. */
declare function ForceInstantLegIkSetup(entity: AmericasmEntity): void;

/** Native `0x3C94A39B6A9AEF07`. */
declare function ForceLawOnLocalPlayerImmediately(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string
): number;

/** Native `0xAEF05F7FC9624A4D`. */
declare function ForceLightningFlash(): void;

/** Native `0x2E86A683986BCAC8`. */
declare function ForceLightningFlashAtCoords(x: number, y: number, z: number): void;

/** Native `0xEDB7D5E5DDF7BC7F`. */
declare function ForcePedAiAndAnimationUpdate(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0xA2BACC75E3178AAF`. */
declare function ForcePedDeath(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  hash: number | string
): void;

/** Native `0xB0A8F2350D769A2F`. */
declare function ForcePedMotionState(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean,
  p3: number,
  p4: boolean
): boolean;

/** Native `0xF4B8DDDEE91BD17F`. */
declare function ForcePedToOpenParachute(entity: AmericasmEntity): void;

/** Native `0xB36896BA43D65676`. */
declare function ForceRoomForEntity(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string
): void;

/** Native `0x88668B8DF3523C56`. */
declare function ForceSpawnPerschar(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xC690FFD52BAAB827`. */
declare function FreeMemoryForHighQualityPhoto(): void;

/** Native `0x294E68AB82610485`. */
declare function FreezeEntityPosition(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xA68945DD236D8C26`. */
declare function GetAccuracyAgainstLocalPlayerModifier(entity: AmericasmEntity): number;

/** Native `0xD27A19DCD53DA5DB`. */
declare function GetActiveMapState(p0: number): number;

/** Native `0x1A12B354ACB51459`. */
declare function GetActiveVehicleMissionType(entity: AmericasmEntity): number;

/** Native `0xB7AE79EB148BBA50`. */
declare function GetActualScreenResolution(): [number, number];

/** Native `0xAB0564C417F0A05F`. */
declare function GetAmbientVoiceNameHash(entity: AmericasmEntity): number;

/** Native `0x70CEED7D1368EFE5`. */
declare function GetAmmoRecommendedTypeForWeapon(hash: number | string): number;

/** Native `0x79F684442F201E3B`. */
declare function GetAngleBetween_2dVectors(p0: number, p1: number, p2: number, p3: number): number;

/** Native `0x2CD66CE71C0564AB`. */
declare function GetAnimSceneAuxiliaryState(p0: number): number;

/** Native `0x169B4BAFDAB4FDBE`. */
declare function GetAnimSceneEntityByIndex(p0: number, p1: number): AmericasmEntity;

/** Native `0x8B8397A4EF56FD70`. */
declare function GetAnimScenePlaybackState(p0: number): number;

/** Native `0x61728345F34C2E6E`. */
declare function GetAnimSceneState(p0: number): number;

/** Native `0xB0D1AE7ACC9AEE5C`. */
declare function GetApproxFloorForPoint(p0: number, p1: number): number;

/** Native `0x12754704D63DB404`. */
declare function GetApproxHeightForPoint(p0: number, p1: number): number;

/** Native `0xF9F0FE6C20641BA6`. */
declare function GetAspectRatio(): number;

/** Native `0xD6FBF21F5B371DC1`. */
declare function GetAttributeRank(entity: AmericasmEntity, p1: number): number;

/** Native `0x7477751D7B7C1671`. */
declare function GetBestPedWeapon(entity: AmericasmEntity, p1: boolean, p2: boolean): number;

/** Native `0x6718391760986D62`. */
declare function GetBestPedWeaponInGroup(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean,
  p3: boolean
): number;

/** Native `0xCACA84DF879BF2D4`. */
declare function GetBinkMovieTime(p0: number): number;

/** Native `0x684259FCDFE3CE68`. */
declare function GetBlipCoords(p0: number): vector3;

/** Native `0x4292902F92D3BE57`. */
declare function GetBlipFromEntity(entity: AmericasmEntity, hash: number | string): number;

/** Native `0x0FCD5772D974C514`. */
declare function GetBlockingOfNonTemporaryEvents(entity: AmericasmEntity): boolean;

/** Native `0x8F093A0F13461EC2`. */
declare function GetBoundingRadiusOfScriptArea(p0: number): number;

/** Native `0xD560FCBB94ED0EE3`. */
declare function GetCamCoord(p0: number): vector3;

/** Native `0xF594F09F7EFE2CD5`. */
declare function GetCamFov(p0: number): number;

/** Native `0xDAB18776640694A8`. */
declare function GetCamRot(p0: number, p1: number): vector3;

/** Native `0x3C9102249E6EBDF6`. */
declare function GetCarriableEntityState(entity: AmericasmEntity): number;

/** Native `0x3720BA1186BBC2A9`. */
declare function GetCarrierAsHuman(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x21FFB32BF647C197`. */
declare function GetCarrierAsPed(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x585CC9ED7DEB5B4A`. */
declare function GetCgoffset(entity: AmericasmEntity): vector3;

/** Native `0x026AE368712401DA`. */
declare function GetCityDensity(): number;

/** Native `0x3ABB7F5A20D02869`. */
declare function GetClockDayOfMonth(): number;

/** Native `0x804CFF89B22FD2B3`. */
declare function GetClockDayOfWeek(): number;

/** Native `0x3D4E6E6637D30DF7`. */
declare function GetClockHours(): number;

/** Native `0x47DC2440B1E9DDCE`. */
declare function GetClockMinutes(): number;

/** Native `0x86154E53D2BB1703`. */
declare function GetClockMonth(): number;

/** Native `0x9D4A0F7F49EFE541`. */
declare function GetClockSeconds(): number;

/** Native `0x73B5B7451EC9235D`. */
declare function GetClockYear(): number;

/** Native `0x80BB7D9E49B9049A`. */
declare function GetClosestFirePos(x: number, y: number, z: number): [boolean, vector3];

/** Native `0xB6C9BC961EBC05DD`. */
declare function GetClosestObjectOfType(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string,
  p3: boolean,
  p4: boolean,
  p5: boolean
): AmericasmEntity;

/** Native `0x65313A107C5339A2`. */
declare function GetClosestPointOnLine(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number,
  p3: boolean
): vector3;

/** Native `0xC9BAE7E4AD0BA2FC`. */
declare function GetClosestVehicle(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: number
): AmericasmEntity;

/** Native `0x34DBCCABDC3002B3`. */
declare function GetClosestVehicleNodeWithHeading(
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: boolean
): [boolean, vector3, number];

/** Native `0x9DDC7D7B92A7E980`. */
declare function GetCollisionIntensity(entity: AmericasmEntity): number;

/** Native `0x05064E36467E22D2`. */
declare function GetColorFromName(hash: number | string): [number, number, number, number];

/** Native `0xFAF7F6F5AD20075E`. */
declare function GetCombatFloat(entity: AmericasmEntity, p1: number): number;

/** Native `0xDC3E99DC717BEE65`. */
declare function GetConstructedDiscoveredCharacterName(
  hash: number | string,
  p1: number,
  hash2: number | string
): number;

/** Native `0x6D512745282DD0AA`. */
declare function GetControlHowLongAgo(p0: number): number;

/** Native `0xACD84A9C13C36472`. */
declare function GetControlNormal(p0: number, hash: number | string): number;

/** Native `0xB8F41C8FCC445A9F`. */
declare function GetControlTargetIdByKey(p0: number): number;

/** Native `0x568293CB26F4DBBC`. */
declare function GetControlTargetRatioE4(p0: unknown): number;

/** Native `0x13ADF63AA47B2F63`. */
declare function GetControlUnboundNormal(p0: number, hash: number | string): number;

/** Native `0x9792D3D826A18617`. */
declare function GetControlValue(p0: number, hash: number | string): number;

/** Native `0x97EFAD2028C369F5`. */
declare function GetCoordsOfProjectileTypeWithinDistance(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p4: boolean,
  p5: boolean
): [boolean, vector3];

/** Native `0xEBE3619BEB718537`. */
declare function GetCrimeDispatchTypeForPlayer(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): number;

/** Native `0xCBD0EB0DF539864D`. */
declare function GetCurrWeatherState(): [number, number, vector3];

/** Native `0x397CA033246E825A`. */
declare function GetCurrentLanguage(): number;

/** Native `0x84E2FFF3873A9475`. */
declare function GetCurrentNumberOfLocalPhotos(): number;

/** Native `0x32C7CD23EFE8A7D4`. */
declare function GetCurrentPedVehicleWeapon(entity: AmericasmEntity): [boolean, number];

/** Native `0x465FE2ABC5781BB4`. */
declare function GetCurrentPedWeapon(
  entity: AmericasmEntity,
  p2: number,
  p3: boolean
): [boolean, number];

/** Native `0xCAA011EC8184E65B`. */
declare function GetCurrentPedWeaponAmmoType(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): number;

/** Native `0x650F4A03C4C6F56C`. */
declare function GetCurrentPedWeaponEntityIndex(
  entity: AmericasmEntity,
  p1: number
): AmericasmEntity;

/** Native `0x6BFF5F4A3299015D`. */
declare function GetCurrentTargetForPed(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xA827E8BD9BAD4E2C`. */
declare function GetDefaultItemSlotInfo(
  p0: number,
  hash: number | string,
  hash2: number | string
): number;

/** Native `0x12D191DEF700EF66`. */
declare function GetDefaultUnarmedWeaponHash(entity: AmericasmEntity): number;

/** Native `0xC4007492FEC69C85`. */
declare function GetDiscoverableNameHashAndTypeForEntity(entity: AmericasmEntity): [number, number];

/** Native `0x9C8175D8D69C4A3E`. */
declare function GetDriverOfVehicle(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x9F01F96A8C7D8E49`. */
declare function GetEntitiesFromPropSet(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string,
  p3: boolean,
  p4: boolean
): number;

/** Native `0xD0BFF476779E8E5E`. */
declare function GetEntitiesInVolume(p0: number, p1: number, p2: number): number;

/** Native `0xF9ACE1E1A64A83B4`. */
declare function GetEntitiesNearPoint(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: number
): number;

/** Native `0xB050D415E44AFE9D`. */
declare function GetEntityAlpha(entity: AmericasmEntity): number;

/** Native `0x61D7758C9D8ADFC7`. */
declare function GetEntityAnimCurrentTime(entity: AmericasmEntity, p1: number, p2: number): number;

/** Native `0x75A99B7EA928EC77`. */
declare function GetEntityAttachedTo(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x6F01E9E1DD20E629`. */
declare function GetEntityAttachedToCargobob(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xC0A55E5736330E13`. */
declare function GetEntityAttachedToTowTruck(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x3893EDB145357016`. */
declare function GetEntityBoneIndexByName(entity: AmericasmEntity, p1: number): number;

/** Native `0x0D0FFA028A20618C`. */
declare function GetEntityCanBeDamaged(entity: AmericasmEntity): boolean;

/** Native `0x87A9219D7F7F889B`. */
declare function GetEntityCarryingFlag(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xF0BA562555D0522C`. */
declare function GetEntityCollisionDisabled(entity: AmericasmEntity): boolean;

/** Native `0xDBA0C219686F9FE8`. */
declare function GetEntityComponent_46Byte_134(entity: AmericasmEntity): boolean;

/** Native `0x6C660BB25792A0F9`. */
declare function GetEntityCoords(entity: AmericasmEntity, p1: boolean): vector3;

/** Native `0xA44F6468DBED263F`. */
declare function GetEntityForwardVector(entity: AmericasmEntity): vector3;

/** Native `0x7704EFEB6CA5CF55`. */
declare function GetEntityForwardVectorYx(x: number, y: number, z: number): vector3;

/** Native `0x2B1050F111FB3F50`. */
declare function GetEntityFromItem(p0: number): AmericasmEntity;

/** Native `0x91D0AAF83DCF226A`. */
declare function GetEntityHeading(entity: AmericasmEntity): number;

/** Native `0x158C3F087DC97878`. */
declare function GetEntityHealth(entity: AmericasmEntity): number;

/** Native `0xBB8B4C8AD6921437`. */
declare function GetEntityHeight(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean
): number;

/** Native `0x5F709C16F2C4A451`. */
declare function GetEntityHeightAboveGround(entity: AmericasmEntity, p1: boolean): number;

/** Native `0xD56B797C20DBF2F3`. */
declare function GetEntityLodDist(entity: AmericasmEntity): number;

/** Native `0x92E8F3C3EA28A89F`. */
declare function GetEntityMaxHealth(entity: AmericasmEntity, p1: boolean): number;

/** Native `0x6DEF2C9A2589560C`. */
declare function GetEntityModel(entity: AmericasmEntity): number;

/** Native `0x492847A4521D779D`. */
declare function GetEntityPopulationType(entity: AmericasmEntity): number;

/** Native `0x05EF7715930F2528`. */
declare function GetEntityProofs(entity: AmericasmEntity): number;

/** Native `0x2EDAE1E0ED4ED0A7`. */
declare function GetEntityQuaternion(
  x: number,
  y: number,
  z: number
): [vector3, number, number, number];

/** Native `0x3CD34B701F635079`. */
declare function GetEntityRotation(entity: AmericasmEntity, p1: number): vector3;

/** Native `0x9749C5EA51F1FB46`. */
declare function GetEntityRotationVelocity(x: number, y: number, z: number): vector3;

/** Native `0x5B4D4934A2E49B9E`. */
declare function GetEntityScript(entity: AmericasmEntity): number;

/** Native `0x5ACC207E04945AEF`. */
declare function GetEntitySpeed(entity: AmericasmEntity): number;

/** Native `0x95BE623A0D24F67E`. */
declare function GetEntitySpeedVector(x: number, y: number, z: number, p1: boolean): vector3;

/** Native `0xC02617CEB5883C08`. */
declare function GetEntitySubmergedLevel(entity: AmericasmEntity): number;

/** Native `0x5B994B1F68096953`. */
declare function GetEntityType(entity: AmericasmEntity): number;

/** Native `0xAE9F3C41A9C67419`. */
declare function GetEntityUprightValue(entity: AmericasmEntity): number;

/** Native `0xE85EAEBA0C025659`. */
declare function GetEntityWorldPositionOfDimensions(
  x: number,
  y: number,
  z: number
): [vector3, vector3];

/** Native `0x21657BA953693A3B`. */
declare function GetEquippedItemKitDataForPed(entity: AmericasmEntity): number;

/** Native `0x13D4BE90ACAD1FDA`. */
declare function GetFinalRenderedCamCoord(): vector3;

/** Native `0xE1AF7095FB508868`. */
declare function GetFinalRenderedCamFov(): number;

/** Native `0x7A22D9359FD97A42`. */
declare function GetFinalRenderedCamRot(p0: number): vector3;

/** Native `0xB0D3D66927F932D5`. */
declare function GetFirstEntityPedIsCarrying(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x0A2C87B322A9F541`. */
declare function GetForcedWeather(): [number, number];

/** Native `0x030EFF3E882056A7`. */
declare function GetFrameCount(): number;

/** Native `0xEB31C3C7A18DFDD6`. */
declare function GetFrameTime(): number;

/** Native `0x582C0998B0981713`. */
declare function GetGameTimer(): number;

/** Native `0xDEFC528DB7C473AB`. */
declare function GetGameTimerNonScaledClipped(): number;

/** Native `0xF467A691A6ACDFDF`. */
declare function GetGameplayCamCoord(): vector3;

/** Native `0x311391AF095691A5`. */
declare function GetGameplayCamFov(): number;

/** Native `0xFB7667553B540AC9`. */
declare function GetGameplayCamRelativeHeading(): number;

/** Native `0x57FC07D866552144`. */
declare function GetGameplayCamRelativePitch(): number;

/** Native `0xA7D6A859FDAD2D4A`. */
declare function GetGameplayCamRot(p0: number): vector3;

/** Native `0x41605FF979625534`. */
declare function GetGpsBlipRouteFound(): boolean;

/** Native `0x0A37557A444BA3C3`. */
declare function GetGpsBlipRouteLength(): number;

/** Native `0x004F7197441A49C1`. */
declare function GetGroundZAndMaterialFor_3dCoord(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  entity: AmericasmEntity
): [boolean, vector3];

/** Native `0x9CE61954D5D63565`. */
declare function GetGroundZAndNormalFor_3dCoord(
  x: number,
  y: number,
  z: number
): [boolean, vector3, vector3];

/** Native `0xFF836F94EC5E4F9E`. */
declare function GetGroupFormation(entity: AmericasmEntity): number;

/** Native `0x84F88E65F88D0782`. */
declare function GetHasPlayerDiscoveredCharacterNameSp(
  p0: number,
  p1: number,
  hash: number | string
): boolean;

/** Native `0x36D40BF6D8EA1B16`. */
declare function GetHashKey(text: string): number;

/** Native `0xA3D9B69F43D36D80`. */
declare function GetHashOfThisScriptName(): number;

/** Native `0xCA4D7C2F8DB34762`. */
declare function GetHashOfThread(p0: number): number;

/** Native `0x06D8E39DC72ADFD0`. */
declare function GetHeadingFromVector_2d(p0: number, p1: number): number;

/** Native `0x8D09B8C0C54C5889`. */
declare function GetHeadingOfEntityBone(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: number
): vector3;

/** Native `0x705AD601A6AD205C`. */
declare function GetHoldToReelSettingEnabled(): number;

/** Native `0xBF3452B158BC08F6`. */
declare function GetHourFromEpochSeconds(p0: number): number;

/** Native `0x710EF4BD4C637E9D`. */
declare function GetHudScreenPositionFromWorldPosition(
  x: number,
  y: number,
  z: number
): [number, vector3, vector3];

/** Native `0x9410969FAAADA3CB`. */
declare function GetIdOfThisThread(): number;

/** Native `0xF05489EDD8A5D1D3`. */
declare function GetIndexedItemInItemset(p0: number, p1: number): number;

/** Native `0xCA41C9B9C49CCCF3`. */
declare function GetInteractionActionByIndex(p0: number, p1: number): number;

/** Native `0xA484B343073ABC02`. */
declare function GetInteractionActionId(p0: number, hash: number | string): number;

/** Native `0x78981250A8645F75`. */
declare function GetInteractionActionType_3Value(p0: number): number;

/** Native `0xA3B96F8F322C9361`. */
declare function GetInteriorAtCoords(x: number, y: number, z: number): number;

/** Native `0x5CC4EC3F5529E8F5`. */
declare function GetInteriorAtCoordsWithType(x: number, y: number, z: number, text: string): number;

/** Native `0xDE705969AFAB2E5A`. */
declare function GetInteriorFromCollision(x: number, y: number, z: number): number;

/** Native `0xA89B909E4BE89767`. */
declare function GetInteriorFromEntity(entity: AmericasmEntity): number;

/** Native `0x0EDA39AA4375D7E0`. */
declare function GetInteriorFromPrimaryView(): number;

/** Native `0xC3D4FD797BAE1782`. */
declare function GetInteriorLocationAndNamehash(p0: number): [vector3, number];

/** Native `0x0BAB99D665EFF0E3`. */
declare function GetIsAnimal(entity: AmericasmEntity): boolean;

/** Native `0x9ED3B6563CB95AB9`. */
declare function GetIsBird(entity: AmericasmEntity): boolean;

/** Native `0xBC363069F33018D4`. */
declare function GetIsCarriableEntity(entity: AmericasmEntity): boolean;

/** Native `0x6F9A64F38E2B40A7`. */
declare function GetIsLoadingScreenActive(): boolean;

/** Native `0xEDFEB46DCCEAAF4D`. */
declare function GetIsPedInDisputeWithPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x1991F7DB3CDE4539`. */
declare function GetIsPedRespondingToNegativeInteraction(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x14C1554868ED714E`. */
declare function GetIsPedRespondingToPositiveInteraction(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x3855BEAA4F89FCCE`. */
declare function GetIsTaskActive(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x5FF9C3A234B17417`. */
declare function GetIsWaypointRecordingLoaded(p0: number): boolean;

/** Native `0x58EB2497FA5FEFF1`. */
declare function GetItemInteractionEntityFromPed(
  entity: AmericasmEntity,
  hash: number | string
): AmericasmEntity;

/** Native `0x442FF77C7FBBDA3B`. */
declare function GetItemInteractionItemId(entity: AmericasmEntity, p1: boolean): number;

/** Native `0x390A1492955C235D`. */
declare function GetItemInteractionState(entity: AmericasmEntity): number;

/** Native `0xF130826A5222E183`. */
declare function GetItemRoleMaxLevelCount(p0: number, p1: number, hash: number | string): number;

/** Native `0x1D895AB517F1AF41`. */
declare function GetItemSlotMaxCount(
  p0: number,
  hash: number | string,
  hash2: number | string
): number;

/** Native `0x87206AAC2372D00B`. */
declare function GetItemType(p0: number): number;

/** Native `0x539FE756AA0D1C8A`. */
declare function GetItemsetSize(p0: number): number;

/** Native `0x6042CBD2AB795862`. */
declare function GetJackTarget(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x61E0B9FCD8284908`. */
declare function GetKeyForEntityInRoom(entity: AmericasmEntity): number;

/** Native `0xE0A329F24C24000F`. */
declare function GetLandingGearState(entity: AmericasmEntity): number;

/** Native `0x011502588BA7C4E6`. */
declare function GetLastPedInVehicleSeat(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x897996699400483D`. */
declare function GetLastPlayedSpeechForPed(entity: AmericasmEntity): number;

/** Native `0x3BD7DA745495FB31`. */
declare function GetLinePlaneIntersection(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number,
  x4: number,
  y4: number,
  z4: number
): [boolean, number];

/** Native `0x726FFB7950D1EB82`. */
declare function GetLocalPlayerRecordId(): number;

/** Native `0x1BAF6545A8D34CFD`. */
declare function GetLootingPickupTargetEntity(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xD6BD37C27B33065E`. */
declare function GetMatchingEntities(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  hash: number | string,
  text: string
): number;

/** Native `0x85DF36CC23E9EDD3`. */
declare function GetMaxAmmo(entity: AmericasmEntity, hash: number | string): [boolean, number];

/** Native `0x15769D055C723003`. */
declare function GetMaxAmmoInClip(entity: AmericasmEntity, hash: number | string): number;

/** Native `0x1D4867B52FB3052E`. */
declare function GetMaxWantedLevel(): number;

/** Native `0xED6802C6E75C1611`. */
declare function GetMeleeTargetForPed(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x9AFE13AD1B3472ED`. */
declare function GetMillisecondsPerGameMinute(): number;

/** Native `0x2FAB58182347222A`. */
declare function GetModelDimensions(hash: number | string): [vector3, vector3];

/** Native `0x3BEBAF84185F2DC2`. */
declare function GetMusicPlaytime(): number;

/** Native `0x191BF9A5317725A0`. */
declare function GetNamedCharacterIndexedValue(hash: number | string, p1: boolean): number;

/** Native `0x238B29D2390A3F43`. */
declare function GetNavmeshRouteDistanceRemaining(
  entity: AmericasmEntity
): [number, vector3, boolean];

/** Native `0xC7D5F0579CD17CE0`. */
declare function GetNavmeshRouteResult(entity: AmericasmEntity): number;

/** Native `0x605594B785AB7801`. */
declare function GetNetworkTime(): number;

/** Native `0x06DFF16076FDC044`. */
declare function GetNetworkTimeAccurate(): number;

/** Native `0x09D5557CAEFDE2C9`. */
declare function GetNextWeatherTypeHashName(): number;

/** Native `0x9F9D0EB5D053DCA5`. */
declare function GetNthClosestVehicleNodeFavourDirection(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: number,
  entity: AmericasmEntity,
  p5: number
): boolean;

/** Native `0x58088992BEEB1557`. */
declare function GetNthClosestVehicleNodeIdWithHeading(
  x: number,
  y: number,
  z: number,
  p1: number,
  p4: number,
  p5: number,
  p6: boolean
): [number, number, number];

/** Native `0xA357B0379CABDC2A`. */
declare function GetNumCarsFromTrainConfig(hash: number | string): number;

/** Native `0x356EA71DCEC88712`. */
declare function GetNumFreeSlotsInPedPool(): number;

/** Native `0x2F1B8A9B5E1CE8E1`. */
declare function GetNumModelsInPopulationSet(hash: number | string): number;

/** Native `0x9E355B979D21B90F`. */
declare function GetNumReservedAmbientPedsDesired(): number;

/** Native `0x887E6440A3E97AAD`. */
declare function GetNumReservedAmbientPedsReady(): number;

/** Native `0xAF1FE2180E9DF134`. */
declare function GetNumUnlockedRadioStations(): number;

/** Native `0x5B021AE768FCC610`. */
declare function GetNumberOfBulletsImpactedEntity(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): number;

/** Native `0x0519E1F7069E8439`. */
declare function GetNumberOfFiresInRange(x: number, y: number, z: number, p1: number): number;

/** Native `0x5E5F5D677AF55278`. */
declare function GetNumberOfStreamingRequests(): number;

/** Native `0xED2A9000E44053EB`. */
declare function GetNumberOfVehicleColours(entity: AmericasmEntity): number;

/** Native `0x187C68171888220C`. */
declare function GetNumberOfVehicleDoors(entity: AmericasmEntity): number;

/** Native `0x6472FA69490402F8`. */
declare function GetObjectFragmentDamageHealth(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): number;

/** Native `0xAFE31A23E7FECC6D`. */
declare function GetObjectFromIndexedItem(p0: number): AmericasmEntity;

/** Native `0x04745BDC452B1AF1`. */
declare function GetObjectTintIndex(entity: AmericasmEntity): number;

/** Native `0x1FCA5ECCE9C1DAD2`. */
declare function GetOffsetFromCoordAndHeadingInWorldCoords(
  x: number,
  y: number,
  z: number,
  p1: number,
  x2: number,
  y2: number,
  z2: number
): vector3;

/** Native `0xD3651963B68394E5`. */
declare function GetOffsetFromEntityGivenWorldCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): vector3;

/** Native `0x4F1ED7B7E7660CD7`. */
declare function GetOffsetFromEntityInWorldCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): vector3;

/** Native `0x1B73B694CB0FF758`. */
declare function GetOptimalCarryConfig(entity: AmericasmEntity, p1: number): number;

/** Native `0x1343F329C80B52A9`. */
declare function GetPedAccuracy(entity: AmericasmEntity): number;

/** Native `0xAA86B93EC62DDFCE`. */
declare function GetPedAmmoByType(entity: AmericasmEntity, hash: number | string): number;

/** Native `0xCD94608B80152C74`. */
declare function GetPedAmmoTypeFromWeapon(entity: AmericasmEntity, hash: number | string): number;

/** Native `0x2A016C13A3319724`. */
declare function GetPedAsGroupLeader(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x30DC1268AEBAAB7C`. */
declare function GetPedAsGroupMember(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x67D296BAB670D188`. */
declare function GetPedBlackboardBool(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xEE704BA1A91A72B2`. */
declare function GetPedBlackboardFloat(entity: AmericasmEntity, p1: number): number;

/** Native `0x4406F5C340A186E4`. */
declare function GetPedBlackboardHash(entity: AmericasmEntity, p1: number): number;

/** Native `0x6D246732B6ED201B`. */
declare function GetPedBlackboardScriptBool(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xBACEE1485D602FF2`. */
declare function GetPedBlackboardScriptFloat(entity: AmericasmEntity, p1: number): number;

/** Native `0x67070F9848E46E4C`. */
declare function GetPedBlackboardScriptInt(entity: AmericasmEntity, p1: number): number;

/** Native `0xBF1794B1E83F8039`. */
declare function GetPedBoneCoords(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number
): vector3;

/** Native `0x41A551CEC0BD72F7`. */
declare function GetPedBoneIndex(entity: AmericasmEntity, p1: number): number;

/** Native `0xBBA013AE1394A641`. */
declare function GetPedBrawlingStyle(entity: AmericasmEntity): number;

/** Native `0x4D2D23A6E9001BD5`. */
declare function GetPedCauseOfDeath(entity: AmericasmEntity): number;

/** Native `0x91D61B1C33D4DFA6`. */
declare function GetPedCombatAttribute(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x03514C0A2156DBED`. */
declare function GetPedCombatMovement(entity: AmericasmEntity): number;

/** Native `0x2471D05F0626080D`. */
declare function GetPedCombatRange(entity: AmericasmEntity): number;

/** Native `0xC70D608404473FE8`. */
declare function GetPedComponent_2cValue_14(entity: AmericasmEntity): number;

/** Native `0x376D4AEC811ACEE7`. */
declare function GetPedConfigFlag(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x294D59B6750719B8`. */
declare function GetPedCrouchMovement(entity: AmericasmEntity, entity2: AmericasmEntity): number;

/** Native `0xA8FED2547BDA3A0F`. */
declare function GetPedCurrentHeldWeapon(entity: AmericasmEntity): number;

/** Native `0x2D3AC8F409FE9A1E`. */
declare function GetPedCurrentMoveBlendRatio(entity: AmericasmEntity): [boolean, vector3, vector3];

/** Native `0x0174F4B57710012A`. */
declare function GetPedDamageCleanliness(entity: AmericasmEntity): number;

/** Native `0x9226B32EC3F94787`. */
declare function GetPedDefensiveAreaPosition(entity: AmericasmEntity, p1: boolean): vector3;

/** Native `0xF87CC96410D19078`. */
declare function GetPedDefensiveVolume(entity: AmericasmEntity, p1: boolean): number;

/** Native `0x357AEC127AE82B59`. */
declare function GetPedDesiredMoveBlendRatio(entity: AmericasmEntity): number;

/** Native `0xB965429790489BBD`. */
declare function GetPedDrunkness(entity: AmericasmEntity): number;

/** Native `0xBF98232BC004EAAC`. */
declare function GetPedFromIndexedItem(p0: number): AmericasmEntity;

/** Native `0x68E5597FDCEE0EA2`. */
declare function GetPedGrappleState(entity: AmericasmEntity): number;

/** Native `0xF0290C1C8AC4EA52`. */
declare function GetPedGrappleStyle(entity: AmericasmEntity): number;

/** Native `0x9DD62CE82F48514A`. */
declare function GetPedGrappler(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x4B18598A0E9D1ECC`. */
declare function GetPedGroupIndex(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xBB4954CB6B81BC0A`. */
declare function GetPedHasInteractedWithPlayer(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): boolean;

/** Native `0x90E268493C66A2C6`. */
declare function GetPedHasSimplePlayerMemoryChanged(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): boolean;

/** Native `0x8DEE048BE2B6E330`. */
declare function GetPedHeight(entity: AmericasmEntity): number;

/** Native `0xE5C12AEA0013B4F5`. */
declare function GetPedInTransportSeat(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x8F49AC9944BF22DD`. */
declare function GetPedInVehicleSeat(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x7B4746AD264EF619`. */
declare function GetPedIndexedStateByte(entity: AmericasmEntity): number;

/** Native `0x4507736D2852C381`. */
declare function GetPedInteractionPersonality(entity: AmericasmEntity): number;

/** Native `0x4A74FBEAC42030DA`. */
declare function GetPedIsBeingGrappled(entity: AmericasmEntity): boolean;

/** Native `0x1106790C0F3A8B35`. */
declare function GetPedIsDoingCombatRoll(entity: AmericasmEntity): boolean;

/** Native `0xEE449C98F1661C40`. */
declare function GetPedIsGrappling(entity: AmericasmEntity): boolean;

/** Native `0x42615B6328A69F09`. */
declare function GetPedLastDamageBone(entity: AmericasmEntity): [boolean, number];

/** Native `0x625203BDE08EB185`. */
declare function GetPedLastDroppedHat(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xECDA45FE2912BC38`. */
declare function GetPedLeftHandEntity(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x17CDB10CB8FF5BE9`. */
declare function GetPedMaxHealth(entity: AmericasmEntity): number;

/** Native `0x49EC11AA34BD501D`. */
declare function GetPedMaxStamina(entity: AmericasmEntity): number;

/** Native `0xCC48EC61C1505E3A`. */
declare function GetPedModelNameInPopulationSet(hash: number | string, p1: number): number;

/** Native `0x45784518C096EBA4`. */
declare function GetPedMoney(entity: AmericasmEntity): number;

/** Native `0x833686498630267D`. */
declare function GetPedParachuteState(entity: AmericasmEntity): number;

/** Native `0x743FFF14B2F2D1C2`. */
declare function GetPedRegisterProp(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): AmericasmEntity;

/** Native `0xE84E1C71BD022F0F`. */
declare function GetPedRelationshipGroupDefaultHash(entity: AmericasmEntity): number;

/** Native `0x9D26A0FB82422FB7`. */
declare function GetPedRelationshipGroupHash(entity: AmericasmEntity): number;

/** Native `0x562E4C2A72A20A2F`. */
declare function GetPedRightHandEntity(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x9D606DF3D4562840`. */
declare function GetPedSeeingRange(entity: AmericasmEntity): number;

/** Native `0x147B8D736C3749B2`. */
declare function GetPedSourceOfDeath(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x76C5574A88A5E358`. */
declare function GetPedStamina(entity: AmericasmEntity): number;

/** Native `0xCEE51675E1677E84`. */
declare function GetPedTimeOfDeath(entity: AmericasmEntity): number;

/** Native `0x6FC6758E4241EB7C`. */
declare function GetPedToPlayerWeaponDamageModifier(entity: AmericasmEntity): number;

/** Native `0xAC964F1DA459A66A`. */
declare function GetPedUsingScenarioPoint(p0: unknown, p1: number): AmericasmEntity;

/** Native `0xAFFE1F6BD8DF5558`. */
declare function GetPedWaypointProgress(entity: AmericasmEntity): number;

/** Native `0xA71ADD9A96D61DDE`. */
declare function GetPedWeaponGuidAtAttachPoint(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean
): boolean;

/** Native `0x93E1FB3064ED723C`. */
declare function GetPedsJacker(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xC2AFEF69CD5E1C47`. */
declare function GetPerscharIndexFromPedIndex(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x39FE8C2E5FF208F9`. */
declare function GetPerscharModelName(hash: number | string): number;

/** Native `0x8213FCAC2369AA2B`. */
declare function GetPerscharOutfit(hash: number | string): number;

/** Native `0x9351E011CE38F58E`. */
declare function GetPerscharPedIndex(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x9CF4DA51AF6643AA`. */
declare function GetPickupObject(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x447C2625B8CA1D5B`. */
declare function GetPinnedMapEntity(p0: number): AmericasmEntity;

/** Native `0x26A8372BB81C7A4F`. */
declare function GetPlayerIndex(): number;

/** Native `0x2DFE46C8D8A0DAA1`. */
declare function GetPlayerPed(p0: number): AmericasmEntity;

/** Native `0x0329D4DB2FC4C2D5`. */
declare function GetPlayerRadioStationGenre(): number;

/** Native `0x3F95236C1750883B`. */
declare function GetPlayerRadioStationIndex(): number;

/** Native `0xF6740262543ACD06`. */
declare function GetPlayerWantedLevel(entity: AmericasmEntity): number;

/** Native `0xF4F4E615D069188D`. */
declare function GetPlayersLastVehicle(): AmericasmEntity;

/** Native `0x737FF61BE90B904E`. */
declare function GetPositionBySideOfRoad(
  x: number,
  y: number,
  z: number,
  p1: number
): [boolean, vector3];

/** Native `0x587B1BAA6FCC752B`. */
declare function GetPosixTime(entity: AmericasmEntity): [number, number, number, number];

/** Native `0x4358CD16B414BD51`. */
declare function GetPrevWeatherTypeHashName(): number;

/** Native `0xFB9357464D7135EA`. */
declare function GetRadioStationName(p0: number): number;

/** Native `0x3ECFDDB46CE4A0B3`. */
declare function GetRainLevel(): number;

/** Native `0xBF48C5826C1F247B`. */
declare function GetRandomVehicleNode(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: boolean,
  p3: boolean,
  p4: boolean
): [boolean, vector3, number];

/** Native `0x7F4740FDD1FC90FB`. */
declare function GetRealWorldTime(): number;

/** Native `0xF1508EDE145A52C5`. */
declare function GetRelationshipBetweenPeds(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): number;

/** Native `0x14AD5039F891B91F`. */
declare function GetRoomKeyFromEntity(entity: AmericasmEntity): number;

/** Native `0x75BE663549E37178`. */
declare function GetSafeCoordForPed(
  x: number,
  y: number,
  z: number,
  p1: boolean,
  p3: number
): [boolean, vector3];

/** Native `0xDE9F8FD657BAD22C`. */
declare function GetScenarioPointCoords(entity: AmericasmEntity, p1: boolean): vector3;

/** Native `0x1682C3978B98E9A1`. */
declare function GetScenarioPointEntity(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xB4557A3C46C158E7`. */
declare function GetScenarioPointHeading(entity: AmericasmEntity, p1: boolean): number;

/** Native `0x90ADCA6520866CCA`. */
declare function GetScenarioPointPedIsUsing(entity: AmericasmEntity, p1: boolean): AmericasmEntity;

/** Native `0x5197855056DBAF4A`. */
declare function GetScenarioPointType(p0: unknown, p1: number): number;

/** Native `0xAA78625DD2FA8E44`. */
declare function GetScenarioPointTypePedIsUsing(entity: AmericasmEntity): number;

/** Native `0x455AEFACDC8EA909`. */
declare function GetScopedByteSetting(p0: number, p1: boolean): boolean;

/** Native `0x3374F13934AF2850`. */
declare function GetScreenCoordFromWorldCoord(
  x: number,
  y: number,
  z: number
): [boolean, number, number];

/** Native `0x17FA81CF6B917402`. */
declare function GetScriptAreaNameHash(p0: number): number;

/** Native `0x6FBAC3921B05138F`. */
declare function GetScriptInstanceGuid(p0: number): AmericasmEntity;

/** Native `0x3E87DBFD88373C07`. */
declare function GetScriptNamedEntity(hash: number | string): AmericasmEntity;

/** Native `0x0C201D841C5F1050`. */
declare function GetScriptNamedScenarioPoint(hash: number | string): AmericasmEntity;

/** Native `0x6B56EBD5447CE98C`. */
declare function GetScriptPlacementKey(p0: number): number;

/** Native `0xDA0746BD58EF23A2`. */
declare function GetScriptTaskActionTime(entity: AmericasmEntity, hash: number | string): number;

/** Native `0x79CD772A880E4147`. */
declare function GetScriptTaskStatus(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean
): number;

/** Native `0x3A7999839CDE6897`. */
declare function GetScriptTimeWithinFrameInMicroseconds(): number;

/** Native `0x03D5C17AA6B5EFD7`. */
declare function GetScriptedCoverPointCoords(p0: number): vector3;

/** Native `0x29BE432D90B37A53`. */
declare function GetSeatPedIsTryingToEnter(entity: AmericasmEntity): number;

/** Native `0xDDD5FF1AB18934A8`. */
declare function GetSeatPedIsUsing(entity: AmericasmEntity): number;

/** Native `0x01E1CACCFF56FEF3`. */
declare function GetSequenceProgress(entity: AmericasmEntity): number;

/** Native `0xBE41E8F6E1A28D8F`. */
declare function GetSnowLevel(): number;

/** Native `0xA4747B395C86E46E`. */
declare function GetSpawnDataForRoadNode(
  p0: number,
  x: number,
  y: number,
  z: number
): [vector3, number];

/** Native `0xA65F76A47DA0922A`. */
declare function GetStaminaDepletionMultiplier(entity: AmericasmEntity): number;

/** Native `0x09CB540F1897814D`. */
declare function GetStaminaRechargeMultiplier(entity: AmericasmEntity): number;

/** Native `0x8BF6DC7C2999C13C`. */
declare function GetStatusOfSaveHighQualityPhoto(): number;

/** Native `0x086AC7EAE4F9A5D4`. */
declare function GetStatusOfSavegameOperation(p0: number): number;

/** Native `0x8BF742F34D776B32`. */
declare function GetStatusOfSortedListOperation(): number;

/** Native `0xC334E8DAB5C258B3`. */
declare function GetStatusOfTakeHighQualityPhoto(): number;

/** Native `0x4B3E1B3FD14BEF8D`. */
declare function GetStreetNameAtCoord(x: number, y: number, z: number): [number, number];

/** Native `0xE81CA5834180DDAB`. */
declare function GetSystemTime(): number;

/** Native `0x51C501E3C0CE8D01`. */
declare function GetSystemTimeStep(): number;

/** Native `0xE26C9985A159AA0F`. */
declare function GetTaskCombatReadyToShoot(entity: AmericasmEntity): boolean;

/** Native `0xE2B9000F5D3903FC`. */
declare function GetTimeDifference(p0: number, p1: number): number;

/** Native `0xE206F7AA8E825DD7`. */
declare function GetTimeSinceLastSeenByLaw(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): number;

/** Native `0x6C1D4C2C58FAC6BD`. */
declare function GetTimecycleModifierIndex(): number;

/** Native `0xD60941296D371535`. */
declare function GetTotalPedDamageFromAi(entity: AmericasmEntity): number;

/** Native `0x5E32AF5A98E5F836`. */
declare function GetTrainCar(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xB3246CD32F04F6C5`. */
declare function GetTrainCarriage(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x3CED96829F482E23`. */
declare function GetTrainCarriageTrailerNumber(entity: AmericasmEntity): number;

/** Native `0x60660F2A720A095E`. */
declare function GetTrainModelFromTrainConfigByCarIndex(hash: number | string, p1: number): number;

/** Native `0x33E332430C7D36D3`. */
declare function GetTransportConfigFlag(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xCEA3CA9CBC0E6009`. */
declare function GetTvVolume(): number;

/** Native `0x52ABE06D336CE110`. */
declare function GetUsingnightvision(): boolean;

/** Native `0x0B15CA92A2856813`. */
declare function GetUsingseethrough(): boolean;

/** Native `0xD4D958DC886674C1`. */
declare function GetVehicleAcceleration(entity: AmericasmEntity, p1: number): number;

/** Native `0xA6C187F86AE53D5F`. */
declare function GetVehicleAttachedToCargobob(entity: AmericasmEntity): AmericasmEntity;

/** Native `0x81CC3E91BDEEC47A`. */
declare function GetVehicleBodyHealth(entity: AmericasmEntity): number;

/** Native `0x9CD285459F2C40F9`. */
declare function GetVehicleColours(entity: AmericasmEntity): [number, number];

/** Native `0x5F92584040AFFA8B`. */
declare function GetVehicleCustomizationValueByKey(entity: AmericasmEntity, p1: number): number;

/** Native `0xB0DB962C379802EB`. */
declare function GetVehicleDoorLockStatus(entity: AmericasmEntity): number;

/** Native `0xBE533EC3A71E2B6E`. */
declare function GetVehicleDoorsLockedForPlayer(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0xBC4DDF7E6F240053`. */
declare function GetVehicleEngineHealth(entity: AmericasmEntity): number;

/** Native `0xC69FD0AC27EBDCDC`. */
declare function GetVehicleEnveffScale(entity: AmericasmEntity): number;

/** Native `0x6EAD60F401AD0CBB`. */
declare function GetVehicleEstimatedMaxSpeed(entity: AmericasmEntity): number;

/** Native `0xE8C8E64C1A873751`. */
declare function GetVehicleFromIndexedItem(p0: number): AmericasmEntity;

/** Native `0xE972168150B97EF6`. */
declare function GetVehicleIndividualDoorLockStatus(entity: AmericasmEntity, p1: number): number;

/** Native `0x34EC359184E16AE4`. */
declare function GetVehicleIsDummy(p0: unknown): boolean;

/** Native `0xB9DE77E58B70307F`. */
declare function GetVehicleLayoutHash(entity: AmericasmEntity): number;

/** Native `0xEA19D1F9563AA0E3`. */
declare function GetVehicleMaxNumberOfPassengers(entity: AmericasmEntity): number;

/** Native `0x00C5E83C65A878C9`. */
declare function GetVehicleModelNumberOfSeats(hash: number | string): number;

/** Native `0xB3A68B1C60FDF6F6`. */
declare function GetVehicleNodeIsGpsAllowed(p0: number): boolean;

/** Native `0x2083D368D7ACC242`. */
declare function GetVehicleNodeIsSwitchedOff(p0: number): number;

/** Native `0xDB211E0471728D00`. */
declare function GetVehicleNodePosition(p0: number): vector3;

/** Native `0x578EFCBCA05A775E`. */
declare function GetVehicleNodeProperties(
  x: number,
  y: number,
  z: number
): [boolean, number, number];

/** Native `0x44D7211106D733B8`. */
declare function GetVehicleNumOfBrokenLoosenParts(entity: AmericasmEntity): number;

/** Native `0x0C94A506AA60A6C2`. */
declare function GetVehicleNumOfBrokenOffParts(entity: AmericasmEntity): number;

/** Native `0x8832864DA60C0E9A`. */
declare function GetVehicleNumberOfPassengers(entity: AmericasmEntity): number;

/** Native `0x27C85A0306D96E51`. */
declare function GetVehiclePedIsEntering(entity: AmericasmEntity, p1: boolean): AmericasmEntity;

/** Native `0xE5D157829F6B52FE`. */
declare function GetVehiclePedIsUsing(entity: AmericasmEntity, p1: boolean): AmericasmEntity;

/** Native `0x9D3825FF88C2ACF0`. */
declare function GetVehiclePetrolCapacityAndLevel(entity: AmericasmEntity): [number, number];

/** Native `0x92AF6741E1A564CA`. */
declare function GetVehiclePetrolTankHealth(entity: AmericasmEntity): number;

/** Native `0x326D86CE4371B078`. */
declare function GetVehiclePlateType(entity: AmericasmEntity): number;

/** Native `0x9FD7FC1A31D53290`. */
declare function GetVehiclePropSet(entity: AmericasmEntity, p1: number): AmericasmEntity;

/** Native `0x04A118052839F2CC`. */
declare function GetVehicleTyresCanBurst(entity: AmericasmEntity): boolean;

/** Native `0x03991EA667DB3007`. */
declare function GetVehicleWaypointProgress(entity: AmericasmEntity): number;

/** Native `0x7461A442BE949D53`. */
declare function GetVehicleWaypointTargetPoint(entity: AmericasmEntity): number;

/** Native `0x0D239F60A8C8E665`. */
declare function GetVolumeBounds(p0: number): [vector3, vector3];

/** Native `0xC59D079908F0FFFE`. */
declare function GetVolumeCoords(p0: number): vector3;

/** Native `0x07DF407B3A0722FF`. */
declare function GetVolumeIdByKey(p0: number): number;

/** Native `0xBA0A7DFD4CC59FBC`. */
declare function GetVolumeLockRequestStatus(p0: number): number;

/** Native `0xEB76EEDDE798A436`. */
declare function GetVolumeRotation(p0: number): vector3;

/** Native `0xBE922981C1D5DA4D`. */
declare function GetVolumeScale(p0: number): vector3;

/** Native `0x708270F8E4E5C4CA`. */
declare function GetWantedLevelThreshold(p0: number): number;

/** Native `0xB7E09B7422A029FE`. */
declare function GetWantedScore(entity: AmericasmEntity): number;

/** Native `0xD77EC09603574DC0`. */
declare function GetWaterHeight(x: number, y: number, z: number): [boolean, vector3];

/** Native `0x5D9D3FC0230C96F5`. */
declare function GetWaterHeightNoWaves(x: number, y: number, z: number): [boolean, vector3];

/** Native `0x3C0878C4D64CF2F8`. */
declare function GetWaypointCoords(): vector3;

/** Native `0x789C1B685A4896FA`. */
declare function GetWaypointDistanceAlongRoute(p0: number, p1: number): number;

/** Native `0x4BFA2EE339598764`. */
declare function GetWeaponObjectFromPed(entity: AmericasmEntity): AmericasmEntity;

/** Native `0xCBF8B37FBB89EB79`. */
declare function GetWeaponObjectTintIndex(entity: AmericasmEntity): number;

/** Native `0xAE6600DA1235EB35`. */
declare function GetWeapontypeGroup(hash: number | string): number;

/** Native `0xFBEEAF5B004818B1`. */
declare function GetWindSpeed(): number;

/** Native `0xCB97E35A7D305AF1`. */
declare function GetWorldPositionOfEntityBone(entity: AmericasmEntity, p1: number): vector3;

/** Native `0xC10B2518DEDEC47C`. */
declare function GivePlayerRagdollControl(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x338DA2FB7665FB50`. */
declare function GiveWeaponCollectionToPed(
  entity: AmericasmEntity,
  hash: number | string,
  hash2: number | string
): void;

/** Native `0xFF64BF35D8009017`. */
declare function HasAnimDictLoaded(p0: number): boolean;

/** Native `0xBFA0B5F8A7AE33B7`. */
declare function HasAnimEventFired(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0xAA54B6477A470FBA`. */
declare function HasAnimSetLoaded(p0: number): boolean;

/** Native `0xC422CF44DBFC497F`. */
declare function HasAnyEntityComponent_46FlagInMask_0a(entity: AmericasmEntity): boolean;

/** Native `0x30BEE7EB3EAC1A43`. */
declare function HasBulletImpactedInArea(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x25E33C4DE0DC2949`. */
declare function HasClipSetLoaded(p0: number): boolean;

/** Native `0xAF22F749C8DEC91C`. */
declare function HasCollisionForModelLoaded(
  hash: number | string,
  entity: AmericasmEntity
): boolean;

/** Native `0xAD4630A3414E9FF6`. */
declare function HasCollisionLoadedAroundEntity(entity: AmericasmEntity): boolean;

/** Native `0xEC63BA54940423B9`. */
declare function HasCollisionLoadedAroundPosition(x: number, y: number, z: number): boolean;

/** Native `0x7F32DC598C4489C7`. */
declare function HasEntityBeenDamagedByAnyObject(entity: AmericasmEntity): boolean;

/** Native `0xD2AD278166CB163B`. */
declare function HasEntityBeenDamagedByAnyPed(entity: AmericasmEntity): boolean;

/** Native `0x219A3BDC96A283D9`. */
declare function HasEntityBeenDamagedByAnyVehicle(entity: AmericasmEntity): boolean;

/** Native `0xEEBC537984918413`. */
declare function HasEntityBeenDamagedByEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x394591B3F36240B7`. */
declare function HasEntityClearLosToCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0xD2DC5E5303200848`. */
declare function HasEntityClearLosToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x38B06F0020E78AE1`. */
declare function HasEntityCollidedWithAnything(entity: AmericasmEntity): boolean;

/** Native `0xD0D3FDB70A5FEE95`. */
declare function HasFlowFlag(hash: number | string): boolean;

/** Native `0xA1E703CED8FE2FE2`. */
declare function HasInstantFillVehiclePopulationFinished(): boolean;

/** Native `0x622A2E49ED7C4747`. */
declare function HasModelLoaded(hash: number | string): boolean;

/** Native `0x5E332FCB7AB4364E`. */
declare function HasMotionTypeAssetLoaded(hash: number | string, entity: AmericasmEntity): boolean;

/** Native `0x6EC70A299A448D0D`. */
declare function HasNamedPtfxAssetLoaded(hash: number | string): boolean;

/** Native `0xB633BC1D754048F3`. */
declare function HasObjectBeenBroken(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x9EC01035D60317DA`. */
declare function HasPedBeenShovedRecently(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xD96A260621C6FB4D`. */
declare function HasPedEmotionalPresetLoaded(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x770BD74372134FD0`. */
declare function HasPedGotWeapon(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: boolean
): boolean;

/** Native `0x94781DCF48244D67`. */
declare function HasPedShotRecently(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xAD75FD1766BA5C1D`. */
declare function HasPlayerBeenFoundByLawActiveSearch(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): boolean;

/** Native `0xFDF92E7C584EED5A`. */
declare function HasPlayerGotMissionInventory(): boolean;

/** Native `0xB29582692F6F5410`. */
declare function HasPropSetLoaded_2(hash: number | string): boolean;

/** Native `0x7B5833A6470AD5C0`. */
declare function HasRequestedCarriableConfigLoaded(
  hash: number | string,
  entity: AmericasmEntity
): boolean;

/** Native `0xD1BF6B5B6BD836B2`. */
declare function HasScenarioTypeLoaded(hash: number | string, p1: boolean): boolean;

/** Native `0xEAF6001B418DA6E2`. */
declare function HasStreamedTxdLoaded(hash: number | string): boolean;

/** Native `0x2AF6DFA142C3B5D1`. */
declare function HasTrainLoaded(entity: AmericasmEntity): boolean;

/** Native `0xB436EC3746CA0CEA`. */
declare function HasVehicleAssetLoaded(p0: number): boolean;

/** Native `0xB82FF7B0B35A7223`. */
declare function HasVehicleGotProjectileAttached(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  hash: number | string,
  p3: number
): boolean;

/** Native `0x68F53F867A8BBED0`. */
declare function HidePedWeaponForScriptedCutscene(entity: AmericasmEntity, p1: number): void;

/** Native `0x21C39C1303337791`. */
declare function HidePedWeapons(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x832176EF02C98921`. */
declare function HidePortablePickupWhenDetached(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF9D89F596FC8A650`. */
declare function InitiateScreenFadeOut(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: boolean,
  p6: number,
  p7: number
): void;

/** Native `0xF06B837EB8A6338C`. */
declare function InstantlyFillPedPopulation(): void;

/** Native `0xCFD94ED0E00FF24B`. */
declare function InstantlyFillVehiclePopulation(): void;

/** Native `0x1D700EA3D8997483`. */
declare function InventoryGetCharacterInventoryId(p0: number): number;

/** Native `0x4FC0409EFDA5E4E0`. */
declare function InventoryGetFullInventoryItemData(p0: number, p1: number): number;

/** Native `0x5C09919CEC2DCB5D`. */
declare function InventoryGetInventoryIdFromPed(entity: AmericasmEntity): number;

/** Native `0x966C9177B27F5C85`. */
declare function InventoryGetInventoryIsValid(p0: number): boolean;

/** Native `0x6F84BBD7653AC349`. */
declare function InventoryGetInventoryItemCompatibleSlots(
  hash: number | string,
  p2: number
): [boolean, number];

/** Native `0x0368842118780FA2`. */
declare function InventoryGetInventoryItemCountWithItemid(
  p0: number,
  hash: number | string,
  p2: boolean
): number;

/** Native `0xCB42F8FF25FC62F2`. */
declare function InventoryGetMissionInventoryId(p0: number): number;

/** Native `0x5D62B2105F6B4819`. */
declare function InventoryIsPlayerInventoryMirroringTransactions(): boolean;

/** Native `0x4C1CEDAD1A068D83`. */
declare function InventoryIsReservedInventoryId(p0: number): boolean;

/** Native `0xE6BD179ABD5D0CC5`. */
declare function InventoryReleaseItemCollection(p0: number): boolean;

/** Native `0xAF2338BA9F67EC6E`. */
declare function InverseKinematicsIsActive(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x0449C28DF1540E7D`. */
declare function InverseKinematicsSetDisabledForPed(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x0F62045B14D3B3B1`. */
declare function IplGroupSwapIsActive(): boolean;

/** Native `0x46F61F889670BA90`. */
declare function IsAimCamActive(): boolean;

/** Native `0x66F840526F8D374B`. */
declare function IsAmbientSpeechPlaying(entity: AmericasmEntity): boolean;

/** Native `0xE63EAC6E775AA9B4`. */
declare function IsAnimalSkinned(entity: AmericasmEntity): boolean;

/** Native `0x0FE6A1905D353621`. */
declare function IsAnyConversationPlaying(p0: boolean): boolean;

/** Native `0x4DAD90609788D24D`. */
declare function IsAnyHostilePedNearPoint(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0xA05C61368D6F8DCA`. */
declare function IsAnySpeechPlaying(entity: AmericasmEntity): boolean;

/** Native `0x5BFCB7262F8CF3E0`. */
declare function IsAudioSceneActive(p0: number): boolean;

/** Native `0x7072A1E116098987`. */
declare function IsBlipAttachedToAnyEntity(p0: number): boolean;

/** Native `0x89DD2F14CF2794D4`. */
declare function IsBoatGrounded(entity: AmericasmEntity, p1: number, p2: number): boolean;

/** Native `0x788D286139AD02CF`. */
declare function IsBulletInArea(x: number, y: number, z: number, p1: number, p2: boolean): boolean;

/** Native `0xE7EF47199C103381`. */
declare function IsCamActive(p0: number): boolean;

/** Native `0x1A708DE222F483A5`. */
declare function IsCamDataDictLoaded(p0: number): boolean;

/** Native `0x55E842D4A87070E3`. */
declare function IsCamInterpolating(p0: number): boolean;

/** Native `0x3AC92C60BBEA0759`. */
declare function IsCamRendering(p0: number): boolean;

/** Native `0x28CDFEA6D114BFD4`. */
declare function IsCamShaking(p0: number): boolean;

/** Native `0xCE552407408387F8`. */
declare function IsCinematicCamRendering(): boolean;

/** Native `0xD2E611B48C32DFC7`. */
declare function IsCinematicCamShaking(): boolean;

/** Native `0x7A1B32DF74B52D9A`. */
declare function IsCinematicFirstPersonVehicleInteriorCamRendering(): boolean;

/** Native `0xE140157F368C1995`. */
declare function IsCinematicIdleCamRendering(): boolean;

/** Native `0xAE81DA4D0D6EC694`. */
declare function IsCollisionMarkedOutside(x: number, y: number, z: number): boolean;

/** Native `0xCF5DB566FA7A2231`. */
declare function IsCompoundFlagByIndexSet(p0: number, p1: number): boolean;

/** Native `0xE224B6D0A7FBE8EF`. */
declare function IsControlJustPressed(p0: number, hash: number | string): boolean;

/** Native `0x62C7BE19AF06BFDA`. */
declare function IsControlJustReleased(p0: number, hash: number | string): boolean;

/** Native `0x6A8DA5B50C5DE432`. */
declare function IsControlPressed(p0: number, hash: number | string): boolean;

/** Native `0x0C7788229B711C18`. */
declare function IsControlReleased(p0: number, hash: number | string): boolean;

/** Native `0x3ADEA79DDF95AD81`. */
declare function IsControlTargetFlag_34Bit_0SetWithFilter(p0: unknown): boolean;

/** Native `0x97604F3347D5F23A`. */
declare function IsConversationPedDead(entity: AmericasmEntity): boolean;

/** Native `0xEEBA5EB63ACE1175`. */
declare function IsDoorClosed(hash: number | string): boolean;

/** Native `0xB24B442EEC7E6F09`. */
declare function IsEntityAMissionEntity(entity: AmericasmEntity): boolean;

/** Native `0xD225B15A307E896E`. */
declare function IsEntityAPed(entity: AmericasmEntity): boolean;

/** Native `0xA03313B33C26950B`. */
declare function IsEntityAVehicle(entity: AmericasmEntity): boolean;

/** Native `0x5C8A0210F5D85AB9`. */
declare function IsEntityAnObject(entity: AmericasmEntity): boolean;

/** Native `0xFD16B8E7A1A7CBD9`. */
declare function IsEntityAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): boolean;

/** Native `0x7C85D8093FA80FD4`. */
declare function IsEntityAtEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: boolean,
  p4: boolean,
  p5: number
): boolean;

/** Native `0x40A63F48119529C5`. */
declare function IsEntityAttached(entity: AmericasmEntity): boolean;

/** Native `0x870FE54CCF93E09E`. */
declare function IsEntityAttachedToAnyObject(entity: AmericasmEntity): boolean;

/** Native `0x12D3576537BEEAC2`. */
declare function IsEntityAttachedToAnyPed(entity: AmericasmEntity): boolean;

/** Native `0xD18C98B6ED2091F2`. */
declare function IsEntityAttachedToAnyVehicle(entity: AmericasmEntity): boolean;

/** Native `0x6B68FAC1EAB5C3AD`. */
declare function IsEntityAttachedToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x1248DF544D54C642`. */
declare function IsEntityAttachedToHandlerFrame(
  entity: AmericasmEntity,
  entity2: AmericasmEntity
): boolean;

/** Native `0x2308366D5BBABA6D`. */
declare function IsEntityBeingDamagedByFire(entity: AmericasmEntity): boolean;

/** Native `0x3F29A69C323DACAA`. */
declare function IsEntityConsumedByFire(entity: AmericasmEntity): boolean;

/** Native `0x18AFB44582A4E077`. */
declare function IsEntityDead(entity: AmericasmEntity): boolean;

/** Native `0xA848BFF0F7C2B682`. */
declare function IsEntityFrozen(entity: AmericasmEntity): boolean;

/** Native `0xFD17A8A9721BE166`. */
declare function IsEntityFullyLooted(entity: AmericasmEntity): boolean;

/** Native `0xB68DFF497791C813`. */
declare function IsEntityInAir(entity: AmericasmEntity): boolean;

/** Native `0xF5E9E6C1F3D9CB3B`. */
declare function IsEntityInArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): boolean;

/** Native `0x53BB98DC221A3EDA`. */
declare function IsEntityInWater(entity: AmericasmEntity): boolean;

/** Native `0x7B9BA9DBEBFE7717`. */
declare function IsEntityOccluded(entity: AmericasmEntity): boolean;

/** Native `0x31DA83C1E4283C8E`. */
declare function IsEntityOnFire(entity: AmericasmEntity): boolean;

/** Native `0x272487E09EC3EA2A`. */
declare function IsEntityOnScreen(entity: AmericasmEntity): boolean;

/** Native `0x4B42F2AA7A8534F5`. */
declare function IsEntityOnTrainTrack(entity: AmericasmEntity): boolean;

/** Native `0x593B6EB7211B62A3`. */
declare function IsEntityPlayingAnim(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): boolean;

/** Native `0x5F09479E79B97520`. */
declare function IsEntityStatic(entity: AmericasmEntity): boolean;

/** Native `0xB3C37BDC65DCFB59`. */
declare function IsEntityTouchingEntity(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0x21468974D51C1437`. */
declare function IsEntityTouchingModel(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x2B04D9A709095027`. */
declare function IsEntityUpright(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xBE5526B5EF621C25`. */
declare function IsEntityUpsidedown(entity: AmericasmEntity): boolean;

/** Native `0x805BFB3500369134`. */
declare function IsEntityVisible(entity: AmericasmEntity): boolean;

/** Native `0x1880CDE50DEC38DB`. */
declare function IsEntityVisibleToScript(entity: AmericasmEntity): boolean;

/** Native `0x23CEEE22A1E33D17`. */
declare function IsEntityWaitingForWorldCollision(entity: AmericasmEntity): boolean;

/** Native `0x0B5C14A87F22334D`. */
declare function IsEntryPointForSeatClear(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: boolean,
  p4: boolean
): boolean;

/** Native `0x4005500F26917D51`. */
declare function IsExplosionActiveInArea(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): boolean;

/** Native `0xEC5DA52C7C6E45BC`. */
declare function IsExplosionInArea(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): boolean;

/** Native `0x27D3446F29D227B9`. */
declare function IsExplosionInSphere(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x3036EF851DB7DD5B`. */
declare function IsExplosionInVolume(p0: number, p1: number): boolean;

/** Native `0xB4913DED09CECB3A`. */
declare function IsFirstPersonAimCamActive(): boolean;

/** Native `0x02FB2A5D701F2DB0`. */
declare function IsGameplayCamLookingBehind(): boolean;

/** Native `0xB7CB1BED799F158E`. */
declare function IsGameplayCamRendering(): boolean;

/** Native `0x5F5B241015B3A0B5`. */
declare function IsGameplayCamShaking(): boolean;

/** Native `0xFDDC69CD2E8ECC64`. */
declare function IsGameplayHintActive(): boolean;

/** Native `0xC0B8505228BC3BD6`. */
declare function IsGuardPedInvestigating(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x573F05454566636A`. */
declare function IsHeliPartBroken(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x2BEDDB95C60D4E45`. */
declare function IsIncidentValid(p0: number, p1: boolean): boolean;

/** Native `0x01333AB0F11C0F28`. */
declare function IsInstantlyFillPedPopulationFinished(): boolean;

/** Native `0xBBCAC00C33D6CC3C`. */
declare function IsInteractionActionFlagBit_20Set(p0: number): boolean;

/** Native `0x8BA5CC8DCA89ED52`. */
declare function IsInteractionActionInState_1(p0: number): boolean;

/** Native `0xEDA0A7BDCD7EF35D`. */
declare function IsInteriorEntitySetActive(p0: number, p1: number): boolean;

/** Native `0x8EF037D92A900E8F`. */
declare function IsInteriorEntitySetValid(p0: number, p1: number): boolean;

/** Native `0x2BA240376BEA9F2D`. */
declare function IsInteriorReady(p0: number): boolean;

/** Native `0xAF04EFE13F20E9E6`. */
declare function IsInteriorScene(entity: AmericasmEntity): boolean;

/** Native `0x138F8EF9DAEDBE35`. */
declare function IsInterpolatingFromScriptCams(): boolean;

/** Native `0x82BEAB87BC5462A5`. */
declare function IsInterpolatingToScriptCams(): boolean;

/** Native `0xAC10A3892CF89A2E`. */
declare function IsItemsetValid(p0: number): boolean;

/** Native `0xED7FFEF28849EDAC`. */
declare function IsLookInverted(): boolean;

/** Native `0x6AB078F6E00BBE28`. */
declare function IsMapEntityPinned(p0: number): boolean;

/** Native `0x292E82253C0F6216`. */
declare function IsModelAPed(hash: number | string): boolean;

/** Native `0xD21824F5CAB09D98`. */
declare function IsModelAVehicle(hash: number | string): boolean;

/** Native `0xF3059961D8B11E46`. */
declare function IsModelAnObject(hash: number | string): boolean;

/** Native `0x8E930071290C4928`. */
declare function IsModelInCdimage(hash: number | string): boolean;

/** Native `0xF848F103C6D37271`. */
declare function IsModelValid(hash: number | string): boolean;

/** Native `0xFE6656C62B279C93`. */
declare function IsMoveBlendRatioRunning(p0: number): boolean;

/** Native `0x0567EB1DDB5D528B`. */
declare function IsMoveBlendRatioSprinting(p0: number): boolean;

/** Native `0xC06F9D5A07EC3819`. */
declare function IsNavmeshLoadedInArea(
  x: number,
  y: number,
  z: number,
  entity: AmericasmEntity
): boolean;

/** Native `0x11826210DD9800F0`. */
declare function IsOtherProtagonistAvailable(): boolean;

/** Native `0x73934974EDACB3CB`. */
declare function IsPedAPlayer(entity: AmericasmEntity): boolean;

/** Native `0x7D37D33C55ECA06B`. */
declare function IsPedActiveInScenario(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x95CCFF1AC6674ED8`. */
declare function IsPedAimingFromCover(entity: AmericasmEntity): number;

/** Native `0xF5C1568E3496F097`. */
declare function IsPedArmed(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x2AD242DA563387A9`. */
declare function IsPedArrestingAnyPed(entity: AmericasmEntity): boolean;

/** Native `0xBA0129776F5F60C5`. */
declare function IsPedBeingArrested(entity: AmericasmEntity): number;

/** Native `0x20E676EC65B6801D`. */
declare function IsPedBeingJacked(entity: AmericasmEntity): boolean;

/** Native `0x2163A20D79C4DC10`. */
declare function IsPedBeingStealthKilled(entity: AmericasmEntity): boolean;

/** Native `0x4BEC7117B045331C`. */
declare function IsPedBeingStunned(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x77EB5C9408E69D2F`. */
declare function IsPedCarryingSomething(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x2BD74AAD0D65E791`. */
declare function IsPedCarryingWeapon(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0xB74019DCAC1734B0`. */
declare function IsPedClimbing(entity: AmericasmEntity): boolean;

/** Native `0x4972AD4AA69BCBDB`. */
declare function IsPedClimbingLadder(entity: AmericasmEntity): boolean;

/** Native `0x0A8FE2EB4F79373F`. */
declare function IsPedCowering(entity: AmericasmEntity): number;

/** Native `0x436EF97A8B1AA64C`. */
declare function IsPedCuffed(entity: AmericasmEntity): boolean;

/** Native `0x272EFAD142263DCA`. */
declare function IsPedCurrentWeaponHolstered(entity: AmericasmEntity): boolean;

/** Native `0x7736AFC7CCE82124`. */
declare function IsPedDeadOrDying(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0xBABEDDB8459C2601`. */
declare function IsPedDefensiveAreaActive(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x901064EEAAD847DB`. */
declare function IsPedDiving(entity: AmericasmEntity): boolean;

/** Native `0xE4070D404D3F7933`. */
declare function IsPedDoingDriveby(entity: AmericasmEntity): boolean;

/** Native `0x10E774DDAF0EDB19`. */
declare function IsPedDrunk(entity: AmericasmEntity): boolean;

/** Native `0x4A3A181499F79EF6`. */
declare function IsPedDucking(entity: AmericasmEntity): boolean;

/** Native `0x06D92CB2E2B94BE8`. */
declare function IsPedEnteringAnyTransport(entity: AmericasmEntity): boolean;

/** Native `0xF403FF699E619C67`. */
declare function IsPedEnteringTransport(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): boolean;

/** Native `0xFF376882F3C34D19`. */
declare function IsPedExitingScenario(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x9FEA8FB799F9C643`. */
declare function IsPedExitingTransport(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0xF5ABA55C28E9B624`. */
declare function IsPedFacingPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): boolean;

/** Native `0x0E3B205C046D5EFD`. */
declare function IsPedFalling(entity: AmericasmEntity): boolean;

/** Native `0x79213F09C1A6D2FB`. */
declare function IsPedFallingOver(entity: AmericasmEntity): boolean;

/** Native `0xA912A57F27C6BAF8`. */
declare function IsPedFatallyInjured(entity: AmericasmEntity): boolean;

/** Native `0xC7E07B7D44331FF4`. */
declare function IsPedFleeing(entity: AmericasmEntity): boolean;

/** Native `0xA8DDB87144F9D4D4`. */
declare function IsPedGettingIntoAVehicle(entity: AmericasmEntity): boolean;

/** Native `0x0D0FF113D58B1E2A`. */
declare function IsPedGettingUp(entity: AmericasmEntity): boolean;

/** Native `0xC81A652A609A243A`. */
declare function IsPedGoingIntoCover(entity: AmericasmEntity): number;

/** Native `0xF3E3D5CA78749769`. */
declare function IsPedGroupLeader(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0xCB98EE6E644FE1C7`. */
declare function IsPedGroupMember(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): boolean;

/** Native `0x8346923F030C85BA`. */
declare function IsPedHeadingTowardsPosition(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x9E8C9020C250ADBF`. */
declare function IsPedHelmetVisorUp(entity: AmericasmEntity): boolean;

/** Native `0x566D8862467FF9E2`. */
declare function IsPedHuman(entity: AmericasmEntity): boolean;

/** Native `0xEE263907AB4E780E`. */
declare function IsPedInAnyConversation(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0xE2DA35F466854298`. */
declare function IsPedInAnyVehicle(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): boolean;

/** Native `0x9959D871B7A60E03`. */
declare function IsPedInCombat(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0xE70BFDF3FB616C80`. */
declare function IsPedInCurrentConversation(
  p0: number,
  entity: AmericasmEntity,
  p2: boolean
): boolean;

/** Native `0x2B53008BA76E353A`. */
declare function IsPedInGroup(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0xE152AEA6B1DF64D3`. */
declare function IsPedInMeleeCombat(entity: AmericasmEntity): boolean;

/** Native `0xE6F8F3C623772F98`. */
declare function IsPedInNavigableWater(entity: AmericasmEntity): boolean;

/** Native `0xF0E3EDFF82317425`. */
declare function IsPedInParachuteFreeFall(entity: AmericasmEntity): boolean;

/** Native `0xAF04EE80F87F8954`. */
declare function IsPedInPoint(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean
): boolean;

/** Native `0x8056C6514B649B62`. */
declare function IsPedInState_3(entity: AmericasmEntity): boolean;

/** Native `0xD86446245C11B5F8`. */
declare function IsPedInVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean,
  p4: boolean
): boolean;

/** Native `0xD91829BF21492ADE`. */
declare function IsPedInWrithe(entity: AmericasmEntity): boolean;

/** Native `0x47C1D415A88864AA`. */
declare function IsPedIntimidated(entity: AmericasmEntity): boolean;

/** Native `0xADB747C08A7C562C`. */
declare function IsPedInvestigating(entity: AmericasmEntity): boolean;

/** Native `0xE2049E25B51B006E`. */
declare function IsPedJacking(entity: AmericasmEntity): boolean;

/** Native `0xFF5F4068312543A6`. */
declare function IsPedJumping(entity: AmericasmEntity): boolean;

/** Native `0xDFBB49C9BCC22001`. */
declare function IsPedJumpingOutOfVehicle(entity: AmericasmEntity): boolean;

/** Native `0x185F1F0E6E889F30`. */
declare function IsPedLeadingAnyGroup(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x1C090F3BAF70AFAC`. */
declare function IsPedLookingAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x8B7745B99260A055`. */
declare function IsPedMale(entity: AmericasmEntity): boolean;

/** Native `0xCA75A408362AA4E5`. */
declare function IsPedModel(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x94C74948338D2A83`. */
declare function IsPedOnAnyBike(entity: AmericasmEntity): boolean;

/** Native `0x4C80A64DFE011982`. */
declare function IsPedOnFoot(entity: AmericasmEntity): boolean;

/** Native `0x1231FF17EA610A49`. */
declare function IsPedOnTransportEntity(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0x0667F0282335E6E2`. */
declare function IsPedPerformingMeleeAction(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string
): boolean;

/** Native `0xA7E3A4AAB81B1688`. */
declare function IsPedRagdoll(entity: AmericasmEntity): boolean;

/** Native `0x273014C35F437051`. */
declare function IsPedReadyToRender(entity: AmericasmEntity): boolean;

/** Native `0x739BA6AEDB4EFF39`. */
declare function IsPedReloading(entity: AmericasmEntity): boolean;

/** Native `0x8A378F979DA488B2`. */
declare function IsPedRespondingToEvent(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0xBCC0D32988ADA440`. */
declare function IsPedRespondingToThreat(entity: AmericasmEntity): boolean;

/** Native `0xE890D75D3AD79003`. */
declare function IsPedRunning(entity: AmericasmEntity): boolean;

/** Native `0x72CA8A3B6BECD283`. */
declare function IsPedRunningMeleeTask(entity: AmericasmEntity): boolean;

/** Native `0x7D0DA88AD501AD08`. */
declare function IsPedRunningMobilePhoneTask(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x0742F4121381B7F0`. */
declare function IsPedRunningTaskItemInteraction(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x32F80E5ECB9E97D7`. */
declare function IsPedShooting(entity: AmericasmEntity): boolean;

/** Native `0x124601077D955A79`. */
declare function IsPedSittingInAnyVehicle(entity: AmericasmEntity): boolean;

/** Native `0x86DCF03D57F755E2`. */
declare function IsPedSittingInVehicle(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0xD3F03E97A81BA832`. */
declare function IsPedSprinting(entity: AmericasmEntity): boolean;

/** Native `0x1070FE7F53D6DAC1`. */
declare function IsPedStill(entity: AmericasmEntity): boolean;

/** Native `0x0B475DEBACF6BB09`. */
declare function IsPedStopped(entity: AmericasmEntity): boolean;

/** Native `0xD21B81F61BA480DD`. */
declare function IsPedStrafing(entity: AmericasmEntity): boolean;

/** Native `0xED6A4B3D621CD89C`. */
declare function IsPedSwimming(entity: AmericasmEntity): boolean;

/** Native `0xAC66D0CB3FDB7965`. */
declare function IsPedSwimmingUnderWater(entity: AmericasmEntity): boolean;

/** Native `0x201A0973BB2D72A2`. */
declare function IsPedTryingToEnterALockedVehicle(entity: AmericasmEntity): boolean;

/** Native `0x2F7A08BAFF18CB97`. */
declare function IsPedUsingActionMode(entity: AmericasmEntity): boolean;

/** Native `0x518ED3FC144DF729`. */
declare function IsPedUsingActionMode_2(entity: AmericasmEntity): boolean;

/** Native `0x7F07AEBCA854B5CF`. */
declare function IsPedUsingAnyScenario(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x5342057DE5A227FD`. */
declare function IsPedUsingResponse(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0xA837DD93CB2953EE`. */
declare function IsPedUsingScenarioHash(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x4994306163ABFBE4`. */
declare function IsPedUsingThisScenario(entity: AmericasmEntity, entity2: AmericasmEntity): boolean;

/** Native `0x0A8CF4A1EE838F2E`. */
declare function IsPedVaulting(entity: AmericasmEntity): boolean;

/** Native `0x17786714AEFDCF83`. */
declare function IsPedVisibilityTracked(entity: AmericasmEntity): boolean;

/** Native `0xD464F8E521B3E7B4`. */
declare function IsPedWalking(entity: AmericasmEntity): boolean;

/** Native `0x0D0D98B647F35D6B`. */
declare function IsPedWeaponReadyToShoot(entity: AmericasmEntity): boolean;

/** Native `0x59F8BD2814674C73`. */
declare function IsPersistentCharacterDead(entity: AmericasmEntity): boolean;

/** Native `0x6ECCAA0C7FF20C03`. */
declare function IsPersistentCharacterValid(entity: AmericasmEntity): boolean;

/** Native `0xC7F3EAEFAB7558ED`. */
declare function IsPlayerBeingArrestedC7f3(): boolean;

/** Native `0x98670C68D163C034`. */
declare function IsPlayerDead(p0: number): boolean;

/** Native `0xB41E31626C906982`. */
declare function IsPlayerFreeAiming(p0: number): boolean;

/** Native `0x978EC2DA73983EE3`. */
declare function IsPlayerFreeAimingAtEntity(p0: number, entity: AmericasmEntity): boolean;

/** Native `0xF8F71B7DE5AE4019`. */
declare function IsPlayerFreeFocusing(p0: number): boolean;

/** Native `0xBD224F14ACBC17C1`. */
declare function IsPlayerOnline(): boolean;

/** Native `0x93551A734004CA67`. */
declare function IsPlayerPlaying(p0: number): boolean;

/** Native `0xAD6886E212DF34E0`. */
declare function IsPlayerSwitchInProgress(): boolean;

/** Native `0xF06CA07CB9FA3991`. */
declare function IsPlayerTargettingAnything(p0: number): boolean;

/** Native `0xE9977585D8076023`. */
declare function IsPlayerTargettingEntity(
  p0: number,
  entity: AmericasmEntity,
  p2: boolean
): boolean;

/** Native `0x787C014AF7A11514`. */
declare function IsPlayerTeleportActive(): boolean;

/** Native `0xDBCDB3C91E3F52B3`. */
declare function IsPlayerWantedLevelGreater(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x77C1B37ED58F4517`. */
declare function IsPointInAngledArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: boolean,
  p5: boolean
): boolean;

/** Native `0xEF3A3F140DA958AD`. */
declare function IsPointInVolume(p0: number, x: number, y: number, z: number): boolean;

/** Native `0x03AC94F6EDA40B54`. */
declare function IsPointOnRoad(x: number, y: number, z: number, entity: AmericasmEntity): boolean;

/** Native `0xBC7CEFEA7DA35C12`. */
declare function IsPositionOccupied(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: boolean,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: boolean,
  entity: AmericasmEntity,
  p8: boolean
): boolean;

/** Native `0x020376BEFA4FF9E1`. */
declare function IsProjectileInArea(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: boolean
): boolean;

/** Native `0x1EBDCA38FB69A046`. */
declare function IsProjectileTypeInArea(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  hash: number | string,
  p3: boolean
): boolean;

/** Native `0x26129B3B0AE36455`. */
declare function IsProjectileTypeWithinDistance(
  x: number,
  y: number,
  z: number,
  hash: number | string,
  p2: number,
  p3: boolean
): boolean;

/** Native `0xB5DEB19A5EAE58C6`. */
declare function IsRadioRetuning(): boolean;

/** Native `0x144626C96E5A0634`. */
declare function IsScenarioBlockingAreaValid(p0: number): boolean;

/** Native `0xA9FF9AF6F33C92BE`. */
declare function IsScenarioPointActive(entity: AmericasmEntity): boolean;

/** Native `0xD047F9AF7A963C72`. */
declare function IsScenarioPointFlagSet(p0: unknown, p1: number, p2: number): boolean;

/** Native `0x0430B50DC8065BD9`. */
declare function IsScreenFadedIn(): boolean;

/** Native `0x20D007B80AB8D37F`. */
declare function IsScreenFadedOut(): boolean;

/** Native `0x005D10DBF313339C`. */
declare function IsScreenFadingIn(): boolean;

/** Native `0x184772FFFD0C6410`. */
declare function IsScreenFadingOut(): boolean;

/** Native `0x37FE7726C15C4CAF`. */
declare function IsScriptGlobalShaking(): boolean;

/** Native `0x562C7EF61621054C`. */
declare function IsScriptNamedPedValidWithFlags(
  hash: number | string,
  p1: number,
  p2: boolean
): boolean;

/** Native `0x282AFA82276AFB26`. */
declare function IsScriptedConversationCreated(p0: number): boolean;

/** Native `0x858898C820F2AB41`. */
declare function IsScriptedConversationLoaded(p0: number): boolean;

/** Native `0xD099E30AE1338986`. */
declare function IsScriptedConversationPlaying(p0: number): boolean;

/** Native `0xF5F5E1980FE3A8F1`. */
declare function IsScriptedConversionOngoing(p0: number): boolean;

/** Native `0x338F7B0B33655E72`. */
declare function IsScriptedSpeechPlaying(entity: AmericasmEntity): boolean;

/** Native `0xF9F29CAB624B81E9`. */
declare function IsShockingEventInSphere(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x82569A0F4E9DDC34`. */
declare function IsSpecialAbilityActive(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xA062B76B21937A68`. */
declare function IsSpecialAbilityEnabled(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x05D67639D16BE4A0`. */
declare function IsSphereVisible(x: number, y: number, z: number, p1: number): boolean;

/** Native `0xA48BC4EA86630383`. */
declare function IsThisModelABoat(hash: number | string): boolean;

/** Native `0x3E120E8B03F73707`. */
declare function IsThisModelATrain(hash: number | string): boolean;

/** Native `0x27059BE8B91651C9`. */
declare function IsThreadActive(p0: number, p1: boolean): boolean;

/** Native `0x1CF8044161B109EA`. */
declare function IsThreadExitRequested(): boolean;

/** Native `0xD043456D3733248E`. */
declare function IsTrackedEntityVisible(entity: AmericasmEntity): boolean;

/** Native `0xEA604B72344FA945`. */
declare function IsTrackedPointVisible(p0: number): boolean;

/** Native `0xC2F89CE1D1D1F9FD`. */
declare function IsTransportSeatOccupied(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xD81D48E75A8E2B98`. */
declare function IsUsingKeyboardAndMouse(p0: number): number;

/** Native `0xA6086093FE83E4CE`. */
declare function IsValidInterior(p0: number): boolean;

/** Native `0x4393C2F18484220C`. */
declare function IsVehicleAConvertible(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0xBADBA0A62170658B`. */
declare function IsVehicleAlarmActivated(entity: AmericasmEntity): boolean;

/** Native `0xFC25F193BFBAD843`. */
declare function IsVehicleBroughtToHalt(entity: AmericasmEntity): boolean;

/** Native `0xFD52CBFD168644A9`. */
declare function IsVehicleDoorBroken(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xC3856EF8851E6EEB`. */
declare function IsVehicleDoorFullyOpen(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xF09D8C864792D64E`. */
declare function IsVehicleDriveable(entity: AmericasmEntity, p1: boolean, p2: boolean): boolean;

/** Native `0xDAE82BAE3137EEBD`. */
declare function IsVehicleExtraTurnedOn(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x03F9F3B7C0AFD657`. */
declare function IsVehicleInBurnout(entity: AmericasmEntity): boolean;

/** Native `0x385DDBAAFFBA5AB1`. */
declare function IsVehicleModel(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x0B0F4C34A7D65FD5`. */
declare function IsVehicleNodeIdValid(p0: number): boolean;

/** Native `0xD69AB11FF2A2EE6A`. */
declare function IsVehicleOnAllWheels(entity: AmericasmEntity): boolean;

/** Native `0x355B131B1FAD3E4E`. */
declare function IsVehicleSeatFree(entity: AmericasmEntity, p1: number): boolean;

/** Native `0xC32047AEEAF9E21B`. */
declare function IsVehicleSirenAudioOn(entity: AmericasmEntity): boolean;

/** Native `0x2BD8340A7E0612F6`. */
declare function IsVehicleSirenOn(entity: AmericasmEntity): boolean;

/** Native `0x72A056E47F0055EC`. */
declare function IsVehicleSprayable(entity: AmericasmEntity): boolean;

/** Native `0x14E9193CDDCCA2CF`. */
declare function IsVehicleStolen(entity: AmericasmEntity): boolean;

/** Native `0x8CECADBE873CCEE5`. */
declare function IsVehicleStopped(entity: AmericasmEntity): boolean;

/** Native `0xA6F8F9EADD35F464`. */
declare function IsVehicleStoppedAtTrafficLights(entity: AmericasmEntity): boolean;

/** Native `0x7A7FC329F4A12926`. */
declare function IsVehicleStuckOnRoof(entity: AmericasmEntity): boolean;

/** Native `0x6C6AFC3AE54568AC`. */
declare function IsVehicleStuckTimerUp(entity: AmericasmEntity, p1: number, p2: number): boolean;

/** Native `0x0522993D57192214`. */
declare function IsVehicleTyreBurst(entity: AmericasmEntity, p1: number, p2: boolean): boolean;

/** Native `0x8153E3B13D5ED0D2`. */
declare function IsVehicleWeaponDisabled(entity: AmericasmEntity): boolean;

/** Native `0xC1FA4ED3F186EF59`. */
declare function IsVehicleWindowIntact(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x3F617F44825B0699`. */
declare function IsVehicleWrecked(entity: AmericasmEntity): boolean;

/** Native `0x594E7932095759AD`. */
declare function IsVolumeLockRequestValid_2(p0: number): boolean;

/** Native `0x3954A11BDFD4E440`. */
declare function IsWaypointActive(): boolean;

/** Native `0xC23A649B1FC4C0D2`. */
declare function IsWaypointPlaybackGoingOnForPed(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x15D679730AECB6BC`. */
declare function IsWaypointPlaybackGoingOnForVehicle(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x114246A28FA41D68`. */
declare function IsWeaponAGun(hash: number | string): boolean;

/** Native `0x895EAD2037ACDCF1`. */
declare function IsWeaponBinoculars(hash: number | string): boolean;

/** Native `0x57AB07049545284F`. */
declare function IsWeaponKit(hash: number | string): boolean;

/** Native `0x6B750F9DB61BFB7C`. */
declare function IsWeaponKit_2(hash: number | string): boolean;

/** Native `0x936EE6A686D1C108`. */
declare function IsWeaponKnife(hash: number | string): boolean;

/** Native `0x2BDFBF256A6C7C23`. */
declare function IsWeaponMeleeWeapon(hash: number | string): boolean;

/** Native `0x478505F826AA011B`. */
declare function IsWeaponOneHanded(hash: number | string): boolean;

/** Native `0xCE1125492239B0A1`. */
declare function IsWeaponPistol(hash: number | string): boolean;

/** Native `0x4FF564622CF523FA`. */
declare function IsWeaponRepeater(hash: number | string): boolean;

/** Native `0xA57DCD443DED0E2F`. */
declare function IsWeaponRevolver(hash: number | string): boolean;

/** Native `0x81403BDFF57DCE84`. */
declare function IsWeaponRifle(hash: number | string): boolean;

/** Native `0xB1316A2A38AC79E8`. */
declare function IsWeaponShotgun(hash: number | string): boolean;

/** Native `0xF5C837D4A7F62435`. */
declare function IsWeaponSilent(hash: number | string): boolean;

/** Native `0x7BFB8D1A95299AB7`. */
declare function IsWeaponSniper(hash: number | string): boolean;

/** Native `0xED257DEECF183E94`. */
declare function IsWeaponThrowable(hash: number | string): boolean;

/** Native `0x130C62FEFAA9162D`. */
declare function IsWeaponTwoHanded(hash: number | string): boolean;

/** Native `0xA30CCB4C6C838EE9`. */
declare function IsWeaponValid(hash: number | string): boolean;

/** Native `0xA88BD51A7A9006D3`. */
declare function ItemdatabaseCanEquipItemOnCategory(
  p0: number,
  hash: number | string,
  hash2: number | string,
  hash3: number | string
): boolean;

/** Native `0xA52A97A900A04A9F`. */
declare function ItemdatabaseDoesItemHaveTag(
  hash: number | string,
  hash2: number | string,
  hash3: number | string
): boolean;

/** Native `0x229BB694EDE2DFFA`. */
declare function ItemdatabaseFilloutAwardItemInfo(
  hash: number | string,
  p1: number,
  p3: number
): [boolean, number];

/** Native `0x8985F65D4AD1DF09`. */
declare function ItemdatabaseFilloutBuyAwardAcquireCosts(
  hash: number | string,
  p2: number
): [boolean, number];

/** Native `0x6D2FBEBBFE02252C`. */
declare function ItemdatabaseGetAcquireCostsCount(p0: number, hash: number | string): number;

/** Native `0x86A6E89EC0556D75`. */
declare function ItemdatabaseGetAwardItemCount(p0: number, hash: number | string): number;

/** Native `0x386C7DC8B7DD631F`. */
declare function ItemdatabaseGetAwardUnlockFlagCount(p0: number, hash: number | string): number;

/** Native `0x96D4162485CA58D5`. */
declare function ItemdatabaseGetBundleAcquireCostsCount(p0: number, hash: number | string): number;

/** Native `0xF494897576E5BA69`. */
declare function ItemdatabaseGetBundleId(p0: number, hash: number | string): number;

/** Native `0x8DF3D1BE78AF0965`. */
declare function ItemdatabaseGetComponentItem(p0: number, p1: number): [boolean, number];

/** Native `0x403064B9D68F2E29`. */
declare function ItemdatabaseGetFitsSlotCount(p0: number, hash: number | string): number;

/** Native `0x9312AD9E88DEF3EB`. */
declare function ItemdatabaseGetFitsSlotInfo(
  hash: number | string,
  p1: number,
  p3: number
): [boolean, number];

/** Native `0xA86288EFBB6EAF97`. */
declare function ItemdatabaseGetHasSlotCount(p0: number, hash: number | string): number;

/** Native `0x817C893075642F24`. */
declare function ItemdatabaseGetHasSlotInfo(
  hash: number | string,
  p1: number,
  p3: number
): [boolean, number];

/** Native `0xCEE738C70BBAD317`. */
declare function ItemdatabaseGetItemPathset(
  p0: number,
  hash: number | string,
  hash2: number | string
): number;

/** Native `0xB3F7481910DAB0E5`. */
declare function ItemdatabaseGetPriorityAccessAward(p0: number, hash: number | string): boolean;

/** Native `0x916359D1BCF77ED5`. */
declare function ItemdatabaseIsBundleValid(hash: number | string, p1: number): boolean;

/** Native `0xC05BDDEBB318ACDF`. */
declare function ItemdatabaseIsBuyableAwardValid(p0: number, hash: number | string): boolean;

/** Native `0x5F9C66A1CC80771C`. */
declare function ItemdatabaseIsIntrinsicItem(p0: number, hash: number | string): boolean;

/** Native `0x77CCC02E92A2AE4E`. */
declare function ItemdatabaseIsKeyValid(hash: number | string, p1: number): boolean;

/** Native `0x76EFB79531395BE1`. */
declare function ItemdatabaseLocalizationGetNumLabelTypes(p0: number, p1: number): number;

/** Native `0x5EC11515B677A27D`. */
declare function ItemdatabaseLocalizationGetNumValues(p0: number, p1: number, p2: number): number;

/** Native `0x2FF8C2B53540A2BE`. */
declare function ItemdatabaseLocalizationGetType(p0: number, p1: number, p2: number): number;

/** Native `0x23129158651A9EF0`. */
declare function ItemdatabaseLocalizationGetValue(
  p0: number,
  p1: number,
  hash: number | string,
  p3: number
): number;

/** Native `0x056CC52134484912`. */
declare function ItemdatabaseReleaseItemCollection(p0: number): boolean;

/** Native `0xC99EA0B790287E95`. */
declare function KnockOffPedProp(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x83D657BEBA443458`. */
declare function KnockPedOffVehicle(entity: AmericasmEntity): void;

/** Native `0x389BC6BE95B2DDB0`. */
declare function LoadCameraDataDict(p0: number): void;

/** Native `0x5B0D1BD10525D76C`. */
declare function LowerForkliftForks(entity: AmericasmEntity): void;

/** Native `0xD6F67CB29840312D`. */
declare function MakeObjectNotCarriable(entity: AmericasmEntity): void;

/** Native `0x1AFD2C98310B39A2`. */
declare function MakePedDropWeapon(
  entity: AmericasmEntity,
  p1: boolean,
  p2: number,
  p3: boolean,
  p4: boolean
): AmericasmEntity;

/** Native `0x008104EC861E1AEE`. */
declare function MakePedReload(entity: AmericasmEntity): boolean;

/** Native `0x4FA3C27CD75EC409`. */
declare function ModifyInfiniteTrailVision(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x0F91BE31F8AE2B9E`. */
declare function ModifyPlayerUiPrompt(
  p0: number,
  hash: number | string,
  p2: number,
  p3: boolean
): void;

/** Native `0x0658B9CA5C24C812`. */
declare function ModifyPlayerUiPromptForPed(
  p0: number,
  entity: AmericasmEntity,
  hash: number | string,
  p3: number,
  p4: boolean
): void;

/** Native `0x8B353295CA526C73`. */
declare function ModifyVehicleTopSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x48F1C0CF13BC3D00`. */
declare function ModifyVolumeLockLocation(p0: number, x: number, y: number, z: number): void;

/** Native `0x26DEA6ED83CCB00B`. */
declare function NavmeshActivateSwap(text: string): number;

/** Native `0x00888BD299E44E1E`. */
declare function NavmeshClearRequestedPath(p0: number): boolean;

/** Native `0xFC4479F9AD84683D`. */
declare function NavmeshDeactivateSwap(text: string): number;

/** Native `0xEA91A0BBA53F6BB3`. */
declare function NavmeshIsSwapActive(text: string): boolean;

/** Native `0x5DBFBFC6CB70DEE3`. */
declare function NavmeshRequestPath(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number
): number;

/** Native `0xF8FC2DD02B8F8DA1`. */
declare function NavmeshRequestedPathNumWaypoints(p0: number): number;

/** Native `0x11DD6E37C5F07D09`. */
declare function NavmeshRequestedPathQueryStatus(p0: number): number;

/** Native `0x51A93756BCF07CE6`. */
declare function NavmeshRequestedPathWaypointByIndex(p0: number, p1: number): vector3;

/** Native `0xBEF1499677FF8891`. */
declare function NavmeshRequestedPathWaypointsFound(p0: number): boolean;

/** Native `0x549D840509E30121`. */
declare function NavmeshRequestedPathWaypointsTerrain(p0: number): number;

/** Native `0x7B86339EA7F31BBC`. */
declare function NetworkCanBail(): number;

/** Native `0x8B21E109D57EED56`. */
declare function NetworkCheckAccessAndAlertIfFail(): number;

/** Native `0xB8623387387D86A6`. */
declare function NetworkGetEntityIsNetworked(entity: AmericasmEntity): number;

/** Native `0xDA9EFD8793F1D1FE`. */
declare function NetworkGetPlayerIndexFromPed(entity: AmericasmEntity): boolean;

/** Native `0xBC36A7C1593F878B`. */
declare function NetworkGetPlayerOwnerOfNetworkId(entity: AmericasmEntity): number;

/** Native `0x9616ACA1D6EF9966`. */
declare function NetworkGetThisScriptIsNetworkScript(): number;

/** Native `0x29E1A3B35F02DE41`. */
declare function NetworkHandleFromMemberId(text: string, p1: number): void;

/** Native `0x078513A3232AE227`. */
declare function NetworkHandleFromUserId(text: string, p1: number): void;

/** Native `0x766B9DF8ECAC0781`. */
declare function NetworkHasAgeRestrictions(): boolean;

/** Native `0x1FDEAE79B2C9F8F0`. */
declare function NetworkHasControlOfNetworkId(entity: AmericasmEntity): number;

/** Native `0x19F9E54A7C32665E`. */
declare function NetworkIsHostOfThisScript(): number;

/** Native `0x4834287BC35A7093`. */
declare function NetworkIsPlayerAParticipant(p0: number): boolean;

/** Native `0x968C1ECA47202CF2`. */
declare function NetworkIsPlayerActive(p0: number): boolean;

/** Native `0xA1256E98DAA5A109`. */
declare function NetworkIsPlayerIndexValid(p0: number): boolean;

/** Native `0xD050042F598F4C99`. */
declare function NetworkRequestControlOfNetworkId(entity: AmericasmEntity): void;

/** Native `0x557C530415DC3B61`. */
declare function NetworkResurrectLocalPlayer(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: boolean,
  entity: AmericasmEntity,
  p5: boolean
): void;

/** Native `0x7A229EFFC2F1539C`. */
declare function NetworkSetScriptIsSafeForNetworkGame(): void;

/** Native `0xC7A904DF8538ADEF`. */
declare function NetworkSetScriptReadyForEvents(p0: boolean): void;

/** Native `0xDABC8A2006B5F2A4`. */
declare function NetworkSpawnConfigSetFlags(p0: number): void;

/** Native `0x0951D0CBA6A88866`. */
declare function NetworkSpawnConfigSetGroundToRootOffset(p0: number): void;

/** Native `0x6EEFBF06423398E4`. */
declare function NetworkSpawnConfigSetLevelWaterDepth(p0: number): void;

/** Native `0x84673F72F9F7CD90`. */
declare function NetworkSpawnConfigSetTuningFloat(hash: number | string, p1: number): void;

/** Native `0x446FC7298C97197C`. */
declare function NetworkUnregisterNetworkedEntity(entity: AmericasmEntity): void;

/** Native `0xBE5AA4907B9D41DC`. */
declare function NetworkUseLogarithmicBlendingThisFrame(entity: AmericasmEntity): void;

/** Native `0x1C49648FC78528B6`. */
declare function NewLoadSceneStart(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: number
): boolean;

/** Native `0x40D0E830AEC0755A`. */
declare function NewLoadSceneStartSphere(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number
): boolean;

/** Native `0x63C1863CA574FEE6`. */
declare function NewLoadSceneStop(): void;

/** Native `0x6E0B837F3F717FB3`. */
declare function NumCrimesSuppressed(entity: AmericasmEntity, hash: number | string): number;

/** Native `0x25901836201CCD5A`. */
declare function NumPixelsVisibleAtTrackedPoint(p0: number): number;

/** Native `0x0E606D855241B7F6`. */
declare function OnlyCleanUpObjectWhenOutOfRange(entity: AmericasmEntity): void;

/** Native `0x450048896ACC781D`. */
declare function OpenReportugcMenu(): void;

/** Native `0xD9461ED4177AB5BC`. */
declare function OpenSequenceTask(): number;

/** Native `0xAE6A18549414E972`. */
declare function ParseddataGetNumChildren(p0: number, p1: number): number;

/** Native `0x2B9FD3899FC53CA0`. */
declare function ParseddataIsFileLoaded(p0: number): boolean;

/** Native `0xA0EA9D0D2682726F`. */
declare function ParseddataLoadFileHash(hash: number | string): number;

/** Native `0x3FA07E46ED6A980F`. */
declare function ParseddataUnloadFile(p0: number): void;

/** Native `0xC8E7BC3D89BC19D4`. */
declare function PauseBinkMovie(p0: number): void;

/** Native `0x6D40C881B2E5A6F3`. */
declare function PauseClock(p0: boolean, p1: boolean): void;

/** Native `0x9328D4ED7ACF5288`. */
declare function PauseScriptedConversation(
  p0: number,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x87B5595CE1FE8BFB`. */
declare function PedApplySpeechRelationship(
  entity: AmericasmEntity,
  hash: number | string
): boolean;

/** Native `0xD45080B26CA3091B`. */
declare function PedClearLocoMotion(entity: AmericasmEntity): void;

/** Native `0xB74A8687554FAF25`. */
declare function PedEmotionalPresetLocoMotion(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: number,
  p4: number
): void;

/** Native `0x37863328D6A1C331`. */
declare function PedHasUseScenarioTask(entity: AmericasmEntity): boolean;

/** Native `0x7648196AFD1444C6`. */
declare function PedIsInScenarioBase(entity: AmericasmEntity): boolean;

/** Native `0x21F60CB9D4B31E8F`. */
declare function PedRemoveSpeechRelationship(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xCBD9917D3B6B3895`. */
declare function PedSetSimplePlayerMemory(entity: AmericasmEntity, p1: number): void;

/** Native `0xCA87839BF9056B37`. */
declare function PedWasKilledByHeadshot(entity: AmericasmEntity): boolean;

/** Native `0x75B661AD90CF97DA`. */
declare function PinClosestMapEntity(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p2: number
): number;

/** Native `0x4097FE9742C2CC15`. */
declare function PinInteriorInMemory(p0: number): void;

/** Native `0xBD3E412C555348BB`. */
declare function PinMapEntity(entity: AmericasmEntity): number;

/** Native `0x6188D2D66A786EC4`. */
declare function PlaceEntityOnGroundProperly(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x11DF055CA757AF15`. */
declare function PlaceObjectOnGroundProperly(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): boolean;

/** Native `0xA5016779EEC949E3`. */
declare function PlayBinkMovie(p0: number): void;

/** Native `0x5363FF121E19A357`. */
declare function PlayFacialAnim(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0xC38393964E7013EC`. */
declare function PlaySoundFromScriptedPedAmbientSpeech(p0: number): number;

/** Native `0x6471F11FF69D8A77`. */
declare function PlayerPedId(): AmericasmEntity;

/** Native `0xE3C5BF3D6B74C6CB`. */
declare function PointCamAtCoord(p0: number, x: number, y: number, z: number): void;

/** Native `0xF8B2C59E03D79819`. */
declare function PointCamAtEntity(
  p0: number,
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: boolean
): void;

/** Native `0x631C84D85C0A271F`. */
declare function PointCamAtPedBone(
  p0: number,
  entity: AmericasmEntity,
  p2: number,
  x: number,
  y: number,
  z: number,
  p4: boolean
): void;

/** Native `0x4AF6ED37F0E84EF1`. */
declare function PopVolumeComponentTypeC2(p0: number): boolean;

/** Native `0x91D6BFDC6D5104A0`. */
declare function PreventCollectionOfPortablePickup(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x62632AEC5980F4FC`. */
declare function Printbool(p0: boolean): void;

/** Native `0x9610EA9C780FFA36`. */
declare function Printfloat(p0: number): void;

/** Native `0xCF25848518D1DCB4`. */
declare function Printint(p0: number): void;

/** Native `0x5B0F1F5A271C2DD5`. */
declare function Printstring(text: string): void;

/** Native `0xBF463411DC335470`. */
declare function Printvector(x: number, y: number, z: number): void;

/** Native `0x4EFAAA8B00E43911`. */
declare function PushVolumeComponentTypeC2(p0: number, p1: unknown): boolean;

/** Native `0x778CB5815BD120E1`. */
declare function QueueOperationToCreateSortedListOfPhotos(): boolean;

/** Native `0x25B9A814D864F969`. */
declare function QueueSavegameOperation(p0: number): boolean;

/** Native `0xD5CD19991353BE92`. */
declare function QueueStageUpdate(p0: number): void;

/** Native `0x83B0DF0FFCBE9C28`. */
declare function QueueStageUpdateWithOptions(p0: number, p1: number): void;

/** Native `0x11C1E06D679085AE`. */
declare function ReactivatePedHeadshotExecuteSlowcam(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x543FAA0BF5D54848`. */
declare function RefillAmmoInCurrentPedWeapon(entity: AmericasmEntity): boolean;

/** Native `0xFCF521ABE199E7EF`. */
declare function RegisterControlFlagRequestEx(
  hash: number | string,
  p1: number,
  p2: number
): number;

/** Native `0x51ABEE187023A594`. */
declare function RegisterEntityCallback(
  entity: AmericasmEntity,
  p1: number,
  p2: unknown
): AmericasmEntity;

/** Native `0x47AD80BB81FD40B6`. */
declare function RegisterEntityCallbackChannel_2(
  entity: AmericasmEntity,
  p1: number,
  p2: unknown
): AmericasmEntity;

/** Native `0xDB9375109C264048`. */
declare function RegisterFlowFlag(p0: unknown): number;

/** Native `0x407CAB016DDD0CFF`. */
declare function RegisterHatedTargetsAroundPed(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x5C7123A3278C9102`. */
declare function RegisterHatedTargetsInArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean
): void;

/** Native `0x3416604EA3AAF407`. */
declare function RegisterScopedEntityKey(
  p0: number,
  p1: number,
  p2: number,
  entity: AmericasmEntity,
  p4: number
): void;

/** Native `0xB08642659114809D`. */
declare function RegisterScopedResourceKeyAlias(p0: number, p1: number, p2: number): void;

/** Native `0x05CB045DD0DA2651`. */
declare function RegisterTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): void;

/** Native `0x5B9DDC114B38F026`. */
declare function ReleaseAllCommerceItemImages(): void;

/** Native `0x812D762A67DFAAF8`. */
declare function ReleaseAnimSceneBySecondaryKey(p0: number): void;

/** Native `0x1F33DC2C833FD48B`. */
declare function ReleaseBinkMovie(p0: number): void;

/** Native `0x1BB6E1EE02013391`. */
declare function ReleaseLockVolume(p0: number, p1: number): void;

/** Native `0x8D7FC24751107432`. */
declare function ReleaseOutfitCollection(p0: number): void;

/** Native `0xEB6E2CA502645108`. */
declare function ReleaseScopedResourceKey(p0: number): void;

/** Native `0x1AED1E50F066E3A8`. */
declare function ReleaseScriptAudioBank(): void;

/** Native `0x245E17293069B62F`. */
declare function ReleaseStageNamedHandles(hash: number | string, hash2: number | string): void;

/** Native `0x14344DEBE47C3F21`. */
declare function RemoveAllPedAmmo(entity: AmericasmEntity): void;

/** Native `0xD546F23B2B85E973`. */
declare function RemoveAllShockingEvents(p0: boolean): void;

/** Native `0xAC7B6F4BEE778C22`. */
declare function RemoveAllShockingEventsOfType(hash: number | string, p1: boolean): void;

/** Native `0x47D536F28EAECA0B`. */
declare function RemoveAllStickyBombsFromEntity(p0: unknown, p1: unknown): void;

/** Native `0xF4D6BEFD8B3D4C23`. */
declare function RemoveAmbientAvoidanceRestriction(p0: number): void;

/** Native `0xAC5CC2B9B89CEBAF`. */
declare function RemoveAnimDict(p0: number): void;

/** Native `0x8FBDCB9F60CB7219`. */
declare function RemoveAnimSet(p0: number): void;

/** Native `0x1183290F7E805E4E`. */
declare function RemoveClipSet(p0: number): void;

/** Native `0xB02B860C01D73770`. */
declare function RemoveControlFlagRequest(p0: number): boolean;

/** Native `0xC276E8EA51D7836D`. */
declare function RemoveCoverPoint(p0: number): void;

/** Native `0xD14F4477B658DFAA`. */
declare function RemoveDecal(p0: number): void;

/** Native `0x1FFECEBF04768D45`. */
declare function RemoveDecalsFromObject(entity: AmericasmEntity): void;

/** Native `0x28D1EA2EEAD34512`. */
declare function RemoveDecalsFromVehicle(entity: AmericasmEntity): void;

/** Native `0xFD6FD4BF7921A605`. */
declare function RemoveDecalsInRange(x: number, y: number, z: number, p1: number): void;

/** Native `0x797223A4B608AE09`. */
declare function RemoveDispatchSpawnBlockingArea(p0: number): void;

/** Native `0x3BE0D15FE714B730`. */
declare function RemoveEntityFromAudioMixGroup(entity: AmericasmEntity, p1: number): void;

/** Native `0x800ACB87A9587917`. */
declare function RemoveEntityFromEntityMask(entity: AmericasmEntity): void;

/** Native `0x4BD623DB3A455BCD`. */
declare function RemoveFromItemset(p0: number, p1: number): void;

/** Native `0x89508FAC714D096F`. */
declare function RemoveGroup(entity: AmericasmEntity): void;

/** Native `0xD00BBC05BA38C563`. */
declare function RemoveInteractionPrompt(p0: number): void;

/** Native `0x4BFEB469A5C1A308`. */
declare function RemoveIpl(text: string): void;

/** Native `0xE52EA7D1124F58AF`. */
declare function RemoveMapStateRequest(p0: number, p1: number, p2: boolean): void;

/** Native `0x8909DEC5C0C7567A`. */
declare function RemoveModelHide(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  p3: boolean
): void;

/** Native `0x5EB347E87DB1E3D9`. */
declare function RemoveModelSwap(
  x: number,
  y: number,
  z: number,
  p1: number,
  hash: number | string,
  hash2: number | string,
  p4: boolean
): void;

/** Native `0xBB6F93202184D4BE`. */
declare function RemoveMotionTypeAsset(hash: number | string, entity: AmericasmEntity): void;

/** Native `0x61E37E5D0DF7997D`. */
declare function RemoveNamedPtfxAsset(hash: number | string): void;

/** Native `0x3846911DD3783C1E`. */
declare function RemoveNavmeshBlockingVolume(p0: number): void;

/** Native `0x9C50EA5369F459D8`. */
declare function RemoveObjectHighDetailModel(p0: unknown): void;

/** Native `0x015459341C6A1F83`. */
declare function RemoveOutfitCollectionItem(p0: number, p1: number): boolean;

/** Native `0x863676D6BA6A670A`. */
declare function RemoveParticleFx(p0: number, p1: boolean): void;

/** Native `0x359DC497784A6FA1`. */
declare function RemoveParticleFxInRange(x: number, y: number, z: number, p1: number): void;

/** Native `0xACC865CD59098413`. */
declare function RemovePedBlackboardBool(entity: AmericasmEntity, p1: number): void;

/** Native `0xE47FDF45BEEE761A`. */
declare function RemovePedBlackboardFloat(entity: AmericasmEntity, p1: number): void;

/** Native `0xBDEA986FF1E8C879`. */
declare function RemovePedBlackboardHash(entity: AmericasmEntity, p1: number): void;

/** Native `0x587EC1987E48ABD7`. */
declare function RemovePedBlackboardInt(entity: AmericasmEntity, p1: number): void;

/** Native `0xEF8BAF568B2B1FD7`. */
declare function RemovePedDefensiveArea(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xFE57DAA503C454E7`. */
declare function RemovePedEmotionalPreset(entity: AmericasmEntity, p1: number): void;

/** Native `0x04EB943D128BFF80`. */
declare function RemovePedFromGroup(entity: AmericasmEntity): void;

/** Native `0x3AE77C56ACC848DE`. */
declare function RemovePedFromMount(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x2D24BE0AF354BFB3`. */
declare function RemovePedStayOutVolume(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x5132D54DCD772753`. */
declare function RemovePickup(entity: AmericasmEntity): void;

/** Native `0xCCFB5B184D9361EA`. */
declare function RemovePlayerReasonOverride(p0: number, p1: number, p2: number): void;

/** Native `0x5DD14C111FA80156`. */
declare function RemovePropFromMinimap(hash: number | string): void;

/** Native `0x54C6C25D4945DBBB`. */
declare function RemoveRelationshipGroup(hash: number | string): void;

/** Native `0x35A5067AB1222616`. */
declare function RemoveScenarioAsset(hash: number | string): boolean;

/** Native `0x391D6299CE2E948B`. */
declare function RemoveScenarioBlockingArea(p0: number, p1: boolean): void;

/** Native `0x756D65B62C8BFE28`. */
declare function RemoveScenarioBlockingAreas(): void;

/** Native `0x3354F168955D6D0C`. */
declare function RemoveScopedKeyRegistration(p0: number, p1: number): void;

/** Native `0x35DECF1A3B15507B`. */
declare function RemoveScriptFirePosition(): void;

/** Native `0xAC5CBAA61744C33D`. */
declare function RemoveShockingEvent(p0: number): boolean;

/** Native `0x9ADBDF3A24DB6FDE`. */
declare function RemoveShockingEventSpawnBlockingAreas(): void;

/** Native `0xC2735C01B8F8163D`. */
declare function RemoveTarget(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xFC04985D630E7C93`. */
declare function RemoveVegModifierSphere(p0: number, p1: boolean): void;

/** Native `0xA4C70A527775B198`. */
declare function RemoveVehicleAsset(p0: number): void;

/** Native `0xBCFFB9AACDAD9EAE`. */
declare function RemoveVehicleCombatAvoidanceArea(p0: number): void;

/** Native `0x80843699C4B400F2`. */
declare function RemoveVehicleCrewEmblem(entity: AmericasmEntity, p1: number): void;

/** Native `0xBAF45734DD937C4E`. */
declare function RemoveVehicleCustomItem(entity: AmericasmEntity, p1: number): void;

/** Native `0xEA0D220E8BA0EA5D`. */
declare function RemoveVehicleWindow(entity: AmericasmEntity, p1: number): void;

/** Native `0x375442F85CEAD890`. */
declare function RemoveVolumeById(p0: number): number;

/** Native `0x09E3FC0CC35714E5`. */
declare function RemoveVolumeKey(p0: number, p1: number): void;

/** Native `0x5E3DA23700E474B5`. */
declare function RemoveWaypointRecording(p0: number): void;

/** Native `0x1B6BD1B0CCD7EE98`. */
declare function RenderScriptCams(
  p0: boolean,
  p1: boolean,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0xF787567009FC7988`. */
declare function ReportCrime(p0: number): void;

/** Native `0x05963394343308C0`. */
declare function ReportPoliceSpottedPlayer(entity: AmericasmEntity, p1: number): void;

/** Native `0xE16D7CEF323886E4`. */
declare function ReportScriptState(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  entity: AmericasmEntity
): void;

/** Native `0xAF2E76B07C5728E9`. */
declare function RequestAdditionalCollisionAtCoord(x: number, y: number, z: number): void;

/** Native `0xCDE06B4B579D5D52`. */
declare function RequestAnimDict(p0: number): void;

/** Native `0xB91E61D3008BA4FC`. */
declare function RequestCarriableConfig(hash: number | string, entity: AmericasmEntity): void;

/** Native `0x857DFED91089EE4A`. */
declare function RequestClipSet(p0: number): void;

/** Native `0x9D5FCC36F5C8DF0E`. */
declare function RequestCollisionAtCoord(x: number, y: number, z: number): void;

/** Native `0x8C866061FC2240D2`. */
declare function RequestCollisionForModel(hash: number | string): void;

/** Native `0xC5B54E29C0F739E9`. */
declare function RequestEntityVisibilityTracking(entity: AmericasmEntity): void;

/** Native `0x9DB903CF05D701C5`. */
declare function RequestModel(hash: number | string, p1: boolean): void;

/** Native `0x656E61FC0815DAF4`. */
declare function RequestMotionTypeAsset(hash: number | string, entity: AmericasmEntity): void;

/** Native `0x43F2B1700D4DCAC4`. */
declare function RequestNamedPtfxAsset(hash: number | string): void;

/** Native `0xF3C87E2F9F2FF6B1`. */
declare function RequestOutfitCollection(): number;

/** Native `0x52E66EA0A3C3AA15`. */
declare function RequestPedEmotionalPreset(entity: AmericasmEntity, p1: number): void;

/** Native `0xA70C535418D0A6E6`. */
declare function RequestPropSet_2(hash: number | string): boolean;

/** Native `0x7564A64B94C1FF5E`. */
declare function RequestStreamedTextureDict(text: string, p1: boolean): void;

/** Native `0x4B9BA7B224E42F80`. */
declare function RequestStreamedTxd(hash: number | string, p1: boolean): void;

/** Native `0xA8529B93821B9BCE`. */
declare function RequestThreadExit(p0: number): void;

/** Native `0xB9F054C57E5EA7EE`. */
declare function RequestVehicleAsset(hash: number | string, p1: number): void;

/** Native `0x742DDCA87B47E108`. */
declare function RequestVehicleHighDetailModel(entity: AmericasmEntity): void;

/** Native `0x4D84A86D611049D1`. */
declare function RequestWaypointRecording(p0: number): void;

/** Native `0x2570FD4B126A7D4C`. */
declare function ReserveAmbientPeds(p0: number): void;

/** Native `0xE01E29BB0FF71F45`. */
declare function ReserveAmbientPedsTotal(p0: number): void;

/** Native `0x2E29C3C0B91A9583`. */
declare function ResetAiMeleeWeaponDamageModifier(): void;

/** Native `0xE6FAEF125DAE0161`. */
declare function ResetAiWeaponDamageModifier(entity: AmericasmEntity): void;

/** Native `0xB88626548BB4610B`. */
declare function ResetEntityAlpha(entity: AmericasmEntity): void;

/** Native `0x9388A28D14C34CC7`. */
declare function ResetMinimapFow(hash: number | string): void;

/** Native `0x0818D210D8B4C254`. */
declare function ResetParticleFxOverride(p0: number): void;

/** Native `0x9572274444721730`. */
declare function ResetPedLastVehicle(entity: AmericasmEntity): void;

/** Native `0x38FC39F2C9AEC500`. */
declare function ResetPedStamina(entity: AmericasmEntity): void;

/** Native `0x6D32BF9374BBD8C5`. */
declare function ResetPerscharSchedule(hash: number | string): void;

/** Native `0x3CE0E8AFED6E86CE`. */
declare function ResetPlayerArrestState(entity: AmericasmEntity): void;

/** Native `0x4D8B7D649E5D1135`. */
declare function ResetPlayerInputGait(p0: number): void;

/** Native `0x39D4C7A1A4BE6172`. */
declare function ResetPlayerProfileSelection(p0: number): void;

/** Native `0xBD6EFF58FEBCBE8E`. */
declare function ResetScriptPlaybackSlot(entity: AmericasmEntity, p1: number): void;

/** Native `0x70827749DCD674B9`. */
declare function ResetVehicleStuckTimer(entity: AmericasmEntity, p1: number): void;

/** Native `0x2D591A002FDD2F1D`. */
declare function ResetVehicleWheels(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x7174F351F9D2EB0E`. */
declare function ResetWantedLevelDifficulty(entity: AmericasmEntity): void;

/** Native `0x76405DE098A97F2F`. */
declare function RestorePedStamina(entity: AmericasmEntity, p1: number): void;

/** Native `0x74639FCA8E43717C`. */
declare function ResurrectPed(entity: AmericasmEntity): void;

/** Native `0xA0E940A3A429E98C`. */
declare function RetainEntityInInterior(entity: AmericasmEntity, p1: number): void;

/** Native `0x8023FCE99CE32D28`. */
declare function RetaskPersistentCharacter(entity: AmericasmEntity): void;

/** Native `0x773266317275327C`. */
declare function ReviveInjuredPed(entity: AmericasmEntity): void;

/** Native `0x687EADEAB6573D32`. */
declare function RevivePerschar(entity: AmericasmEntity): boolean;

/** Native `0x4CEEDCC24AA10604`. */
declare function RevokeScreenFadeOut(p0: number, p1: number, p2: number): void;

/** Native `0x295C2A6C00FD3840`. */
declare function RollDownWindow(entity: AmericasmEntity, p1: number): void;

/** Native `0x96BAA334B9DDFC73`. */
declare function RollDownWindows(entity: AmericasmEntity): void;

/** Native `0xDA11EA31D6B94BA3`. */
declare function RollUpWindow(entity: AmericasmEntity, p1: number): void;

/** Native `0x8949756EA89C6027`. */
declare function SaveHighQualityPhoto(p0: boolean): boolean;

/** Native `0xA1F17A1773FC3294`. */
declare function ScriptOverrideEntityLootTablePermanent(
  entity: AmericasmEntity,
  hash: number | string
): boolean;

/** Native `0x817C8283C31C04E9`. */
declare function ScriptThreadIteratorGetNextThreadId(): number;

/** Native `0x232797B2C6C7D147`. */
declare function ScriptThreadIteratorReset(): void;

/** Native `0xE899752C3DD99559`. */
declare function SetAccuracyAgainstLocalPlayerModifier(entity: AmericasmEntity, p1: number): void;

/** Native `0x106F150ABF9EC807`. */
declare function SetActivateObjectPhysicsAsSoonAsItIsUnfrozen(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x22BE8DAB99B9F212`. */
declare function SetAiMeleeWeaponDamageModifier(p0: number): void;

/** Native `0x6C50D96D6EBF8E00`. */
declare function SetAiPlayerDefenseModifierAgainstAi(p0: number, p1: number): void;

/** Native `0x102CF7460E47B459`. */
declare function SetAiWeaponDamageModifier(entity: AmericasmEntity): void;

/** Native `0x17B625E9A259AFF0`. */
declare function SetAirDragMultiplierForPlayersVehicle(p0: number, p1: number): void;

/** Native `0x8192C08DE98AD255`. */
declare function SetAllNeutralRandomPedsFleeThisFrame(entity: AmericasmEntity): void;

/** Native `0xD0E214F52A3E6759`. */
declare function SetAllRandomPedsFleeThisFrame(entity: AmericasmEntity): void;

/** Native `0x775FD3DBC2A69191`. */
declare function SetAllVehicleGeneratorsActive(): void;

/** Native `0x62AF3F33444ECB04`. */
declare function SetAllVehicleGeneratorsActiveInArea(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x0F2D2B4ABDB00346`. */
declare function SetAllVehicleGeneratorsDisabledForVolume(
  p0: number,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x9827464987FCF387`. */
declare function SetAllowAnyWeaponDrop(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x12821C6072CDCF5F`. */
declare function SetAllowVehicleExplodesOnContact(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x1DF591DA54F2AAC0`. */
declare function SetAmbientPedDensityMultiplierThisFrame(p0: number): void;

/** Native `0xFA3FF61B2CBDA50C`. */
declare function SetAmbientVehicleRangeMultiplierThisFrame(p0: number): void;

/** Native `0xAFF7A1B9425F81A6`. */
declare function SetAmbientZoneState(p0: number, p1: boolean, p2: boolean): void;

/** Native `0x29A34B68232D56CB`. */
declare function SetAmmoInClip(entity: AmericasmEntity, hash: number | string, p2: number): boolean;

/** Native `0xADC7CC1D3363BC6C`. */
declare function SetAmmoTypeForPedWeapon(
  entity: AmericasmEntity,
  hash: number | string,
  hash2: number | string
): void;

/** Native `0xF19471FB56B0CACB`. */
declare function SetAnimSceneFlag_21bBit_5(p0: number, p1: boolean): void;

/** Native `0xB953E92F0DCD3D3A`. */
declare function SetAnimSceneManagerSceneId(p0: number): void;

/** Native `0x46272AFABF3599A5`. */
declare function SetAnimSceneOptionValue(p0: number, p1: number): void;

/** Native `0x320C3FF45146827B`. */
declare function SetAnimalIsWild(entity: AmericasmEntity, p1: number): void;

/** Native `0xA2B82B1AA25ED1FD`. */
declare function SetAttributeBaseRank(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x41A3B779106F0024`. */
declare function SetBinkMovie(
  p0: number,
  p1: boolean,
  p2: boolean,
  p3: number,
  p4: boolean,
  p5: number
): number;

/** Native `0x68E60CFD8037E898`. */
declare function SetBinkMovieTime(p0: number, p1: number): void;

/** Native `0x1EB7555E83290BD6`. */
declare function SetBinkMovieVolume(p0: number, p1: number): void;

/** Native `0xF2E464A4CC623307`. */
declare function SetBlipCategoryFlagByKey(hash: number | string, p1: boolean): void;

/** Native `0x1DC2B631B0098B0A`. */
declare function SetBlipCoords(p0: number, x: number, y: number, z: number): boolean;

/** Native `0xDDBB343E2839E45E`. */
declare function SetBlipLabelKey(p0: number, p1: number): void;

/** Native `0xE43D4BA6F6C22A5C`. */
declare function SetBlipNameToPlayerName(p0: number, p1: number): void;

/** Native `0x84D05DA82C78BBE9`. */
declare function SetBlipScale(p0: number, p1: number): boolean;

/** Native `0xF812ADA38B08B2CD`. */
declare function SetBlipSprite(p0: number, hash: number | string, p2: boolean): void;

/** Native `0x9268240B607556B2`. */
declare function SetBlockingOfNonTemporaryEvents(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xBB7A09AC66EE0B5D`. */
declare function SetBlockingOfNonTemporaryEventsForAmbientPedsThisFrame(p0: boolean): void;

/** Native `0xFA46D9A65154FBB0`. */
declare function SetBoatAnchor(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xC680D1B468E61AB3`. */
declare function SetBoatDisableAvoidance(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x5CFCF7E3AD0088ED`. */
declare function SetBoatIgnoreLandProbes(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xAAF295601CD9EACD`. */
declare function SetBoatLowLodAnchorDistance(entity: AmericasmEntity, p1: number): void;

/** Native `0xFA65C858D7988E0C`. */
declare function SetBoatRemainsAnchoredWhilePlayerIsDriver(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x5FEE15E29D592CE8`. */
declare function SetBoatSinksWhenWrecked(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9AA2150E664D5D1C`. */
declare function SetBreakoutArchetype(entity: AmericasmEntity, p1: number): number;

/** Native `0x72311B09CC69CACF`. */
declare function SetCalmedWaveHeightScaler(p0: number): void;

/** Native `0x9EC7FF3778D6A435`. */
declare function SetCamActive(p0: number, p1: boolean): void;

/** Native `0x783E537074EA51D6`. */
declare function SetCamActiveWithInterp(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x59FFED67E470C31A`. */
declare function SetCamControlsMiniMapHeading(p0: number, p1: boolean): void;

/** Native `0x611B6219061182BE`. */
declare function SetCamCoord(p0: number, x: number, y: number, z: number, p2: boolean): void;

/** Native `0x09CFDEEEA1CD7E84`. */
declare function SetCamFarClip(p0: number, p1: number): void;

/** Native `0xE48A98CDEE0CD449`. */
declare function SetCamFocusDistance(p0: number, p1: number): void;

/** Native `0x77262BD6D89991A6`. */
declare function SetCamFov(p0: number, p1: number): void;

/** Native `0x9BE7E061BA0276EC`. */
declare function SetCamMotionBlurStrength(p0: number, p1: number): void;

/** Native `0x8D59EC9B56DBFD7D`. */
declare function SetCamNearClip(p0: number, p1: number): void;

/** Native `0x47C2B2F55B844000`. */
declare function SetCamParams(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number,
  p8: boolean,
  p9: boolean
): void;

/** Native `0xF52878E69C20597E`. */
declare function SetCamRot(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean
): void;

/** Native `0x12BF570B582320B2`. */
declare function SetCanAdjustGroundClearance(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x057706287F9B98BB`. */
declare function SetCanAutoVaultOnEntity(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF706C3B3DB512D59`. */
declare function SetCanClimbOnEntity(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x962F0852091C2C77`. */
declare function SetCargoCompartmentOpen(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: number
): void;

/** Native `0x2142081B5B71B7FE`. */
declare function SetCarriablePickupLight(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x42C4796C12979D28`. */
declare function SetCharacterStateFlag_1a0ByName(hash: number | string): void;

/** Native `0xA9D6BE1DFD52CF6D`. */
declare function SetClockDate(p0: number, p1: number, p2: number): void;

/** Native `0x04D21127C5AD3A60`. */
declare function SetClockTime(p0: number, p1: number, p2: number, p3: boolean): void;

/** Native `0xBE1267E300BE4B4E`. */
declare function SetCombatFloat(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x36F111084DF563F4`. */
declare function SetCompoundFlagByIndex(p0: number, p1: number, p2: boolean, p3: number): void;

/** Native `0xECA72F2AB74C7793`. */
declare function SetControlShake(p0: number, p1: number, p2: number): void;

/** Native `0x045C4FA1175DA798`. */
declare function SetControlValueNextFrame(p0: number, hash: number | string, p2: number): boolean;

/** Native `0x8794E410D8CADCC5`. */
declare function SetCorpseRagdollFriction(entity: AmericasmEntity, p1: number): void;

/** Native `0xFDB2AC92EFD1974D`. */
declare function SetCreateRandomCops(p0: boolean): void;

/** Native `0x5E2192A205C1C357`. */
declare function SetCurrWeatherState(
  hash: number | string,
  hash2: number | string,
  p2: number,
  p3: boolean
): void;

/** Native `0x02B214F5F961220E`. */
declare function SetCurrentDefenseAgainstPlayersModifier(entity: AmericasmEntity, p1: number): void;

/** Native `0x3D3C62558A3AA67C`. */
declare function SetCurrentPedVehicleWeapon(
  entity: AmericasmEntity,
  hash: number | string
): boolean;

/** Native `0xAB6883F352096D4D`. */
declare function SetCurrentPedWeapon(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: number
): void;

/** Native `0x668D3D67FF63065D`. */
declare function SetCustomLawDispatchResponse(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number
): void;

/** Native `0x3224705B751D067E`. */
declare function SetDecisionMaker(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x7C7049199463A3C7`. */
declare function SetDecisionMakerToDefault(entity: AmericasmEntity): void;

/** Native `0xE34DDDDEB5DCE9F9`. */
declare function SetDisableAmbientMeleeMove(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9DF182A4A313E57B`. */
declare function SetDisableBreaking(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xDE3E9304FE45C512`. */
declare function SetDisableFragDamage(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xC6E004E4798B2EC7`. */
declare function SetDisablePlayerWantedLevel(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x178990082BD779FC`. */
declare function SetDisableRandomTrainsThisFrame(p0: boolean): void;

/** Native `0x2646BDFDE8E92878`. */
declare function SetDisableSuperdummy(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD4F946A12EB911A0`. */
declare function SetDisableVehicleEngineFires(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x5DFFE3EBA86A0418`. */
declare function SetDisableVehiclePetrolTankDamage(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xE64FB50048F67954`. */
declare function SetDisableVehiclePetrolTankFires(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x36FC48F69C23E0DD`. */
declare function SetDontAllowPlayerToEnterVehicleIfLockedForPlayer(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0xBDD07FB3F7E04629`. */
declare function SetDoorAllowedToBeBrokenOff(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x82CE26F7A3647B42`. */
declare function SetDriveTaskCruiseSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x827750982531E41C`. */
declare function SetDriveTaskDrivingStyle(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x460F48B9BFB5A556`. */
declare function SetDriveTaskMaxCruiseSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0xFBD03A3C4E6A0057`. */
declare function SetDriverAbility(entity: AmericasmEntity, p1: number): void;

/** Native `0x35EFB1C358CE09F7`. */
declare function SetDriverAggressiveness(entity: AmericasmEntity, p1: number): void;

/** Native `0xF15B4D68212A50A5`. */
declare function SetDriverRacingModifier(entity: AmericasmEntity, p1: number): void;

/** Native `0x23E82748BCEE97B8`. */
declare function SetEmergencyVehicleSirenState(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0xA3A703D13AD1F07A`. */
declare function SetEnableBoundAnkles(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x2A9ABD0520E5074A`. */
declare function SetEnableHandcuffs(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x59A52021D56E49E8`. */
declare function SetEnablePedEnveffScale(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x20D901CF8C0E1B09`. */
declare function SetEnableVehicleSlipstreaming(p0: boolean): void;

/** Native `0xE2618458F20896D4`. */
declare function SetEntityAlpha(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x6C024422F1CAC1EA`. */
declare function SetEntityAngularVelocity(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0xF7D1A79123E63D77`. */
declare function SetEntityAsMissionEntity(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x46F179E0F2F92ADD`. */
declare function SetEntityCanBeDamaged(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x79B61FEAF10E504E`. */
declare function SetEntityCanBeDamagedByRelationshipGroup(
  entity: AmericasmEntity,
  p1: boolean,
  hash: number | string
): void;

/** Native `0xD7B2F04892F60CD1`. */
declare function SetEntityCanBeTargetedWithoutLos(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xBEA94C66007C50AC`. */
declare function SetEntityCanOnlyBeDamagedByScriptParticipants(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x30B8EEA2E700CEEF`. */
declare function SetEntityCarryingFlag(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xF6BAC47309907DF6`. */
declare function SetEntityCollision(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): void;

/** Native `0xB7EC78A51FA7F137`. */
declare function SetEntityCompletelyDisableCollision(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x7B6D151AC33AA2EA`. */
declare function SetEntityComponent_22Flag(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x3C83482294263CEA`. */
declare function SetEntityComponent_33Key(entity: AmericasmEntity, p1: number): void;

/** Native `0xF9F5FD94F97BC258`. */
declare function SetEntityCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: number
): void;

/** Native `0x41ED1695DFC41002`. */
declare function SetEntityCoordsAndHeading(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0xA3DF0FC3F6E71CA9`. */
declare function SetEntityCoordsAndHeadingNoOffset(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0x53E25C7ADC65CCAE`. */
declare function SetEntityCoordsNoOffset(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0x8A3BB2FCB3507760`. */
declare function SetEntityCoordsNoOffsetDeferred(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean,
  p4: boolean,
  p5: number
): void;

/** Native `0x9D8C4DD8A91F8CA2`. */
declare function SetEntityDisableFire(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xB565357909C05D62`. */
declare function SetEntityDiscoverableName(entity: AmericasmEntity, p1: number): void;

/** Native `0x09931CBB0403BB8C`. */
declare function SetEntityDynamic(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xBBFB173656E19306`. */
declare function SetEntityFadeIn(entity: AmericasmEntity): void;

/** Native `0x26DDBE5C164B6E62`. */
declare function SetEntityFlag_34Bit_20(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x0CC9F90A76D49547`. */
declare function SetEntityForNullConvPed(
  p0: number,
  hash: number | string,
  entity: AmericasmEntity
): void;

/** Native `0x700167729430A0C2`. */
declare function SetEntityFullyLooted(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x5EF7C058F31248D7`. */
declare function SetEntityHasGravity(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xBA3B9AE430D463F9`. */
declare function SetEntityHeading(entity: AmericasmEntity, p1: number): void;

/** Native `0x742054EA53D89812`. */
declare function SetEntityHealth(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x3BD903475A3C78C9`. */
declare function SetEntityInvincible(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xBB34DE76F5A2E8F3`. */
declare function SetEntityIsTargetPriority(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x470123D0D1D2BAAB`. */
declare function SetEntityLights(entity: AmericasmEntity): void;

/** Native `0xE2F865451423ED79`. */
declare function SetEntityLightsEnabled(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x12B7F8D164611CE5`. */
declare function SetEntityLoadCollisionFlag(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x46014ACA5080CF66`. */
declare function SetEntityLockonPointOffset(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x58378840A04BF80F`. */
declare function SetEntityLodDist(entity: AmericasmEntity, p1: number): void;

/** Native `0x7A68274AE9918309`. */
declare function SetEntityMaxHealth(entity: AmericasmEntity, p1: number): void;

/** Native `0x92685101D5F8B3BF`. */
declare function SetEntityMaxSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x7DDC3C721FC840F9`. */
declare function SetEntityNoCollisionEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): void;

/** Native `0x7C4165E239B1A688`. */
declare function SetEntityNoweapondecals(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xCF6A2BCFB8CA6797`. */
declare function SetEntityOnlyDamagedByPlayer(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x0F522EFB93E0955D`. */
declare function SetEntityOnlyDamagedByRelationshipGroup(
  entity: AmericasmEntity,
  p1: boolean,
  hash: number | string
): void;

/** Native `0x9076F4470511F663`. */
declare function SetEntityProofs(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x0121BBE16337CEB2`. */
declare function SetEntityRotation(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean
): void;

/** Native `0xAC03F3022BA44764`. */
declare function SetEntityRotationParallelToLine(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: boolean
): void;

/** Native `0x09FD360B8BF34B0C`. */
declare function SetEntityShouldFreezeWaitingOnCollision(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x734164F8B4BC9453`. */
declare function SetEntityThreatTier(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xB47B9FED1E77D95E`. */
declare function SetEntityTrafficlightOverride(entity: AmericasmEntity, p1: number): void;

/** Native `0x91692E90E3664484`. */
declare function SetEntityVelocity(entity: AmericasmEntity, x: number, y: number, z: number): void;

/** Native `0x37B27ED0E86B4B03`. */
declare function SetEntityVisible(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xC2C39DAF44E1BE22`. */
declare function SetEventTrackerForPed(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x76DA47ADCB9CF589`. */
declare function SetEveryoneIgnorePlayer(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9C1989D664F3805F`. */
declare function SetFishingBait(entity: AmericasmEntity, p1: number, p2: boolean): boolean;

/** Native `0x70B42CF66AA5122A`. */
declare function SetFocusEntity(entity: AmericasmEntity): void;

/** Native `0x99BABF1DDA091077`. */
declare function SetFocusPosAndVel(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): void;

/** Native `0x8132D53686975CF3`. */
declare function SetForceFootstepUpdate(entity: AmericasmEntity, p1: number): void;

/** Native `0xEDCA3A43F7A24C2B`. */
declare function SetForceHdVehicle(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x791B61620AC7F7E6`. */
declare function SetForceObjectThisFrame(x: number, y: number, z: number, p1: number): void;

/** Native `0xE1E235938071D4EC`. */
declare function SetForceVehicleEngineDamageByBullet(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xDFBB931DB8709466`. */
declare function SetFormationAutoAssignPosition(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD74E21B50513F772`. */
declare function SetGamePaused(p0: boolean): void;

/** Native `0x3B5BB7C7A8F1CA0A`. */
declare function SetGameplayCamShakeAmplitude(p0: number): void;

/** Native `0x224E1DBA852E7778`. */
declare function SetGameplayCamWorldHeading(p0: number, p1: number, p2: boolean): void;

/** Native `0x469B4D7149A5CD26`. */
declare function SetGravityLevel(p0: number): void;

/** Native `0x508173E131D0A03C`. */
declare function SetGroupFormation(entity: AmericasmEntity, p1: number): void;

/** Native `0xB3D736E9E262BAFF`. */
declare function SetGroupFormationSpacing(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x73011B1BBEFD387A`. */
declare function SetGroupSeparationRange(entity: AmericasmEntity, p1: number): void;

/** Native `0x05CA34B247746FA5`. */
declare function SetHdArea(x: number, y: number, z: number, p1: number): void;

/** Native `0x57C5EAAF21E4E6F8`. */
declare function SetHealthRechargeMultiplier(entity: AmericasmEntity, p1: number): void;

/** Native `0xF7A6B2F189297C3E`. */
declare function SetHornEnabled(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x903113263CD8863E`. */
declare function SetIkTarget(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: number,
  x: number,
  y: number,
  z: number,
  p5: number,
  p6: number,
  p7: number
): void;

/** Native `0x11D6124E121B891A`. */
declare function SetInputExclusive(p0: number, hash: number | string): void;

/** Native `0xE269CCAD7058F5EE`. */
declare function SetInteractionActionFlagBit_1(p0: number): void;

/** Native `0x5CFF2D77BF7C43F5`. */
declare function SetInteractionActionFlagBit_2(p0: number): void;

/** Native `0x5960D85E51D7D4E1`. */
declare function SetInteractionActionFlagBit_5(p0: number): void;

/** Native `0x6377BDA09140EF83`. */
declare function SetInteractionActionLabel(p0: number, p1: number): void;

/** Native `0xDA932CAEE92F54FB`. */
declare function SetInteractionActionText(p0: number, p1: unknown): void;

/** Native `0xA8EB713BC9EADFD5`. */
declare function SetInteractionPromptDiscoverableName(p0: number, p1: number): void;

/** Native `0xEE180F2C60D99935`. */
declare function SetInteractionPromptFlagBit_1(p0: number): void;

/** Native `0x1CEEAF1D4D21C514`. */
declare function SetIsScriptedSpeechDisabled(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xCAC66A344CAC8F2A`. */
declare function SetItemInteractionState(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number
): void;

/** Native `0x9DD690B6913D5986`. */
declare function SetLightsColorForEntity(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x53A80D1BF83F0785`. */
declare function SetLightsIntensityForEntity(entity: AmericasmEntity, p1: number): void;

/** Native `0x4D610E569969AA00`. */
declare function SetMaterialFillLevelForEntity(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x11DC91E6D75B42D3`. */
declare function SetMaxWantedLevel(p0: number): void;

/** Native `0xEA51341D15921F32`. */
declare function SetMaxWantedLevel_2(p0: number): void;

/** Native `0xB7253097FB1124C7`. */
declare function SetMillisecondsPerGameMinute(p0: number): void;

/** Native `0x6B5AE56CDDA2D72A`. */
declare function SetMinPetrolLevelFraction(entity: AmericasmEntity, p1: number): void;

/** Native `0xA99134918CCB7BFD`. */
declare function SetMinimapFowRevealCoordinate(
  x: number,
  y: number,
  z: number,
  hash: number | string
): void;

/** Native `0x0815AC2C9CD55EF4`. */
declare function SetMinimapFowShouldUpdate(p0: boolean, hash: number | string): void;

/** Native `0x439336FF59A81362`. */
declare function SetMinimapZone(hash: number | string): void;

/** Native `0xA57D0A7C46C570F5`. */
declare function SetMissionFlag(p0: boolean): void;

/** Native `0xADCBB200795B4854`. */
declare function SetMissionTrainCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0xD742B065B5269106`. */
declare function SetModelAsNoLongerNeeded(hash: number | string): void;

/** Native `0xD392D44633276DE6`. */
declare function SetMountedWeaponTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x77059C371FA17E57`. */
declare function SetNetworkIdExistsOnAllMachines(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF8608BD96BB7A1E7`. */
declare function SetNextDesiredMoveState(entity: AmericasmEntity, p1: number): void;

/** Native `0x55FC706AA347CEA9`. */
declare function SetNoLoadingScreen(p0: boolean): void;

/** Native `0x34C22E2DB27629F8`. */
declare function SetObjectAllowLowLodBuoyancy(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xE809A77600466002`. */
declare function SetObjectBreakScale(entity: AmericasmEntity, p1: number): void;

/** Native `0x2324453AD86839CC`. */
declare function SetObjectBurnLevel(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x309B4C55880CC0D3`. */
declare function SetObjectForceVehiclesToAvoid(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9CD391093154AB0B`. */
declare function SetObjectGlowInSameTeam(entity: AmericasmEntity, p1: number): void;

/** Native `0x010C80883550D433`. */
declare function SetObjectInteractionPreset(entity: AmericasmEntity, p1: number): void;

/** Native `0x2B67D96048FE825B`. */
declare function SetObjectKickable(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x218206F00920916F`. */
declare function SetObjectPhysicsParams(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p5: number,
  p6: number,
  p7: number
): void;

/** Native `0x59989637210610E8`. */
declare function SetObjectSpeedBoostAmount(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xAAEF5A2D1490E564`. */
declare function SetObjectTakesDamageFromCollidingWithBuildings(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0xF0A5027E758C6E96`. */
declare function SetObjectTargettable(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xB8E55F715DD8ED17`. */
declare function SetObjectTargettableFocus(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0xACDB2FCC68E25FFA`. */
declare function SetObjectTintIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0xC729E2B501205689`. */
declare function SetParkedVehicleDensityMultiplierThisFrame(p0: number): void;

/** Native `0xDCB08FAB77879189`. */
declare function SetParticleFxLoopedAlpha(p0: number, p1: number): void;

/** Native `0x9E39EF33DC678603`. */
declare function SetParticleFxLoopedColour(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: boolean
): void;

/** Native `0x25F5285564FB2B8E`. */
declare function SetParticleFxLoopedFarClipDist(p0: number, p1: number): void;

/** Native `0x36B017C42C5B56A0`. */
declare function SetParticleFxLoopedOffsets(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): void;

/** Native `0x672F6C48E561E3F2`. */
declare function SetParticleFxLoopedScale(p0: number, p1: number): void;

/** Native `0x58FD9315175CA6C7`. */
declare function SetParticleFxNonLoopedAlpha(p0: number): void;

/** Native `0x9A885CA49F47A412`. */
declare function SetParticleFxNonLoopedColour(p0: number, p1: number, p2: number): void;

/** Native `0x6163816A418EE5E9`. */
declare function SetParticleFxOverride(p0: number, p1: number): void;

/** Native `0xB8D738A41F77B3E7`. */
declare function SetPausemapCoordsWithRadius(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: boolean
): void;

/** Native `0xE2B62149851047A3`. */
declare function SetPedAccuracy(entity: AmericasmEntity, p1: number): void;

/** Native `0x18E46995002AB260`. */
declare function SetPedActivateWoundEffect(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p5: number
): void;

/** Native `0x378F4D204D7A52F1`. */
declare function SetPedActivePlayerType(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xEE189281A02E1E0F`. */
declare function SetPedAmmoByType(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  hash2: number | string
): void;

/** Native `0xAB9A0431D587E69F`. */
declare function SetPedAsGroupLeader(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): void;

/** Native `0x9A24CE4A60CB7F01`. */
declare function SetPedAsGroupMember(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xE734F08A346BFE06`. */
declare function SetPedBlackboardBool(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: number
): void;

/** Native `0xB0141D42BC83F724`. */
declare function SetPedBlackboardFloat(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x30E9A1F2589D3629`. */
declare function SetPedBlackboardHash(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0xB3C09450A0ACFEF3`. */
declare function SetPedBlackboardInt(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0xF7BC525D02CEA2CF`. */
declare function SetPedBoundsOrientation(entity: AmericasmEntity, p1: number): void;

/** Native `0xD7732A927457C33B`. */
declare function SetPedBrawlingStyle(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xEC4B37BE93C4B292`. */
declare function SetPedCanArmIk(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xE4B883B7859ACA96`. */
declare function SetPedCanBeKnockedOffVehicle(entity: AmericasmEntity, p1: number): void;

/** Native `0x20881BB60296BC49`. */
declare function SetPedCanBeLassoed(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x067870A89C73FC4F`. */
declare function SetPedCanBeTargetedWhenInjured(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD3AACF233EE3E7F6`. */
declare function SetPedCanHeadIk(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x66DA58F19C8C2ECB`. */
declare function SetPedCanPlayAmbientAnims(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xEADAB8BFF14FA7A2`. */
declare function SetPedCanPlayAmbientBaseAnims(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xCDFA7FDB450DF3AB`. */
declare function SetPedCanPlayGestureAnims(entity: AmericasmEntity, p1: boolean, p2: number): void;

/** Native `0xA95AB1D54ED7C88F`. */
declare function SetPedCanRagdoll(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x16F545DA2066C11A`. */
declare function SetPedCanRagdollFromPlayerImpact(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x4C0DB9B8D1D0BDBF`. */
declare function SetPedCanTeleportToGroupLeader(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean
): void;

/** Native `0xF9BCB98713B97913`. */
declare function SetPedCanUseAutoConversationLookat(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x137CC21DC9B20A99`. */
declare function SetPedCapsule(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x6DD4FCE4589628AC`. */
declare function SetPedChanceOfFiringBlanks(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0xC94D0257389DD3F2`. */
declare function SetPedCombatAbility(entity: AmericasmEntity, p1: number): void;

/** Native `0xBE1B8DA3428AAFFE`. */
declare function SetPedCombatAttributeHash(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xF86A1FE660886B8C`. */
declare function SetPedCombatAttributes(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x8F444F566DC75C26`. */
declare function SetPedCombatBehaviour(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x65042FA8B2635EFF`. */
declare function SetPedCombatMovement(entity: AmericasmEntity, p1: number): void;

/** Native `0x65906998C42CE8FF`. */
declare function SetPedCombatProfile(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x4DC1B684C39F98B8`. */
declare function SetPedCombatRange(entity: AmericasmEntity, p1: number): void;

/** Native `0x8BC575A37533FAF9`. */
declare function SetPedCombatStyle(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: number
): void;

/** Native `0x5917EB1574E171CA`. */
declare function SetPedCombatStyleMod(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number
): void;

/** Native `0xB296653CEE857CE8`. */
declare function SetPedComponentFlag_15d4Bit_6(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD4284D0DB6C62766`. */
declare function SetPedComponentModeIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0x1E9DC3DD4AF70C88`. */
declare function SetPedComponent_20Flag(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x934298353F8068EE`. */
declare function SetPedComponent_2aFlag(entity: AmericasmEntity, p1: number): void;

/** Native `0x575318448FBD32EA`. */
declare function SetPedComponent_3bMode(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x40BE3B9CE6EC01B3`. */
declare function SetPedConfigFlag(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xEB91589DF2AD15B8`. */
declare function SetPedControllerFlag(entity: AmericasmEntity, p1: number): void;

/** Native `0x6943D1B100141A55`. */
declare function SetPedCrimeListMembership(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean
): void;

/** Native `0x0212658FF8DA5B33`. */
declare function SetPedCurrentWeaponVisible(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): void;

/** Native `0xFE57F85A8AD78DFE`. */
declare function SetPedDamageCleanliness(entity: AmericasmEntity, p1: number): void;

/** Native `0xC5B50052BEC39389`. */
declare function SetPedDefensiveAreaDirection(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean
): void;

/** Native `0x7EBB327E03C24663`. */
declare function SetPedDefensiveAreaVolume(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x9BF4C613E7ABDE83`. */
declare function SetPedDefensiveSphereAttachedToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: boolean,
  p5: boolean
): void;

/** Native `0x20E10293D13ADD21`. */
declare function SetPedDensityMultiplierThisFrame(p0: number): void;

/** Native `0xD557018F55A58131`. */
declare function SetPedDesiredHeading(entity: AmericasmEntity, p1: number): void;

/** Native `0x13334B63760A1852`. */
declare function SetPedDesiredLocoMotionType(entity: AmericasmEntity, p1: number): void;

/** Native `0x8E96ED3AE167D537`. */
declare function SetPedDesiredMoveBlendRatio(entity: AmericasmEntity, p1: number): void;

/** Native `0x9985AF28452D5CEE`. */
declare function SetPedDesiresGroup(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x7E61DEB7D20A1709`. */
declare function SetPedDistractionProfile(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xFF803F19DF75E777`. */
declare function SetPedDropsInventoryWeapon(
  entity: AmericasmEntity,
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p3: boolean
): void;

/** Native `0xA4FB052CBF9330AA`. */
declare function SetPedDrunkness(entity: AmericasmEntity, p1: boolean, p2: number): void;

/** Native `0x904A2993EA9F3327`. */
declare function SetPedEmissiveScale(entity: AmericasmEntity, p1: number): void;

/** Native `0x5ED52756653A880A`. */
declare function SetPedFiringPattern(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x495269F5600BB849`. */
declare function SetPedGravity(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x139430C3F4224726`. */
declare function SetPedGroupMemberPassengerIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0xDC4745A9D456E737`. */
declare function SetPedHeadshotDamageMultiplier(entity: AmericasmEntity, p1: number): void;

/** Native `0xFC4BC5C80947D031`. */
declare function SetPedHealthConfig(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x307E45B8298490C4`. */
declare function SetPedIncapacitationFlags(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xBB571B3FB0D89FC1`. */
declare function SetPedIndexedComponentFlagBit_2(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x3E81CFC1C0233E07`. */
declare function SetPedIndexedComponentFloat(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x494358BE0455E1F9`. */
declare function SetPedInfiniteAmmoClip(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF8EFA055DB37D109`. */
declare function SetPedInteractionPersonality(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x61E3F9C208A4F29D`. */
declare function SetPedIntoVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x2291AF73CC59F274`. */
declare function SetPedIsIgnoredByAutoOpenDoors(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF043FD1068E2C789`. */
declare function SetPedKeepTask(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF3E72068519FFBED`. */
declare function SetPedLassoHogtieFlag(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x0E8BD0B87E6522A1`. */
declare function SetPedLawBehaviour(entity: AmericasmEntity, p1: number): void;

/** Native `0x900601423C690A47`. */
declare function SetPedLegIkMode(entity: AmericasmEntity, p1: number): void;

/** Native `0xB0CBE62C0A09C873`. */
declare function SetPedMaxHealth(entity: AmericasmEntity, p1: number): void;

/** Native `0xBD882D146BFE0D2D`. */
declare function SetPedMaxMoveBlendRatio(entity: AmericasmEntity, p1: number): void;

/** Native `0xF99DEEC2BC37AE96`. */
declare function SetPedMaxTimeInWater(entity: AmericasmEntity, p1: number): void;

/** Native `0xD7261ADD945BD73A`. */
declare function SetPedMaxTimeUnderwater(entity: AmericasmEntity, p1: number): void;

/** Native `0xC8E38BF83B750BDF`. */
declare function SetPedMeleeAction(entity: AmericasmEntity, hash: number | string): boolean;

/** Native `0x797B3E4A563769F1`. */
declare function SetPedMoney(entity: AmericasmEntity, p1: number): void;

/** Native `0x5AF5C62EF7A407F0`. */
declare function SetPedMoveRateOverride(entity: AmericasmEntity, p1: number): void;

/** Native `0xBCFAC802777927C5`. */
declare function SetPedOffTransportSeat(entity: AmericasmEntity, p1: number): void;

/** Native `0x52D2DBC84749BCF1`. */
declare function SetPedPersonality(entity: AmericasmEntity, hash: number | string): void;

/** Native `0x58A512C26B26B40E`. */
declare function SetPedPlaysHeadOnHornAnimWhenDiesInVehicle(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x703C39E53E856B33`. */
declare function SetPedRagdollBoneScale(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number
): void;

/** Native `0xAE786617524C0DF9`. */
declare function SetPedRelationshipGroupDefaultHash(
  entity: AmericasmEntity,
  hash: number | string
): void;

/** Native `0x7D62226D37F58B53`. */
declare function SetPedRelationshipGroupHash(entity: AmericasmEntity, hash: number | string): void;

/** Native `0xA57AD1B55EB4E1D8`. */
declare function SetPedScriptFlagInBank_628(entity: AmericasmEntity, p1: number): void;

/** Native `0x66F8AD239EB25FDD`. */
declare function SetPedShootRate(entity: AmericasmEntity, p1: number): void;

/** Native `0xBFE6D77B08B1ECB0`. */
declare function SetPedShouldIgnoreAvoidanceVolumes(entity: AmericasmEntity, p1: number): void;

/** Native `0x81C4E1157FDF6D4F`. */
declare function SetPedShouldPlayCombatScenarioExit(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x1F7B846F1396CA14`. */
declare function SetPedShouldPlayDirectedNormalScenarioExit(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): boolean;

/** Native `0x13CCE58F11127050`. */
declare function SetPedShouldPlayFleeScenarioExit(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0xADDBC5CF0E3FC5AC`. */
declare function SetPedShouldPlayImmediateScenarioExit(entity: AmericasmEntity): void;

/** Native `0xB0D524675C56D663`. */
declare function SetPedShouldPlayNormalScenarioExit(entity: AmericasmEntity): void;

/** Native `0x6D68EE83B9C7FCBD`. */
declare function SetPedShouldPlayQuickScenarioExit(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): boolean;

/** Native `0x4B82B05DFBDE3A99`. */
declare function SetPedSideFlags(entity: AmericasmEntity, p1: number): void;

/** Native `0x8C68B7FB62CEAE5C`. */
declare function SetPedSphereDefensiveArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean
): void;

/** Native `0xA69C82E0D84FBFA0`. */
declare function SetPedSweat(entity: AmericasmEntity, p1: number): void;

/** Native `0x67DC25B5F8FC46F8`. */
declare function SetPedTargetLossResponse(entity: AmericasmEntity, p1: number): void;

/** Native `0xB6B00B5C2A0CCECA`. */
declare function SetPedTaskDeFlag_1c0(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xAA6EFD3E734DAAC3`. */
declare function SetPedUpperBodyDamageOnly(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x8D7698A948F860B3`. */
declare function SetPedUseTransportSeatPreference(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x1F04AC9828A5330A`. */
declare function SetPedUsingActionMode(entity: AmericasmEntity, p1: boolean, p2: number): void;

/** Native `0xD7E6EB2F7F2ABEB3`. */
declare function SetPedVehicleComponentFlagBit_4(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xDBD39D942FA529E0`. */
declare function SetPedVoiceVolume(entity: AmericasmEntity, p1: number): void;

/** Native `0xA3F368F3981DE533`. */
declare function SetPedWeaponAttachPointVisibility(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x8F175D3406300A44`. */
declare function SetPedWetnessAmount(entity: AmericasmEntity, p1: number): void;

/** Native `0xF84ACFE64AB7A1B6`. */
declare function SetPedWetnessEnabledThisFrame(entity: AmericasmEntity): void;

/** Native `0x2DA8E55FBB349BB8`. */
declare function SetPedWetnessHeight(entity: AmericasmEntity, p1: number): void;

/** Native `0x12E2F421D207632D`. */
declare function SetPerscharOutfit(hash: number | string, hash2: number | string): void;

/** Native `0x513A2986E7829A0C`. */
declare function SetPerscharSchedule(hash: number | string, p1: number): void;

/** Native `0x27AF2B2CB362AC7B`. */
declare function SetPetrolLevelFraction(entity: AmericasmEntity, p1: number): void;

/** Native `0x0DE5F3C56D17809F`. */
declare function SetPickupNotLootable(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x109F8E3B535BA223`. */
declare function SetPlayerCanPickupHat(p0: number, p1: boolean): void;

/** Native `0xD7A5B49889717E51`. */
declare function SetPlayerDeadEyeAuraByHash(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string
): void;

/** Native `0x1AC032FA6C0B6635`. */
declare function SetPlayerDefenseTypeModifier(p0: number, p1: number, p2: number): void;

/** Native `0x514D02F02A033E99`. */
declare function SetPlayerForcedAim(
  p0: number,
  p1: boolean,
  entity: AmericasmEntity,
  p3: number,
  p4: boolean,
  p5: boolean
): void;

/** Native `0xEAC984ABE6E8C3C0`. */
declare function SetPlayerGreetDisabledForPed(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): void;

/** Native `0x920468BD6B92B932`. */
declare function SetPlayerHasDiscoveredCharacterNameSp(
  p0: number,
  p1: number,
  hash: number | string,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x14308F2177663DBB`. */
declare function SetPlayerHealthRechargeMultiplier(p0: number, p1: number): void;

/** Native `0x04319582B1596E77`. */
declare function SetPlayerLocalAccuracyFloorModifier(p0: number, p1: number): void;

/** Native `0x895CEAF912BFC7FF`. */
declare function SetPlayerModel(p0: number, hash: number | string, p2: boolean): void;

/** Native `0x7E33202D1FBB8210`. */
declare function SetPlayerSimulateAiming(p0: number, p1: boolean): void;

/** Native `0xC13AA2AD9E8B21B2`. */
declare function SetPlayerSwitchOutro(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0xBFE18CFD29956BE0`. */
declare function SetPlayerTargetingMode(p0: number, p1: boolean): void;

/** Native `0x3CDC5451252F7504`. */
declare function SetPoliceIgnorePlayer(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xC8DA141170B917D8`. */
declare function SetPopControlSphereThisFrame(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number
): void;

/** Native `0x0D0F4AF9CC1C3939`. */
declare function SetPositionForNullConvPed(
  p0: number,
  p1: number,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x988D727BD996A138`. */
declare function SetRagdollBlockingFlags(entity: AmericasmEntity, p1: number): void;

/** Native `0xD97CF029E6C203FA`. */
declare function SetRain(p0: number): void;

/** Native `0xB1C924780BB2BB92`. */
declare function SetRandomBoats(p0: boolean): void;

/** Native `0x817D5675EEA93911`. */
declare function SetRandomTrains(p0: boolean): void;

/** Native `0x6F1E15F3E06E2BBB`. */
declare function SetRandomVehicleDensityMultiplierThisFrame(p0: number): void;

/** Native `0x1354C38D91A58041`. */
declare function SetRandomWeatherType(p0: boolean, p1: boolean): void;

/** Native `0xC8A5C85240DA1476`. */
declare function SetRelationshipBetweenGroups(
  p0: number,
  hash: number | string,
  hash2: number | string
): void;

/** Native `0x72B764C3DFEE0542`. */
declare function SetRelationshipGroupAffectsWantedLevel(hash: number | string, p1: boolean): void;

/** Native `0x0AA5AD4EC65D03A5`. */
declare function SetRemovePedNetworked(entity: AmericasmEntity, p1: number): void;

/** Native `0x9154773266DA1224`. */
declare function SetScenarioGroupEnabledHash(hash: number | string, p1: boolean): void;

/** Native `0x5E3FC76785AA9EBC`. */
declare function SetScenarioPedDensityMultiplierThisFrame(p0: number): void;

/** Native `0xFB06C111111B7D6C`. */
declare function SetScenarioPointActive(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x3DEEA2CBA50E6493`. */
declare function SetScenarioPointFlag(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x0B980F3A6C922340`. */
declare function SetScriptContextFlag(p0: number, p1: boolean): void;

/** Native `0xE7B4FE10ADC1E3B8`. */
declare function SetScriptControlOverrideFlag(p0: unknown, p1: unknown, p2: boolean): void;

/** Native `0xE374C7EB303387C6`. */
declare function SetScriptGfxDrawOrder(p0: number): void;

/** Native `0x1739EA0648CE27FD`. */
declare function SetScriptPlacementKey(p0: number, p1: number): void;

/** Native `0x4ADBA08B32C26691`. */
declare function SetScriptPlaybackPedParticipant(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity
): void;

/** Native `0xA029C510F280295A`. */
declare function SetScriptSpeechOption(p0: number, p1: number, p2: boolean): void;

/** Native `0x9837C9E1AF8DC5EA`. */
declare function SetScriptWithNameHashAsNoLongerNeeded(hash: number | string): void;

/** Native `0xD9020AF1FD9C13AF`. */
declare function SetScriptedAnimSeatOffset(entity: AmericasmEntity, p1: number): void;

/** Native `0x5BE1B518A738F30C`. */
declare function SetSequenceToRepeat(p0: number, p1: number): void;

/** Native `0x4C0C8FDC23977D64`. */
declare function SetShowInfoCard(p0: number, p1: boolean): void;

/** Native `0x04D0F85B323D4C0B`. */
declare function SetSirenBypassMpDriverCheck(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x4691430DE010F97C`. */
declare function SetSirenWithNoDriver(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xF0738B2F5AC37282`. */
declare function SetSkidmarkRangeScale(p0: number): void;

/** Native `0x5FA523DCFF45CCC2`. */
declare function SetSpecialAbilityType(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x097595D7B800F25D`. */
declare function SetSpecialFlightModeRatio(entity: AmericasmEntity, p1: number): void;

/** Native `0x45F42D03FD7184C4`. */
declare function SetStagedPedFlag(entity: AmericasmEntity): void;

/** Native `0x7A276DB410A5C2DD`. */
declare function SetStaminaDepletionMultiplier(entity: AmericasmEntity, p1: number): void;

/** Native `0xC5754B5BCBA36066`. */
declare function SetStaminaRechargeMultiplier(entity: AmericasmEntity, p1: number): void;

/** Native `0x089D534D7DCD0C82`. */
declare function SetStreamedTxdAsNoLongerNeeded(p0: unknown): void;

/** Native `0x58B086DFD377A745`. */
declare function SetStuntJumpsCanTrigger(p0: boolean): void;

/** Native `0xC9F2CE183399A553`. */
declare function SetTaskVehicleChaseBehaviorFlag(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/** Native `0x5341B1229C649BD0`. */
declare function SetTaskVehicleChaseIdealPursuitDistance(entity: AmericasmEntity, p1: number): void;

/** Native `0xD72A98A81AAF321E`. */
declare function SetTextRenderId(p0: number): void;

/** Native `0x860915E7CDEAC891`. */
declare function SetThisScriptCanBePaused(p0: boolean): void;

/** Native `0x0D120D5EBD49A211`. */
declare function SetThisThreadPriority(p0: number): void;

/** Native `0xAF7AB7A9697D509F`. */
declare function SetTimeScale(p0: number): void;

/** Native `0x3AB3C0C80248B363`. */
declare function SetTimecycleModifierStrength(p0: number): void;

/** Native `0x46EC379F8C4906F8`. */
declare function SetTotalPedDamageFromAi(entity: AmericasmEntity, p1: number): void;

/** Native `0xBFB2B0D309025C2B`. */
declare function SetTrackedPointInfo(p0: number, x: number, y: number, z: number, p2: number): void;

/** Native `0x169486C3FEFDE14D`. */
declare function SetTrainCruiseSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x866F7F5FF81D1DE1`. */
declare function SetTrainDestructionEnabled(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x88B978908781BCB8`. */
declare function SetTrainLeaveStation(entity: AmericasmEntity): void;

/** Native `0x0833504420459440`. */
declare function SetTrainSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x55E0FF6EBE7D3FC8`. */
declare function SetTrainStopsForStations(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x99464807E038E5FF`. */
declare function SetTransformRateForAnimation(entity: AmericasmEntity, p1: number): void;

/** Native `0xDF26AA2B44938F80`. */
declare function SetTransitionOutOfTimecycleModifier(p0: number): void;

/** Native `0x0B7E27F3006D85F6`. */
declare function SetTransitionTimecycleModifier(p0: number, p1: number): void;

/** Native `0xD9CCAFF54577E7DE`. */
declare function SetTransportConfigFlag(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xF407B85AD006F6F0`. */
declare function SetVehHasNormalRadio(entity: AmericasmEntity): void;

/** Native `0x313396396BBC68B5`. */
declare function SetVehicleActAsIfHasSirenOn(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x17DF6BE4854EEE0A`. */
declare function SetVehicleActAsIfHighSpeedForFragSmashing(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0xCEE10C4718B0D4AD`. */
declare function SetVehicleActiveDuringPlayback(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x10F7701F2CDFDC59`. */
declare function SetVehicleActiveForPedNavigation(entity: AmericasmEntity, p1: number): void;

/** Native `0x0598EEF1F76C2504`. */
declare function SetVehicleAiCanUseExclusiveSeats(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xAF1B44ADE11A2AB3`. */
declare function SetVehicleAlarm(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x957CF746EDBF17A6`. */
declare function SetVehicleAllowHomingMissleLockon(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x330984446DA4D737`. */
declare function SetVehicleAllowHomingMissleLockonSynced(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0xE326BD21AFECAB6A`. */
declare function SetVehicleAutomaticallyAttaches(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/** Native `0x0D73985FAA33551B`. */
declare function SetVehicleBodyHealth(entity: AmericasmEntity, p1: number): void;

/** Native `0x59D3075D3CDA5945`. */
declare function SetVehicleBurnout(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x4BB523E9FADAB45F`. */
declare function SetVehicleCanBeTargetted(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x1BB2A2C634077DA9`. */
declare function SetVehicleCanBeUsedByFleeingPeds(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x17EEABE3B407ECE5`. */
declare function SetVehicleCanBeVisiblyDamaged(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x4B9B99EE3A1262A6`. */
declare function SetVehicleCanBreak(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xAD41E5E73182066B`. */
declare function SetVehicleCheatPowerIncrease(entity: AmericasmEntity, p1: number): void;

/** Native `0x54C380911DBA2857`. */
declare function SetVehicleComponentByte_3c00(entity: AmericasmEntity, p1: number): void;

/** Native `0x13832A0BA744C884`. */
declare function SetVehicleConversationsPersist(p0: boolean, p1: boolean, p2: boolean): void;

/** Native `0x03D84ECC9F9C8B14`. */
declare function SetVehicleDensityMultiplierThisFrame(p0: number): void;

/** Native `0x116EA2F58A73CB9F`. */
declare function SetVehicleDirtLevel(entity: AmericasmEntity, p1: number): void;

/** Native `0x5E39287F699930DF`. */
declare function SetVehicleDoorBroken(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x457EB1302A80EF14`. */
declare function SetVehicleDoorControl(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x14CED5C3F9075DFD`. */
declare function SetVehicleDoorLatched(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x5B98DBEDAAF31C6D`. */
declare function SetVehicleDoorOpen(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0xE02F15F695C3DB46`. */
declare function SetVehicleDoorShut(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0xF8A2AA2669087595`. */
declare function SetVehicleDoorsLocked(entity: AmericasmEntity, p1: number): void;

/** Native `0x56B70723DC7E6882`. */
declare function SetVehicleDoorsLockedForAllPlayers(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x047290F0CA65715E`. */
declare function SetVehicleDoorsLockedForPlayer(
  p0: unknown,
  p1: unknown,
  p2: unknown,
  p3: boolean
): void;

/** Native `0xA4EE0DA55B00329B`. */
declare function SetVehicleDoorsShut(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x58E3D977B71B3EC8`. */
declare function SetVehicleEngineCanDegrade(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x74B9AB107423A466`. */
declare function SetVehicleEngineHealth(entity: AmericasmEntity, p1: number): void;

/** Native `0x3465D18749B305EB`. */
declare function SetVehicleEngineOn(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): void;

/** Native `0xC46B9C49394640ED`. */
declare function SetVehicleExclusiveDriver(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x989E1E5C5BFD6C63`. */
declare function SetVehicleExplodesOnHighExplosionDamage(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x562E51A9867EED7D`. */
declare function SetVehicleFixed(entity: AmericasmEntity): void;

/** Native `0x60ED09180606D50B`. */
declare function SetVehicleForwardSpeed(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x080B82B65DBB2DCF`. */
declare function SetVehicleFrictionOverride(entity: AmericasmEntity, p1: number): void;

/** Native `0x9408EC238C9C66B2`. */
declare function SetVehicleFullbeam(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x588ADBCC60B33179`. */
declare function SetVehicleGravity(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x3B1668EF6E41AE51`. */
declare function SetVehicleHandbrake(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x12C6863A44A5C057`. */
declare function SetVehicleHasBeenOwnedByPlayer(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xA8F21F3C1960BF50`. */
declare function SetVehicleHasMutedSirens(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x5BA55E03DADDAC37`. */
declare function SetVehicleHasStrongAxles(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xFD75FA0D36FC7AA1`. */
declare function SetVehicleHasUnbreakableLights(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x1AD3930C68CFA872`. */
declare function SetVehicleIndexedComponentValue_230(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): void;

/** Native `0x1561A233A564614A`. */
declare function SetVehicleIndicatorLights(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x6A33BF09560E28AE`. */
declare function SetVehicleIndividualDoorsLocked(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): void;

/** Native `0x02AFE25D3E7BD0BF`. */
declare function SetVehicleInfluencesWantedLevel(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x0A0EB658A09199B2`. */
declare function SetVehicleInteriorlight(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x93A7DA1AAB7FF2C7`. */
declare function SetVehicleIsConsideredByPlayer(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x8B9E8081D61EC556`. */
declare function SetVehicleIsRacing(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x200DA36593CD037E`. */
declare function SetVehicleIsStolen(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x17C5DC7CEAB64580`. */
declare function SetVehicleKeepEngineOnWhenAbandoned(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD5CB7CBD91099B78`. */
declare function SetVehicleLightMultiplier(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x6AD351829D60F5F1`. */
declare function SetVehicleLights(entity: AmericasmEntity, p1: number): void;

/** Native `0x79114035708A6BE3`. */
declare function SetVehicleLimitSpeedWhenPlayerInactive(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x615133F0A0A1D4E4`. */
declare function SetVehicleLodMultiplier(entity: AmericasmEntity, p1: number): void;

/** Native `0xD264EE6C33562751`. */
declare function SetVehicleMaxSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x3A33F4F946FA55EE`. */
declare function SetVehicleModKit(entity: AmericasmEntity, p1: number): void;

/** Native `0x7991D342A806DA20`. */
declare function SetVehicleModelIsSuppressed(hash: number | string, p1: boolean): void;

/** Native `0x9B34CD75B2EA1B68`. */
declare function SetVehicleMudLevel(entity: AmericasmEntity, p1: number): void;

/** Native `0xA654094DF6368F51`. */
declare function SetVehicleNotStealableAmbiently(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xFE1F80AD8D9CCCDA`. */
declare function SetVehicleOnGroundProperly(
  entity: AmericasmEntity,
  p1: boolean,
  p2: number,
  p3: boolean
): boolean;

/** Native `0x6F3C6EA75E7D4D13`. */
declare function SetVehicleOutOfControl(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  entity2: AmericasmEntity
): void;

/** Native `0x1C4136B3954D6E71`. */
declare function SetVehiclePetrolTankHealth(entity: AmericasmEntity, p1: number): void;

/** Native `0x70E8DE0B9AD8EDB8`. */
declare function SetVehicleProvidesCover(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x29FD7AC33D19D987`. */
declare function SetVehicleRoadLinkForced(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): void;

/** Native `0x9329D1192BF3BB2D`. */
declare function SetVehicleScriptFlagByIndex(entity: AmericasmEntity, p1: number): void;

/** Native `0x99A4C19248641873`. */
declare function SetVehicleShootAtTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x1F7F88DEDC5C5479`. */
declare function SetVehicleStaysFrozenWhenCleanedUp(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x1611B03C7B2551EE`. */
declare function SetVehicleSteerBias(entity: AmericasmEntity, p1: number): void;

/** Native `0xB7AF8A9837B1EC7B`. */
declare function SetVehicleStopInstantlyWhenPlayerInactive(
  entity: AmericasmEntity,
  p1: boolean
): void;

/** Native `0x36077FC254CEAAEA`. */
declare function SetVehicleStrong(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x7EBEF0D1E7E88C8D`. */
declare function SetVehicleTyreBurst(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: number
): void;

/** Native `0xE96DF8FD94B93678`. */
declare function SetVehicleTyreFixed(entity: AmericasmEntity, p1: number): void;

/** Native `0xCAEF901A142F5B16`. */
declare function SetVehicleTyresCanBurst(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x8EC5D56B9177B454`. */
declare function SetVehicleUndriveable(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9042E078A5544F60`. */
declare function SetVehicleWetLevel(entity: AmericasmEntity, p1: number): void;

/** Native `0xFD8A04887C6EC83B`. */
declare function SetVehicleWheelsCanBreak(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x8654434E3B9D386C`. */
declare function SetVehicleWheelsCanBreakOffWhenBlowUp(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9EA3CC21ABE47A89`. */
declare function SetVolumeCoords(p0: number, x: number, y: number, z: number): boolean;

/** Native `0xE4A90FBE5F830E4D`. */
declare function SetVolumeRotation(p0: number, x: number, y: number, z: number): boolean;

/** Native `0x3BF81DC25B916742`. */
declare function SetVolumeScale(p0: number, x: number, y: number, z: number): boolean;

/** Native `0xC556D3E2BE065033`. */
declare function SetWaitForCollisionsBeforeProbe(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x6A7ECA88BD1256CE`. */
declare function SetWantedLevelDifficulty(entity: AmericasmEntity, p1: number): void;

/** Native `0xFDF2CBC60573BE17`. */
declare function SetWaypointOff(): void;

/** Native `0x01F6A4A5A6E8B0E5`. */
declare function SetWeatherType(
  hash: number | string,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: number,
  p5: boolean,
  p6: boolean
): void;

/** Native `0x247EEB5028B53208`. */
declare function SetWeatherTypeFrozen(p0: boolean): void;

/** Native `0x8FB505306D7A104C`. */
declare function SetWheelieEnabled(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x7439640C669C97E5`. */
declare function SetWhistleConfigForPed(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0xA0A82DD5D52BBF6E`. */
declare function SetWindDirection(p0: number): void;

/** Native `0x23FB56602FF3D27D`. */
declare function SetWindSpeed(p0: number): void;

/** Native `0x2FAF2B180658430A`. */
declare function ShakeCam(p0: number, p1: number, p2: number): void;

/** Native `0x5C4C3EF3514BE106`. */
declare function ShakeCinematicCam(p0: number, p1: number): void;

/** Native `0xAFADFAD6264CE4B9`. */
declare function ShakeGameplayCam(p0: number, p1: number): void;

/** Native `0x389F90D37989AB34`. */
declare function ShootSingleBulletBetweenCoords(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: boolean,
  hash: number | string,
  entity: AmericasmEntity,
  p6: boolean,
  p7: number,
  p8: boolean
): void;

/** Native `0xF485D0741C588BD1`. */
declare function ShootSingleBulletBetweenCoordsIgnoreEntity(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: boolean,
  hash: number | string,
  entity: AmericasmEntity,
  p6: boolean,
  p7: number,
  p8: boolean,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity
): void;

/** Native `0x8BF8F9B5401A8A91`. */
declare function ShootSingleBulletBetweenCoordsIgnoreEntityNew(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: boolean,
  hash: number | string,
  entity: AmericasmEntity,
  p6: boolean,
  p7: number,
  entity2: AmericasmEntity,
  p9: boolean,
  p10: boolean,
  p11: boolean,
  entity3: AmericasmEntity
): void;

/** Native `0xEAAB194FB3A80D82`. */
declare function ShootTriggerAtCoords(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: number,
  p4: number,
  p5: number
): AmericasmEntity;

/** Native `0xFCB571B66B36854D`. */
declare function ShouldUseMetricMeasurements(): boolean;

/** Native `0x45ADEEF5A743238A`. */
declare function ShouldUseMetricMeasurements_2(): boolean;

/** Native `0x8A4554B000B550CD`. */
declare function ShouldUseMetricTemperature(): boolean;

/** Native `0x1247A15D70DBEA80`. */
declare function ShouldUseMetricWeight(): boolean;

/** Native `0xCBA0BB22FE8830DF`. */
declare function ShouldUse_24HourClock(): boolean;

/** Native `0xBB8C275AF34A2E1E`. */
declare function ShowObjectiveText(p0: unknown): void;

/** Native `0x7779252003E86281`. */
declare function ShutdownLoadingScreen(): void;

/** Native `0xBDD3BCAA05F3F9C3`. */
declare function SimulatePlayerInputGait(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean
): void;

/** Native `0x547C02B702A44CA5`. */
declare function SimulatedRouteCreate(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number
): number;

/** Native `0x04D9119AB6F82F1B`. */
declare function SimulatedRouteDelete(p0: number): void;

/** Native `0x7280A1F49A57E694`. */
declare function SimulatedRouteExists(p0: number): boolean;

/** Native `0x6111FBB121476EE9`. */
declare function SimulatedRouteGetEta(p0: number): number;

/** Native `0xC3486628DBF6EAFB`. */
declare function SimulatedRouteIsLoaded(p0: number): boolean;

/** Native `0x71D163DA92244226`. */
declare function SkipRadioForward(): void;

/** Native `0xAB0EAE71BC5183FC`. */
declare function SkipTimeInPlaybackRecordedVehicle(entity: AmericasmEntity, p1: number): void;

/** Native `0x859E14FF699C0194`. */
declare function SkipToNextScriptedConversationLine(p0: number): void;

/** Native `0x6E20D1C36CF323AE`. */
declare function SmashVehicleWindow(entity: AmericasmEntity, p1: number): void;

/** Native `0x6B8D5607011B5ABA`. */
declare function SpawnpointsCancelSearch(): void;

/** Native `0x73BB503D59CA3EE4`. */
declare function SpawnpointsGetNumSearchResults(): number;

/** Native `0x380A916FD7F381C5`. */
declare function SpawnpointsGetSearchResult(p0: number): [vector3, vector3, vector3];

/** Native `0x69FFE0A1C398AF96`. */
declare function SpawnpointsIsSearchActive(): boolean;

/** Native `0xCD5AC2445A790414`. */
declare function SpawnpointsIsSearchComplete(): boolean;

/** Native `0x57F5E86D0BBA2172`. */
declare function SpawnpointsIsSearchFailed(): boolean;

/** Native `0x6F52AD9BD206FC73`. */
declare function SpawnpointsStartSearch(
  x: number,
  y: number,
  z: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number
): void;

/** Native `0xD4EA5753445EBFF9`. */
declare function SpecialAbilitySetActivate(entity: AmericasmEntity, p1: number): void;

/** Native `0x10FE878A519C8447`. */
declare function SpecialAbilitySetDisabled(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x5BB297DD3B238BE7`. */
declare function StartEntityFire(entity: AmericasmEntity, p1: number, p2: number, p3: number): void;

/** Native `0x5CE1AA79C886F927`. */
declare function StartExpensiveSynchronousShapeTestLosProbe(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  entity: AmericasmEntity,
  p4: number
): number;

/** Native `0xAFB0FFCEB90DB929`. */
declare function StartPetrolTrailDecals(p0: number, p1: number): void;

/** Native `0xA12259A42077DD3A`. */
declare function StartPlayerTeleport(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: boolean,
  p7: boolean,
  p8: boolean
): void;

/** Native `0xFBAFC777947C9E81`. */
declare function StartScriptFire(
  x: number,
  y: number,
  z: number,
  p1: number,
  text: string,
  p3: number,
  p4: number
): number;

/** Native `0x3BBFE2E701B99E9D`. */
declare function StartShapeTestBox(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number,
  p3: number,
  p4: number,
  entity: AmericasmEntity,
  p6: number
): number;

/** Native `0x7075537FD7A862E4`. */
declare function StartShapeTestCapsule(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: number,
  entity: AmericasmEntity,
  p5: number
): number;

/** Native `0xC22B06F181160A27`. */
declare function StartShapeTestLosProbe(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  entity: AmericasmEntity,
  p4: number
): number;

/** Native `0xF608CDCF55A4837C`. */
declare function StartShapeTestSweptSphere(
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p2: number,
  p3: number,
  entity: AmericasmEntity,
  p5: number
): number;

/** Native `0xCD98285EC4AEF8CA`. */
declare function StatIdSetBool(p0: boolean, p1: boolean): boolean;

/** Native `0xA9D50FC8EDC2D109`. */
declare function StatIsPlayerVehicleAboveOcean(): boolean;

/** Native `0x4877AC4CC9AA6EB7`. */
declare function StopAllScriptedConversions(p0: boolean, p1: boolean, p2: boolean): void;

/** Native `0x2DC73A2E11F7366D`. */
declare function StopAnimPlayback(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x2BF15FF56800C95E`. */
declare function StopAnimTask(entity: AmericasmEntity, p1: number, p2: number, p3: number): void;

/** Native `0x2A7CF556B27DD496`. */
declare function StopBinkMovie(p0: number): void;

/** Native `0x0225E7D183F9CCF4`. */
declare function StopBringingVehicleToHalt(entity: AmericasmEntity): void;

/** Native `0xCA838E0E35E4CF5C`. */
declare function StopCamPointing(p0: number): void;

/** Native `0x8F99EB4F48733B4B`. */
declare function StopCamShaking(p0: number, p1: boolean): void;

/** Native `0xA1732372C73E95CF`. */
declare function StopControlShake(p0: number): void;

/** Native `0x907E26F2862D0F19`. */
declare function StopCurrentPlayingSpeech(entity: AmericasmEntity, p1: number): void;

/** Native `0x79216EA6879A6E26`. */
declare function StopEntityAnim(entity: AmericasmEntity, p1: number, p2: number, p3: number): void;

/** Native `0x3BF3E1677C6F8AE2`. */
declare function StopEntityFire(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x42BDE8F724C70DB8`. */
declare function StopFireInRange(x: number, y: number, z: number, p1: number): void;

/** Native `0x6F049A061F21BC2D`. */
declare function StopGameplayCamShaking(p0: boolean): void;

/** Native `0xF774ECC4DD68F0C5`. */
declare function StopParticleFxLooped(p0: number, p1: boolean): void;

/** Native `0x528B413D75A2E3E8`. */
declare function StopPlaybackRecordedVehicle(entity: AmericasmEntity): void;

/** Native `0xB99FE417F7A7479E`. */
declare function StopPlayerTeleport(): void;

/** Native `0x30F1AEAC73838008`. */
declare function StopRenderingScriptCamsUsingCatchUp(
  p0: boolean,
  p1: number,
  p2: number,
  p3: boolean
): void;

/** Native `0xACBAA14528621104`. */
declare function StopScriptedConversation(p0: number, p1: boolean, p2: boolean): number;

/** Native `0x329EE9EE5730DA8C`. */
declare function SubmitKeyedScriptFieldReference(p0: number, p1: unknown): void;

/** Native `0x2A828C7687AE881B`. */
declare function SuppressCrimeThisFrame(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x2D3301DFFC5A2B99`. */
declare function SuppressNeonsOnVehicle(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xB1B1B1967B66B052`. */
declare function SuppressShockingEventsNextFrame(): void;

/** Native `0x6780E0C26C46C5C8`. */
declare function TaskAchieveHeading(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0xD0373A9A68626CC8`. */
declare function TaskAnimalAlerted(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0xE87A8D4E0C465875`. */
declare function TaskArrestPed(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xC94D0C0D7C403E07`. */
declare function TaskBark(entity: AmericasmEntity, entity2: AmericasmEntity, p2: boolean): void;

/** Native `0x7C8340831AC2E852`. */
declare function TaskBoardVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0xED8319C0EA379FEC`. */
declare function TaskBoatMission(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  entity4: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p5: number,
  p6: number,
  hash: number | string,
  p8: number,
  p9: number
): void;

/** Native `0x0CA3380A0F4B08A6`. */
declare function TaskCarriable(
  entity: AmericasmEntity,
  hash: number | string,
  entity2: AmericasmEntity,
  hash2: number | string,
  p4: number
): void;

/** Native `0xCE2E6E826A593B95`. */
declare function TaskClearDefensiveArea(entity: AmericasmEntity): void;

/** Native `0x4E646976F07FB0E2`. */
declare function TaskClearLookAt(entity: AmericasmEntity): void;

/** Native `0xBCAEED0E7626033D`. */
declare function TaskClimb(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xD7A5C7EB49367806`. */
declare function TaskClimbLadder(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean,
  p4: number,
  p5: boolean,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x30660C9711C55BEB`. */
declare function TaskCombatAnimalChargePed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: unknown,
  p3: boolean
): void;

/** Native `0x8499F169069F0C2A`. */
declare function TaskCombatAnimalWarn(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x5D642A687E7D4A9E`. */
declare function TaskCombatHatedTargets(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number
): void;

/** Native `0xF8453B7B0E991B7B`. */
declare function TaskCombatPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  hash: number | string,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0x20A33A96C5D5DF8E`. */
declare function TaskConfront(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x716F71EAC14E0161`. */
declare function TaskCower(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: number
): void;

/** Native `0x4A5BE6D558397AB4`. */
declare function TaskDisembarkVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0xD88C5E8ED0750F17`. */
declare function TaskDriveBy(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p4: number,
  p5: number,
  p6: boolean,
  hash: number | string
): void;

/** Native `0x679453DC5EB4A040`. */
declare function TaskDuck(entity: AmericasmEntity, p1: number): void;

/** Native `0xF9BD99BB3DCD64FD`. */
declare function TaskEnterAnimScene(entity: AmericasmEntity, p1: number): number;

/** Native `0xB92F63573DF1AF55`. */
declare function TaskEnterVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0x4B46DD8D806C96E5`. */
declare function TaskEveryoneLeaveVehicle(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x40B49B1BA7BD7DB7`. */
declare function TaskFleeCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number
): void;

/** Native `0x82DA150AC6F1F496`. */
declare function TaskFleeCoordVia(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: unknown
): void;

/** Native `0x9202831602BAE8A5`. */
declare function TaskFleePed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number
): void;

/** Native `0xEF1B30E2A7FD1F06`. */
declare function TaskFleePedVia(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: unknown
): void;

/** Native `0xA5C3D6831795AC84`. */
declare function TaskFlyAway(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0x6258DFBD29303D2A`. */
declare function TaskFlyToCoord(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number,
  p3: boolean,
  p4: boolean
): void;

/** Native `0x404713338D66876C`. */
declare function TaskFlyingCircle(
  entity: AmericasmEntity,
  p1: number,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number
): void;

/** Native `0xB1BB46ECEA2C5862`. */
declare function TaskFollowNavMeshToCoord(entity: AmericasmEntity, p1: number): void;

/** Native `0xCA847381CFB51BD1`. */
declare function TaskFollowToOffsetOfEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: number,
  p6: boolean,
  p7: boolean,
  p8: boolean,
  p9: boolean,
  p10: boolean
): void;

/** Native `0xCE08AD99DBE913D0`. */
declare function TaskForceFireAtEntityWhileAiming(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: boolean
): void;

/** Native `0x0010E854B0FA91E5`. */
declare function TaskForceMotionState(
  entity: AmericasmEntity,
  hash: number | string,
  p2: boolean
): void;

/** Native `0x1FBF2ED19E1C9F48`. */
declare function TaskGoStraightToCoordRelativeToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0xE14CCE035AAAB87F`. */
declare function TaskGoToCoordAndAimAtHatedEntitiesNearCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  hash: number | string
): void;

/** Native `0x8705C177A43BB734`. */
declare function TaskGoToCoordAnyMeans(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  entity2: AmericasmEntity,
  p4: boolean,
  hash: number | string,
  p6: number
): void;

/** Native `0x3024E436E22BA061`. */
declare function TaskGoToCoordAnyMeansExtraParams(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  entity2: AmericasmEntity,
  p4: boolean,
  hash: number | string,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: number
): void;

/** Native `0xACE584FD471329E0`. */
declare function TaskGoToCoordAnyMeansExtraParamsWithCruiseSpeed(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  entity2: AmericasmEntity,
  p4: boolean,
  hash: number | string,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: number,
  p11: number,
  text: string
): void;

/** Native `0xC7A4753FEECEA54C`. */
declare function TaskGoToCoordWhileAimingAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  hash: number | string,
  entity2: AmericasmEntity
): void;

/** Native `0x14F2E77D95F8EDBA`. */
declare function TaskGoToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x48C6231AFB8FE7CD`. */
declare function TaskGoToEntityWhileAimingAtCoord(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  hash: number | string
): void;

/** Native `0x021421D81C64B00B`. */
declare function TaskGotoEntityOffset(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number
): void;

/** Native `0x310515848865D005`. */
declare function TaskGrapple(p0: number): number;

/** Native `0x420677642D5DF811`. */
declare function TaskGuardAssignedDefensiveArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x8D1C034BB5A75B85`. */
declare function TaskGuardCurrentPosition(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean
): void;

/** Native `0x89453293E0364CC6`. */
declare function TaskGuardDefensiveArea(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0x865806EF0D154CE6`. */
declare function TaskHandsUp(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity,
  p3: number,
  p4: number
): void;

/** Native `0xC72F525F537C4E24`. */
declare function TaskHeliChase(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x785D414B252FD61E`. */
declare function TaskHeliMission(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  entity4: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: number,
  p11: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number
): void;

/** Native `0xE88E5D776CC533E5`. */
declare function TaskIntimidated_2(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: boolean,
  p7: boolean
): boolean;

/** Native `0xF2D80404A37AEBAB`. */
declare function TaskInvestigate(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: unknown,
  p3: number
): void;

/** Native `0xFB1F984EF51BF79E`. */
declare function TaskJump(entity: AmericasmEntity, p1: boolean): void;

/** Native `0xEC828DAB6EF7CEFC`. */
declare function TaskJump_2(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  entity2: AmericasmEntity
): void;

/** Native `0xF5B6A5D706FBD80F`. */
declare function TaskKnockedOut(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x1E908484004ADF5C`. */
declare function TaskKnockedOutSetDuration(entity: AmericasmEntity, p1: number): void;

/** Native `0x3CE6C12574E0209C`. */
declare function TaskKnockedOutSetTuning(entity: AmericasmEntity, p1: number): void;

/** Native `0xC090DDB8AFB2AB20`. */
declare function TaskLeaveAnyVehicle(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x5B6F41FD2C24319E`. */
declare function TaskLeaveVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  entity3: AmericasmEntity,
  p4: unknown,
  p5: number
): void;

/** Native `0x4C72E4F5B7D3662F`. */
declare function TaskMelee(p0: unknown): number;

/** Native `0xEEA36FAE7FABEB0A`. */
declare function TaskMoveToPedWithParams(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: unknown,
  p4: number,
  p5: number,
  entity3: AmericasmEntity
): void;

/** Native `0x152651B84D5E9BBB`. */
declare function TaskMoveWhileAimingAtEntity(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  entity2: AmericasmEntity,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  hash: number | string,
  entity3: AmericasmEntity
): void;

/** Native `0x5B775F9D69A86E56`. */
declare function TaskOpenVehicleDoor(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x68117E542D0E3AC3`. */
declare function TaskParachute(entity: AmericasmEntity, p1: boolean, p2: boolean): void;

/** Native `0x4F356FBD18C5D992`. */
declare function TaskPause(entity: AmericasmEntity, p1: number): void;

/** Native `0x26F275C4A545C679`. */
declare function TaskPerformSequence(entity: AmericasmEntity, p1: number): void;

/** Native `0x8CFDCB0F76DDE4E9`. */
declare function TaskPerformSequenceFromProgress(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x6291CF62B03F5079`. */
declare function TaskPerformSequence_2(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x42763C27BC6E8FF3`. */
declare function TaskPersistentCharacter(entity: AmericasmEntity): void;

/** Native `0xAB17C477DC8FC32E`. */
declare function TaskPlaneMission(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  entity4: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  x2: number,
  y2: number,
  z2: number,
  x3: number,
  y3: number,
  z3: number
): void;

/** Native `0xBF6EE7295731A94A`. */
declare function TaskPlaneTaxi(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p4: number
): void;

/** Native `0x77F8B2C300962D33`. */
declare function TaskPlantBomb(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0xA3F46D34A1C2DB17`. */
declare function TaskPolice(entity: AmericasmEntity, p1: boolean): boolean;

/** Native `0x941E0131BE8DC6C1`. */
declare function TaskPutPedDirectlyIntoCover(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: number,
  p5: boolean,
  p6: boolean,
  p7: number,
  p8: boolean,
  p9: boolean,
  p10: boolean
): void;

/** Native `0x460656842075A7AA`. */
declare function TaskPutPedDirectlyIntoCoverFromCoords(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p5: number,
  p6: boolean,
  p7: unknown,
  p8: boolean,
  p9: boolean,
  p10: number,
  p11: boolean,
  p12: boolean,
  p13: boolean
): void;

/** Native `0x776285A45FA0C0DF`. */
declare function TaskPutPedDirectlyIntoGrapple(p0: number): void;

/** Native `0x789001C6E3932EB5`. */
declare function TaskPutPedDirectlyIntoMelee(p0: number): void;

/** Native `0xED06E9B6F696C4FC`. */
declare function TaskRappelFromHeli(entity: AmericasmEntity, p1: number): void;

/** Native `0x6DF1E48F3B3CD3CE`. */
declare function TaskReact(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  hash: number | string,
  p4: number,
  p5: number,
  p6: number
): void;

/** Native `0xA94632D29D2D6E90`. */
declare function TaskReloadWeapon(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x9773DF5B7280D59C`. */
declare function TaskSeekClearLosToEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x677CE2966F2DEA9E`. */
declare function TaskSetBlockingOfNonTemporaryEvents(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x74AD565B6CC3F9AE`. */
declare function TaskSetSphereDefensiveArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0x27C7F9A4BADBE634`. */
declare function TaskShockingEventReact(entity: AmericasmEntity, p1: number, p2: boolean): void;

/** Native `0x4259BC148557FDF6`. */
declare function TaskShuffleToNextVehicleSeat(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x1AC94F5F9FE8C930`. */
declare function TaskSkyDive(entity: AmericasmEntity, p1: boolean): void;

/** Native `0x126CE6A66E641EC1`. */
declare function TaskStandStill(entity: AmericasmEntity, p1: number): void;

/** Native `0xCB50C32EB2E09E03`. */
declare function TaskStartScenarioAtPosition(
  entity: AmericasmEntity,
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: boolean,
  p6: boolean,
  p7: number,
  p8: number,
  p9: boolean
): void;

/** Native `0xEDD6EAB0ADB4ABC9`. */
declare function TaskStartScenarioInPlaceHash(
  entity: AmericasmEntity,
  hash: number | string,
  p2: number,
  p3: boolean,
  hash2: number | string,
  p5: number,
  p6: boolean
): void;

/** Native `0xD3102DEA56E81C60`. */
declare function TaskStartScenarioInPlace_2(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  text: string,
  p3: number,
  p4: boolean,
  p5: number,
  p6: boolean
): void;

/** Native `0xF53C7A8EE2256CF5`. */
declare function TaskTurnPedToFaceCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0xEEACAC53A52DC2BF`. */
declare function TaskTurnPedToFaceEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/** Native `0x2422C90D7BE86BE6`. */
declare function TaskTurnToFaceClosestPed(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0x818FD74C6025E4C2`. */
declare function TaskUseNearestScenarioChainToCoord(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: boolean
): void;

/** Native `0x9991D4F1CDD40215`. */
declare function TaskUseNearestScenarioToCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: boolean,
  p7: boolean
): void;

/** Native `0xC094893CA71D1F0D`. */
declare function TaskUseNearestScenarioToCoordWarp(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: boolean,
  p7: boolean
): void;

/** Native `0xB4957DE3332519CD`. */
declare function TaskUseScenarioPoint(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  hash: number | string,
  p7: boolean,
  p8: number,
  p9: boolean,
  p10: boolean
): void;

/** Native `0x143AE814E2EDA7EB`. */
declare function TaskVehicleAddNextDestination(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0x07BB43F0BB83E161`. */
declare function TaskVehicleAimAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0xD4F74F681BE77AA6`. */
declare function TaskVehicleAimAtPed(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xFC9C4CACC3F7571C`. */
declare function TaskVehicleChase(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x9A6288581D5D55D0`. */
declare function TaskVehicleDriveToCoord(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  hash: number | string,
  p6: number,
  p7: number,
  p8: number
): void;

/** Native `0x04EFA25D0FEF70FE`. */
declare function TaskVehicleDriveToCoord_2(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number
): void;

/** Native `0xEBCABA7C80DBE5F2`. */
declare function TaskVehicleDriveToDestination(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  hash: number | string,
  p5: number,
  p6: number,
  p7: number,
  p8: boolean,
  p9: boolean
): void;

/** Native `0x2C331D45C6EF8C46`. */
declare function TaskVehicleDriveToDestination_2(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  hash: number | string,
  p4: number,
  p5: number,
  p6: number
): void;

/** Native `0xE17418369ADB5767`. */
declare function TaskVehicleDriveToPoint_2(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  hash: number | string
): void;

/** Native `0x62CC82FFB7FEBD6A`. */
declare function TaskVehicleDriveWander(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  hash: number | string,
  p4: boolean
): void;

/** Native `0xA0CFDBFFF0591B48`. */
declare function TaskVehicleEscort(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  p3: number,
  p4: number,
  hash: number | string,
  p6: number
): void;

/** Native `0xF9D91C4903ABA560`. */
declare function TaskVehicleFollow(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  p3: number,
  hash: number | string,
  p5: number,
  p6: boolean
): void;

/** Native `0xC3101D11E6A5114E`. */
declare function TaskVehicleGotoNavmesh(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  hash: number | string,
  p5: number
): void;

/** Native `0x10C943219A6BD81F`. */
declare function TaskVehicleMission(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  p3: number,
  p4: number,
  hash: number | string,
  p6: number,
  p7: number,
  p8: boolean
): void;

/** Native `0x88CE073C0F50DF55`. */
declare function TaskVehicleMissionCoorsTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  hash: number | string,
  p6: number,
  p7: number,
  p8: boolean
): void;

/** Native `0x0EA29A856BABAD72`. */
declare function TaskVehicleMissionPedTarget(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  entity3: AmericasmEntity,
  p3: number,
  p4: number,
  hash: number | string,
  p6: number,
  p7: number,
  p8: boolean
): void;

/** Native `0x9715C8B1F0C1CB16`. */
declare function TaskVehiclePark(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number,
  p5: number,
  p6: boolean
): void;

/** Native `0x2C636492AE6F8691`. */
declare function TaskVehicleShootAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0x778DEB27EF54EF84`. */
declare function TaskVehicleShootAtPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0x4CC61ED63BD62311`. */
declare function TaskVehicleTempAction(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number,
  p3: number
): void;

/** Native `0xE197A706FB530538`. */
declare function TaskWalkAway(entity: AmericasmEntity, entity2: AmericasmEntity): void;

/** Native `0xF78CE8CD753892EB`. */
declare function TaskWanderAndConverseWithPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x5C5F0CEA1FABCB93`. */
declare function TaskWanderInArea(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: number,
  p4: number,
  p5: boolean
): void;

/** Native `0x884D7BDB6025E978`. */
declare function TaskWanderInVolume(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number,
  p4: boolean
): void;

/** Native `0xD8B095E444631F88`. */
declare function TaskWanderStandard(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x74380FC4AD815C24`. */
declare function TaskWanderSwim(entity: AmericasmEntity, p1: number): void;

/** Native `0xEE3A097B6582F6EB`. */
declare function TaskWarpPedIntoVehicle(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: number
): void;

/** Native `0xBF15E5AD7812AD51`. */
declare function TerminateThread(p0: number): void;

/** Native `0xE1CEBD1DD4CBAE05`. */
declare function TestVerticalProbeAgainstAllWater(
  x: number,
  y: number,
  z: number,
  p1: number
): [number, vector3];

/** Native `0xB256518B77DAB261`. */
declare function TextBlockDelete(p0: number): void;

/** Native `0xDBAB40D05DCF1C47`. */
declare function TextBlockIsLoaded(p0: number): boolean;

/** Native `0x0AEFBBF666EBA88C`. */
declare function TextBlockRequest(p0: number): boolean;

/** Native `0x38D4FA96D7A2C93A`. */
declare function TimeSincePedLastShot(entity: AmericasmEntity): number;

/** Native `0xD4EBCC4AF61C873A`. */
declare function TogglePlayerPedFlinch(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): void;

/** Native `0x868063AAEC38E430`. */
declare function TrackVehicleVisibility(entity: AmericasmEntity): void;

/** Native `0x4B2BD70BFA29E6A0`. */
declare function TriggerMusicEventWithHash(hash: number | string): boolean;

/** Native `0xC3203F118D22BCD0`. */
declare function TriggerSonarBlip(hash: number | string, p1: number, p2: number, p3: number): void;

/** Native `0x5A3B2836F385DD76`. */
declare function TriggerSonarBlipOnEntity(
  hash: number | string,
  entity: AmericasmEntity,
  p2: number
): void;

/** Native `0x9CA33D4D301EDD13`. */
declare function TriggerTrainWhistle(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: boolean
): void;

/** Native `0x530F84B8F3334ACC`. */
declare function TryGetContextPlacementByKeys(
  p0: number,
  p1: number,
  p2: unknown,
  p3: unknown
): boolean;

/** Native `0x584C4944E94361AA`. */
declare function TryRegisterAnimScene(p0: number, p1: number): boolean;

/** Native `0x7FD1CCEAE434BF6D`. */
declare function Ui3dsceneClearPatchedData(): void;

/** Native `0xBEBD6CD59F6ACA73`. */
declare function UiPromptClearHorizontalOrientation(p0: number): void;

/** Native `0xD3C7B04C517B3A11`. */
declare function UiPromptContextSetPoint(p0: number, x: number, y: number, z: number): void;

/** Native `0x48835B97F38E7FFE`. */
declare function UiPromptContextSetRadius(p0: number, p1: number): void;

/** Native `0x998BDC41B2EF8BF9`. */
declare function UiPromptContextSetVolume(p0: number, entity: AmericasmEntity): void;

/** Native `0xB2EC30A6FF121772`. */
declare function UiPromptDelete(p0: number): void;

/** Native `0xBF10F9E81F09A0F9`. */
declare function UiPromptHasHoldModeCompleted(p0: number): boolean;

/** Native `0x4A7480D7F2FF1220`. */
declare function UiPromptIsEnabled(p0: number): boolean;

/** Native `0xE2C0533AD878339E`. */
declare function UiPromptIsJustPressed(p0: number): boolean;

/** Native `0xFF799680DE19F1DC`. */
declare function UiPromptIsPressed(p0: number): boolean;

/** Native `0x22EA7656CB8B9604`. */
declare function UiPromptIsValid(p0: number): boolean;

/** Native `0xA5AE6BE6FB06821B`. */
declare function UiPromptRegisterBegin(): number;

/** Native `0x5DD527460855D969`. */
declare function UiPromptRegisterEnd(p0: number): void;

/** Native `0x7C34F150A9A3E31E`. */
declare function UiPromptSetAllowedAction(p0: number, hash: number | string): void;

/** Native `0x1D1E7FC0A9F1892A`. */
declare function UiPromptSetAttribute(p0: number, p1: number, p2: boolean): void;

/** Native `0x6B5F7DA74ACAD48B`. */
declare function UiPromptSetControlAction(p0: number, hash: number | string): number;

/** Native `0xC59CF2DE75F04B2F`. */
declare function UiPromptSetEnabled(p0: number, p1: boolean): void;

/** Native `0xC83EBA29C316CD18`. */
declare function UiPromptSetHoldAutoFillMode(p0: number, p1: number, p2: number): void;

/** Native `0x14D07D2E15A330B1`. */
declare function UiPromptSetHoldIndefinitelyMode(p0: number): void;

/** Native `0x833997FE93C6A782`. */
declare function UiPromptSetMashAutoFillMode(p0: number, p1: number, p2: number): void;

/** Native `0xED8D8D8B8499176C`. */
declare function UiPromptSetMashIndefinitelyMode(p0: number): void;

/** Native `0x742C3E39CD208D62`. */
declare function UiPromptSetMashManualMode(
  p0: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/** Native `0x80464BCE82C6C3DB`. */
declare function UiPromptSetMashManualModeDecaySpeed(p0: number, p1: number): void;

/** Native `0x9FC957AA5F2E2863`. */
declare function UiPromptSetMashManualModeIncreasePerPress(p0: number, p1: number): void;

/** Native `0x67A7D3D6A9244D90`. */
declare function UiPromptSetMashManualModePressedGrowthSpeed(p0: number, p1: number): void;

/** Native `0xF8E3808E209BDC40`. */
declare function UiPromptSetMashMode(p0: number, p1: number): void;

/** Native `0xA105860A32E4200E`. */
declare function UiPromptSetMashWithResistanceMode(
  p0: number,
  p1: number,
  p2: number,
  p3: number
): void;

/** Native `0xAE2ABD89EB8C2C50`. */
declare function UiPromptSetPressedTimedMode(p0: number, p1: number): void;

/** Native `0x2F2E9D7635DB0AD7`. */
declare function UiPromptSetPriority(p0: number, p1: number): void;

/** Native `0x14DD376A26BA6EA8`. */
declare function UiPromptSetRegisterHorizontalOrientation(): number;

/** Native `0x04C2DA7E85418F6A`. */
declare function UiPromptSetRotateMode(p0: number, p1: number, p2: number): void;

/** Native `0x66888BE43399A986`. */
declare function UiPromptSetStandardMode(p0: number, p1: number): void;

/** Native `0x38C599AA7891B5CA`. */
declare function UiPromptSetTransportMode(p0: number, p1: number): void;

/** Native `0x6406DC4E0B5A3BAF`. */
declare function UiPromptSetType(p0: number, p1: number): void;

/** Native `0xF70580D33A0BD711`. */
declare function UiPromptSetUrgentPulsingEnabled(p0: number, p1: boolean): void;

/** Native `0x021F8A118EDEA533`. */
declare function UiPromptSetVisible(p0: number, p1: boolean): void;

/** Native `0xD884BE07200F2BE8`. */
declare function UilogClearCachedObjective(): void;

/** Native `0x2138E9FF1666FAAD`. */
declare function UilogPrintCachedObjective(p0: number): void;

/** Native `0x707803B098BF90D3`. */
declare function UncuffPed(entity: AmericasmEntity): void;

/** Native `0x6C6C9CD486741BC3`. */
declare function UnloadCameraDataDict(p0: number): void;

/** Native `0xF99FAF219940E681`. */
declare function UnlockIsLootable(p0: number, hash: number | string): boolean;

/** Native `0x855B62159BBE9945`. */
declare function UnlockIsNew(p0: number, hash: number | string): boolean;

/** Native `0x49FBF18A3B499F38`. */
declare function UnlockIsUnlocked(hash: number | string, p1: number): boolean;

/** Native `0x8A50F6947A775EB4`. */
declare function UnlockIsVisible(hash: number | string, p1: number): boolean;

/** Native `0xE8643D5FAC8C2171`. */
declare function UnlockMinimapAngle(): void;

/** Native `0xDB74D23E4E9A5483`. */
declare function UnlockMissionNewsStory(p0: number): void;

/** Native `0x7EB09FAAF802E5F4`. */
declare function UnpinInterior(p0: number): void;

/** Native `0xC812A8A62D46387A`. */
declare function UnpinMapEntity(p0: number): void;

/** Native `0x82DF070BC4BF6B97`. */
declare function UnregisterEntityCallback(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity
): void;

/** Native `0xE742272164C8B8F5`. */
declare function UnregisterEntityCallbackChannel_2(
  entity: AmericasmEntity,
  p1: number,
  entity2: AmericasmEntity
): void;

/** Native `0x859AE38E82B18F59`. */
declare function UnreserveAmbientPeds(p0: number): void;

/** Native `0xC0D6F978EF6166C8`. */
declare function UpdateNavmeshBlockingObject(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: number,
  p4: number
): void;

/** Native `0x726EE0B6994E3488`. */
declare function UpdatePedWoundEffect(entity: AmericasmEntity, p1: number): void;

/** Native `0x8D34043E3C6231B9`. */
declare function UpdatePlayerTeleport(p0: number, p1: boolean): boolean;

/** Native `0x876C37CB56703502`. */
declare function UpdateTaskHandsUpDuration(entity: AmericasmEntity, p1: number): void;

/** Native `0x2018D503E01EC7B9`. */
declare function UpdateTaskSweepAimPosition(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/** Native `0xAE2EBD5AE0226149`. */
declare function UseFootstepScriptSweeteners(
  entity: AmericasmEntity,
  p1: number,
  hash: number | string
): void;

/** Native `0x3DCB22ED5EF24F80`. */
declare function UseParticleFxAsset(p0: number): void;

/** Native `0x94EF6A4AA5CAC471`. */
declare function UseWaypointRecordingAsAssistedMovementRoute(
  p0: number,
  p1: boolean,
  p2: number,
  p3: number,
  p4: boolean,
  p5: boolean,
  p6: boolean
): void;

/** Native `0xE74F4F76B292CF54`. */
declare function VehicleWaypointPlaybackGetIsPaused(entity: AmericasmEntity): boolean;

/** Native `0x1F5BCE28EDE0FA6C`. */
declare function VehicleWaypointPlaybackOverrideSpeed(entity: AmericasmEntity, p1: number): void;

/** Native `0x8C99943A75B1953C`. */
declare function VehicleWaypointPlaybackPause(entity: AmericasmEntity): void;

/** Native `0x87C62B6D23FB0355`. */
declare function VehicleWaypointPlaybackResume(entity: AmericasmEntity): void;

/** Native `0x2D7B769CA314DA58`. */
declare function VehicleWaypointPlaybackUseDefaultSpeed(entity: AmericasmEntity): void;

/** Native `0x9260B80BE1CB2C3A`. */
declare function ViAttachBinkMovieToEntity(p0: number, entity: AmericasmEntity): void;

/** Native `0x8C63A2329E25363C`. */
declare function ViChargeSpecialAbility(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean,
  p4: boolean
): void;

/** Native `0xB5D931480F975EE7`. */
declare function ViCreateObjectAsync(
  p0: unknown,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean,
  p4: unknown,
  p5: boolean,
  p6: boolean,
  p7: number,
  p8: unknown,
  p9: number
): number;

/** Native `0x62D7F2A8EC299D67`. */
declare function ViCreateObjectAsyncV2(
  p0: unknown,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  p3: boolean,
  p4: unknown,
  p5: boolean,
  p6: number,
  p7: unknown,
  p8: number
): number;

/** Native `0x84FAC91ED5FE7B56`. */
declare function ViCreatePedAsync(
  p0: unknown,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: unknown,
  p7: unknown,
  p8: number,
  p9: boolean,
  entity: AmericasmEntity,
  p11: number
): number;

/** Native `0x0565F19B487129C6`. */
declare function ViCreatePedAsyncV2(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: unknown,
  p7: boolean,
  p8: number,
  p9: unknown,
  p10: number
): number;

/** Native `0x2871A7B6560A108E`. */
declare function ViCreatePedAsyncV3(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: unknown,
  p7: boolean,
  p8: number,
  p9: unknown,
  p10: number
): number;

/** Native `0xCF902F3C2A90438D`. */
declare function ViCreatePedAsyncV4(
  p0: number,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: unknown,
  p7: boolean,
  p8: number,
  p9: unknown,
  p10: number
): number;

/** Native `0xC3A8018F37C83A00`. */
declare function ViCreatePedFromModelAsync(
  p0: unknown,
  x: number,
  y: number,
  z: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: unknown,
  p6: unknown,
  p7: number,
  p8: boolean,
  entity: AmericasmEntity,
  p10: number
): number;

/** Native `0xC66E5C39D8F38065`. */
declare function ViCreatePedInsideVehicleAsync(
  entity: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  p6: unknown,
  p7: number
): number;

/** Native `0x38DF8677F06E106C`. */
declare function ViCreatePropAsync(
  p0: number,
  x: number,
  y: number,
  z: number,
  x2: number,
  y2: number,
  z2: number,
  p3: boolean,
  p4: unknown,
  p5: number
): number;

/** Native `0x369B62E9F091CA37`. */
declare function ViCreateWorldItemAsync(
  p0: unknown,
  p1: unknown,
  p2: unknown,
  p3: unknown,
  p4: unknown,
  p5: unknown,
  p6: unknown,
  p7: unknown,
  p8: unknown,
  p9: unknown,
  p10: unknown,
  p11: unknown,
  p12: unknown,
  p13: unknown,
  p14: unknown,
  p15: unknown,
  p16: unknown,
  p17: unknown,
  p18: unknown,
  p19: number
): number;

/** Native `0xCF71285B5BAF0D63`. */
declare function ViDoesTextBlockExist(p0: number): boolean;

/** Native `0x9F47B86CD5A28148`. */
declare function ViDrawSpriteByKey(
  p0: unknown,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: number,
  p11: number,
  p12: number,
  p13: number,
  p14: number
): void;

/** Native `0x8D4DB9B0A2CE7065`. */
declare function ViDrawSpriteWithUv(
  p0: unknown,
  p1: unknown,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: number,
  p11: number,
  p12: number,
  p13: number,
  p14: number
): void;

/** Native `0xFBAEC2554BC03245`. */
declare function ViFillPlayerSpecialAbilityPart(
  entity: AmericasmEntity,
  p1: number,
  p2: number
): void;

/** Native `0xF77F6F37AB9B41BA`. */
declare function ViGetAreaCoords(p0: number): vector3;

/** Native `0x0435B9DE747F9CE2`. */
declare function ViGetBinkMovieState(p0: number): number;

/** Native `0xED1BC94D87027417`. */
declare function ViGetClockEpochSeconds(): number;

/** Native `0x27306B56B7FA2D4E`. */
declare function ViGetEntityBonePositionPacked(entity: AmericasmEntity, p1: number): vector3;

/** Native `0x8A0D044446E8FB87`. */
declare function ViGetPedVital(entity: AmericasmEntity, p1: number): number;

/** Native `0x9B2B5774602469A3`. */
declare function ViGetPedVitalMax(entity: AmericasmEntity, p1: number): number;

/** Native `0xE14D40F7F7B2B95D`. */
declare function ViGetPerscharCharacterHash(entity: AmericasmEntity): number;

/** Native `0xCFF4391AEED220A9`. */
declare function ViGetPersistentCharacter(hash: number | string): AmericasmEntity;

/** Native `0x6BB683FC651CCE47`. */
declare function ViGetPlayerCharacterHash(p0: number): number;

/** Native `0xCB46515410D66217`. */
declare function ViGetPlayerSpecialAbilityAmount(entity: AmericasmEntity, p1: number): number;

/** Native `0x4696A1E656B0C1F5`. */
declare function ViGetPlayersLastVehicleB(): AmericasmEntity;

/** Native `0x2C024B662D58A645`. */
declare function ViGetScriptAreaByName(p0: number): number;

/** Native `0x131BB29DFA1DB33C`. */
declare function ViGetScriptArrayByName(hash: number | string): number;

/** Native `0xA74F3E653F07CF97`. */
declare function ViGetScriptArrayElementByName(hash: number | string, p1: number): number;

/** Native `0xD7871DF8F0309F1A`. */
declare function ViGetScriptArrayLengthByName(hash: number | string): number;

/** Native `0x35AC71F2B30D834B`. */
declare function ViGetScriptEntityByName(hash: number | string): AmericasmEntity;

/** Native `0x56681708268EE031`. */
declare function ViGetScriptIndexByName(hash: number | string): number;

/** Native `0x3A50DE2EA1CAA9DD`. */
declare function ViGetScriptPerscharByName(hash: number | string): AmericasmEntity;

/** Native `0x50B831D1E99F53A5`. */
declare function ViGetScriptPropByName(hash: number | string): AmericasmEntity;

/** Native `0xEB4FCC8E8A932C82`. */
declare function ViGetScriptVehicleByName(hash: number | string): AmericasmEntity;

/** Native `0xDA47D31E9BE29968`. */
declare function ViGetSecondaryPlayerPed(): AmericasmEntity;

/** Native `0x6123E19EF13A5583`. */
declare function ViHasPedProfileLoaded(p0: number): boolean;

/** Native `0x2E7315027B8AAD03`. */
declare function ViIsPedUsable(entity: AmericasmEntity, p1: number): boolean;

/** Native `0x0EC7D28323E8FF56`. */
declare function ViIsPointInArea(p0: number, x: number, y: number, z: number): boolean;

/** Native `0x635B9DBEC306DF1D`. */
declare function ViNotifyScriptFieldChanged(p0: unknown): void;

/** Native `0x3980B5AE465105CB`. */
declare function ViPinMapEntity(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: number
): number;

/** Native `0x88C97E5E37D82C5F`. */
declare function ViRaisePlayerWantedLevel(entity: AmericasmEntity, p1: number): void;

/** Native `0xEF18DF7F60B7E66F`. */
declare function ViReleaseAudioObject(p0: number): void;

/** Native `0x4FFB01E04EA762C6`. */
declare function ViReleaseAudioObjectSet(p0: number): void;

/** Native `0xEA1371159A8FA03D`. */
declare function ViReleaseMixerScene(p0: number): void;

/** Native `0xDD9CFCED8AC3AD81`. */
declare function ViReleaseMixerSceneSet(p0: number): void;

/** Native `0xFA3EA7E79BDE845D`. */
declare function ViReleasePedProfile(hash: number | string): void;

/** Native `0x91076E7ED67819C1`. */
declare function ViReleasePropSet(p0: number): void;

/** Native `0x06400395719392FD`. */
declare function ViReleaseSound(p0: number): void;

/** Native `0x8CEF1452C8BFAFA2`. */
declare function ViReleaseSoundSet(p0: number): void;

/** Native `0x8D3BF9249A7145EE`. */
declare function ViRequestModelAsync(p0: unknown, p1: unknown, p2: number): number;

/** Native `0x0D705C30D6E46F42`. */
declare function ViRequestPedOutfitAsync(
  entity: AmericasmEntity,
  p1: number,
  p2: unknown,
  p3: number
): number;

/** Native `0xDF53BC95D788C9F5`. */
declare function ViRequestPedProfile(hash: number | string): void;

/** Native `0x7C6958A17E7DE0FA`. */
declare function ViRequestPtfxAssetAsync(p0: number, p1: unknown, p2: number): number;

/** Native `0x5C6F8422C801AE63`. */
declare function ViResetPlayerSpecialAbility(entity: AmericasmEntity, p1: number): void;

/** Native `0xB385BE27CFC70B7A`. */
declare function ViSetEntityBinkMovie(entity: AmericasmEntity, p1: number, p2: number): boolean;

/** Native `0xE309B60C1D5C5EFE`. */
declare function ViSetMapEntityBinkMovie(p0: number, p1: number, p2: number): boolean;

/** Native `0x8355B9036B837360`. */
declare function ViSetModelBinkMovie(p0: unknown, p1: number, p2: number): boolean;

/** Native `0xC3357AF4A6E5DEC9`. */
declare function ViSetPedVital(entity: AmericasmEntity, p1: number, p2: number): void;

/** Native `0x9C8B8128C3FA0054`. */
declare function ViSetScriptEntityByName(hash: number | string, entity: AmericasmEntity): boolean;

/** Native `0x81A8462CE17BB2C0`. */
declare function ViSetScriptPropByName(hash: number | string, entity: AmericasmEntity): boolean;

/** Native `0x926D3FF8C25A2A61`. */
declare function ViSetScriptVehicleByName(hash: number | string, entity: AmericasmEntity): boolean;

/** Native `0xA0A1CFBB9A79C349`. */
declare function ViSwitchPlayerCharacterAsync(
  hash: number | string,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: unknown,
  p5: number
): number;

/** Native `0x44C88ED01F49E127`. */
declare function WarpPedOutOfVehicle(entity: AmericasmEntity): void;

/** Native `0x588E4FFF067FF55E`. */
declare function WasPedKilledByStealth(entity: AmericasmEntity): boolean;

/** Native `0xC638CB8380F71D9F`. */
declare function WasPedKilledByTakedown(entity: AmericasmEntity): boolean;

/** Native `0x153112DE9E89808C`. */
declare function WasPedKnockedOut(entity: AmericasmEntity): boolean;

/** Native `0x1F007AA6EE4B663E`. */
declare function WasPedSkeletonUpdated(entity: AmericasmEntity): boolean;

/** Native `0x4DBA312A4981EA48`. */
declare function WashDecalsFromVehicle(entity: AmericasmEntity, p1: number): void;

/** Native `0xA46CA2766B1A6B7D`. */
declare function WashDecalsInRange(x: number, y: number, z: number, p1: number, p2: number): void;

/** Native `0x4D39395F74FBE457`. */
declare function WaterOverrideSetStrength(p0: number): void;

/** Native `0xF2C2773992B8F9D5`. */
declare function WaypointPlaybackGetIsAiming(entity: AmericasmEntity): boolean;

/** Native `0x2BC0FE348FEC8A58`. */
declare function WaypointPlaybackGetIsPaused(entity: AmericasmEntity): boolean;

/** Native `0x0587717A8282D4B8`. */
declare function WaypointPlaybackOverrideSpeed(
  entity: AmericasmEntity,
  p1: number,
  p2: boolean,
  p3: number,
  p4: boolean
): void;

/** Native `0x55F9012AF0CBDAB9`. */
declare function WaypointPlaybackPause(
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): void;

/** Native `0xB3AB82D2DBB08F37`. */
declare function WaypointPlaybackResume(
  entity: AmericasmEntity,
  p1: boolean,
  p2: number,
  p3: number
): void;

/** Native `0x83C662D6DF1CCF6C`. */
declare function WaypointPlaybackStartAimingAtPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: number
): void;

/** Native `0x3362498EFA85DA30`. */
declare function WaypointPlaybackStartShootingAtCoord(
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number,
  p2: boolean,
  hash: number | string,
  p4: number
): void;

/** Native `0xE3EE692DB50BA708`. */
declare function WaypointPlaybackStartShootingAtEntity(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  hash: number | string,
  p4: number
): void;

/** Native `0xF07C6F2318F45846`. */
declare function WaypointPlaybackStartShootingAtPed(
  entity: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  hash: number | string,
  p4: number
): void;

/** Native `0x14471D15B8105FBF`. */
declare function WaypointPlaybackStopAimingOrShooting(entity: AmericasmEntity): void;

/** Native `0x4ED2F7FF9A6627CB`. */
declare function WaypointPlaybackUseDefaultSpeed(entity: AmericasmEntity): void;

/** Native `0xF7E0789049D65D67`. */
declare function WaypointRecordingGetClosestWaypoint(
  p0: number,
  x: number,
  y: number,
  z: number,
  p3: number,
  p4: number
): [boolean, number];

/** Native `0xA36F4C9ED04768BF`. */
declare function WaypointRecordingGetCoord(p0: number, p1: number): [boolean, vector3];

/** Native `0xFE5F8DCBACBCACD3`. */
declare function WaypointRecordingGetNumPoints(p0: number): [boolean, number];

/** Native `0x43CC5356FFA9DD51`. */
declare function WaypointRecordingGetSpeedAtPoint(p0: number, p1: number): number;

/** Native `0x6C00D67ECAB9054D`. */
declare function WouldEntityBeOccluded(
  hash: number | string,
  x: number,
  y: number,
  z: number,
  p2: boolean
): boolean;
