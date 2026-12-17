/// <reference types="./functions" />

/*
 * Named game natives. Names, signatures and descriptions come from https://americasm.tech/api.
 * Data: NativeDB, CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/), changed.
 *
 * The americasm-compat-fivem resource installs these globals; without it they are nil at runtime.
 */

/** An entity for natives: a handle that a native returned, or a number such as a ped id. */
type AmericasmEntity = number | AmericasmEntityHandle;

// Audio

/**
 * Activate audio slowmo mode.
 *
 * Native `0x45D148872FEFFA2D`.
 * @param mode Which mode to use.
 */
declare function ActivateAudioSlowmoMode(this: void, mode: number): void;

/**
 * Add entity to audio mix group.
 *
 * Native `0x6601767FEAC68C54`.
 * @param entity The entity: a ped, vehicle or object.
 * @param groupName The group name. Takes a number: a text name becomes 0.
 * @param p2 Decimal number. What it does is not known yet.
 */
declare function AddEntityToAudioMixGroup(
  this: void,
  entity: AmericasmEntity,
  groupName: number,
  p2: number
): void;

/**
 * Attach bink audio to entity.
 *
 * Native `0x48A2E72C85A0662A`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function AttachBinkAudioToEntity(
  this: void,
  i0: number,
  entity: AmericasmEntity,
  i2: number
): void;

/**
 * Audio is music playing.
 *
 * Native `0xB01105C17BA003C5`.
 */
declare function AudioIsMusicPlaying(this: void): boolean;

/**
 * Clear script speech option.
 *
 * Native `0x920E2B0799F57078`. Its name is unconfirmed.
 * @param optionIndex Which option to use.
 */
declare function ClearScriptSpeechOption(this: void, optionIndex: number): void;

/**
 * Deactivate audio slowmo mode.
 *
 * Native `0x4CD9D3A92239CA2A`.
 * @param mode Which mode to use.
 */
declare function DeactivateAudioSlowmoMode(this: void, mode: number): void;

/**
 * Gets the ambient voice name hash.
 *
 * Native `0xAB0564C417F0A05F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetAmbientVoiceNameHash(this: void, ped: AmericasmEntity): number;

/**
 * Gets the music playtime.
 *
 * Native `0x3BEBAF84185F2DC2`.
 */
declare function GetMusicPlaytime(this: void): number;

/**
 * Gets the num unlocked radio stations.
 *
 * Native `0xAF1FE2180E9DF134`.
 */
declare function GetNumUnlockedRadioStations(this: void): number;

/**
 * Gets the radio station name.
 *
 * Native `0xFB9357464D7135EA`.
 * @param radioStation Index of the radio station.
 */
declare function GetRadioStationName(this: void, radioStation: number): number;

/**
 * Is ambient speech playing? Returns `true` or `false`.
 *
 * Native `0x66F840526F8D374B`.
 * @param ped The ped (a person or animal).
 */
declare function IsAmbientSpeechPlaying(this: void, ped: AmericasmEntity): boolean;

/**
 * Is any speech playing? Returns `true` or `false`.
 *
 * Native `0xA05C61368D6F8DCA`.
 * @param ped The ped (a person or animal).
 */
declare function IsAnySpeechPlaying(this: void, ped: AmericasmEntity): boolean;

/**
 * Is audio scene active? Returns `true` or `false`.
 *
 * Native `0x5BFCB7262F8CF3E0`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function IsAudioSceneActive(this: void, scene: number): boolean;

/**
 * Is radio retuning? Returns `true` or `false`.
 *
 * Native `0xB5DEB19A5EAE58C6`.
 */
declare function IsRadioRetuning(this: void): boolean;

/**
 * Is scripted speech playing? Returns `true` or `false`.
 *
 * Native `0x338F7B0B33655E72`.
 * @param p0 Handle of a ped. Its role is not known yet.
 */
declare function IsScriptedSpeechPlaying(this: void, p0: AmericasmEntity): boolean;

/**
 * Release script audio bank.
 *
 * Native `0x1AED1E50F066E3A8`. Its name is unconfirmed.
 */
declare function ReleaseScriptAudioBank(this: void): void;

/**
 * Remove entity from audio mix group.
 *
 * Native `0x3BE0D15FE714B730`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function RemoveEntityFromAudioMixGroup(
  this: void,
  entity: AmericasmEntity,
  p1: number
): void;

/**
 * Sets the is scripted speech disabled.
 *
 * Native `0x1CEEAF1D4D21C514`.
 * @param ped The ped (a person or animal).
 * @param disabled `true` to turn it off, `false` to turn it on.
 */
declare function SetIsScriptedSpeechDisabled(
  this: void,
  ped: AmericasmEntity,
  disabled: boolean
): void;

/**
 * Sets the script speech option.
 *
 * Native `0xA029C510F280295A`. Its name is unconfirmed.
 * @param optionIndex Which option to use.
 * @param value The value to use.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function SetScriptSpeechOption(
  this: void,
  optionIndex: number,
  value: number,
  arg2: boolean
): void;

/**
 * Sets the vehicle has normal radio.
 *
 * Native `0xF407B85AD006F6F0`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function SetVehHasNormalRadio(this: void, vehicle: AmericasmEntity): void;

/**
 * Skip radio forward.
 *
 * Native `0x71D163DA92244226`.
 */
declare function SkipRadioForward(this: void): void;

/**
 * Stop current playing speech.
 *
 * Native `0x907E26F2862D0F19`.
 * @param ped The ped (a person or animal).
 * @param durationMs Time in milliseconds.
 */
declare function StopCurrentPlayingSpeech(
  this: void,
  ped: AmericasmEntity,
  durationMs: number
): void;

/**
 * Trigger music event with hash.
 *
 * Native `0x4B2BD70BFA29E6A0`. Its name is unconfirmed.
 * @param eventName The event name. Takes a hash or a name.
 */
declare function TriggerMusicEventWithHash(this: void, eventName: number | string): boolean;

/**
 * Release audio object.
 *
 * Native `0xEF18DF7F60B7E66F`. Its name is unconfirmed.
 * @param audioObject The audio object.
 */
declare function ViReleaseAudioObject(this: void, audioObject: number): void;

/**
 * Release audio object set.
 *
 * Native `0x4FFB01E04EA762C6`. Its name is unconfirmed.
 * @param audioObjectSet The audio object set.
 */
declare function ViReleaseAudioObjectSet(this: void, audioObjectSet: number): void;

/**
 * Release sound.
 *
 * Native `0x06400395719392FD`. Its name is unconfirmed.
 * @param sound The sound.
 */
declare function ViReleaseSound(this: void, sound: number): void;

/**
 * Release sound set.
 *
 * Native `0x8CEF1452C8BFAFA2`. Its name is unconfirmed.
 * @param soundSet The sound set.
 */
declare function ViReleaseSoundSet(this: void, soundSet: number): void;

// Camera

/**
 * Attach camera to entity.
 *
 * Native `0x904F5A6D023F2080`.
 * @param cam The camera's handle.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param isRelative `true` if the direction or offset is relative to the entity.
 */
declare function AttachCamToEntity(
  this: void,
  cam: number,
  entity: AmericasmEntity,
  vec2: vector3,
  isRelative: boolean
): void;

/**
 * Cut gameplay camera to relative heading and pitch.
 *
 * Native `0x19A22EB794602C16`. Its name is unconfirmed.
 * @param f0 Decimal number. What it does is not known yet.
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function CutGameplayCamToRelativeHeadingAndPitch(this: void, f0: number, f1: number): void;

/**
 * Destroy camera.
 *
 * Native `0x2802AEBAB1981F49`.
 * @param cam The camera's handle.
 * @param scriptHostCam `true` or `false` for the option “script host camera”.
 */
declare function DestroyCam(this: void, cam: number, scriptHostCam: boolean): void;

/**
 * Detach camera.
 *
 * Native `0x14AA6AA9FA4BE224`.
 * @param cam The camera's handle.
 */
declare function DetachCam(this: void, cam: number): void;

/**
 * Disable cinematic slow mo this update.
 *
 * Native `0xDF8B1477D845EC92`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function DisableCinematicSlowMoThisUpdate(this: void, ped: AmericasmEntity): boolean;

/**
 * Does camera exist? Returns `true` or `false`.
 *
 * Native `0x89B028FBEAC52BA8`.
 * @param cam The camera's handle.
 */
declare function DoesCamExist(this: void, cam: number): boolean;

/**
 * Gets the camera position.
 *
 * Native `0xD560FCBB94ED0EE3`.
 * @param cam The camera's handle.
 */
declare function GetCamCoord(this: void, cam: number): vector3;

/**
 * Gets the camera fov.
 *
 * Native `0xF594F09F7EFE2CD5`.
 * @param cam The camera's handle.
 */
declare function GetCamFov(this: void, cam: number): number;

/**
 * Gets the camera rotation.
 *
 * Native `0xDAB18776640694A8`.
 * @param cam The camera's handle.
 * @param rotationOrder Order the rotation axes are applied in.
 */
declare function GetCamRot(this: void, cam: number, rotationOrder: number): vector3;

/**
 * Gets the final rendered camera position.
 *
 * Native `0x13D4BE90ACAD1FDA`.
 */
declare function GetFinalRenderedCamCoord(this: void): vector3;

/**
 * Gets the final rendered camera fov.
 *
 * Native `0xE1AF7095FB508868`.
 */
declare function GetFinalRenderedCamFov(this: void): number;

/**
 * Gets the final rendered camera rotation.
 *
 * Native `0x7A22D9359FD97A42`.
 * @param rotationOrder Order the rotation axes are applied in.
 */
declare function GetFinalRenderedCamRot(this: void, rotationOrder: number): vector3;

/**
 * Gets the gameplay camera position.
 *
 * Native `0xF467A691A6ACDFDF`.
 */
declare function GetGameplayCamCoord(this: void): vector3;

/**
 * Gets the gameplay camera fov.
 *
 * Native `0x311391AF095691A5`.
 */
declare function GetGameplayCamFov(this: void): number;

/**
 * Gets the gameplay camera relative heading.
 *
 * Native `0xFB7667553B540AC9`.
 */
declare function GetGameplayCamRelativeHeading(this: void): number;

/**
 * Gets the gameplay camera relative pitch.
 *
 * Native `0x57FC07D866552144`.
 */
declare function GetGameplayCamRelativePitch(this: void): number;

/**
 * Gets the gameplay camera rotation.
 *
 * Native `0xA7D6A859FDAD2D4A`.
 * @param rotationOrder Order the rotation axes are applied in.
 */
declare function GetGameplayCamRot(this: void, rotationOrder: number): vector3;

/**
 * Is aim camera active? Returns `true` or `false`.
 *
 * Native `0x46F61F889670BA90`.
 */
declare function IsAimCamActive(this: void): boolean;

/**
 * Is camera active? Returns `true` or `false`.
 *
 * Native `0xE7EF47199C103381`.
 * @param cam The camera's handle.
 */
declare function IsCamActive(this: void, cam: number): boolean;

/**
 * Is camera data dictionary loaded? Returns `true` or `false`.
 *
 * Native `0x1A708DE222F483A5`. Its name is unconfirmed.
 * @param cameraDictionary The camera dictionary. Takes a number: a text name becomes 0.
 */
declare function IsCamDataDictLoaded(this: void, cameraDictionary: number): boolean;

/**
 * Is camera interpolating? Returns `true` or `false`.
 *
 * Native `0x55E842D4A87070E3`.
 * @param cam The camera's handle.
 */
declare function IsCamInterpolating(this: void, cam: number): boolean;

/**
 * Is camera rendering? Returns `true` or `false`.
 *
 * Native `0x3AC92C60BBEA0759`.
 * @param cam The camera's handle.
 */
declare function IsCamRendering(this: void, cam: number): boolean;

/**
 * Is camera shaking? Returns `true` or `false`.
 *
 * Native `0x28CDFEA6D114BFD4`.
 * @param cam The camera's handle.
 */
declare function IsCamShaking(this: void, cam: number): boolean;

/**
 * Is cinematic camera rendering? Returns `true` or `false`.
 *
 * Native `0xCE552407408387F8`.
 */
declare function IsCinematicCamRendering(this: void): boolean;

/**
 * Is cinematic camera shaking? Returns `true` or `false`.
 *
 * Native `0xD2E611B48C32DFC7`. Its name is unconfirmed.
 */
declare function IsCinematicCamShaking(this: void): boolean;

/**
 * Is cinematic idle camera rendering? Returns `true` or `false`.
 *
 * Native `0xE140157F368C1995`. Its name is unconfirmed.
 */
declare function IsCinematicIdleCamRendering(this: void): boolean;

/**
 * Is first person aim camera active? Returns `true` or `false`.
 *
 * Native `0xB4913DED09CECB3A`.
 */
declare function IsFirstPersonAimCamActive(this: void): boolean;

/**
 * Is gameplay camera looking behind? Returns `true` or `false`.
 *
 * Native `0x02FB2A5D701F2DB0`.
 */
declare function IsGameplayCamLookingBehind(this: void): boolean;

/**
 * Is gameplay camera rendering? Returns `true` or `false`.
 *
 * Native `0xB7CB1BED799F158E`.
 */
declare function IsGameplayCamRendering(this: void): boolean;

/**
 * Is gameplay camera shaking? Returns `true` or `false`.
 *
 * Native `0x5F5B241015B3A0B5`.
 */
declare function IsGameplayCamShaking(this: void): boolean;

/**
 * Point camera at position.
 *
 * Native `0xE3C5BF3D6B74C6CB`.
 * @param cam The camera's handle.
 * @param coords Position in the world.
 */
declare function PointCamAtCoord(this: void, cam: number, coords: vector3): void;

/**
 * Point camera at entity.
 *
 * Native `0xF8B2C59E03D79819`.
 * @param cam The camera's handle.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function PointCamAtEntity(
  this: void,
  cam: number,
  entity: AmericasmEntity,
  vec2: vector3,
  p5: boolean
): void;

/**
 * Sets the camera active.
 *
 * Native `0x9EC7FF3778D6A435`.
 * @param cam The camera's handle.
 * @param active `true` to turn it on, `false` to turn it off.
 */
declare function SetCamActive(this: void, cam: number, active: boolean): void;

/**
 * Sets the camera active with interp.
 *
 * Native `0x783E537074EA51D6`.
 * @param camTo The camera to.
 * @param camFrom The camera from.
 * @param duration How long it lasts, normally in milliseconds.
 * @param easeLocation Easing of the camera's position during the blend.
 * @param easeRotation Easing of the camera's rotation during the blend.
 */
declare function SetCamActiveWithInterp(
  this: void,
  camTo: number,
  camFrom: number,
  duration: number,
  easeLocation: number,
  easeRotation: number
): void;

/**
 * Sets the camera controls mini map heading.
 *
 * Native `0x59FFED67E470C31A`.
 * @param cam The camera's handle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetCamControlsMiniMapHeading(this: void, cam: number, toggle: boolean): void;

/**
 * Sets the camera position.
 *
 * Native `0x611B6219061182BE`.
 * @param cam The camera's handle.
 * @param pos Position in the world.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function SetCamCoord(this: void, cam: number, pos: vector3, b2: boolean): void;

/**
 * Sets the camera far clip.
 *
 * Native `0x09CFDEEEA1CD7E84`.
 * @param cam The camera's handle.
 * @param farClip Nothing farther than this distance is drawn.
 */
declare function SetCamFarClip(this: void, cam: number, farClip: number): void;

/**
 * Sets the camera focus distance.
 *
 * Native `0xE48A98CDEE0CD449`. Its name is unconfirmed.
 * @param cam The camera's handle.
 * @param distance Distance in metres.
 */
declare function SetCamFocusDistance(this: void, cam: number, distance: number): void;

/**
 * Sets the camera fov.
 *
 * Native `0x77262BD6D89991A6`.
 * @param cam The camera's handle.
 * @param fieldOfView Field of view in degrees.
 */
declare function SetCamFov(this: void, cam: number, fieldOfView: number): void;

/**
 * Sets the camera motion blur strength.
 *
 * Native `0x9BE7E061BA0276EC`.
 * @param cam The camera's handle.
 * @param strength How strong the effect is.
 */
declare function SetCamMotionBlurStrength(this: void, cam: number, strength: number): void;

/**
 * Sets the camera near clip.
 *
 * Native `0x8D59EC9B56DBFD7D`.
 * @param cam The camera's handle.
 * @param nearClip Nothing closer than this distance is drawn.
 */
declare function SetCamNearClip(this: void, cam: number, nearClip: number): void;

/**
 * Sets the camera params.
 *
 * Native `0x47C2B2F55B844000`.
 * @param cam The camera's handle.
 * @param pos Position in the world.
 * @param rot Rotation in degrees around each axis.
 * @param fieldOfView Field of view in degrees.
 * @param p8 Whole number. What it does is not known yet.
 * @param graphType1 The graph type1.
 * @param graphType2 The graph type2.
 * @param rotationOrder Order the rotation axes are applied in.
 * @param p12 `true` or `false`. What it does is not known yet.
 * @param p13 `true` or `false`. What it does is not known yet.
 */
declare function SetCamParams(
  this: void,
  cam: number,
  pos: vector3,
  rot: vector3,
  fieldOfView: number,
  p8: number,
  graphType1: number,
  graphType2: number,
  rotationOrder: number,
  p12: boolean,
  p13: boolean
): void;

/**
 * Sets the camera rotation.
 *
 * Native `0xF52878E69C20597E`.
 * @param cam The camera's handle.
 * @param rot Rotation in degrees around each axis.
 * @param rotationOrder Order the rotation axes are applied in.
 * @param b3 `true` or `false`. What it does is not known yet.
 */
declare function SetCamRot(
  this: void,
  cam: number,
  rot: vector3,
  rotationOrder: number,
  b3: boolean
): void;

/**
 * Sets the gameplay camera shake amplitude.
 *
 * Native `0x3B5BB7C7A8F1CA0A`.
 * @param amplitude How strong the camera shake is.
 */
declare function SetGameplayCamShakeAmplitude(this: void, amplitude: number): void;

/**
 * Sets the gameplay camera world heading.
 *
 * Native `0x224E1DBA852E7778`. Its name is unconfirmed.
 * @param f0 Decimal number. What it does is not known yet.
 * @param f1 Decimal number. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function SetGameplayCamWorldHeading(this: void, f0: number, f1: number, b2: boolean): void;

/**
 * Shake camera.
 *
 * Native `0x2FAF2B180658430A`.
 * @param cam The camera's handle.
 * @param type Which type to use.
 * @param amplitude How strong the camera shake is.
 */
declare function ShakeCam(this: void, cam: number, type: number, amplitude: number): void;

/**
 * Shake cinematic camera.
 *
 * Native `0x5C4C3EF3514BE106`. Its name is unconfirmed.
 * @param shakeType The shake type.
 * @param amount The amount.
 */
declare function ShakeCinematicCam(this: void, shakeType: number, amount: number): void;

/**
 * Shake gameplay camera.
 *
 * Native `0xAFADFAD6264CE4B9`.
 * @param shakeName The shake name. Takes a number: a text name becomes 0.
 * @param intensity How strong the effect is.
 */
declare function ShakeGameplayCam(this: void, shakeName: number, intensity: number): void;

/**
 * Stop camera pointing.
 *
 * Native `0xCA838E0E35E4CF5C`.
 * @param cam The camera's handle.
 */
declare function StopCamPointing(this: void, cam: number): void;

/**
 * Stop camera shaking.
 *
 * Native `0x8F99EB4F48733B4B`.
 * @param cam The camera's handle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function StopCamShaking(this: void, cam: number, p1: boolean): void;

/**
 * Stop gameplay camera shaking.
 *
 * Native `0x6F049A061F21BC2D`.
 * @param p0 `true` or `false`. What it does is not known yet.
 */
declare function StopGameplayCamShaking(this: void, p0: boolean): void;

// Entities

/**
 * Add entity to entity mask.
 *
 * Native `0xEACAFCDC3907E032`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param mask Bit mask.
 */
declare function AddEntityToEntityMask(this: void, entity: AmericasmEntity, mask: number): void;

/**
 * Add entity to entity mask with intensity.
 *
 * Native `0xCAC3F6CA6A721426`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param mask Bit mask.
 * @param intensity How strong the effect is.
 */
declare function AddEntityToEntityMaskWithIntensity(
  this: void,
  entity: AmericasmEntity,
  mask: number,
  intensity: number
): void;

/**
 * Add entity tracking trails.
 *
 * Native `0xAFC7210CE526DD54`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function AddEntityTrackingTrails(this: void, entity: AmericasmEntity): void;

/**
 * Apply force to entity.
 *
 * Native `0xCCC0F63B0EA170A2`.
 * @param entity The entity: a ped, vehicle or object.
 * @param forceFlags Options, as bits.
 * @param coords Position in the world.
 * @param off Offset from the entity.
 * @param boneIndex Index of the bone on the entity.
 * @param isDirectionRel `true` if the direction or offset is relative to the entity.
 * @param ignoreUpVec `true` or `false` for the option “ignore up vec”.
 * @param isForceRel `true` or `false` for the option “is force rel”.
 * @param p12 `true` or `false`. What it does is not known yet.
 * @param p13 `true` or `false`. What it does is not known yet.
 */
declare function ApplyForceToEntity(
  this: void,
  entity: AmericasmEntity,
  forceFlags: number,
  coords: vector3,
  off: vector3,
  boneIndex: number,
  isDirectionRel: boolean,
  ignoreUpVec: boolean,
  isForceRel: boolean,
  p12: boolean,
  p13: boolean
): void;

/**
 * Apply force to entity center of mass.
 *
 * Native `0xACCB24C8CE258313`.
 * @param entity The entity: a ped, vehicle or object.
 * @param forceType The force type.
 * @param coords Position in the world.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param isDirectionRel `true` if the direction or offset is relative to the entity.
 * @param isForceRel `true` or `false` for the option “is force rel”.
 * @param p8 `true` or `false`. What it does is not known yet.
 */
declare function ApplyForceToEntityCenterOfMass(
  this: void,
  entity: AmericasmEntity,
  forceType: number,
  coords: vector3,
  p5: boolean,
  isDirectionRel: boolean,
  isForceRel: boolean,
  p8: boolean
): void;

/**
 * Attach entity to entity.
 *
 * Native `0x54F86920946442C7`.
 * @param entity1 The first entity.
 * @param entity2 The second entity.
 * @param boneIndex Index of the bone on the entity.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @param vec4 Position, direction or size: which one is not known yet.
 * @param p9 `true` or `false`. What it does is not known yet.
 * @param useSoftPinning `true` or `false` for the option “use soft pinning”.
 * @param collision `true` to keep collision on.
 * @param isPed `true` if a ped is being attached.
 * @param vertexIndex Which vertex to attach to.
 */
declare function AttachEntityToEntity(
  this: void,
  entity1: AmericasmEntity,
  entity2: AmericasmEntity,
  boneIndex: number,
  vec3: vector3,
  vec4: vector3,
  p9: boolean,
  useSoftPinning: boolean,
  collision: boolean,
  isPed: boolean,
  vertexIndex: number
): void;

/**
 * Attach entity to entity physically.
 *
 * Native `0x5E9BCB7E49D65BC3`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p18 Whole number. What it does is not known yet.
 */
declare function AttachEntityToEntityPhysically(
  this: void,
  entity: AmericasmEntity,
  p18: number
): void;

/**
 * Attach volume to entity.
 *
 * Native `0x7587D23F83FF303B`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param entity The entity: a ped, vehicle or object.
 * @param offset Offset from the entity.
 * @param rot Rotation in degrees around each axis.
 * @param p8 Whole number. What it does is not known yet.
 * @param p9 `true` or `false`. What it does is not known yet.
 */
declare function AttachVolumeToEntity(
  this: void,
  volume: number,
  entity: AmericasmEntity,
  offset: vector3,
  rot: vector3,
  p8: number,
  p9: boolean
): void;

/**
 * Break entity glass.
 *
 * Native `0x091CF70CD19B72E9`.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param p1 Decimal number. What it does is not known yet.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @param p8 Decimal number. What it does is not known yet.
 * @param p9 Whole number. What it does is not known yet.
 * @param p10 `true` or `false`. What it does is not known yet.
 */
declare function BreakEntityGlass(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  p1: number,
  vec3: vector3,
  p8: number,
  p9: number,
  p10: boolean
): void;

/**
 * Clear entity last damage entity.
 *
 * Native `0xB23102F044E65382`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ClearEntityLastDamageEntity(this: void, entity: AmericasmEntity): void;

/**
 * Clear room for entity.
 *
 * Native `0x4035EC575E89D2A4`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ClearRoomForEntity(this: void, entity: AmericasmEntity): void;

/**
 * Create guard zone for entity.
 *
 * Native `0x9DB8A12CF2B48817`. Its name is unconfirmed.
 * @param guardZoneName The guard zone name. Takes a number: a text name becomes 0.
 * @param coords Position in the world.
 */
declare function CreateGuardZoneForEntity(
  this: void,
  guardZoneName: number,
  coords: vector3
): boolean;

/**
 * Decrement entity counter.
 *
 * Native `0x1F0EAFD4F24BE2A6`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DecrementEntityCounter(this: void, entity: AmericasmEntity): void;

/**
 * Detach carriable entity.
 *
 * Native `0x7E308D8712FF28D0`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function DetachCarriableEntity(
  this: void,
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Detach entity.
 *
 * Native `0x4071352C9B321629`.
 * @param entity The entity: a ped, vehicle or object.
 * @param dynamic `true` or `false` for the option “dynamic”.
 * @param collision `true` to keep collision on.
 */
declare function DetachEntity(
  this: void,
  entity: AmericasmEntity,
  dynamic: boolean,
  collision: boolean
): void;

/**
 * Detach volume from entity.
 *
 * Native `0xE41AC3D7E6368A47`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DetachVolumeFromEntity(this: void, volume: number, entity: AmericasmEntity): void;

/**
 * Does entity belong to this script? Returns `true` or `false`.
 *
 * Native `0x341ECCCD9DD4E67F`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesEntityBelongToThisScript(this: void, entity: AmericasmEntity): boolean;

/**
 * Does entity exist? Returns `true` or `false`.
 *
 * Native `0xD1F0E9882BD42914`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesEntityExist(this: void, entity: AmericasmEntity): boolean;

/**
 * Does entity have drawable? Returns `true` or `false`.
 *
 * Native `0x5650E9B5DFB780F2`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesEntityHaveDrawable(this: void, entity: AmericasmEntity): boolean;

/**
 * Does entity have physics? Returns `true` or `false`.
 *
 * Native `0x4D5F4AE35AED4C0E`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesEntityHavePhysics(this: void, entity: AmericasmEntity): boolean;

/**
 * Does entity overlap volume bounds? Returns `true` or `false`.
 *
 * Native `0x935E617EC43B0E02`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param pedFilter Which peds count.
 */
declare function DoesEntityOverlapVolumeBounds(
  this: void,
  entity: AmericasmEntity,
  volume: number,
  pedFilter: number
): boolean;

/**
 * Does entity overlap volume by id? Returns `true` or `false`.
 *
 * Native `0xAEB48D53CC973E22`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param volumeId Id of the volume (a 3D area made by a script).
 * @param pedFilter Which peds count.
 */
declare function DoesEntityOverlapVolumeById(
  this: void,
  entity: AmericasmEntity,
  volumeId: number,
  pedFilter: number
): boolean;

/**
 * Does entity reference exist? Returns `true` or `false`.
 *
 * Native `0xC1E644041A135A95`. Its name is unconfirmed.
 * @param referenceId The reference id.
 */
declare function DoesEntityReferenceExist(this: void, referenceId: number): boolean;

/**
 * Does thread own this entity? Returns `true` or `false`.
 *
 * Native `0xF272CA4D7752933E`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesThreadOwnThisEntity(this: void, entity: AmericasmEntity): boolean;

/**
 * Event get source entity from event.
 *
 * Native `0x315A427E7DD5FFE4`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param eventType The event type. Takes a hash or a name.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function EventGetSourceEntityFromEvent(
  this: void,
  entity: AmericasmEntity,
  eventType: number | string,
  p2: number,
  p3: number
): AmericasmEntity;

/**
 * Find script entity record id.
 *
 * Native `0xF6C8012824E056C7`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function FindScriptEntityRecordId(this: void, entity: AmericasmEntity): number;

/**
 * Force entity AI and animation update.
 *
 * Native `0xC2B0E577B36169B8`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function ForceEntityAiAndAnimationUpdate(
  this: void,
  entity: AmericasmEntity,
  p1: boolean
): void;

/**
 * Force room for entity.
 *
 * Native `0xB36896BA43D65676`.
 * @param entity The entity: a ped, vehicle or object.
 * @param interior The interior.
 * @param roomHashKey The room. Takes a hash or a name.
 */
declare function ForceRoomForEntity(
  this: void,
  entity: AmericasmEntity,
  interior: number,
  roomHashKey: number | string
): void;

/**
 * Freeze entity position.
 *
 * Native `0x294E68AB82610485`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function FreezeEntityPosition(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Gets the carriable entity state.
 *
 * Native `0x3C9102249E6EBDF6`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetCarriableEntityState(this: void, entity: AmericasmEntity): number;

/**
 * Gets the discoverable name hash and type for entity.
 *
 * Native `0xC4007492FEC69C85`.
 * @param entity The entity: a ped, vehicle or object.
 * @returns type: The type.
 */
declare function GetDiscoverableNameHashAndTypeForEntity(
  this: void,
  entity: AmericasmEntity
): LuaMultiReturn<[result: number, type: number]>;

/**
 * Gets the entity alpha.
 *
 * Native `0xB050D415E44AFE9D`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityAlpha(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity attached to.
 *
 * Native `0x75A99B7EA928EC77`.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of an entity.
 */
declare function GetEntityAttachedTo(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Gets the entity attached to cargobob.
 *
 * Native `0x6F01E9E1DD20E629`. Its name is unconfirmed.
 * @param p0 Handle of a vehicle. Its role is not known yet.
 * @returns Handle of an entity.
 */
declare function GetEntityAttachedToCargobob(this: void, p0: AmericasmEntity): AmericasmEntity;

/**
 * Gets the entity attached to tow truck.
 *
 * Native `0xC0A55E5736330E13`. Its name is unconfirmed.
 * @param towTruck The tow truck: handle of a vehicle.
 * @returns Handle of an entity.
 */
declare function GetEntityAttachedToTowTruck(
  this: void,
  towTruck: AmericasmEntity
): AmericasmEntity;

/**
 * Gets the entity bone index by name.
 *
 * Native `0x3893EDB145357016`.
 * @param entity The entity: a ped, vehicle or object.
 * @param boneName The bone name. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `engine`, `interactionpoint_01`, `skel_root`.
 */
declare function GetEntityBoneIndexByName(
  this: void,
  entity: AmericasmEntity,
  boneName: number
): number;

/**
 * Gets the entity can be damaged.
 *
 * Native `0x0D0FFA028A20618C`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityCanBeDamaged(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the entity carrying flag.
 *
 * Native `0x87A9219D7F7F889B`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param flagId Which flag or flags to use. The values are not documented yet.
 */
declare function GetEntityCarryingFlag(
  this: void,
  entity: AmericasmEntity,
  flagId: number
): boolean;

/**
 * Gets the entity collision disabled.
 *
 * Native `0xF0BA562555D0522C`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityCollisionDisabled(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the entity component 46 byte 134.
 *
 * Native `0xDBA0C219686F9FE8`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityComponent_46Byte_134(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the entity position.
 *
 * Native `0x6C660BB25792A0F9`.
 * @param entity The entity: a ped, vehicle or object.
 * @param alive `true` or `false` for the option “alive”.
 */
declare function GetEntityCoords(this: void, entity: AmericasmEntity, alive: boolean): vector3;

/**
 * Gets the entity forward vector.
 *
 * Native `0xA44F6468DBED263F`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityForwardVector(this: void, entity: AmericasmEntity): vector3;

/**
 * Gets the entity forward vector yx.
 *
 * Native `0x7704EFEB6CA5CF55`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 */
declare function GetEntityForwardVectorYx(this: void, vec0: vector3): vector3;

/**
 * Gets the entity from item.
 *
 * Native `0x2B1050F111FB3F50`. Its name is unconfirmed.
 * @param item The item.
 * @returns Handle of an entity.
 */
declare function GetEntityFromItem(this: void, item: number): AmericasmEntity;

/**
 * Gets the entity heading.
 *
 * Native `0x91D0AAF83DCF226A`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityHeading(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity health.
 *
 * Native `0x158C3F087DC97878`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityHealth(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity height.
 *
 * Native `0xBB8B4C8AD6921437`.
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 * @param atTop `true` to measure from the top of the entity.
 * @param inWorldCoords `true` to get the height in world coordinates.
 */
declare function GetEntityHeight(
  this: void,
  entity: AmericasmEntity,
  coords: vector3,
  atTop: boolean,
  inWorldCoords: boolean
): number;

/**
 * Gets the entity height above ground.
 *
 * Native `0x5F709C16F2C4A451`.
 * @param entity The entity: a ped, vehicle or object.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function GetEntityHeightAboveGround(
  this: void,
  entity: AmericasmEntity,
  b1: boolean
): number;

/**
 * Gets the entity lod dist.
 *
 * Native `0xD56B797C20DBF2F3`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityLodDist(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity max health.
 *
 * Native `0x92E8F3C3EA28A89F`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function GetEntityMaxHealth(this: void, entity: AmericasmEntity, p1: boolean): number;

/**
 * Gets the entity population type.
 *
 * Native `0x492847A4521D779D`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityPopulationType(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity proofs.
 *
 * Native `0x05EF7715930F2528`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityProofs(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity quaternion.
 *
 * Native `0x2EDAE1E0ED4ED0A7`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @returns x: Vector. Its meaning is not known yet. y: The y. z: The z. w: Last part of the
 * quaternion.
 */
declare function GetEntityQuaternion(
  this: void,
  vec0: vector3
): LuaMultiReturn<[x: vector3, y: number, z: number, w: number]>;

/**
 * Gets the entity rotation.
 *
 * Native `0x3CD34B701F635079`.
 * @param entity The entity: a ped, vehicle or object.
 * @param rotationOrder Order the rotation axes are applied in.
 */
declare function GetEntityRotation(
  this: void,
  entity: AmericasmEntity,
  rotationOrder: number
): vector3;

/**
 * Gets the entity rotation velocity.
 *
 * Native `0x9749C5EA51F1FB46`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 */
declare function GetEntityRotationVelocity(this: void, vec0: vector3): vector3;

/**
 * Gets the entity script.
 *
 * Native `0x5B4D4934A2E49B9E`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityScript(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity speed.
 *
 * Native `0x5ACC207E04945AEF`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntitySpeed(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity speed vector.
 *
 * Native `0x95BE623A0D24F67E`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param relative `true` if the direction or offset is relative to the entity.
 */
declare function GetEntitySpeedVector(this: void, vec0: vector3, relative: boolean): vector3;

/**
 * Gets the entity submerged level.
 *
 * Native `0xC02617CEB5883C08`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntitySubmergedLevel(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity type.
 *
 * Native `0x5B994B1F68096953`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityType(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity upright value.
 *
 * Native `0xAE9F3C41A9C67419`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityUprightValue(this: void, entity: AmericasmEntity): number;

/**
 * Gets the entity world position of dimensions.
 *
 * Native `0xE85EAEBA0C025659`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @returns minimum: Lowest corner. maximum: Highest corner.
 */
declare function GetEntityWorldPositionOfDimensions(
  this: void,
  vec0: vector3
): LuaMultiReturn<[minimum: vector3, maximum: vector3]>;

/**
 * Gets the heading of entity bone.
 *
 * Native `0x8D09B8C0C54C5889`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param boneIndex Index of the bone on the entity.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function GetHeadingOfEntityBone(
  this: void,
  entity: AmericasmEntity,
  boneIndex: number,
  p2: boolean,
  p3: number
): vector3;

/**
 * Gets the is carriable entity.
 *
 * Native `0xBC363069F33018D4`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetIsCarriableEntity(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the key for entity in room.
 *
 * Native `0x61E0B9FCD8284908`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetKeyForEntityInRoom(this: void, entity: AmericasmEntity): number;

/**
 * Gets the number of bullets impacted entity.
 *
 * Native `0x5B021AE768FCC610`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function GetNumberOfBulletsImpactedEntity(
  this: void,
  entity: AmericasmEntity,
  p1: boolean,
  p2: boolean
): number;

/**
 * Gets the offset from entity given world position.
 *
 * Native `0xD3651963B68394E5`.
 * @param entity The entity: a ped, vehicle or object.
 * @param pos Position in the world.
 */
declare function GetOffsetFromEntityGivenWorldCoords(
  this: void,
  entity: AmericasmEntity,
  pos: vector3
): vector3;

/**
 * Gets the offset from entity in world position.
 *
 * Native `0x4F1ED7B7E7660CD7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param offset Offset from the entity.
 */
declare function GetOffsetFromEntityInWorldCoords(
  this: void,
  entity: AmericasmEntity,
  offset: vector3
): vector3;

/**
 * Gets the pinned map entity.
 *
 * Native `0x447C2625B8CA1D5B`. Its name is unconfirmed.
 * @param recordId Id of the pinned map entity.
 * @returns Handle of an entity.
 */
declare function GetPinnedMapEntity(this: void, recordId: number): AmericasmEntity;

/**
 * Gets the room key from entity.
 *
 * Native `0x14AD5039F891B91F`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetRoomKeyFromEntity(this: void, entity: AmericasmEntity): number;

/**
 * Gets the script named entity.
 *
 * Native `0x3E87DBFD88373C07`. Its name is unconfirmed.
 * @param entityKey The entity. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function GetScriptNamedEntity(this: void, entityKey: number | string): AmericasmEntity;

/**
 * Gets the world position of entity bone.
 *
 * Native `0xCB97E35A7D305AF1`.
 * @param entity The entity: a ped, vehicle or object.
 * @param boneIndex Index of the bone on the entity.
 */
declare function GetWorldPositionOfEntityBone(
  this: void,
  entity: AmericasmEntity,
  boneIndex: number
): vector3;

/**
 * Has any entity component 46 flag in mask 0a? Returns `true` or `false`.
 *
 * Native `0xC422CF44DBFC497F`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasAnyEntityComponent_46FlagInMask_0a(
  this: void,
  entity: AmericasmEntity
): boolean;

/**
 * Has collision loaded around entity? Returns `true` or `false`.
 *
 * Native `0xAD4630A3414E9FF6`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasCollisionLoadedAroundEntity(this: void, entity: AmericasmEntity): boolean;

/**
 * Has entity been damaged by entity? Returns `true` or `false`.
 *
 * Native `0xEEBC537984918413`.
 * @param entity1 The first entity.
 * @param entity2 The second entity.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function HasEntityBeenDamagedByEntity(
  this: void,
  entity1: AmericasmEntity,
  entity2: AmericasmEntity,
  p2: boolean,
  p3: boolean
): boolean;

/**
 * Has entity clear los to position? Returns `true` or `false`.
 *
 * Native `0x394591B3F36240B7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param flags The database calls this “flags”, but the game reads `true` or `false`. Check it
 * before you rely on it.
 */
declare function HasEntityClearLosToCoord(
  this: void,
  entity: AmericasmEntity,
  coords: vector3,
  b2: boolean,
  flags: boolean
): boolean;

/**
 * Has entity clear los to entity? Returns `true` or `false`.
 *
 * Native `0xD2DC5E5303200848`.
 * @param entity1 The first entity.
 * @param entity2 The second entity.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param traceType The database calls this “trace type”, but the game reads `true` or `false`.
 * Check it before you rely on it.
 */
declare function HasEntityClearLosToEntity(
  this: void,
  entity1: AmericasmEntity,
  entity2: AmericasmEntity,
  b2: boolean,
  traceType: boolean
): boolean;

/**
 * Has entity collided with anything? Returns `true` or `false`.
 *
 * Native `0x38B06F0020E78AE1`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasEntityCollidedWithAnything(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity a mission entity? Returns `true` or `false`.
 *
 * Native `0xB24B442EEC7E6F09`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAMissionEntity(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity at position? Returns `true` or `false`.
 *
 * Native `0xFD16B8E7A1A7CBD9`.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param p9 Whole number. What it does is not known yet.
 */
declare function IsEntityAtCoord(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  p7: boolean,
  p8: boolean,
  p9: number
): boolean;

/**
 * Is entity at entity? Returns `true` or `false`.
 *
 * Native `0x7C85D8093FA80FD4`.
 * @param entity1 The first entity.
 * @param entity2 The second entity.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 Whole number. What it does is not known yet.
 */
declare function IsEntityAtEntity(
  this: void,
  entity1: AmericasmEntity,
  entity2: AmericasmEntity,
  vec2: vector3,
  p5: boolean,
  p6: boolean,
  p7: number
): boolean;

/**
 * Is entity attached? Returns `true` or `false`.
 *
 * Native `0x40A63F48119529C5`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAttached(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity attached to entity? Returns `true` or `false`.
 *
 * Native `0x6B68FAC1EAB5C3AD`.
 * @param from The first entity.
 * @param to The second entity.
 */
declare function IsEntityAttachedToEntity(
  this: void,
  from: AmericasmEntity,
  to: AmericasmEntity
): boolean;

/**
 * Is entity attached to handler frame? Returns `true` or `false`.
 *
 * Native `0x1248DF544D54C642`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAttachedToHandlerFrame(
  this: void,
  vehicle: AmericasmEntity,
  entity: AmericasmEntity
): boolean;

/**
 * Is entity being damaged by fire? Returns `true` or `false`.
 *
 * Native `0x2308366D5BBABA6D`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityBeingDamagedByFire(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity consumed by fire? Returns `true` or `false`.
 *
 * Native `0x3F29A69C323DACAA`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityConsumedByFire(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity dead? Returns `true` or `false`.
 *
 * Native `0x18AFB44582A4E077`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityDead(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity frozen? Returns `true` or `false`.
 *
 * Native `0xA848BFF0F7C2B682`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityFrozen(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity fully looted? Returns `true` or `false`.
 *
 * Native `0xFD17A8A9721BE166`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityFullyLooted(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity in air? Returns `true` or `false`.
 *
 * Native `0xB68DFF497791C813`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityInAir(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity in area? Returns `true` or `false`.
 *
 * Native `0xF5E9E6C1F3D9CB3B`.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param p9 Whole number. What it does is not known yet.
 */
declare function IsEntityInArea(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  p7: boolean,
  p8: boolean,
  p9: number
): boolean;

/**
 * Is entity in water? Returns `true` or `false`.
 *
 * Native `0x53BB98DC221A3EDA`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityInWater(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity occluded? Returns `true` or `false`.
 *
 * Native `0x7B9BA9DBEBFE7717`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityOccluded(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity on fire? Returns `true` or `false`.
 *
 * Native `0x31DA83C1E4283C8E`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityOnFire(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity static? Returns `true` or `false`.
 *
 * Native `0x5F09479E79B97520`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityStatic(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity touching entity? Returns `true` or `false`.
 *
 * Native `0xB3C37BDC65DCFB59`.
 * @param entity The entity: a ped, vehicle or object.
 * @param targetEntity The target entity.
 */
declare function IsEntityTouchingEntity(
  this: void,
  entity: AmericasmEntity,
  targetEntity: AmericasmEntity
): boolean;

/**
 * Is entity upright? Returns `true` or `false`.
 *
 * Native `0x2B04D9A709095027`.
 * @param entity The entity: a ped, vehicle or object.
 * @param angle Angle in degrees.
 */
declare function IsEntityUpright(this: void, entity: AmericasmEntity, angle: number): boolean;

/**
 * Is entity upsidedown? Returns `true` or `false`.
 *
 * Native `0xBE5526B5EF621C25`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityUpsidedown(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity visible? Returns `true` or `false`.
 *
 * Native `0x805BFB3500369134`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityVisible(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity visible to script? Returns `true` or `false`.
 *
 * Native `0x1880CDE50DEC38DB`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityVisibleToScript(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity waiting for world collision? Returns `true` or `false`.
 *
 * Native `0x23CEEE22A1E33D17`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityWaitingForWorldCollision(this: void, entity: AmericasmEntity): boolean;

/**
 * Is map entity pinned? Returns `true` or `false`.
 *
 * Native `0x6AB078F6E00BBE28`.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function IsMapEntityPinned(this: void, p0: number): boolean;

/**
 * Is tracked entity visible? Returns `true` or `false`.
 *
 * Native `0xD043456D3733248E`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsTrackedEntityVisible(this: void, entity: AmericasmEntity): boolean;

/**
 * Pin closest map entity.
 *
 * Native `0x75B661AD90CF97DA`.
 * @param modelHash The model. Takes a hash or a name.
 * @param coords Position in the world.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function PinClosestMapEntity(
  this: void,
  modelHash: number | string,
  coords: vector3,
  flags: number
): number;

/**
 * Pin map entity.
 *
 * Native `0xBD3E412C555348BB`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function PinMapEntity(this: void, entity: AmericasmEntity): number;

/**
 * Place entity on ground properly.
 *
 * Native `0x6188D2D66A786EC4`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function PlaceEntityOnGroundProperly(
  this: void,
  entity: AmericasmEntity,
  p1: boolean
): boolean;

/**
 * Register entity callback.
 *
 * Native `0x51ABEE187023A594`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param callbackKey The callback. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `scriptevent`.
 * @param callback The callback. Its type is not known yet.
 * @returns Handle of an entity.
 */
declare function RegisterEntityCallback(
  this: void,
  entity: AmericasmEntity,
  callbackKey: number,
  callback: unknown
): AmericasmEntity;

/**
 * Register entity callback channel 2.
 *
 * Native `0x47AD80BB81FD40B6`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param callbackKey The callback. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `breakout`.
 * @param callback The callback. Its type is not known yet.
 * @returns Handle of an entity.
 */
declare function RegisterEntityCallbackChannel_2(
  this: void,
  entity: AmericasmEntity,
  callbackKey: number,
  callback: unknown
): AmericasmEntity;

/**
 * Register scoped entity key.
 *
 * Native `0x3416604EA3AAF407`. Its name is unconfirmed.
 * @param placementKey The placement. Takes a number: a text name becomes 0.
 * @param registrationKey The registration. Takes a number: a text name becomes 0.
 * @param volumeId Id of the volume (a 3D area made by a script).
 * @param entity The entity: a ped, vehicle or object.
 * @param options Options. The values are not documented yet.
 */
declare function RegisterScopedEntityKey(
  this: void,
  placementKey: number,
  registrationKey: number,
  volumeId: number,
  entity: AmericasmEntity,
  options: number
): void;

/**
 * Remove all sticky bombs from entity.
 *
 * Native `0x47D536F28EAECA0B`.
 * @param entity The entity. Its type is not known yet.
 * @param ped The ped. Its type is not known yet.
 */
declare function RemoveAllStickyBombsFromEntity(this: void, entity: unknown, ped: unknown): void;

/**
 * Remove entity from entity mask.
 *
 * Native `0x800ACB87A9587917`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function RemoveEntityFromEntityMask(this: void, entity: AmericasmEntity): void;

/**
 * Reset entity alpha.
 *
 * Native `0xB88626548BB4610B`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ResetEntityAlpha(this: void, entity: AmericasmEntity): void;

/**
 * Script override entity loot table permanent.
 *
 * Native `0xA1F17A1773FC3294`.
 * @param entity The entity: a ped, vehicle or object.
 * @param lootTable The loot table. Takes a hash or a name.
 */
declare function ScriptOverrideEntityLootTablePermanent(
  this: void,
  entity: AmericasmEntity,
  lootTable: number | string
): boolean;

/**
 * Sets the can auto vault on entity.
 *
 * Native `0x057706287F9B98BB`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetCanAutoVaultOnEntity(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the can climb on entity.
 *
 * Native `0xF706C3B3DB512D59`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetCanClimbOnEntity(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity alpha.
 *
 * Native `0xE2618458F20896D4`.
 * @param entity The entity: a ped, vehicle or object.
 * @param alphaLevel Opacity: 0 is invisible, 255 is solid.
 * @param skin `true` or `false` for the option “skin”.
 */
declare function SetEntityAlpha(
  this: void,
  entity: AmericasmEntity,
  alphaLevel: number,
  skin: boolean
): void;

/**
 * Sets the entity angular velocity.
 *
 * Native `0x6C024422F1CAC1EA`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 */
declare function SetEntityAngularVelocity(
  this: void,
  entity: AmericasmEntity,
  coords: vector3
): void;

/**
 * Sets the entity as mission entity.
 *
 * Native `0xF7D1A79123E63D77`.
 * @param entity The entity: a ped, vehicle or object.
 * @param scriptHostObject `true` or `false` for the option “script host object”.
 * @param grabFromOtherScript `true` to take the entity over from another script.
 */
declare function SetEntityAsMissionEntity(
  this: void,
  entity: AmericasmEntity,
  scriptHostObject: boolean,
  grabFromOtherScript: boolean
): void;

/**
 * Sets the entity can be damaged.
 *
 * Native `0x46F179E0F2F92ADD`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityCanBeDamaged(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity can be damaged by relationship group.
 *
 * Native `0x79B61FEAF10E504E`.
 * @param entity The entity: a ped, vehicle or object.
 * @param canBeDamaged `true` if the entity can be damaged.
 * @param relGroup The relationship group. Takes a hash or a name. The game's scripts use
 * `rel_player_ally`, `rel_player_enemy`, `cop`.
 */
declare function SetEntityCanBeDamagedByRelationshipGroup(
  this: void,
  entity: AmericasmEntity,
  canBeDamaged: boolean,
  relGroup: number | string
): void;

/**
 * Sets the entity can be targeted without los.
 *
 * Native `0xD7B2F04892F60CD1`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityCanBeTargetedWithoutLos(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the entity can only be damaged by script participants.
 *
 * Native `0xBEA94C66007C50AC`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityCanOnlyBeDamagedByScriptParticipants(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the entity carrying flag.
 *
 * Native `0x30B8EEA2E700CEEF`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param flagId Which flag or flags to use. The values are not documented yet.
 * @param value `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityCarryingFlag(
  this: void,
  entity: AmericasmEntity,
  flagId: number,
  value: boolean
): void;

/**
 * Sets the entity collision.
 *
 * Native `0xF6BAC47309907DF6`.
 * @param entity The entity: a ped, vehicle or object.
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param keepPhysics `true` to keep physics on.
 */
declare function SetEntityCollision(
  this: void,
  entity: AmericasmEntity,
  enabled: boolean,
  toggle: boolean,
  keepPhysics: boolean
): void;

/**
 * Sets the entity completely disable collision.
 *
 * Native `0xB7EC78A51FA7F137`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param keepPhysics `true` to keep physics on.
 */
declare function SetEntityCompletelyDisableCollision(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean,
  keepPhysics: boolean
): void;

/**
 * Sets the entity component 22 flag.
 *
 * Native `0x7B6D151AC33AA2EA`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param useAlternateBank `true` or `false` for the option “use alternate bank”.
 */
declare function SetEntityComponent_22Flag(
  this: void,
  entity: AmericasmEntity,
  flagIndex: number,
  enabled: boolean,
  useAlternateBank: boolean
): void;

/**
 * Sets the entity component 33 key.
 *
 * Native `0x3C83482294263CEA`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param componentKey The component. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `EMPTY`.
 */
declare function SetEntityComponent_33Key(
  this: void,
  entity: AmericasmEntity,
  componentKey: number
): void;

/**
 * Sets the entity position.
 *
 * Native `0xF9F5FD94F97BC258`.
 * @param entity The entity: a ped, vehicle or object.
 * @param position Position in the world.
 * @param xAxis Option for this axis.
 * @param yAxis Option for this axis.
 * @param zAxis Option for this axis.
 * @param clearArea `true` to clear the area first.
 * @param arg6 Decimal number. What it does is not known yet.
 */
declare function SetEntityCoords(
  this: void,
  entity: AmericasmEntity,
  position: vector3,
  xAxis: boolean,
  yAxis: boolean,
  zAxis: boolean,
  clearArea: boolean,
  arg6: number
): void;

/**
 * Sets the entity position and heading.
 *
 * Native `0x41ED1695DFC41002`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param heading Direction in degrees.
 * @param xAxis Option for this axis.
 * @param yAxis Option for this axis.
 * @param f5 Decimal number. What it does is not known yet.
 */
declare function SetEntityCoordsAndHeading(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  heading: number,
  xAxis: boolean,
  yAxis: boolean,
  f5: number
): void;

/**
 * Sets the entity position and heading no offset.
 *
 * Native `0xA3DF0FC3F6E71CA9`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param heading Direction in degrees.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param f5 Decimal number. What it does is not known yet.
 */
declare function SetEntityCoordsAndHeadingNoOffset(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  heading: number,
  p5: boolean,
  p6: boolean,
  f5: number
): void;

/**
 * Sets the entity position no offset.
 *
 * Native `0x53E25C7ADC65CCAE`.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param xAxis Option for this axis.
 * @param yAxis Option for this axis.
 * @param zAxis Option for this axis.
 * @param f5 Decimal number. What it does is not known yet.
 */
declare function SetEntityCoordsNoOffset(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  xAxis: boolean,
  yAxis: boolean,
  zAxis: boolean,
  f5: number
): void;

/**
 * Sets the entity position no offset deferred.
 *
 * Native `0x8A3BB2FCB3507760`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param position Position in the world.
 * @param arg2 `true` or `false`. What it does is not known yet.
 * @param arg3 `true` or `false`. What it does is not known yet.
 * @param arg4 `true` or `false`. What it does is not known yet.
 * @param arg5 Decimal number. What it does is not known yet.
 */
declare function SetEntityCoordsNoOffsetDeferred(
  this: void,
  entity: AmericasmEntity,
  position: vector3,
  arg2: boolean,
  arg3: boolean,
  arg4: boolean,
  arg5: number
): void;

/**
 * Sets the entity disable fire.
 *
 * Native `0x9D8C4DD8A91F8CA2`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityDisableFire(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity discoverable name.
 *
 * Native `0xB565357909C05D62`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param nameKey The name. Takes a number: a text name becomes 0.
 */
declare function SetEntityDiscoverableName(
  this: void,
  entity: AmericasmEntity,
  nameKey: number
): void;

/**
 * Sets the entity dynamic.
 *
 * Native `0x09931CBB0403BB8C`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityDynamic(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity fade in.
 *
 * Native `0xBBFB173656E19306`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetEntityFadeIn(this: void, entity: AmericasmEntity): void;

/**
 * Sets the entity flag 34 bit 20.
 *
 * Native `0x26DDBE5C164B6E62`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityFlag_34Bit_20(
  this: void,
  entity: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the entity fully looted.
 *
 * Native `0x700167729430A0C2`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param looted `true` to mark it as fully looted.
 */
declare function SetEntityFullyLooted(this: void, entity: AmericasmEntity, looted: boolean): void;

/**
 * Sets the entity has gravity.
 *
 * Native `0x5EF7C058F31248D7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityHasGravity(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity heading.
 *
 * Native `0xBA3B9AE430D463F9`.
 * @param entity The entity: a ped, vehicle or object.
 * @param heading Direction in degrees.
 */
declare function SetEntityHeading(this: void, entity: AmericasmEntity, heading: number): void;

/**
 * Sets the entity health.
 *
 * Native `0x742054EA53D89812`.
 * @param entity The entity: a ped, vehicle or object.
 * @param healthAmount The health to set.
 * @param entityKilledBy What counts as the killer.
 * @param arg3 `true` or `false`. What it does is not known yet.
 * @param arg4 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityHealth(
  this: void,
  entity: AmericasmEntity,
  healthAmount: number,
  entityKilledBy: AmericasmEntity,
  arg3: boolean,
  arg4: boolean
): void;

/**
 * Sets the entity invincible.
 *
 * Native `0x3BD903475A3C78C9`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityInvincible(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity is target priority.
 *
 * Native `0xBB34DE76F5A2E8F3`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityIsTargetPriority(this: void, entity: AmericasmEntity, p1: boolean): void;

/**
 * Sets the entity lights.
 *
 * Native `0x470123D0D1D2BAAB`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetEntityLights(this: void, entity: AmericasmEntity): void;

/**
 * Sets the entity lights enabled.
 *
 * Native `0xE2F865451423ED79`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityLightsEnabled(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity lockon point offset.
 *
 * Native `0x46014ACA5080CF66`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param offset Offset from the entity.
 */
declare function SetEntityLockonPointOffset(
  this: void,
  entity: AmericasmEntity,
  offset: vector3
): void;

/**
 * Sets the entity lod dist.
 *
 * Native `0x58378840A04BF80F`.
 * @param entity The entity: a ped, vehicle or object.
 * @param value The value to use.
 */
declare function SetEntityLodDist(this: void, entity: AmericasmEntity, value: number): void;

/**
 * Sets the entity max health.
 *
 * Native `0x7A68274AE9918309`.
 * @param entity The entity: a ped, vehicle or object.
 * @param value The value to use.
 */
declare function SetEntityMaxHealth(this: void, entity: AmericasmEntity, value: number): void;

/**
 * Sets the entity max speed.
 *
 * Native `0x92685101D5F8B3BF`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param speed How fast to move.
 */
declare function SetEntityMaxSpeed(this: void, entity: AmericasmEntity, speed: number): void;

/**
 * Sets the entity no collision entity.
 *
 * Native `0x7DDC3C721FC840F9`.
 * @param entity1 The first entity.
 * @param entity2 The second entity.
 * @param thisFrameOnly `true` to apply it for one frame only.
 */
declare function SetEntityNoCollisionEntity(
  this: void,
  entity1: AmericasmEntity,
  entity2: AmericasmEntity,
  thisFrameOnly: boolean
): void;

/**
 * Sets the entity noweapondecals.
 *
 * Native `0x7C4165E239B1A688`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityNoweapondecals(this: void, entity: AmericasmEntity, p1: boolean): void;

/**
 * Sets the entity only damaged by relationship group.
 *
 * Native `0x0F522EFB93E0955D`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param relationshipGroup The relationship group. Takes a hash or a name. The game's scripts use
 * `PLAYER`, `rel_player_ally`.
 */
declare function SetEntityOnlyDamagedByRelationshipGroup(
  this: void,
  entity: AmericasmEntity,
  p1: boolean,
  relationshipGroup: number | string
): void;

/**
 * Sets the entity proofs.
 *
 * Native `0x9076F4470511F663`.
 * @param entity The entity: a ped, vehicle or object.
 * @param proofsBitset Which damage types the entity is immune to, as bits.
 * @param specialFlag `true` or `false` for the option “special flag”.
 */
declare function SetEntityProofs(
  this: void,
  entity: AmericasmEntity,
  proofsBitset: number,
  specialFlag: boolean
): void;

/**
 * Sets the entity rotation.
 *
 * Native `0x0121BBE16337CEB2`.
 * @param entity The entity: a ped, vehicle or object.
 * @param rotation Rotation in degrees around each axis.
 * @param rotationOrder Order the rotation axes are applied in.
 * @param arg3 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityRotation(
  this: void,
  entity: AmericasmEntity,
  rotation: vector3,
  rotationOrder: number,
  arg3: boolean
): void;

/**
 * Sets the entity rotation parallel to line.
 *
 * Native `0xAC03F3022BA44764`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityRotationParallelToLine(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  p7: boolean
): void;

/**
 * Sets the entity should freeze waiting on collision.
 *
 * Native `0x09FD360B8BF34B0C`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityShouldFreezeWaitingOnCollision(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the entity threat tier.
 *
 * Native `0x734164F8B4BC9453`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param tier The tier.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetEntityThreatTier(
  this: void,
  entity: AmericasmEntity,
  tier: number,
  p2: boolean
): void;

/**
 * Sets the entity trafficlight override.
 *
 * Native `0xB47B9FED1E77D95E`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param state The state.
 */
declare function SetEntityTrafficlightOverride(
  this: void,
  entity: AmericasmEntity,
  state: number
): void;

/**
 * Sets the entity velocity.
 *
 * Native `0x91692E90E3664484`.
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 */
declare function SetEntityVelocity(this: void, entity: AmericasmEntity, coords: vector3): void;

/**
 * Sets the entity visible.
 *
 * Native `0x37B27ED0E86B4B03`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityVisible(this: void, entity: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the focus entity.
 *
 * Native `0x70B42CF66AA5122A`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetFocusEntity(this: void, entity: AmericasmEntity): void;

/**
 * Sets the lights colour for entity.
 *
 * Native `0x9DD690B6913D5986`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param red Red, 0 to 255.
 * @param green Green, 0 to 255.
 * @param blue Blue, 0 to 255.
 */
declare function SetLightsColorForEntity(
  this: void,
  entity: AmericasmEntity,
  red: number,
  green: number,
  blue: number
): void;

/**
 * Sets the lights intensity for entity.
 *
 * Native `0x53A80D1BF83F0785`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param intensity How strong the effect is.
 */
declare function SetLightsIntensityForEntity(
  this: void,
  entity: AmericasmEntity,
  intensity: number
): void;

/**
 * Sets the material fill level for entity.
 *
 * Native `0x4D610E569969AA00`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param expressionType The expression type.
 * @param dofName The depth of field name. Takes a number: a text name becomes 0.
 * @param fillState How full it is.
 */
declare function SetMaterialFillLevelForEntity(
  this: void,
  entity: AmericasmEntity,
  expressionType: number,
  dofName: number,
  fillState: number
): void;

/**
 * Start entity fire.
 *
 * Native `0x5BB297DD3B238BE7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param intensity How strong the effect is.
 * @param boneIndex Index of the bone on the entity.
 * @param fireFlags Options, as bits.
 */
declare function StartEntityFire(
  this: void,
  entity: AmericasmEntity,
  intensity: number,
  boneIndex: number,
  fireFlags: number
): void;

/**
 * Stop entity fire.
 *
 * Native `0x3BF3E1677C6F8AE2`.
 * @param entity The entity: a ped, vehicle or object.
 * @param p0 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function StopEntityFire(
  this: void,
  entity: AmericasmEntity,
  p0: boolean,
  p1: boolean
): void;

/**
 * Unpin map entity.
 *
 * Native `0xC812A8A62D46387A`. Its name is unconfirmed.
 * @param pinId Id of the pinned map entity.
 */
declare function UnpinMapEntity(this: void, pinId: number): void;

/**
 * Unregister entity callback.
 *
 * Native `0x82DF070BC4BF6B97`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param callbackKey The callback. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `scriptevent`.
 * @param registration The registration.
 */
declare function UnregisterEntityCallback(
  this: void,
  entity: AmericasmEntity,
  callbackKey: number,
  registration: AmericasmEntity
): void;

/**
 * Unregister entity callback channel 2.
 *
 * Native `0xE742272164C8B8F5`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param callbackKey The callback. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `breakout`.
 * @param registration The registration.
 */
declare function UnregisterEntityCallbackChannel_2(
  this: void,
  entity: AmericasmEntity,
  callbackKey: number,
  registration: AmericasmEntity
): void;

/**
 * Attach bink movie to entity.
 *
 * Native `0x9260B80BE1CB2C3A`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ViAttachBinkMovieToEntity(this: void, i0: number, entity: AmericasmEntity): void;

/**
 * Gets the entity bone position packed.
 *
 * Native `0x27306B56B7FA2D4E`.
 * @param entity The entity: a ped, vehicle or object.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function ViGetEntityBonePositionPacked(
  this: void,
  entity: AmericasmEntity,
  i1: number
): vector3;

/**
 * Gets the script entity by name.
 *
 * Native `0x35AC71F2B30D834B`.
 * @param nameHash The name. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function ViGetScriptEntityByName(this: void, nameHash: number | string): AmericasmEntity;

/**
 * Pin map entity.
 *
 * Native `0x3980B5AE465105CB`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function ViPinMapEntity(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  i2: number
): number;

/**
 * Sets the entity bink movie.
 *
 * Native `0xB385BE27CFC70B7A`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function ViSetEntityBinkMovie(
  this: void,
  entity: AmericasmEntity,
  i1: number,
  i2: number
): boolean;

/**
 * Sets the map entity bink movie.
 *
 * Native `0xE309B60C1D5C5EFE`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function ViSetMapEntityBinkMovie(this: void, i0: number, i1: number, i2: number): boolean;

/**
 * Sets the script entity by name.
 *
 * Native `0x9C8B8128C3FA0054`. Its name is unconfirmed.
 * @param nameHash The name. Takes a hash or a name.
 * @param ped The ped (a person or animal).
 */
declare function ViSetScriptEntityByName(
  this: void,
  nameHash: number | string,
  ped: AmericasmEntity
): boolean;

/**
 * Waypoint playback start shooting at entity.
 *
 * Native `0xE3EE692DB50BA708`.
 * @param p0 Handle of a ped. Its role is not known yet.
 * @param p1 Handle of an entity. Its role is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `firing_pattern_burst_fire`.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function WaypointPlaybackStartShootingAtEntity(
  this: void,
  p0: AmericasmEntity,
  p1: AmericasmEntity,
  p2: boolean,
  p3: number | string,
  p4: number
): void;

/**
 * Would entity be occluded? Returns `true` or `false`.
 *
 * Native `0x6C00D67ECAB9054D`.
 * @param entityModelHash The entity's model. Takes a hash or a name.
 * @param coords Position in the world.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function WouldEntityBeOccluded(
  this: void,
  entityModelHash: number | string,
  coords: vector3,
  p4: boolean
): boolean;

// Graphics

/**
 * Add petrol trail decal info.
 *
 * Native `0x2FC2D1758CCAB049`.
 * @param coords Position in the world.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function AddPetrolTrailDecalInfo(this: void, coords: vector3, p3: number): void;

/**
 * Block pickup object light.
 *
 * Native `0xEE61E22EAF3EBCD7`. Its name is unconfirmed.
 * @param pickupObject The pickup's object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function BlockPickupObjectLight(
  this: void,
  pickupObject: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Clear timecycle modifier.
 *
 * Native `0x29CB6E04F1C0B50D`.
 */
declare function ClearTimecycleModifier(this: void): void;

/**
 * Does particle fx looped exist? Returns `true` or `false`.
 *
 * Native `0x9E1770D5622A500A`.
 * @param ptfxHandle Handle of the running particle effect.
 */
declare function DoesParticleFxLoopedExist(this: void, ptfxHandle: number): boolean;

/**
 * Draw bink movie.
 *
 * Native `0xC55C0C33D58CEC75`. Its name is unconfirmed.
 * @param binkMovie Handle of the video.
 * @param p1 Decimal number. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 * @param p5 Decimal number. What it does is not known yet.
 * @param r Red, 0 to 255.
 * @param g Green, 0 to 255.
 * @param b Blue, 0 to 255.
 * @param a Opacity: 0 is invisible, 255 is solid.
 */
declare function DrawBinkMovie(
  this: void,
  binkMovie: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number,
  p5: number,
  r: number,
  g: number,
  b: number,
  a: number
): void;

/**
 * Draw light with range.
 *
 * Native `0xF206D80B2D261FB3`.
 * @param pos Position in the world.
 * @param colorR Red, 0 to 255.
 * @param colorG Green, 0 to 255.
 * @param colorB Blue, 0 to 255.
 * @param range Distance in metres.
 * @param intensity How strong the effect is.
 */
declare function DrawLightWithRange(
  this: void,
  pos: vector3,
  colorR: number,
  colorG: number,
  colorB: number,
  range: number,
  intensity: number
): void;

/**
 * Gets the actual screen resolution.
 *
 * Native `0xB7AE79EB148BBA50`. Its name is unconfirmed.
 * @returns x: The x. y: The y.
 */
declare function GetActualScreenResolution(this: void): LuaMultiReturn<[x: number, y: number]>;

/**
 * Gets the is loading screen active.
 *
 * Native `0x6F9A64F38E2B40A7`.
 */
declare function GetIsLoadingScreenActive(this: void): boolean;

/**
 * Gets the screen position from world position.
 *
 * Native `0x3374F13934AF2850`.
 * @param world Position in the world.
 * @returns screenX: The screen x. screenY: The screen y.
 */
declare function GetScreenCoordFromWorldCoord(
  this: void,
  world: vector3
): LuaMultiReturn<[result: boolean, screenX: number, screenY: number]>;

/**
 * Gets the timecycle modifier index.
 *
 * Native `0x6C1D4C2C58FAC6BD`.
 */
declare function GetTimecycleModifierIndex(this: void): number;

/**
 * Has named particle effect asset loaded? Returns `true` or `false`.
 *
 * Native `0x6EC70A299A448D0D`.
 * @param fxNameHash The particle effect asset. Takes a hash or a name. The game's scripts use
 * `scr_ie`, `scr_scs`, `scr_css_fmm`.
 */
declare function HasNamedPtfxAssetLoaded(this: void, fxNameHash: number | string): boolean;

/**
 * Initiate screen fade out.
 *
 * Native `0xF9D89F596FC8A650`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 * @param i4 Whole number. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param i6 Whole number. What it does is not known yet.
 * @param i7 Whole number. What it does is not known yet.
 */
declare function InitiateScreenFadeOut(
  this: void,
  i0: number,
  i1: number,
  i2: number,
  i3: number,
  i4: number,
  b5: boolean,
  i6: number,
  i7: number
): void;

/**
 * Is entity on screen? Returns `true` or `false`.
 *
 * Native `0x272487E09EC3EA2A`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityOnScreen(this: void, entity: AmericasmEntity): boolean;

/**
 * Is screen faded in? Returns `true` or `false`.
 *
 * Native `0x0430B50DC8065BD9`.
 */
declare function IsScreenFadedIn(this: void): boolean;

/**
 * Is screen faded out? Returns `true` or `false`.
 *
 * Native `0x20D007B80AB8D37F`.
 */
declare function IsScreenFadedOut(this: void): boolean;

/**
 * Is screen fading in? Returns `true` or `false`.
 *
 * Native `0x005D10DBF313339C`.
 */
declare function IsScreenFadingIn(this: void): boolean;

/**
 * Is screen fading out? Returns `true` or `false`.
 *
 * Native `0x184772FFFD0C6410`.
 */
declare function IsScreenFadingOut(this: void): boolean;

/**
 * Remove decal.
 *
 * Native `0xD14F4477B658DFAA`.
 * @param decal Handle of the decal.
 */
declare function RemoveDecal(this: void, decal: number): void;

/**
 * Remove named particle effect asset.
 *
 * Native `0x61E37E5D0DF7997D`.
 * @param fxNameHash The particle effect asset. Takes a hash or a name. The game's scripts use
 * `scr_csc_psp`, `scr_cs`, `scr_story0_club_vv`.
 */
declare function RemoveNamedPtfxAsset(this: void, fxNameHash: number | string): void;

/**
 * Remove particle fx.
 *
 * Native `0x863676D6BA6A670A`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RemoveParticleFx(this: void, ptfxHandle: number, p1: boolean): void;

/**
 * Remove particle fx in range.
 *
 * Native `0x359DC497784A6FA1`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function RemoveParticleFxInRange(this: void, coords: vector3, radius: number): void;

/**
 * Request named particle effect asset.
 *
 * Native `0x43F2B1700D4DCAC4`.
 * @param fxNameHash The particle effect asset. Takes a hash or a name. The game's scripts use
 * `scr_ie`, `scr_story0_csc_psp`, `scr_csc_psp`.
 */
declare function RequestNamedPtfxAsset(this: void, fxNameHash: number | string): void;

/**
 * Reset particle fx override.
 *
 * Native `0x0818D210D8B4C254`.
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function ResetParticleFxOverride(this: void, name: number): void;

/**
 * Revoke screen fade out.
 *
 * Native `0x4CEEDCC24AA10604`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function RevokeScreenFadeOut(this: void, i0: number, i1: number, i2: number): void;

/**
 * Sets the carriable pickup light.
 *
 * Native `0x2142081B5B71B7FE`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetCarriablePickupLight(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the no loading screen.
 *
 * Native `0x55FC706AA347CEA9`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetNoLoadingScreen(this: void, toggle: boolean): void;

/**
 * Sets the particle fx looped alpha.
 *
 * Native `0xDCB08FAB77879189`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param alpha Opacity: 0.0 is invisible, 1.0 is solid.
 */
declare function SetParticleFxLoopedAlpha(this: void, ptfxHandle: number, alpha: number): void;

/**
 * Sets the particle fx looped colour.
 *
 * Native `0x9E39EF33DC678603`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param r Red, 0.0 to 1.0.
 * @param g Green, 0.0 to 1.0.
 * @param b Blue, 0.0 to 1.0.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function SetParticleFxLoopedColour(
  this: void,
  ptfxHandle: number,
  r: number,
  g: number,
  b: number,
  p4: boolean
): void;

/**
 * Sets the particle fx looped far clip dist.
 *
 * Native `0x25F5285564FB2B8E`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param range Distance in metres.
 */
declare function SetParticleFxLoopedFarClipDist(
  this: void,
  ptfxHandle: number,
  range: number
): void;

/**
 * Sets the particle fx looped offsets.
 *
 * Native `0x36B017C42C5B56A0`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param coords Position in the world.
 * @param rot Rotation in degrees around each axis.
 */
declare function SetParticleFxLoopedOffsets(
  this: void,
  ptfxHandle: number,
  coords: vector3,
  rot: vector3
): void;

/**
 * Sets the particle fx looped scale.
 *
 * Native `0x672F6C48E561E3F2`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param scale Size factor: 1.0 is normal size.
 */
declare function SetParticleFxLoopedScale(this: void, ptfxHandle: number, scale: number): void;

/**
 * Sets the particle fx non looped alpha.
 *
 * Native `0x58FD9315175CA6C7`.
 * @param alpha Opacity: 0.0 is invisible, 1.0 is solid.
 */
declare function SetParticleFxNonLoopedAlpha(this: void, alpha: number): void;

/**
 * Sets the particle fx non looped colour.
 *
 * Native `0x9A885CA49F47A412`.
 * @param r Red, 0.0 to 1.0.
 * @param g Green, 0.0 to 1.0.
 * @param b Blue, 0.0 to 1.0.
 */
declare function SetParticleFxNonLoopedColour(this: void, r: number, g: number, b: number): void;

/**
 * Sets the particle fx override.
 *
 * Native `0x6163816A418EE5E9`.
 * @param oldAsset The old asset. Takes a number: a text name becomes 0.
 * @param newAsset The new asset. Takes a number: a text name becomes 0.
 */
declare function SetParticleFxOverride(this: void, oldAsset: number, newAsset: number): void;

/**
 * Sets the script gfx draw order.
 *
 * Native `0xE374C7EB303387C6`.
 * @param drawOrder Position in the drawing order.
 */
declare function SetScriptGfxDrawOrder(this: void, drawOrder: number): void;

/**
 * Sets the timecycle modifier strength.
 *
 * Native `0x3AB3C0C80248B363`.
 * @param strength How strong the effect is.
 */
declare function SetTimecycleModifierStrength(this: void, strength: number): void;

/**
 * Sets the transition out of timecycle modifier.
 *
 * Native `0xDF26AA2B44938F80`.
 * @param strength How strong the effect is.
 */
declare function SetTransitionOutOfTimecycleModifier(this: void, strength: number): void;

/**
 * Sets the transition timecycle modifier.
 *
 * Native `0x0B7E27F3006D85F6`.
 * @param modifierName The modifier name. Takes a number: a text name becomes 0.
 * @param transition How long the change takes.
 */
declare function SetTransitionTimecycleModifier(
  this: void,
  modifierName: number,
  transition: number
): void;

/**
 * Shutdown loading screen.
 *
 * Native `0x7779252003E86281`.
 */
declare function ShutdownLoadingScreen(this: void): void;

/**
 * Stop particle fx looped.
 *
 * Native `0xF774ECC4DD68F0C5`.
 * @param ptfxHandle Handle of the running particle effect.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function StopParticleFxLooped(this: void, ptfxHandle: number, p1: boolean): void;

/**
 * Use particle fx asset.
 *
 * Native `0x3DCB22ED5EF24F80`.
 * @param name The name. Takes a number: a text name becomes 0. The game's scripts pass the hash of
 * `scr_csc_psp`, `scr_cont`, `scr_ie`.
 */
declare function UseParticleFxAsset(this: void, name: number): void;

/**
 * Draw sprite by key.
 *
 * Native `0x9F47B86CD5A28148`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param f3 Decimal number. What it does is not known yet.
 * @param f4 Decimal number. What it does is not known yet.
 * @param f5 Decimal number. What it does is not known yet.
 * @param f6 Decimal number. What it does is not known yet.
 * @param i7 Whole number. What it does is not known yet.
 * @param i8 Whole number. What it does is not known yet.
 * @param i9 Whole number. What it does is not known yet.
 * @param i10 Whole number. What it does is not known yet.
 * @param f11 Decimal number. What it does is not known yet.
 * @param f12 Decimal number. What it does is not known yet.
 * @param f13 Decimal number. What it does is not known yet.
 * @param f14 Decimal number. What it does is not known yet.
 */
declare function ViDrawSpriteByKey(
  this: void,
  any0: unknown,
  i1: number,
  f2: number,
  f3: number,
  f4: number,
  f5: number,
  f6: number,
  i7: number,
  i8: number,
  i9: number,
  i10: number,
  f11: number,
  f12: number,
  f13: number,
  f14: number
): void;

/**
 * Draw sprite with uv.
 *
 * Native `0x8D4DB9B0A2CE7065`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param any1 Neither its type nor its purpose is known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param f3 Decimal number. What it does is not known yet.
 * @param f4 Decimal number. What it does is not known yet.
 * @param f5 Decimal number. What it does is not known yet.
 * @param f6 Decimal number. What it does is not known yet.
 * @param i7 Whole number. What it does is not known yet.
 * @param i8 Whole number. What it does is not known yet.
 * @param i9 Whole number. What it does is not known yet.
 * @param i10 Whole number. What it does is not known yet.
 * @param f11 Decimal number. What it does is not known yet.
 * @param f12 Decimal number. What it does is not known yet.
 * @param f13 Decimal number. What it does is not known yet.
 * @param f14 Decimal number. What it does is not known yet.
 */
declare function ViDrawSpriteWithUv(
  this: void,
  any0: unknown,
  any1: unknown,
  f2: number,
  f3: number,
  f4: number,
  f5: number,
  f6: number,
  i7: number,
  i8: number,
  i9: number,
  i10: number,
  f11: number,
  f12: number,
  f13: number,
  f14: number
): void;

/**
 * Request particle effect asset async.
 *
 * Native `0x7C6958A17E7DE0FA`. Its name is unconfirmed.
 * @param assetHash The asset.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViRequestPtfxAssetAsync(
  this: void,
  assetHash: number,
  cancellationToken: unknown,
  taskType: number
): number;

// HUD & blips

/**
 * Add prop to minimap.
 *
 * Native `0x57744004EC6DEFA2`. Its name is unconfirmed.
 * @param minimapProp The minimap prop. Takes a hash or a name.
 * @param x X coordinate.
 * @param y Y coordinate.
 * @param i3 Whole number. What it does is not known yet.
 * @param p4 Whole number. What it does is not known yet.
 */
declare function AddPropToMinimap(
  this: void,
  minimapProp: number | string,
  x: number,
  y: number,
  i3: number,
  p4: number
): void;

/**
 * Blip add for position.
 *
 * Native `0x09692FFDAAB262AC`.
 * @param blipHash The blip type. Takes a hash or a name. The game's scripts use
 * `blip_style_objective`.
 * @param coords Position in the world.
 * @returns Handle of a blip.
 */
declare function BlipAddForCoords(this: void, blipHash: number | string, coords: vector3): number;

/**
 * Blip add for entity.
 *
 * Native `0x2591839EDC08B3D0`.
 * @param blipHash The blip type. Takes a hash or a name. The game's scripts use
 * `blip_style_objective`, `blip_style_friendly`.
 * @param entity The entity: a ped, vehicle or object.
 * @param hash2 What it selects is not known yet. Takes a hash or a name.
 * @param i3 Whole number. What it does is not known yet.
 * @param vec4 Position, direction or size: which one is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @returns Handle of a blip.
 */
declare function BlipAddForEntity(
  this: void,
  blipHash: number | string,
  entity: AmericasmEntity,
  hash2: number | string,
  i3: number,
  vec4: vector3,
  b5: boolean
): number;

/**
 * Blip add for radius.
 *
 * Native `0x15C345EFBC2ED6F4`. Its name is unconfirmed.
 * @param blipHash The blip type. Takes a hash or a name. The game's scripts use
 * `blip_style_objective`, `blip_style_area`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @returns Handle of a blip.
 */
declare function BlipAddForRadius(
  this: void,
  blipHash: number | string,
  coords: vector3,
  radius: number,
  b3: boolean
): number;

/**
 * Blip add for style.
 *
 * Native `0x3D69D139C1A6C206`. Its name is unconfirmed.
 * @param styleHash The blip style. Takes a hash or a name. The game's scripts use
 * `blip_style_tooltip_cash_dollar`.
 * @returns Handle of a blip.
 */
declare function BlipAddForStyle(this: void, styleHash: number | string): number;

/**
 * Blip add for volume.
 *
 * Native `0x5CBBC18F5910F3AB`. Its name is unconfirmed.
 * @param blipHash The blip type. Takes a hash or a name. The game's scripts use
 * `blip_style_objective`, `blip_style_area`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param b2 `true` or `false`. What it does is not known yet.
 * @returns Handle of a blip.
 */
declare function BlipAddForVolume(
  this: void,
  blipHash: number | string,
  volume: number,
  b2: boolean
): number;

/**
 * Blip add modifier.
 *
 * Native `0x40E921D099D2C9B5`.
 * @param blip The blip's handle.
 * @param modifierHash The blip modifier. Takes a hash or a name. The game's scripts use
 * `blip_modifier_hidden`.
 */
declare function BlipAddModifier(this: void, blip: number, modifierHash: number | string): boolean;

/**
 * Blip add style.
 *
 * Native `0x665C250F429D2678`. Its name is unconfirmed.
 * @param blip The blip's handle.
 * @param styleHash The blip style. Takes a hash or a name.
 */
declare function BlipAddStyle(this: void, blip: number, styleHash: number | string): boolean;

/**
 * Blip remove modifier.
 *
 * Native `0xC2873E904FA62842`.
 * @param blip The blip's handle.
 * @param modifierHash The blip modifier. Takes a hash or a name. The game's scripts use
 * `blip_modifier_hidden`.
 */
declare function BlipRemoveModifier(
  this: void,
  blip: number,
  modifierHash: number | string
): boolean;

/**
 * Blip set style.
 *
 * Native `0x67B53D6E12269B48`. Its name is unconfirmed.
 * @param blip The blip's handle.
 * @param styleHash The blip style. Takes a hash or a name. The game's scripts use
 * `blip_style_objective`.
 */
declare function BlipSetStyle(this: void, blip: number, styleHash: number | string): boolean;

/**
 * Busyspinner set text.
 *
 * Native `0x33BAC61B8087328A`. Its name is unconfirmed.
 * @param text The text to use.
 */
declare function BusyspinnerSetText(this: void, text: string): void;

/**
 * Clear blip.
 *
 * Native `0xD1E674FEFE46D735`. Its name is unconfirmed.
 * @param blip The blip's handle.
 */
declare function ClearBlip(this: void, blip: number): boolean;

/**
 * Gets the blip from entity.
 *
 * Native `0x4292902F92D3BE57`.
 * @param entity The entity: a ped, vehicle or object.
 * @param hash1 What it selects is not known yet. Takes a hash or a name.
 * @returns Handle of a blip.
 */
declare function GetBlipFromEntity(
  this: void,
  entity: AmericasmEntity,
  hash1: number | string
): number;

/**
 * Gets the GPS blip route found.
 *
 * Native `0x41605FF979625534`.
 */
declare function GetGpsBlipRouteFound(this: void): boolean;

/**
 * Gets the GPS blip route length.
 *
 * Native `0x0A37557A444BA3C3`.
 */
declare function GetGpsBlipRouteLength(this: void): number;

/**
 * Gets the HUD screen position from world position.
 *
 * Native `0x710EF4BD4C637E9D`.
 * @param world Position in the world.
 * @returns screenX: Vector. Its meaning is not known yet. screenY: Vector. Its meaning is not known
 * yet.
 */
declare function GetHudScreenPositionFromWorldPosition(
  this: void,
  world: vector3
): LuaMultiReturn<[result: number, screenX: vector3, screenY: vector3]>;

/**
 * Is blip attached to any entity? Returns `true` or `false`.
 *
 * Native `0x7072A1E116098987`. Its name is unconfirmed.
 * @param blip The blip's handle.
 */
declare function IsBlipAttachedToAnyEntity(this: void, blip: number): boolean;

/**
 * Remove prop from minimap.
 *
 * Native `0x5DD14C111FA80156`. Its name is unconfirmed.
 * @param minimapProp The minimap prop. Takes a hash or a name.
 */
declare function RemovePropFromMinimap(this: void, minimapProp: number | string): void;

/**
 * Reset minimap fow.
 *
 * Native `0x9388A28D14C34CC7`.
 * @param hash What to use, by name. Takes a hash or a name.
 */
declare function ResetMinimapFow(this: void, hash: number | string): void;

/**
 * Sets the blip category flag by key.
 *
 * Native `0xF2E464A4CC623307`. Its name is unconfirmed.
 * @param categoryKey The category. Takes a hash or a name. The game's scripts use
 * `missionobjectivearea`, `heatincidentarea`, `heatarea`.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetBlipCategoryFlagByKey(
  this: void,
  categoryKey: number | string,
  enabled: boolean
): void;

/**
 * Sets the blip label key.
 *
 * Native `0xDDBB343E2839E45E`. Its name is unconfirmed.
 * @param blip The blip's handle.
 * @param labelKey The label. Takes a number: a text name becomes 0.
 */
declare function SetBlipLabelKey(this: void, blip: number, labelKey: number): void;

/**
 * Sets the interaction action text.
 *
 * Native `0xDA932CAEE92F54FB`. Its name is unconfirmed.
 * @param action Id of the action.
 * @param text The text. Its type is not known yet.
 */
declare function SetInteractionActionText(this: void, action: number, text: unknown): void;

/**
 * Sets the minimap fow reveal coordinate.
 *
 * Native `0xA99134918CCB7BFD`.
 * @param coords Position in the world.
 * @param p3 What it selects is not known yet. Takes a hash or a name.
 */
declare function SetMinimapFowRevealCoordinate(
  this: void,
  coords: vector3,
  p3: number | string
): void;

/**
 * Sets the minimap fow should update.
 *
 * Native `0x0815AC2C9CD55EF4`. Its name is unconfirmed.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 */
declare function SetMinimapFowShouldUpdate(this: void, toggle: boolean, p1: number | string): void;

/**
 * Sets the minimap zone.
 *
 * Native `0x439336FF59A81362`. Its name is unconfirmed.
 * @param zone The zone. Takes a hash or a name.
 */
declare function SetMinimapZone(this: void, zone: number | string): void;

/**
 * Sets the text render id.
 *
 * Native `0xD72A98A81AAF321E`.
 * @param renderId Id of the render target.
 */
declare function SetTextRenderId(this: void, renderId: number): void;

/**
 * Show objective text.
 *
 * Native `0xBB8C275AF34A2E1E`. Its name is unconfirmed.
 * @param text The text. Its type is not known yet.
 */
declare function ShowObjectiveText(this: void, text: unknown): void;

/**
 * Text block delete.
 *
 * Native `0xB256518B77DAB261`. Its name is unconfirmed.
 * @param textBlock The text block. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `clb_heli`.
 */
declare function TextBlockDelete(this: void, textBlock: number): void;

/**
 * Text block is loaded.
 *
 * Native `0xDBAB40D05DCF1C47`. Its name is unconfirmed.
 * @param textBlock The text block. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `clb_heli`.
 */
declare function TextBlockIsLoaded(this: void, textBlock: number): boolean;

/**
 * Text block request.
 *
 * Native `0x0AEFBBF666EBA88C`. Its name is unconfirmed.
 * @param textBlock The text block. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `clb_heli`.
 */
declare function TextBlockRequest(this: void, textBlock: number): boolean;

/**
 * Trigger sonar blip.
 *
 * Native `0xC3203F118D22BCD0`.
 * @param typeHash The type. Takes a hash or a name.
 * @param x X coordinate.
 * @param y Y coordinate.
 * @param z Z coordinate (height).
 */
declare function TriggerSonarBlip(
  this: void,
  typeHash: number | string,
  x: number,
  y: number,
  z: number
): void;

/**
 * Trigger sonar blip on entity.
 *
 * Native `0x5A3B2836F385DD76`. Its name is unconfirmed.
 * @param typeHash The type. Takes a hash or a name.
 * @param entity The entity: a ped, vehicle or object.
 * @param f2 Decimal number. What it does is not known yet.
 */
declare function TriggerSonarBlipOnEntity(
  this: void,
  typeHash: number | string,
  entity: AmericasmEntity,
  f2: number
): void;

/**
 * Unlock minimap angle.
 *
 * Native `0xE8643D5FAC8C2171`.
 */
declare function UnlockMinimapAngle(this: void): void;

/**
 * Does text block exist? Returns `true` or `false`.
 *
 * Native `0xCF71285B5BAF0D63`. Its name is unconfirmed.
 * @param textBlock The text block. Takes a number: a text name becomes 0.
 */
declare function ViDoesTextBlockExist(this: void, textBlock: number): boolean;

// Network

/**
 * Gets the network time.
 *
 * Native `0x605594B785AB7801`.
 */
declare function GetNetworkTime(this: void): number;

/**
 * Gets the network time accurate.
 *
 * Native `0x06DFF16076FDC044`.
 */
declare function GetNetworkTimeAccurate(this: void): number;

/**
 * Network can bail.
 *
 * Native `0x7B86339EA7F31BBC`.
 */
declare function NetworkCanBail(this: void): number;

/**
 * Network check access and alert if fail.
 *
 * Native `0x8B21E109D57EED56`.
 */
declare function NetworkCheckAccessAndAlertIfFail(this: void): number;

/**
 * Network get entity is networked.
 *
 * Native `0xB8623387387D86A6`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkGetEntityIsNetworked(this: void, entity: AmericasmEntity): number;

/**
 * Network get this script is network script.
 *
 * Native `0x9616ACA1D6EF9966`.
 */
declare function NetworkGetThisScriptIsNetworkScript(this: void): number;

/**
 * Network handle from member id.
 *
 * Native `0x29E1A3B35F02DE41`.
 * @param memberId The member id, as text.
 * @param gamerHandleSize The gamer handle size.
 */
declare function NetworkHandleFromMemberId(
  this: void,
  memberId: string,
  gamerHandleSize: number
): void;

/**
 * Network handle from user id.
 *
 * Native `0x078513A3232AE227`.
 * @param userId The user id, as text.
 * @param gamerHandleSize The gamer handle size.
 */
declare function NetworkHandleFromUserId(this: void, userId: string, gamerHandleSize: number): void;

/**
 * Network has age restrictions.
 *
 * Native `0x766B9DF8ECAC0781`.
 */
declare function NetworkHasAgeRestrictions(this: void): boolean;

/**
 * Network has control of network id.
 *
 * Native `0x1FDEAE79B2C9F8F0`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkHasControlOfNetworkId(this: void, entity: AmericasmEntity): number;

/**
 * Network is host of this script.
 *
 * Native `0x19F9E54A7C32665E`.
 */
declare function NetworkIsHostOfThisScript(this: void): number;

/**
 * Network set script is safe for network game.
 *
 * Native `0x7A229EFFC2F1539C`.
 */
declare function NetworkSetScriptIsSafeForNetworkGame(this: void): void;

/**
 * Network set script ready for events.
 *
 * Native `0xC7A904DF8538ADEF`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function NetworkSetScriptReadyForEvents(this: void, toggle: boolean): void;

/**
 * Network spawn config set flags.
 *
 * Native `0xDABC8A2006B5F2A4`.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function NetworkSpawnConfigSetFlags(this: void, flags: number): void;

/**
 * Network spawn config set ground to root offset.
 *
 * Native `0x0951D0CBA6A88866`.
 * @param offset Distance to move by.
 */
declare function NetworkSpawnConfigSetGroundToRootOffset(this: void, offset: number): void;

/**
 * Network spawn config set level water depth.
 *
 * Native `0x6EEFBF06423398E4`. Its name is unconfirmed.
 * @param waterDepthLevel How deep the water may be.
 */
declare function NetworkSpawnConfigSetLevelWaterDepth(this: void, waterDepthLevel: number): void;

/**
 * Network spawn config set tuning float.
 *
 * Native `0x84673F72F9F7CD90`.
 * @param p0 What it selects is not known yet. Takes a hash or a name.
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function NetworkSpawnConfigSetTuningFloat(
  this: void,
  p0: number | string,
  p1: number
): void;

/**
 * Network unregister networked entity.
 *
 * Native `0x446FC7298C97197C`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkUnregisterNetworkedEntity(this: void, entity: AmericasmEntity): void;

/**
 * Network use logarithmic blending this frame.
 *
 * Native `0xBE5AA4907B9D41DC`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkUseLogarithmicBlendingThisFrame(this: void, entity: AmericasmEntity): void;

/**
 * Sets the network id exists on all machines.
 *
 * Native `0x77059C371FA17E57`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetNetworkIdExistsOnAllMachines(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

// Objects

/**
 * Create pickup.
 *
 * Native `0xC22A05A7045F73AF`.
 * @param pickupHash The pickup type. Takes a hash or a name.
 * @param coords Position in the world.
 * @param flags The flag. Takes a hash or a name.
 * @param p5 Whole number. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param modelHash The model. Takes a hash or a name.
 * @param p8 Whole number. What it does is not known yet.
 * @param p9 Decimal number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p10 Whole number. What it does is not known yet.
 * @returns Handle of a pickup.
 */
declare function CreatePickup(
  this: void,
  pickupHash: number | string,
  coords: vector3,
  flags: number | string,
  p5: number,
  p6: boolean,
  modelHash: number | string,
  p8: number,
  p9: number,
  entity: AmericasmEntity,
  p10: number
): AmericasmEntity;

/**
 * Damage object fragment by index.
 *
 * Native `0x406466F555530CC3`. Its name is unconfirmed.
 * @param object The object.
 * @param index Which entry to use.
 */
declare function DamageObjectFragmentByIndex(
  this: void,
  object: AmericasmEntity,
  index: number
): void;

/**
 * Does object of type exist at position? Returns `true` or `false`.
 *
 * Native `0x0BE8DEC0405B71D0`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param hash What to use, by name. Takes a hash or a name.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function DoesObjectOfTypeExistAtCoords(
  this: void,
  coords: vector3,
  radius: number,
  hash: number | string,
  p5: boolean
): boolean;

/**
 * Does pickup exist? Returns `true` or `false`.
 *
 * Native `0x52BF8B2E503E358A`.
 * @param pickup The pickup.
 */
declare function DoesPickupExist(this: void, pickup: AmericasmEntity): boolean;

/**
 * Does pickup object exist? Returns `true` or `false`.
 *
 * Native `0x0825515C26104924`.
 * @param pickupObject The pickup's object.
 */
declare function DoesPickupObjectExist(this: void, pickupObject: AmericasmEntity): boolean;

/**
 * Door system check action flag.
 *
 * Native `0x4F3FC8D791D557F4`. Its name is unconfirmed.
 * @param doorHash The door. Takes a hash or a name.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function DoorSystemCheckActionFlag(
  this: void,
  doorHash: number | string,
  flag: number
): boolean;

/**
 * Door system get is physics loaded.
 *
 * Native `0x03F702CB2068322B`.
 * @param p0 Neither its type nor its purpose is known yet.
 */
declare function DoorSystemGetIsPhysicsLoaded(this: void, p0: unknown): boolean;

/**
 * Fix object fragment.
 *
 * Native `0xB83742EA063E97EC`.
 * @param object The object.
 */
declare function FixObjectFragment(this: void, object: AmericasmEntity): void;

/**
 * Gets the closest object of type.
 *
 * Native `0xB6C9BC961EBC05DD`.
 * @param entity The entity: a ped, vehicle or object.
 * @param radius Radius in metres.
 * @param modelHash The model. Takes a hash or a name.
 * @param isMission `true` or `false` for the option “is mission”.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @returns Handle of an object.
 */
declare function GetClosestObjectOfType(
  this: void,
  entity: AmericasmEntity,
  radius: number,
  modelHash: number | string,
  isMission: boolean,
  p6: boolean,
  p7: boolean
): AmericasmEntity;

/**
 * Gets the looting pickup target entity.
 *
 * Native `0x1BAF6545A8D34CFD`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetLootingPickupTargetEntity(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the object fragment damage health.
 *
 * Native `0x6472FA69490402F8`.
 * @param object The object.
 * @param p0 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function GetObjectFragmentDamageHealth(
  this: void,
  object: AmericasmEntity,
  p0: boolean,
  p1: boolean
): number;

/**
 * Gets the object from indexed item.
 *
 * Native `0xAFE31A23E7FECC6D`. Its name is unconfirmed.
 * @param item The item.
 * @returns Handle of an object.
 */
declare function GetObjectFromIndexedItem(this: void, item: number): AmericasmEntity;

/**
 * Gets the object tint index.
 *
 * Native `0x04745BDC452B1AF1`. Its name is unconfirmed.
 * @param object The object.
 */
declare function GetObjectTintIndex(this: void, object: AmericasmEntity): number;

/**
 * Gets the pickup object.
 *
 * Native `0x9CF4DA51AF6643AA`.
 * @param pickup The pickup.
 * @returns Handle of an object.
 */
declare function GetPickupObject(this: void, pickup: AmericasmEntity): AmericasmEntity;

/**
 * Has entity been damaged by any object? Returns `true` or `false`.
 *
 * Native `0x7F32DC598C4489C7`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasEntityBeenDamagedByAnyObject(this: void, entity: AmericasmEntity): boolean;

/**
 * Has object been broken? Returns `true` or `false`.
 *
 * Native `0xB633BC1D754048F3`.
 * @param object The object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function HasObjectBeenBroken(this: void, object: AmericasmEntity, p1: boolean): boolean;

/**
 * Hide portable pickup when detached.
 *
 * Native `0x832176EF02C98921`. Its name is unconfirmed.
 * @param pickupObject The pickup's object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function HidePortablePickupWhenDetached(
  this: void,
  pickupObject: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Is door closed? Returns `true` or `false`.
 *
 * Native `0xEEBA5EB63ACE1175`.
 * @param doorHash The door. Takes a hash or a name.
 */
declare function IsDoorClosed(this: void, doorHash: number | string): boolean;

/**
 * Is entity an object? Returns `true` or `false`.
 *
 * Native `0x5C8A0210F5D85AB9`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAnObject(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity attached to any object? Returns `true` or `false`.
 *
 * Native `0x870FE54CCF93E09E`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAttachedToAnyObject(this: void, entity: AmericasmEntity): boolean;

/**
 * Is model an object? Returns `true` or `false`.
 *
 * Native `0xF3059961D8B11E46`. Its name is unconfirmed.
 * @param model The model. Takes a hash or a name.
 */
declare function IsModelAnObject(this: void, model: number | string): boolean;

/**
 * Make object not carriable.
 *
 * Native `0xD6F67CB29840312D`.
 * @param object The object.
 */
declare function MakeObjectNotCarriable(this: void, object: AmericasmEntity): void;

/**
 * Only clean up object when out of range.
 *
 * Native `0x0E606D855241B7F6`.
 * @param object The object.
 */
declare function OnlyCleanUpObjectWhenOutOfRange(this: void, object: AmericasmEntity): void;

/**
 * Place object on ground properly.
 *
 * Native `0x11DF055CA757AF15`.
 * @param object The object.
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function PlaceObjectOnGroundProperly(
  this: void,
  object: AmericasmEntity,
  b1: boolean,
  p1: boolean
): boolean;

/**
 * Prevent collection of portable pickup.
 *
 * Native `0x91D6BFDC6D5104A0`.
 * @param object The object.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function PreventCollectionOfPortablePickup(
  this: void,
  object: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Remove decals from object.
 *
 * Native `0x1FFECEBF04768D45`.
 * @param obj The object.
 */
declare function RemoveDecalsFromObject(this: void, obj: AmericasmEntity): void;

/**
 * Remove object high detail model.
 *
 * Native `0x9C50EA5369F459D8`. Its name is unconfirmed.
 * @param object The object. Its type is not known yet.
 */
declare function RemoveObjectHighDetailModel(this: void, object: unknown): void;

/**
 * Remove pickup.
 *
 * Native `0x5132D54DCD772753`.
 * @param pickup The pickup.
 */
declare function RemovePickup(this: void, pickup: AmericasmEntity): void;

/**
 * Sets the activate object physics as soon as it is unfrozen.
 *
 * Native `0x106F150ABF9EC807`.
 * @param object The object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetActivateObjectPhysicsAsSoonAsItIsUnfrozen(
  this: void,
  object: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the door allowed to be broken off.
 *
 * Native `0xBDD07FB3F7E04629`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param isBreakable `true` if the door can be broken off.
 */
declare function SetDoorAllowedToBeBrokenOff(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  isBreakable: boolean
): void;

/**
 * Sets the force object this frame.
 *
 * Native `0x791B61620AC7F7E6`.
 * @param coords Position in the world.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function SetForceObjectThisFrame(this: void, coords: vector3, p3: number): void;

/**
 * Sets the object allow low lod buoyancy.
 *
 * Native `0x34C22E2DB27629F8`.
 * @param object The object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetObjectAllowLowLodBuoyancy(
  this: void,
  object: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the object break scale.
 *
 * Native `0xE809A77600466002`. Its name is unconfirmed.
 * @param object The object.
 * @param scale Size factor: 1.0 is normal size.
 */
declare function SetObjectBreakScale(this: void, object: AmericasmEntity, scale: number): void;

/**
 * Sets the object burn level.
 *
 * Native `0x2324453AD86839CC`. Its name is unconfirmed.
 * @param object The object.
 * @param burnLevel How burnt the object is.
 * @param affectAsh `true` to change the ash as well.
 */
declare function SetObjectBurnLevel(
  this: void,
  object: AmericasmEntity,
  burnLevel: number,
  affectAsh: boolean
): void;

/**
 * Sets the object force vehicles to avoid.
 *
 * Native `0x309B4C55880CC0D3`.
 * @param object The object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetObjectForceVehiclesToAvoid(
  this: void,
  object: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the object glow in same team.
 *
 * Native `0x9CD391093154AB0B`. Its name is unconfirmed.
 * @param pickup The pickup: handle of an object.
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetObjectGlowInSameTeam(this: void, pickup: AmericasmEntity, f1: number): void;

/**
 * Sets the object interaction preset.
 *
 * Native `0x010C80883550D433`. Its name is unconfirmed.
 * @param object The object.
 * @param presetFlags Options, as bits.
 */
declare function SetObjectInteractionPreset(
  this: void,
  object: AmericasmEntity,
  presetFlags: number
): void;

/**
 * Sets the object kickable.
 *
 * Native `0x2B67D96048FE825B`. Its name is unconfirmed.
 * @param object The object.
 * @param kickable `true` if it can be kicked.
 */
declare function SetObjectKickable(this: void, object: AmericasmEntity, kickable: boolean): void;

/**
 * Sets the object physics params.
 *
 * Native `0x218206F00920916F`.
 * @param object The object.
 * @param weight The weight.
 * @param p2 Decimal number. What it does is not known yet.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @param vec4 Position, direction or size: which one is not known yet.
 * @param p9 Decimal number. What it does is not known yet.
 * @param p10 Decimal number. What it does is not known yet.
 * @param buoyancy How well the object floats.
 */
declare function SetObjectPhysicsParams(
  this: void,
  object: AmericasmEntity,
  weight: number,
  p2: number,
  vec3: vector3,
  vec4: vector3,
  p9: number,
  p10: number,
  buoyancy: number
): void;

/**
 * Sets the object speed boost amount.
 *
 * Native `0x59989637210610E8`. Its name is unconfirmed.
 * @param object The object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetObjectSpeedBoostAmount(this: void, object: AmericasmEntity, p1: boolean): void;

/**
 * Sets the object takes damage from colliding with buildings.
 *
 * Native `0xAAEF5A2D1490E564`.
 * @param object The object.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetObjectTakesDamageFromCollidingWithBuildings(
  this: void,
  object: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the object targettable.
 *
 * Native `0xF0A5027E758C6E96`.
 * @param object The object.
 * @param targettable `true` if it can be targeted.
 */
declare function SetObjectTargettable(
  this: void,
  object: AmericasmEntity,
  targettable: boolean
): void;

/**
 * Sets the object targettable focus.
 *
 * Native `0xB8E55F715DD8ED17`. Its name is unconfirmed.
 * @param object The object.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetObjectTargettableFocus(
  this: void,
  object: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Sets the object tint index.
 *
 * Native `0xACDB2FCC68E25FFA`.
 * @param object The object.
 * @param tintIndex The tint index.
 */
declare function SetObjectTintIndex(this: void, object: AmericasmEntity, tintIndex: number): void;

/**
 * Sets the pickup not lootable.
 *
 * Native `0x0DE5F3C56D17809F`.
 * @param p0 Handle of an entity. Its role is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetPickupNotLootable(this: void, p0: AmericasmEntity, p1: boolean): void;

/**
 * Create object async.
 *
 * Native `0xB5D931480F975EE7`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param any4 Neither its type nor its purpose is known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param b6 `true` or `false`. What it does is not known yet.
 * @param i7 Whole number. What it does is not known yet.
 * @param any8 Neither its type nor its purpose is known yet.
 * @param i9 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreateObjectAsync(
  this: void,
  any0: unknown,
  vec1: vector3,
  b2: boolean,
  b3: boolean,
  any4: unknown,
  b5: boolean,
  b6: boolean,
  i7: number,
  any8: unknown,
  i9: number
): number;

/**
 * Create object async V2.
 *
 * Native `0x62D7F2A8EC299D67`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param any4 Neither its type nor its purpose is known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param i6 Whole number. What it does is not known yet.
 * @param any7 Neither its type nor its purpose is known yet.
 * @param i8 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreateObjectAsyncV2(
  this: void,
  any0: unknown,
  vec1: vector3,
  b2: boolean,
  b3: boolean,
  any4: unknown,
  b5: boolean,
  i6: number,
  any7: unknown,
  i8: number
): number;

// Peds

/**
 * Absolve ped from witnesses.
 *
 * Native `0x18C604751D80CE34`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of `LAW`,
 * `koltandassociates`.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function AbsolvePedFromWitnesses(
  this: void,
  ped: AmericasmEntity,
  i1: number,
  b2: boolean
): void;

/**
 * Add blood pools for ped.
 *
 * Native `0x0C1416C020317316`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function AddBloodPoolsForPed(this: void, ped: AmericasmEntity): void;

/**
 * Add blood pools for ped with params.
 *
 * Native `0x9105B6B43CB611E1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 * @param size The size.
 * @param p3 Decimal number. What it does is not known yet.
 * @param i4 Whole number. What it does is not known yet.
 */
declare function AddBloodPoolsForPedWithParams(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  size: number,
  p3: number,
  i4: number
): void;

/**
 * Add inventory item to ped.
 *
 * Native `0xCB938A84ADA7AA53`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet.
 * @param any2 Neither its type nor its purpose is known yet.
 * @param i3 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function AddInventoryItemToPed(
  this: void,
  ped: AmericasmEntity,
  i1: number,
  any2: unknown,
  i3: number
): number;

/**
 * Add ped behaviour tag.
 *
 * Native `0x5002B783FE5F3AED`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param behaviorTagKey The behaviour tag. Takes a hash or a name. The game's scripts use
 * `buddy_on_mission`, `buddy_force_armed`, `buddy_block_observe_interaction`.
 */
declare function AddPedBehaviorTag(
  this: void,
  ped: AmericasmEntity,
  behaviorTagKey: number | string
): void;

/**
 * Add ped stay out volume.
 *
 * Native `0x84CC840F164E97AD`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function AddPedStayOutVolume(this: void, ped: AmericasmEntity, volume: number): number;

/**
 * Add ped target reference.
 *
 * Native `0x5EBF4ADCC6B66A5A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param target The target.
 */
declare function AddPedTargetReference(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity
): void;

/**
 * Add ped to conversation.
 *
 * Native `0xBBC6A9186A260B43`.
 * @param index Which entry to use.
 * @param ped The ped (a person or animal).
 * @param p2 Whole number. What it does is not known yet. The game's scripts pass the hash of
 * `jason`, `lucia`, `mattia`.
 */
declare function AddPedToConversation(
  this: void,
  index: number,
  ped: AmericasmEntity,
  p2: number
): void;

/**
 * Apply damage to ped.
 *
 * Native `0x29C0E72B968EA831`.
 * @param ped The ped (a person or animal).
 * @param damageAmount Amount of damage.
 * @param p2 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param weaponType The weapon. Takes a hash or a name.
 */
declare function ApplyDamageToPed(
  this: void,
  ped: AmericasmEntity,
  damageAmount: number,
  p2: number,
  entity: AmericasmEntity,
  p3: boolean,
  weaponType: number | string
): void;

/**
 * Apply ped blood damage by zone.
 *
 * Native `0x4D5D9DF525455468`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function ApplyPedBloodDamageByZone(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/**
 * Apply ped damage pack.
 *
 * Native `0x7734F6C0B9206E78`.
 * @param ped The ped (a person or animal).
 * @param damagePackHash The damage pack: a preset of wounds. Takes a hash or a name.
 * @param damage Amount of damage.
 * @param mult Factor: 1.0 changes nothing.
 */
declare function ApplyPedDamagePack(
  this: void,
  ped: AmericasmEntity,
  damagePackHash: number | string,
  damage: number,
  mult: number
): void;

/**
 * Are all ambient ped reservations ready? Returns `true` or `false`.
 *
 * Native `0x6C11AB8DA1BDF00D`. Its name is unconfirmed.
 */
declare function AreAllAmbientPedReservationsReady(this: void): boolean;

/**
 * Attach camera to ped bone.
 *
 * Native `0xB3FCDB35203E1B5B`.
 * @param cam The camera's handle.
 * @param ped The ped (a person or animal).
 * @param boneIndex Index of the bone on the entity.
 * @param coords Position in the world.
 * @param heading The database calls this “heading”, but the game reads `true` or `false`. Check it
 * before you rely on it.
 */
declare function AttachCamToPedBone(
  this: void,
  cam: number,
  ped: AmericasmEntity,
  boneIndex: number,
  coords: vector3,
  heading: boolean
): void;

/**
 * Can ped hear target ped? Returns `true` or `false`.
 *
 * Native `0x5C4FE9FEF1561534`. Its name is unconfirmed.
 * @param source The ped that makes the sound.
 * @param listener The ped that listens.
 */
declare function CanPedHearTargetPed(
  this: void,
  source: AmericasmEntity,
  listener: AmericasmEntity
): boolean;

/**
 * Can ped in combat see target? Returns `true` or `false`.
 *
 * Native `0x9EF2F8DE152BD21C`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 */
declare function CanPedInCombatSeeTarget(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity
): boolean;

/**
 * Can ped see ped cached.
 *
 * Native `0x7D27C5CF626B8C34`.
 * @param ped The ped (a person or animal).
 * @param targetPed The target ped.
 */
declare function CanPedSeePedCached(
  this: void,
  ped: AmericasmEntity,
  targetPed: AmericasmEntity
): number;

/**
 * Change ped stamina.
 *
 * Native `0x3F1794613C2B48AB`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param amount The amount.
 */
declare function ChangePedStamina(this: void, ped: AmericasmEntity, amount: number): boolean;

/**
 * Change player to ped.
 *
 * Native `0x0AB768C90340657C`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param ped The ped (a person or animal).
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 */
declare function ChangePlayerToPed(
  this: void,
  i0: number,
  ped: AmericasmEntity,
  b2: boolean,
  b3: boolean,
  b4: boolean
): boolean;

/**
 * Clear ped blood damage.
 *
 * Native `0x5A5BA7E8701DD98A`.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedBloodDamage(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped blood damage by zone.
 *
 * Native `0xABF7260BA91C4873`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function ClearPedBloodDamageByZone(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Clear ped combat style.
 *
 * Native `0xD7CD496F877EA03A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function ClearPedCombatStyle(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Clear ped combat style mod.
 *
 * Native `0x32834DC6E05ECD34`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param combatStyleModHash The combat style mod. Takes a hash or a name. The game's scripts use
 * `script_holdfire`, `script_usecombatloco`, `script_focusonmovement`.
 */
declare function ClearPedCombatStyleMod(
  this: void,
  ped: AmericasmEntity,
  combatStyleModHash: number | string
): void;

/**
 * Clear ped combat targets.
 *
 * Native `0x07956039D15A7F34`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedCombatTargets(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped component 2a flag 620 by index.
 *
 * Native `0xE938BD84E5FBA373`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function ClearPedComponent_2aFlag_620ByIndex(
  this: void,
  ped: AmericasmEntity,
  flagIndex: number
): void;

/**
 * Clear ped controller flag.
 *
 * Native `0x14D76F7A8AFEFF04`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function ClearPedControllerFlag(this: void, ped: AmericasmEntity, flagIndex: number): void;

/**
 * Clear ped damage decal by zone.
 *
 * Native `0x1033B5D5ADC38651`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function ClearPedDamageDecalByZone(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  p2: number
): void;

/**
 * Clear ped desired loco motion type.
 *
 * Native `0x2705DD77A70824A4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedDesiredLocoMotionType(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped env dirt.
 *
 * Native `0x597BAD5A9A7A26AA`.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedEnvDirt(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped last weapon damage.
 *
 * Native `0x39A0971BF78270B4`.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedLastWeaponDamage(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped law records for faction.
 *
 * Native `0xA69A47FF7FACE4E7`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of `LAW`.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 */
declare function ClearPedLawRecordsForFaction(
  this: void,
  ped: AmericasmEntity,
  i1: number,
  b2: boolean,
  b3: boolean
): void;

/**
 * Clear ped secondary task.
 *
 * Native `0x06DF28F8E8931309`.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedSecondaryTask(this: void, ped: AmericasmEntity): void;

/**
 * Clear ped tasks.
 *
 * Native `0xE9500D321E10C3ED`.
 * @param ped The ped (a person or animal).
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function ClearPedTasks(
  this: void,
  ped: AmericasmEntity,
  arg1: boolean,
  arg2: boolean
): void;

/**
 * Clear ped tasks immediately.
 *
 * Native `0x834CDF67555CB075`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param resetCrouch `true` to reset crouching.
 */
declare function ClearPedTasksImmediately(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  resetCrouch: boolean
): void;

/**
 * Clear ped wetness.
 *
 * Native `0x255BC181638DF889`.
 * @param ped The ped (a person or animal).
 */
declare function ClearPedWetness(this: void, ped: AmericasmEntity): void;

/**
 * Compute ped move blend ratio for max speed.
 *
 * Native `0xF9862919B940D57E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param maxMoveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 */
declare function ComputePedMoveBlendRatioForMaxSpeed(
  this: void,
  ped: AmericasmEntity,
  maxMoveBlendRatio: number
): number;

/**
 * Copy ped outfit to collection.
 *
 * Native `0xB50C7619AE6B8700`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet.
 */
declare function CopyPedOutfitToCollection(this: void, ped: AmericasmEntity, i1: number): boolean;

/**
 * Cuff ped.
 *
 * Native `0x69182E8B867EFC85`.
 * @param ped The ped (a person or animal).
 */
declare function CuffPed(this: void, ped: AmericasmEntity): void;

/**
 * Disable ped heatscale override.
 *
 * Native `0xD23837F020F51507`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function DisablePedHeatscaleOverride(this: void, ped: AmericasmEntity): void;

/**
 * Disable ped injured on ground behaviour.
 *
 * Native `0x31DD415D8CC3782B`.
 * @param ped The ped (a person or animal).
 */
declare function DisablePedInjuredOnGroundBehaviour(this: void, ped: AmericasmEntity): void;

/**
 * Does context exist for this ped? Returns `true` or `false`.
 *
 * Native `0x686575CC36EAAA0C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param speechNameHash The speech line. Takes a hash or a name.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function DoesContextExistForThisPed(
  this: void,
  ped: AmericasmEntity,
  speechNameHash: number | string,
  p2: boolean
): boolean;

/**
 * Fake set ped loco injured.
 *
 * Native `0xA7167B7E74C34F7E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param f2 Decimal number. What it does is not known yet.
 */
declare function FakeSetPedLocoInjured(
  this: void,
  ped: AmericasmEntity,
  enabled: boolean,
  f2: number
): void;

/**
 * Find entity looting ped.
 *
 * Native `0x3197B0F710D26128`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of a ped.
 */
declare function FindEntityLootingPed(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Force ped AI and animation update.
 *
 * Native `0xEDB7D5E5DDF7BC7F`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function ForcePedAiAndAnimationUpdate(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Force ped death.
 *
 * Native `0xA2BACC75E3178AAF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param pedKiller What counts as the killer.
 * @param weapon The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_pistol_polymer_default`, `weaponspec_autorifle_assault_default`,
 * `weaponspec_pistol_service_default`.
 */
declare function ForcePedDeath(
  this: void,
  ped: AmericasmEntity,
  pedKiller: AmericasmEntity,
  weapon: number | string
): void;

/**
 * Force ped motion state.
 *
 * Native `0xB0A8F2350D769A2F`.
 * @param ped The ped (a person or animal).
 * @param motionStateHash The movement state. Takes a hash or a name. The game's scripts use
 * `MotionState_Walk`, `MotionState_Sprint`, `MotionState_Idle`.
 * @param shouldReset `true` to restart it if it is already running.
 * @param updateState The update state.
 * @param forceAIPreCameraUpdate `true` or `false` for the option “force AI pre camera update”.
 */
declare function ForcePedMotionState(
  this: void,
  ped: AmericasmEntity,
  motionStateHash: number | string,
  shouldReset: boolean,
  updateState: number,
  forceAIPreCameraUpdate: boolean
): boolean;

/**
 * Force ped to open parachute.
 *
 * Native `0xF4B8DDDEE91BD17F`.
 * @param ped The ped (a person or animal).
 */
declare function ForcePedToOpenParachute(this: void, ped: AmericasmEntity): void;

/**
 * Gets the best ped weapon.
 *
 * Native `0x7477751D7B7C1671`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function GetBestPedWeapon(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean
): number;

/**
 * Gets the best ped weapon in group.
 *
 * Native `0x6718391760986D62`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param weaponGroup The weapon group. Takes a hash or a name. The game's scripts use
 * `group_pistol`, `group_rifle`, `group_smg`.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function GetBestPedWeaponInGroup(
  this: void,
  ped: AmericasmEntity,
  weaponGroup: number | string,
  p2: boolean,
  p3: boolean
): number;

/**
 * Gets the carrier as ped.
 *
 * Native `0x21FFB32BF647C197`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of a ped.
 */
declare function GetCarrierAsPed(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Gets the current ped weapon.
 *
 * Native `0x465FE2ABC5781BB4`.
 * @param ped The ped (a person or animal).
 * @param slotIndex Which slot to use.
 * @param doDeadCheck `true` to check first whether the ped is dead.
 * @returns weaponHash: The weapon.
 */
declare function GetCurrentPedWeapon(
  this: void,
  ped: AmericasmEntity,
  slotIndex: number,
  doDeadCheck: boolean
): LuaMultiReturn<[result: boolean, weaponHash: number]>;

/**
 * Gets the current ped weapon ammo type.
 *
 * Native `0xCAA011EC8184E65B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param weaponObject The weapon's object.
 */
declare function GetCurrentPedWeaponAmmoType(
  this: void,
  ped: AmericasmEntity,
  weaponObject: AmericasmEntity
): number;

/**
 * Gets the current ped weapon entity index.
 *
 * Native `0x650F4A03C4C6F56C`.
 * @param ped The ped (a person or animal).
 * @param attachPoint Which weapon attach point of the ped to use.
 * @returns Handle of an entity.
 */
declare function GetCurrentPedWeaponEntityIndex(
  this: void,
  ped: AmericasmEntity,
  attachPoint: number
): AmericasmEntity;

/**
 * Gets the current target for ped.
 *
 * Native `0x6BFF5F4A3299015D`.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetCurrentTargetForPed(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the equipped item kit data for ped.
 *
 * Native `0x21657BA953693A3B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns The meaning of this value is not known yet.
 */
declare function GetEquippedItemKitDataForPed(this: void, ped: AmericasmEntity): number;

/**
 * Gets the first entity ped is carrying.
 *
 * Native `0xB0D3D66927F932D5`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetFirstEntityPedIsCarrying(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the is ped in dispute with ped.
 *
 * Native `0xEDFEB46DCCEAAF4D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param pedInDisputeWith The other ped in the dispute.
 */
declare function GetIsPedInDisputeWithPed(
  this: void,
  ped: AmericasmEntity,
  pedInDisputeWith: AmericasmEntity
): boolean;

/**
 * Gets the is ped responding to negative interaction.
 *
 * Native `0x1991F7DB3CDE4539`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param player The player's ped.
 */
declare function GetIsPedRespondingToNegativeInteraction(
  this: void,
  ped: AmericasmEntity,
  player: AmericasmEntity
): boolean;

/**
 * Gets the is ped responding to positive interaction.
 *
 * Native `0x14C1554868ED714E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param player The player's ped.
 */
declare function GetIsPedRespondingToPositiveInteraction(
  this: void,
  ped: AmericasmEntity,
  player: AmericasmEntity
): boolean;

/**
 * Gets the item interaction entity from ped.
 *
 * Native `0x58EB2497FA5FEFF1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param item The item. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function GetItemInteractionEntityFromPed(
  this: void,
  ped: AmericasmEntity,
  item: number | string
): AmericasmEntity;

/**
 * Gets the last played speech for ped.
 *
 * Native `0x897996699400483D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetLastPlayedSpeechForPed(this: void, ped: AmericasmEntity): number;

/**
 * Gets the melee target for ped.
 *
 * Native `0xED6802C6E75C1611`.
 * @param ped The ped (a person or animal).
 * @returns Handle of a ped.
 */
declare function GetMeleeTargetForPed(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the num free slots in ped pool.
 *
 * Native `0x356EA71DCEC88712`.
 */
declare function GetNumFreeSlotsInPedPool(this: void): number;

/**
 * Gets the ped accuracy.
 *
 * Native `0x1343F329C80B52A9`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedAccuracy(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped ammo by type.
 *
 * Native `0xAA86B93EC62DDFCE`.
 * @param ped The ped (a person or animal).
 * @param ammoTypeHash The ammo type. Takes a hash or a name. The game's scripts use `ammo_pistol`,
 * `ammo_rifle`, `ammo_smg`.
 */
declare function GetPedAmmoByType(
  this: void,
  ped: AmericasmEntity,
  ammoTypeHash: number | string
): number;

/**
 * Gets the ped ammo type from weapon.
 *
 * Native `0xCD94608B80152C74`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_autorifle_carbine_default`, `weaponspec_pistol_polymer_default`.
 */
declare function GetPedAmmoTypeFromWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string
): number;

/**
 * Gets the ped as group leader.
 *
 * Native `0x2A016C13A3319724`.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of a ped.
 */
declare function GetPedAsGroupLeader(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped as group member.
 *
 * Native `0x30DC1268AEBAAB7C`.
 * @param entity The entity: a ped, vehicle or object.
 * @param memberNumber Which member of the group to use.
 * @returns Handle of a ped.
 */
declare function GetPedAsGroupMember(
  this: void,
  entity: AmericasmEntity,
  memberNumber: number
): AmericasmEntity;

/**
 * Gets the ped blackboard bool.
 *
 * Native `0x67D296BAB670D188`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardBool(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): boolean;

/**
 * Gets the ped blackboard float.
 *
 * Native `0xEE704BA1A91A72B2`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardFloat(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): number;

/**
 * Gets the ped blackboard hash.
 *
 * Native `0x4406F5C340A186E4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardHash(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): number;

/**
 * Gets the ped blackboard script bool.
 *
 * Native `0x6D246732B6ED201B`.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardScriptBool(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): boolean;

/**
 * Gets the ped blackboard script float.
 *
 * Native `0xBACEE1485D602FF2`.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardScriptFloat(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): number;

/**
 * Gets the ped blackboard script int.
 *
 * Native `0x67070F9848E46E4C`.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function GetPedBlackboardScriptInt(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): number;

/**
 * Gets the ped bone position.
 *
 * Native `0xBF1794B1E83F8039`.
 * @param ped The ped (a person or animal).
 * @param boneId Id of the bone.
 * @param offset Offset from the entity.
 */
declare function GetPedBoneCoords(
  this: void,
  ped: AmericasmEntity,
  boneId: number,
  offset: vector3
): vector3;

/**
 * Gets the ped bone index.
 *
 * Native `0x41A551CEC0BD72F7`.
 * @param ped The ped (a person or animal).
 * @param boneId Id of the bone.
 */
declare function GetPedBoneIndex(this: void, ped: AmericasmEntity, boneId: number): number;

/**
 * Gets the ped brawling style.
 *
 * Native `0xBBA013AE1394A641`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedBrawlingStyle(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped cause of death.
 *
 * Native `0x4D2D23A6E9001BD5`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedCauseOfDeath(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped combat attribute.
 *
 * Native `0x91D61B1C33D4DFA6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param attributeIndex Which attribute to use.
 */
declare function GetPedCombatAttribute(
  this: void,
  ped: AmericasmEntity,
  attributeIndex: number
): boolean;

/**
 * Gets the ped combat movement.
 *
 * Native `0x03514C0A2156DBED`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedCombatMovement(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped combat range.
 *
 * Native `0x2471D05F0626080D`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedCombatRange(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped component 2c value 14.
 *
 * Native `0xC70D608404473FE8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedComponent_2cValue_14(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped config flag.
 *
 * Native `0x376D4AEC811ACEE7`.
 * @param ped The ped (a person or animal).
 * @param flagId Which flag or flags to use. The values are not documented yet.
 */
declare function GetPedConfigFlag(this: void, ped: AmericasmEntity, flagId: number): boolean;

/**
 * Gets the ped crouch movement.
 *
 * Native `0x294D59B6750719B8`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param ped The ped (a person or animal).
 */
declare function GetPedCrouchMovement(
  this: void,
  entity: AmericasmEntity,
  ped: AmericasmEntity
): number;

/**
 * Gets the ped current held weapon.
 *
 * Native `0xA8FED2547BDA3A0F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedCurrentHeldWeapon(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped current move blend ratio.
 *
 * Native `0x2D3AC8F409FE9A1E`.
 * @param ped The ped (a person or animal).
 * @returns speedX: Vector. Its meaning is not known yet. speedY: Vector. Its meaning is not known
 * yet.
 */
declare function GetPedCurrentMoveBlendRatio(
  this: void,
  ped: AmericasmEntity
): LuaMultiReturn<[result: boolean, speedX: vector3, speedY: vector3]>;

/**
 * Gets the ped damage cleanliness.
 *
 * Native `0x0174F4B57710012A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedDamageCleanliness(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped defensive area position.
 *
 * Native `0x9226B32EC3F94787`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function GetPedDefensiveAreaPosition(
  this: void,
  ped: AmericasmEntity,
  p1: boolean
): vector3;

/**
 * Gets the ped defensive volume.
 *
 * Native `0xF87CC96410D19078`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @returns Handle of a volume.
 */
declare function GetPedDefensiveVolume(this: void, ped: AmericasmEntity, p1: boolean): number;

/**
 * Gets the ped desired move blend ratio.
 *
 * Native `0x357AEC127AE82B59`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedDesiredMoveBlendRatio(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped drunkness.
 *
 * Native `0xB965429790489BBD`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedDrunkness(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped from indexed item.
 *
 * Native `0xBF98232BC004EAAC`. Its name is unconfirmed.
 * @param item The item.
 * @returns Handle of a ped.
 */
declare function GetPedFromIndexedItem(this: void, item: number): AmericasmEntity;

/**
 * Gets the ped grappler.
 *
 * Native `0x9DD62CE82F48514A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of a ped.
 */
declare function GetPedGrappler(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped grapple state.
 *
 * Native `0x68E5597FDCEE0EA2`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedGrappleState(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped grapple style.
 *
 * Native `0xF0290C1C8AC4EA52`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedGrappleStyle(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped group index.
 *
 * Native `0x4B18598A0E9D1ECC`.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetPedGroupIndex(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped has interacted with player.
 *
 * Native `0xBB4954CB6B81BC0A`. Its name is unconfirmed.
 * @param targetPed The target ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param flag Which flag or flags to use. The values are not documented yet.
 * @param durationMs Time in milliseconds.
 */
declare function GetPedHasInteractedWithPlayer(
  this: void,
  targetPed: AmericasmEntity,
  i1: number,
  flag: number,
  durationMs: number
): boolean;

/**
 * Gets the ped has simple player memory changed.
 *
 * Native `0x90E268493C66A2C6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param memoryType The memory type.
 * @param ms Time in milliseconds.
 */
declare function GetPedHasSimplePlayerMemoryChanged(
  this: void,
  ped: AmericasmEntity,
  memoryType: number,
  ms: number
): boolean;

/**
 * Gets the ped height.
 *
 * Native `0x8DEE048BE2B6E330`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedHeight(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped indexed state byte.
 *
 * Native `0x7B4746AD264EF619`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedIndexedStateByte(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped interaction personality.
 *
 * Native `0x4507736D2852C381`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedInteractionPersonality(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped in transport seat.
 *
 * Native `0xE5C12AEA0013B4F5`. Its name is unconfirmed.
 * @param transportEntity The transport the seats belong to.
 * @param seatIndex Index of the vehicle seat.
 * @returns Handle of a ped.
 */
declare function GetPedInTransportSeat(
  this: void,
  transportEntity: AmericasmEntity,
  seatIndex: number
): AmericasmEntity;

/**
 * Gets the ped is being grappled.
 *
 * Native `0x4A74FBEAC42030DA`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedIsBeingGrappled(this: void, ped: AmericasmEntity): boolean;

/**
 * Gets the ped is doing combat roll.
 *
 * Native `0x1106790C0F3A8B35`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedIsDoingCombatRoll(this: void, ped: AmericasmEntity): boolean;

/**
 * Gets the ped is grappling.
 *
 * Native `0xEE449C98F1661C40`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedIsGrappling(this: void, ped: AmericasmEntity): boolean;

/**
 * Gets the ped last damage bone.
 *
 * Native `0x42615B6328A69F09`.
 * @param ped The ped (a person or animal).
 * @returns bone: The bone that was hit.
 */
declare function GetPedLastDamageBone(
  this: void,
  ped: AmericasmEntity
): LuaMultiReturn<[result: boolean, bone: number]>;

/**
 * Gets the ped last dropped hat.
 *
 * Native `0x625203BDE08EB185`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an object.
 */
declare function GetPedLastDroppedHat(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped left hand entity.
 *
 * Native `0xECDA45FE2912BC38`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetPedLeftHandEntity(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped max health.
 *
 * Native `0x17CDB10CB8FF5BE9`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedMaxHealth(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped max stamina.
 *
 * Native `0x49EC11AA34BD501D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedMaxStamina(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped model name in population set.
 *
 * Native `0xCC48EC61C1505E3A`.
 * @param popSetHash The pop set. Takes a hash or a name.
 * @param index Which entry to use.
 */
declare function GetPedModelNameInPopulationSet(
  this: void,
  popSetHash: number | string,
  index: number
): number;

/**
 * Gets the ped money.
 *
 * Native `0x45784518C096EBA4`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedMoney(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped parachute state.
 *
 * Native `0x833686498630267D`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedParachuteState(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped register prop.
 *
 * Native `0x743FFF14B2F2D1C2`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param propName The prop name. Takes a number: a text name becomes 0.
 * @param detachProp `true` to detach the prop.
 * @returns Handle of an entity.
 */
declare function GetPedRegisterProp(
  this: void,
  ped: AmericasmEntity,
  propName: number,
  detachProp: boolean
): AmericasmEntity;

/**
 * Gets the ped relationship group default hash.
 *
 * Native `0xE84E1C71BD022F0F`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedRelationshipGroupDefaultHash(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped relationship group hash.
 *
 * Native `0x9D26A0FB82422FB7`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedRelationshipGroupHash(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped right hand entity.
 *
 * Native `0x562E4C2A72A20A2F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetPedRightHandEntity(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped seeing range.
 *
 * Native `0x9D606DF3D4562840`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedSeeingRange(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped source of death.
 *
 * Native `0x147B8D736C3749B2`.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetPedSourceOfDeath(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the ped stamina.
 *
 * Native `0x76C5574A88A5E358`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedStamina(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped time of death.
 *
 * Native `0xCEE51675E1677E84`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedTimeOfDeath(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped to player weapon damage modifier.
 *
 * Native `0x6FC6758E4241EB7C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetPedToPlayerWeaponDamageModifier(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped using scenario point.
 *
 * Native `0xAC964F1DA459A66A`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param scenario The scenario.
 * @returns Handle of a ped.
 */
declare function GetPedUsingScenarioPoint(
  this: void,
  any0: unknown,
  scenario: number
): AmericasmEntity;

/**
 * Gets the ped waypoint progress.
 *
 * Native `0xAFFE1F6BD8DF5558`.
 * @param ped The ped (a person or animal).
 */
declare function GetPedWaypointProgress(this: void, ped: AmericasmEntity): number;

/**
 * Gets the ped weapon guid at attach point.
 *
 * Native `0xA71ADD9A96D61DDE`.
 * @param ped The ped (a person or animal).
 * @param attachPoint Which weapon attach point of the ped to use.
 * @param i2 Whole number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 */
declare function GetPedWeaponGuidAtAttachPoint(
  this: void,
  ped: AmericasmEntity,
  attachPoint: number,
  i2: number,
  b3: boolean
): boolean;

/**
 * Gets the persistent character index from ped index.
 *
 * Native `0xC2AFEF69CD5E1C47`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @returns Handle of an entity.
 */
declare function GetPerscharIndexFromPedIndex(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the persistent character ped index.
 *
 * Native `0x9351E011CE38F58E`. Its name is unconfirmed.
 * @param persChar The persistent character.
 * @returns Handle of a ped.
 */
declare function GetPerscharPedIndex(this: void, persChar: AmericasmEntity): AmericasmEntity;

/**
 * Gets the player ped.
 *
 * Native `0x2DFE46C8D8A0DAA1`.
 * @param playerIndex The player's index.
 * @returns Handle of a ped.
 */
declare function GetPlayerPed(this: void, playerIndex: number): AmericasmEntity;

/**
 * Gets the safe position for ped.
 *
 * Native `0x75BE663549E37178`.
 * @param coords Position in the world.
 * @param onGround `true` to return a spot on the ground.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @returns position: The position.
 */
declare function GetSafeCoordForPed(
  this: void,
  coords: vector3,
  onGround: boolean,
  flags: number
): LuaMultiReturn<[result: boolean, position: vector3]>;

/**
 * Gets the scenario point ped is using.
 *
 * Native `0x90ADCA6520866CCA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function GetScenarioPointPedIsUsing(
  this: void,
  ped: AmericasmEntity,
  p1: boolean
): AmericasmEntity;

/**
 * Gets the scenario point type ped is using.
 *
 * Native `0xAA78625DD2FA8E44`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetScenarioPointTypePedIsUsing(this: void, ped: AmericasmEntity): number;

/**
 * Gets the seat ped is trying to enter.
 *
 * Native `0x29BE432D90B37A53`.
 * @param ped The ped (a person or animal).
 */
declare function GetSeatPedIsTryingToEnter(this: void, ped: AmericasmEntity): number;

/**
 * Gets the seat ped is using.
 *
 * Native `0xDDD5FF1AB18934A8`.
 * @param ped The ped (a person or animal).
 */
declare function GetSeatPedIsUsing(this: void, ped: AmericasmEntity): number;

/**
 * Gets the total ped damage from AI.
 *
 * Native `0xD60941296D371535`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetTotalPedDamageFromAi(this: void, ped: AmericasmEntity): number;

/**
 * Gets the weapon object from ped.
 *
 * Native `0x4BFA2EE339598764`.
 * @param ped The ped (a person or animal).
 * @returns Handle of an object.
 */
declare function GetWeaponObjectFromPed(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Give weapon collection to ped.
 *
 * Native `0x338DA2FB7665FB50`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param loadoutKey The loadout. Takes a hash or a name. The game's scripts use `loadout_default`,
 * `lo_mission_default_pistol`, `lo_police_officer`.
 * @param weaponCollection The weapon collection. Takes a hash or a name. The game's scripts use
 * `loadout`, `MELEE`, `equip`.
 */
declare function GiveWeaponCollectionToPed(
  this: void,
  ped: AmericasmEntity,
  loadoutKey: number | string,
  weaponCollection: number | string
): void;

/**
 * Has entity been damaged by any ped? Returns `true` or `false`.
 *
 * Native `0xD2AD278166CB163B`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasEntityBeenDamagedByAnyPed(this: void, entity: AmericasmEntity): boolean;

/**
 * Has ped been shoved recently? Returns `true` or `false`.
 *
 * Native `0x9EC01035D60317DA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param ms Time in milliseconds.
 */
declare function HasPedBeenShovedRecently(this: void, ped: AmericasmEntity, ms: number): boolean;

/**
 * Has ped emotional preset loaded? Returns `true` or `false`.
 *
 * Native `0xD96A260621C6FB4D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param name The name. Takes a number: a text name becomes 0. The game's scripts pass the hash of
 * `mindset_excited`, `mindset_relaxed`, `angry_injured`.
 */
declare function HasPedEmotionalPresetLoaded(
  this: void,
  ped: AmericasmEntity,
  name: number
): boolean;

/**
 * Has ped got weapon? Returns `true` or `false`.
 *
 * Native `0x770BD74372134FD0`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_tool_detector_default`, `weaponspec_smg_compact_default`,
 * `weaponspec_sports_golf_putter_mini`.
 * @param p2 Whole number. What it does is not known yet.
 * @param onlyCheckPlayerInventory `true` to look only in the player's inventory.
 */
declare function HasPedGotWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  p2: number,
  onlyCheckPlayerInventory: boolean
): boolean;

/**
 * Has ped shot recently? Returns `true` or `false`.
 *
 * Native `0x94781DCF48244D67`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param seconds Time in seconds.
 */
declare function HasPedShotRecently(this: void, ped: AmericasmEntity, seconds: number): boolean;

/**
 * Hide ped weapon for scripted cutscene.
 *
 * Native `0x68F53F867A8BBED0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle The toggle.
 */
declare function HidePedWeaponForScriptedCutscene(
  this: void,
  ped: AmericasmEntity,
  toggle: number
): void;

/**
 * Hide ped weapons.
 *
 * Native `0x21C39C1303337791`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param arg1 Whole number. What it does is not known yet.
 * @param immediately `true` to do it at once.
 */
declare function HidePedWeapons(
  this: void,
  ped: AmericasmEntity,
  arg1: number,
  immediately: boolean
): void;

/**
 * Instantly fill ped population.
 *
 * Native `0xF06B837EB8A6338C`.
 */
declare function InstantlyFillPedPopulation(this: void): void;

/**
 * Inventory get inventory id from ped.
 *
 * Native `0x5C09919CEC2DCB5D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function InventoryGetInventoryIdFromPed(this: void, ped: AmericasmEntity): number;

/**
 * Inverse kinematics set disabled for ped.
 *
 * Native `0x0449C28DF1540E7D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param ikIndex Which inverse-kinematics solver to use.
 * @param disabled `true` to turn it off, `false` to turn it on.
 */
declare function InverseKinematicsSetDisabledForPed(
  this: void,
  ped: AmericasmEntity,
  ikIndex: number,
  disabled: boolean
): void;

/**
 * Is any hostile ped near point? Returns `true` or `false`.
 *
 * Native `0x4DAD90609788D24D`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function IsAnyHostilePedNearPoint(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number
): boolean;

/**
 * Is conversation ped dead? Returns `true` or `false`.
 *
 * Native `0x97604F3347D5F23A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsConversationPedDead(this: void, ped: AmericasmEntity): boolean;

/**
 * Is entity a ped? Returns `true` or `false`.
 *
 * Native `0xD225B15A307E896E`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAPed(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity attached to any ped? Returns `true` or `false`.
 *
 * Native `0x12D3576537BEEAC2`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAttachedToAnyPed(this: void, entity: AmericasmEntity): boolean;

/**
 * Is guard ped investigating? Returns `true` or `false`.
 *
 * Native `0xC0B8505228BC3BD6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsGuardPedInvestigating(this: void, ped: AmericasmEntity, b1: boolean): boolean;

/**
 * Is instantly fill ped population finished? Returns `true` or `false`.
 *
 * Native `0x01333AB0F11C0F28`.
 */
declare function IsInstantlyFillPedPopulationFinished(this: void): boolean;

/**
 * Is model a ped? Returns `true` or `false`.
 *
 * Native `0x292E82253C0F6216`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsModelAPed(this: void, model: number | string): boolean;

/**
 * Is ped active in scenario? Returns `true` or `false`.
 *
 * Native `0x7D37D33C55ECA06B`.
 * @param ped The ped (a person or animal).
 * @param scenario `true` or `false` for the option “scenario”.
 */
declare function IsPedActiveInScenario(
  this: void,
  ped: AmericasmEntity,
  scenario: boolean
): boolean;

/**
 * Is ped aiming from cover.
 *
 * Native `0x95CCFF1AC6674ED8`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedAimingFromCover(this: void, ped: AmericasmEntity): number;

/**
 * Is ped a player? Returns `true` or `false`.
 *
 * Native `0x73934974EDACB3CB`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedAPlayer(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped armed? Returns `true` or `false`.
 *
 * Native `0xF5C1568E3496F097`.
 * @param ped The ped (a person or animal).
 * @param typeFlags Which weapon types count, as bits.
 */
declare function IsPedArmed(this: void, ped: AmericasmEntity, typeFlags: number): boolean;

/**
 * Is ped arresting any ped? Returns `true` or `false`.
 *
 * Native `0x2AD242DA563387A9`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedArrestingAnyPed(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped being arrested.
 *
 * Native `0xBA0129776F5F60C5`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedBeingArrested(this: void, ped: AmericasmEntity): number;

/**
 * Is ped being jacked? Returns `true` or `false`.
 *
 * Native `0x20E676EC65B6801D`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedBeingJacked(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped being stealth killed? Returns `true` or `false`.
 *
 * Native `0x2163A20D79C4DC10`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedBeingStealthKilled(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped being stunned? Returns `true` or `false`.
 *
 * Native `0x4BEC7117B045331C`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function IsPedBeingStunned(this: void, ped: AmericasmEntity, p1: number): boolean;

/**
 * Is ped carrying something? Returns `true` or `false`.
 *
 * Native `0x77EB5C9408E69D2F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param hash1 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `complete_left_arm`, `complete_right_arm`, `complete_both_arms`.
 */
declare function IsPedCarryingSomething(
  this: void,
  ped: AmericasmEntity,
  hash1: number | string
): boolean;

/**
 * Is ped carrying weapon? Returns `true` or `false`.
 *
 * Native `0x2BD74AAD0D65E791`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_melee_poolcue_default`, `weaponspec_shotgun_double_default`.
 */
declare function IsPedCarryingWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string
): boolean;

/**
 * Is ped climbing? Returns `true` or `false`.
 *
 * Native `0xB74019DCAC1734B0`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedClimbing(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped climbing ladder? Returns `true` or `false`.
 *
 * Native `0x4972AD4AA69BCBDB`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedClimbingLadder(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped cowering.
 *
 * Native `0x0A8FE2EB4F79373F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedCowering(this: void, ped: AmericasmEntity): number;

/**
 * Is ped cuffed? Returns `true` or `false`.
 *
 * Native `0x436EF97A8B1AA64C`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedCuffed(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped current weapon holstered? Returns `true` or `false`.
 *
 * Native `0x272EFAD142263DCA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedCurrentWeaponHolstered(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped dead or dying? Returns `true` or `false`.
 *
 * Native `0x7736AFC7CCE82124`.
 * @param ped The ped (a person or animal).
 * @param checkMeleeDeathFlags `true` to check the melee death flags as well.
 */
declare function IsPedDeadOrDying(
  this: void,
  ped: AmericasmEntity,
  checkMeleeDeathFlags: boolean
): boolean;

/**
 * Is ped defensive area active? Returns `true` or `false`.
 *
 * Native `0xBABEDDB8459C2601`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedDefensiveAreaActive(this: void, ped: AmericasmEntity, p1: boolean): boolean;

/**
 * Is ped diving? Returns `true` or `false`.
 *
 * Native `0x901064EEAAD847DB`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedDiving(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped doing driveby? Returns `true` or `false`.
 *
 * Native `0xE4070D404D3F7933`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedDoingDriveby(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped drunk? Returns `true` or `false`.
 *
 * Native `0x10E774DDAF0EDB19`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedDrunk(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped ducking? Returns `true` or `false`.
 *
 * Native `0x4A3A181499F79EF6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedDucking(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped entering any transport? Returns `true` or `false`.
 *
 * Native `0x06D92CB2E2B94BE8`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedEnteringAnyTransport(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped entering transport? Returns `true` or `false`.
 *
 * Native `0xF403FF699E619C67`.
 * @param ped The ped (a person or animal).
 * @param transportEntity The transport the seats belong to.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function IsPedEnteringTransport(
  this: void,
  ped: AmericasmEntity,
  transportEntity: AmericasmEntity,
  p2: boolean
): boolean;

/**
 * Is ped exiting scenario? Returns `true` or `false`.
 *
 * Native `0xFF376882F3C34D19`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedExitingScenario(this: void, ped: AmericasmEntity, p1: boolean): boolean;

/**
 * Is ped exiting transport? Returns `true` or `false`.
 *
 * Native `0x9FEA8FB799F9C643`.
 * @param ped The ped (a person or animal).
 * @param transportEntity The transport the seats belong to.
 */
declare function IsPedExitingTransport(
  this: void,
  ped: AmericasmEntity,
  transportEntity: AmericasmEntity
): boolean;

/**
 * Is ped facing ped? Returns `true` or `false`.
 *
 * Native `0xF5ABA55C28E9B624`.
 * @param ped The ped (a person or animal).
 * @param otherPed The other ped.
 * @param angle Angle in degrees.
 */
declare function IsPedFacingPed(
  this: void,
  ped: AmericasmEntity,
  otherPed: AmericasmEntity,
  angle: number
): boolean;

/**
 * Is ped falling? Returns `true` or `false`.
 *
 * Native `0x0E3B205C046D5EFD`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedFalling(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped falling over? Returns `true` or `false`.
 *
 * Native `0x79213F09C1A6D2FB`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedFallingOver(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped fatally injured? Returns `true` or `false`.
 *
 * Native `0xA912A57F27C6BAF8`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedFatallyInjured(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped fleeing? Returns `true` or `false`.
 *
 * Native `0xC7E07B7D44331FF4`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedFleeing(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped getting up? Returns `true` or `false`.
 *
 * Native `0x0D0FF113D58B1E2A`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedGettingUp(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped going into cover.
 *
 * Native `0xC81A652A609A243A`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedGoingIntoCover(this: void, ped: AmericasmEntity): number;

/**
 * Is ped group leader? Returns `true` or `false`.
 *
 * Native `0xF3E3D5CA78749769`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsPedGroupLeader(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity
): boolean;

/**
 * Is ped group member? Returns `true` or `false`.
 *
 * Native `0xCB98EE6E644FE1C7`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function IsPedGroupMember(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  p2: boolean
): boolean;

/**
 * Is ped heading towards position? Returns `true` or `false`.
 *
 * Native `0x8346923F030C85BA`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function IsPedHeadingTowardsPosition(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  p4: number
): boolean;

/**
 * Is ped helmet visor up? Returns `true` or `false`.
 *
 * Native `0x9E8C9020C250ADBF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedHelmetVisorUp(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped human? Returns `true` or `false`.
 *
 * Native `0x566D8862467FF9E2`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedHuman(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in any conversation? Returns `true` or `false`.
 *
 * Native `0xEE263907AB4E780E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param arg1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedInAnyConversation(this: void, ped: AmericasmEntity, arg1: boolean): boolean;

/**
 * Is ped in combat? Returns `true` or `false`.
 *
 * Native `0x9959D871B7A60E03`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 */
declare function IsPedInCombat(this: void, ped: AmericasmEntity, target: AmericasmEntity): boolean;

/**
 * Is ped in current conversation? Returns `true` or `false`.
 *
 * Native `0xE70BFDF3FB616C80`.
 * @param p0 Whole number. What it does is not known yet.
 * @param ped The ped (a person or animal).
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function IsPedInCurrentConversation(
  this: void,
  p0: number,
  ped: AmericasmEntity,
  p2: boolean
): boolean;

/**
 * Is ped in group? Returns `true` or `false`.
 *
 * Native `0x2B53008BA76E353A`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedInGroup(this: void, ped: AmericasmEntity, b1: boolean): boolean;

/**
 * Is ped in melee combat? Returns `true` or `false`.
 *
 * Native `0xE152AEA6B1DF64D3`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInMeleeCombat(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in navigable water? Returns `true` or `false`.
 *
 * Native `0xE6F8F3C623772F98`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInNavigableWater(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in parachute free fall? Returns `true` or `false`.
 *
 * Native `0xF0E3EDFF82317425`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInParachuteFreeFall(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in point? Returns `true` or `false`.
 *
 * Native `0xAF04EE80F87F8954`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function IsPedInPoint(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number,
  p5: boolean
): boolean;

/**
 * Is ped in state 3? Returns `true` or `false`.
 *
 * Native `0x8056C6514B649B62`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInState_3(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped intimidated? Returns `true` or `false`.
 *
 * Native `0x47C1D415A88864AA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedIntimidated(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped investigating? Returns `true` or `false`.
 *
 * Native `0xADB747C08A7C562C`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInvestigating(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in writhe? Returns `true` or `false`.
 *
 * Native `0xD91829BF21492ADE`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedInWrithe(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped jacking? Returns `true` or `false`.
 *
 * Native `0xE2049E25B51B006E`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedJacking(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped jumping? Returns `true` or `false`.
 *
 * Native `0xFF5F4068312543A6`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedJumping(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped leading any group? Returns `true` or `false`.
 *
 * Native `0x185F1F0E6E889F30`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedLeadingAnyGroup(this: void, ped: AmericasmEntity, b1: boolean): boolean;

/**
 * Is ped looking at position? Returns `true` or `false`.
 *
 * Native `0x1C090F3BAF70AFAC`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function IsPedLookingAtCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number
): boolean;

/**
 * Is ped male? Returns `true` or `false`.
 *
 * Native `0x8B7745B99260A055`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedMale(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped model? Returns `true` or `false`.
 *
 * Native `0xCA75A408362AA4E5`.
 * @param ped The ped (a person or animal).
 * @param modelHash The model. Takes a hash or a name.
 */
declare function IsPedModel(this: void, ped: AmericasmEntity, modelHash: number | string): boolean;

/**
 * Is ped on any bike? Returns `true` or `false`.
 *
 * Native `0x94C74948338D2A83`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedOnAnyBike(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped on foot? Returns `true` or `false`.
 *
 * Native `0x4C80A64DFE011982`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedOnFoot(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped on transport entity? Returns `true` or `false`.
 *
 * Native `0x1231FF17EA610A49`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param transportEntity The transport the seats belong to.
 */
declare function IsPedOnTransportEntity(
  this: void,
  ped: AmericasmEntity,
  transportEntity: AmericasmEntity
): boolean;

/**
 * Is ped performing melee action? Returns `true` or `false`.
 *
 * Native `0x0667F0282335E6E2`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 * @param p2 What it selects is not known yet. Takes a hash or a name.
 */
declare function IsPedPerformingMeleeAction(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  p2: number | string
): boolean;

/**
 * Is ped ragdoll? Returns `true` or `false`.
 *
 * Native `0xA7E3A4AAB81B1688`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedRagdoll(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped ready to render? Returns `true` or `false`.
 *
 * Native `0x273014C35F437051`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedReadyToRender(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped reloading? Returns `true` or `false`.
 *
 * Native `0x739BA6AEDB4EFF39`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedReloading(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped responding to event? Returns `true` or `false`.
 *
 * Native `0x8A378F979DA488B2`.
 * @param ped The ped (a person or animal).
 * @param eventType The event type. Takes a hash or a name.
 */
declare function IsPedRespondingToEvent(
  this: void,
  ped: AmericasmEntity,
  eventType: number | string
): boolean;

/**
 * Is ped responding to threat? Returns `true` or `false`.
 *
 * Native `0xBCC0D32988ADA440`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedRespondingToThreat(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped running? Returns `true` or `false`.
 *
 * Native `0xE890D75D3AD79003`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedRunning(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped running melee task? Returns `true` or `false`.
 *
 * Native `0x72CA8A3B6BECD283`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedRunningMeleeTask(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped running mobile phone task? Returns `true` or `false`.
 *
 * Native `0x7D0DA88AD501AD08`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedRunningMobilePhoneTask(
  this: void,
  ped: AmericasmEntity,
  b1: boolean
): boolean;

/**
 * Is ped running task item interaction? Returns `true` or `false`.
 *
 * Native `0x0742F4121381B7F0`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedRunningTaskItemInteraction(
  this: void,
  ped: AmericasmEntity,
  b1: boolean
): boolean;

/**
 * Is ped shooting? Returns `true` or `false`.
 *
 * Native `0x32F80E5ECB9E97D7`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedShooting(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped sprinting? Returns `true` or `false`.
 *
 * Native `0xD3F03E97A81BA832`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedSprinting(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped still? Returns `true` or `false`.
 *
 * Native `0x1070FE7F53D6DAC1`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedStill(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped stopped? Returns `true` or `false`.
 *
 * Native `0x0B475DEBACF6BB09`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedStopped(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped strafing? Returns `true` or `false`.
 *
 * Native `0xD21B81F61BA480DD`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedStrafing(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped swimming? Returns `true` or `false`.
 *
 * Native `0xED6A4B3D621CD89C`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedSwimming(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped swimming under water? Returns `true` or `false`.
 *
 * Native `0xAC66D0CB3FDB7965`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedSwimmingUnderWater(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped using action mode? Returns `true` or `false`.
 *
 * Native `0x2F7A08BAFF18CB97`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedUsingActionMode(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped using action mode 2? Returns `true` or `false`.
 *
 * Native `0x518ED3FC144DF729`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedUsingActionMode_2(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped using any scenario? Returns `true` or `false`.
 *
 * Native `0x7F07AEBCA854B5CF`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsPedUsingAnyScenario(this: void, ped: AmericasmEntity, b1: boolean): boolean;

/**
 * Is ped using response? Returns `true` or `false`.
 *
 * Native `0x5342057DE5A227FD`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param responseKey The response. Takes a hash or a name.
 */
declare function IsPedUsingResponse(
  this: void,
  ped: AmericasmEntity,
  responseKey: number | string
): boolean;

/**
 * Is ped using scenario hash? Returns `true` or `false`.
 *
 * Native `0xA837DD93CB2953EE`.
 * @param ped The ped (a person or animal).
 * @param scenarioHash The scenario: what a ped does at a spot. Takes a hash or a name.
 */
declare function IsPedUsingScenarioHash(
  this: void,
  ped: AmericasmEntity,
  scenarioHash: number | string
): boolean;

/**
 * Is ped using this scenario? Returns `true` or `false`.
 *
 * Native `0x4994306163ABFBE4`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsPedUsingThisScenario(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity
): boolean;

/**
 * Is ped vaulting? Returns `true` or `false`.
 *
 * Native `0x0A8CF4A1EE838F2E`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedVaulting(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped visibility tracked? Returns `true` or `false`.
 *
 * Native `0x17786714AEFDCF83`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsPedVisibilityTracked(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped walking? Returns `true` or `false`.
 *
 * Native `0xD464F8E521B3E7B4`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedWalking(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped weapon ready to shoot? Returns `true` or `false`.
 *
 * Native `0x0D0D98B647F35D6B`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedWeaponReadyToShoot(this: void, ped: AmericasmEntity): boolean;

/**
 * Is script named ped valid with flags? Returns `true` or `false`.
 *
 * Native `0x562C7EF61621054C`. Its name is unconfirmed.
 * @param pedKey The ped. Takes a hash or a name.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function IsScriptNamedPedValidWithFlags(
  this: void,
  pedKey: number | string,
  flags: number,
  arg2: boolean
): boolean;

/**
 * Is waypoint playback going on for ped? Returns `true` or `false`.
 *
 * Native `0xC23A649B1FC4C0D2`.
 * @param ped The ped (a person or animal).
 * @param waypointRecording The waypoint recording.
 */
declare function IsWaypointPlaybackGoingOnForPed(
  this: void,
  ped: AmericasmEntity,
  waypointRecording: number
): boolean;

/**
 * Knock off ped prop.
 *
 * Native `0xC99EA0B790287E95`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function KnockOffPedProp(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/**
 * Make ped drop weapon.
 *
 * Native `0x1AFD2C98310B39A2`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param attachPoint Which weapon attach point of the ped to use.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function MakePedDropWeapon(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  attachPoint: number,
  p3: boolean,
  p4: boolean
): AmericasmEntity;

/**
 * Make ped reload.
 *
 * Native `0x008104EC861E1AEE`.
 * @param ped The ped (a person or animal).
 */
declare function MakePedReload(this: void, ped: AmericasmEntity): boolean;

/**
 * Modify player UI prompt for ped.
 *
 * Native `0x0658B9CA5C24C812`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param ped The ped (a person or animal).
 * @param promptType The prompt type. Takes a hash or a name.
 * @param promptMode Which mode to use.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function ModifyPlayerUiPromptForPed(
  this: void,
  i0: number,
  ped: AmericasmEntity,
  promptType: number | string,
  promptMode: number,
  enabled: boolean
): void;

/**
 * Network get player index from ped.
 *
 * Native `0xDA9EFD8793F1D1FE`.
 * @param ped The ped (a person or animal).
 */
declare function NetworkGetPlayerIndexFromPed(this: void, ped: AmericasmEntity): boolean;

/**
 * Ped apply speech relationship.
 *
 * Native `0x87B5595CE1FE8BFB`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `DEFAULT`, `ambient`, `SHOPKEEPER`.
 */
declare function PedApplySpeechRelationship(
  this: void,
  ped: AmericasmEntity,
  p1: number | string
): boolean;

/**
 * Ped clear loco motion.
 *
 * Native `0xD45080B26CA3091B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function PedClearLocoMotion(this: void, ped: AmericasmEntity): void;

/**
 * Ped emotional preset loco motion.
 *
 * Native `0xB74A8687554FAF25`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param presetName The preset name. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `default_panic`.
 * @param targetPed The target ped.
 * @param duration How long it lasts, normally in milliseconds.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function PedEmotionalPresetLocoMotion(
  this: void,
  ped: AmericasmEntity,
  presetName: number,
  targetPed: AmericasmEntity,
  duration: number,
  flag: number
): void;

/**
 * Ped has use scenario task.
 *
 * Native `0x37863328D6A1C331`.
 * @param ped The ped (a person or animal).
 */
declare function PedHasUseScenarioTask(this: void, ped: AmericasmEntity): boolean;

/**
 * Ped is in scenario base.
 *
 * Native `0x7648196AFD1444C6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function PedIsInScenarioBase(this: void, ped: AmericasmEntity): boolean;

/**
 * Ped remove speech relationship.
 *
 * Native `0x21F60CB9D4B31E8F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `ambient`, `DEFAULT`, `SHOPKEEPER`.
 */
declare function PedRemoveSpeechRelationship(
  this: void,
  ped: AmericasmEntity,
  p1: number | string
): void;

/**
 * Ped set simple player memory.
 *
 * Native `0xCBD9917D3B6B3895`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param memoryType The memory type.
 */
declare function PedSetSimplePlayerMemory(
  this: void,
  ped: AmericasmEntity,
  memoryType: number
): void;

/**
 * Ped was killed by headshot.
 *
 * Native `0xCA87839BF9056B37`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function PedWasKilledByHeadshot(this: void, ped: AmericasmEntity): boolean;

/**
 * Player ped id.
 *
 * Native `0x6471F11FF69D8A77`.
 * @returns Handle of a ped.
 */
declare function PlayerPedId(this: void): AmericasmEntity;

/**
 * Play sound from scripted ped ambient speech.
 *
 * Native `0xC38393964E7013EC`. Its name is unconfirmed.
 * @param scriptedSpeech The scripted speech.
 */
declare function PlaySoundFromScriptedPedAmbientSpeech(this: void, scriptedSpeech: number): number;

/**
 * Point camera at ped bone.
 *
 * Native `0x631C84D85C0A271F`. Its name is unconfirmed.
 * @param cam The camera's handle.
 * @param ped The ped (a person or animal).
 * @param boneIndex Index of the bone on the entity.
 * @param coords Position in the world.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function PointCamAtPedBone(
  this: void,
  cam: number,
  ped: AmericasmEntity,
  boneIndex: number,
  coords: vector3,
  p6: boolean
): void;

/**
 * Reactivate ped headshot execute slowcam.
 *
 * Native `0x11C1E06D679085AE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function ReactivatePedHeadshotExecuteSlowcam(
  this: void,
  ped: AmericasmEntity,
  b1: boolean,
  p1: boolean
): void;

/**
 * Refill ammo in current ped weapon.
 *
 * Native `0x543FAA0BF5D54848`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function RefillAmmoInCurrentPedWeapon(this: void, ped: AmericasmEntity): boolean;

/**
 * Register hated targets around ped.
 *
 * Native `0x407CAB016DDD0CFF`.
 * @param ped The ped (a person or animal).
 * @param radius Radius in metres.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function RegisterHatedTargetsAroundPed(
  this: void,
  ped: AmericasmEntity,
  radius: number,
  b2: boolean
): void;

/**
 * Remove all ped ammo.
 *
 * Native `0x14344DEBE47C3F21`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function RemoveAllPedAmmo(this: void, ped: AmericasmEntity): void;

/**
 * Remove ped blackboard bool.
 *
 * Native `0xACC865CD59098413`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function RemovePedBlackboardBool(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): void;

/**
 * Remove ped blackboard float.
 *
 * Native `0xE47FDF45BEEE761A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function RemovePedBlackboardFloat(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): void;

/**
 * Remove ped blackboard hash.
 *
 * Native `0xBDEA986FF1E8C879`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function RemovePedBlackboardHash(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): void;

/**
 * Remove ped blackboard int.
 *
 * Native `0x587EC1987E48ABD7`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 */
declare function RemovePedBlackboardInt(
  this: void,
  ped: AmericasmEntity,
  variableName: number
): void;

/**
 * Remove ped defensive area.
 *
 * Native `0xEF8BAF568B2B1FD7`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function RemovePedDefensiveArea(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Remove ped emotional preset.
 *
 * Native `0xFE57DAA503C454E7`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function RemovePedEmotionalPreset(this: void, ped: AmericasmEntity, name: number): void;

/**
 * Remove ped from group.
 *
 * Native `0x04EB943D128BFF80`.
 * @param ped The ped (a person or animal).
 */
declare function RemovePedFromGroup(this: void, ped: AmericasmEntity): void;

/**
 * Remove ped from mount.
 *
 * Native `0x3AE77C56ACC848DE`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function RemovePedFromMount(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Remove ped stay out volume.
 *
 * Native `0x2D24BE0AF354BFB3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function RemovePedStayOutVolume(this: void, ped: AmericasmEntity, volume: number): boolean;

/**
 * Request ped emotional preset.
 *
 * Native `0x52E66EA0A3C3AA15`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param name The name. Takes a number: a text name becomes 0. The game's scripts pass the hash of
 * `mindset_excited`, `mindset_relaxed`.
 */
declare function RequestPedEmotionalPreset(this: void, ped: AmericasmEntity, name: number): void;

/**
 * Reset ped stamina.
 *
 * Native `0x38FC39F2C9AEC500`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function ResetPedStamina(this: void, ped: AmericasmEntity): void;

/**
 * Restore ped stamina.
 *
 * Native `0x76405DE098A97F2F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param stamina Amount of stamina.
 */
declare function RestorePedStamina(this: void, ped: AmericasmEntity, stamina: number): void;

/**
 * Resurrect ped.
 *
 * Native `0x74639FCA8E43717C`.
 * @param ped The ped (a person or animal).
 */
declare function ResurrectPed(this: void, ped: AmericasmEntity): void;

/**
 * Revive injured ped.
 *
 * Native `0x773266317275327C`.
 * @param ped The ped (a person or animal).
 */
declare function ReviveInjuredPed(this: void, ped: AmericasmEntity): void;

/**
 * Sets the ambient ped density multiplier this frame.
 *
 * Native `0x1DF591DA54F2AAC0`. Its name is unconfirmed.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetAmbientPedDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the ammo type for ped weapon.
 *
 * Native `0xADC7CC1D3363BC6C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_sniper_country_default`.
 * @param ammoHash The ammo type. Takes a hash or a name. The game's scripts use `ammo_sniper`.
 */
declare function SetAmmoTypeForPedWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  ammoHash: number | string
): void;

/**
 * Sets the current ped weapon.
 *
 * Native `0xAB6883F352096D4D`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_pistol_polymer_default`, `weaponspec_autorifle_carbine_default`,
 * `weaponspec_shotgun_pumpaction_default`.
 * @param equipNow `true` to equip it right away.
 * @param attachPoint Which weapon attach point of the ped to use.
 * @param arg4 `true` or `false`. What it does is not known yet.
 * @param arg5 `true` or `false`. What it does is not known yet.
 * @param command Equip option. The values are not documented yet.
 */
declare function SetCurrentPedWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  equipNow: boolean,
  attachPoint: number,
  arg4: boolean,
  arg5: boolean,
  command: number
): void;

/**
 * Sets the enable ped enveff scale.
 *
 * Native `0x59A52021D56E49E8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEnablePedEnveffScale(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the entity for null conv ped.
 *
 * Native `0x0CC9F90A76D49547`.
 * @param p0 Whole number. What it does is not known yet.
 * @param hash1 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `elonzo`, `party_shortboss`, `andres_de_leon`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetEntityForNullConvPed(
  this: void,
  p0: number,
  hash1: number | string,
  entity: AmericasmEntity
): void;

/**
 * Sets the event tracker for ped.
 *
 * Native `0xC2C39DAF44E1BE22`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param eventName The event name. Takes a number: a text name becomes 0.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function SetEventTrackerForPed(
  this: void,
  ped: AmericasmEntity,
  eventName: number,
  p2: number
): void;

/**
 * Sets the ped accuracy.
 *
 * Native `0xE2B62149851047A3`.
 * @param ped The ped (a person or animal).
 * @param accuracy How well the ped shoots. Higher is better.
 */
declare function SetPedAccuracy(this: void, ped: AmericasmEntity, accuracy: number): void;

/**
 * Sets the ped activate wound effect.
 *
 * Native `0x18E46995002AB260`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 * @param boneId Id of the bone.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @param vec4 Position, direction or size: which one is not known yet.
 * @param p9 Decimal number. What it does is not known yet.
 */
declare function SetPedActivateWoundEffect(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  boneId: number,
  vec3: vector3,
  vec4: vector3,
  p9: number
): void;

/**
 * Sets the ped active player type.
 *
 * Native `0x378F4D204D7A52F1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param playerType The player type. Takes a hash or a name.
 */
declare function SetPedActivePlayerType(
  this: void,
  ped: AmericasmEntity,
  playerType: number | string
): void;

/**
 * Sets the ped ammo by type.
 *
 * Native `0xEE189281A02E1E0F`.
 * @param ped The ped (a person or animal).
 * @param ammoTypeHash The ammo type. Takes a hash or a name. The game's scripts use `ammo_pistol`,
 * `ammo_rifle`, `ammo_smg`.
 * @param ammo Number of rounds.
 * @param contextKey The context. Takes a hash or a name. The game's scripts use `given`, `used`,
 * `dropped`.
 */
declare function SetPedAmmoByType(
  this: void,
  ped: AmericasmEntity,
  ammoTypeHash: number | string,
  ammo: number,
  contextKey: number | string
): void;

/**
 * Sets the ped as group leader.
 *
 * Native `0xAB9A0431D587E69F`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetPedAsGroupLeader(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  p2: boolean
): void;

/**
 * Sets the ped as group member.
 *
 * Native `0x9A24CE4A60CB7F01`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetPedAsGroupMember(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity
): void;

/**
 * Sets the ped blackboard bool.
 *
 * Native `0xE734F08A346BFE06`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 * @param value `true` to turn it on, `false` to turn it off.
 * @param removeTimer The remove timer.
 */
declare function SetPedBlackboardBool(
  this: void,
  ped: AmericasmEntity,
  variableName: number,
  value: boolean,
  removeTimer: number
): void;

/**
 * Sets the ped blackboard float.
 *
 * Native `0xB0141D42BC83F724`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 * @param value The value to use.
 * @param removeTimer The remove timer.
 */
declare function SetPedBlackboardFloat(
  this: void,
  ped: AmericasmEntity,
  variableName: number,
  value: number,
  removeTimer: number
): void;

/**
 * Sets the ped blackboard hash.
 *
 * Native `0x30E9A1F2589D3629`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 * @param value The value to use. The game's scripts pass the hash of `buddy`, `uneasy`, `cautious`.
 * @param removeTimer The remove timer.
 */
declare function SetPedBlackboardHash(
  this: void,
  ped: AmericasmEntity,
  variableName: number,
  value: number,
  removeTimer: number
): void;

/**
 * Sets the ped blackboard int.
 *
 * Native `0xB3C09450A0ACFEF3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param variableName The variable name. Takes a number: a text name becomes 0.
 * @param value The value to use.
 * @param removeTimer The remove timer.
 */
declare function SetPedBlackboardInt(
  this: void,
  ped: AmericasmEntity,
  variableName: number,
  value: number,
  removeTimer: number
): void;

/**
 * Sets the ped bounds orientation.
 *
 * Native `0xF7BC525D02CEA2CF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p2 Decimal number. What it does is not known yet.
 */
declare function SetPedBoundsOrientation(this: void, ped: AmericasmEntity, p2: number): void;

/**
 * Sets the ped brawling style.
 *
 * Native `0xD7732A927457C33B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param brawlingStyle The brawling style. Takes a hash or a name.
 */
declare function SetPedBrawlingStyle(
  this: void,
  ped: AmericasmEntity,
  brawlingStyle: number | string
): void;

/**
 * Sets the ped can arm ik.
 *
 * Native `0xEC4B37BE93C4B292`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanArmIk(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped can be lassoed.
 *
 * Native `0x20881BB60296BC49`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanBeLassoed(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped can be targeted when injured.
 *
 * Native `0x067870A89C73FC4F`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanBeTargetedWhenInjured(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped can head ik.
 *
 * Native `0xD3AACF233EE3E7F6`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanHeadIk(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped can play ambient anims.
 *
 * Native `0x66DA58F19C8C2ECB`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanPlayAmbientAnims(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped can play ambient base anims.
 *
 * Native `0xEADAB8BFF14FA7A2`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanPlayAmbientBaseAnims(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped can play gesture anims.
 *
 * Native `0xCDFA7FDB450DF3AB`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function SetPedCanPlayGestureAnims(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: number
): void;

/**
 * Sets the ped can ragdoll.
 *
 * Native `0xA95AB1D54ED7C88F`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanRagdoll(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped can ragdoll from player impact.
 *
 * Native `0x16F545DA2066C11A`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanRagdollFromPlayerImpact(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped can teleport to group leader.
 *
 * Native `0x4C0DB9B8D1D0BDBF`.
 * @param pedHandle The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanTeleportToGroupLeader(
  this: void,
  pedHandle: AmericasmEntity,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped can use auto conversation lookat.
 *
 * Native `0xF9BCB98713B97913`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCanUseAutoConversationLookat(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped capsule.
 *
 * Native `0x137CC21DC9B20A99`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function SetPedCapsule(this: void, ped: AmericasmEntity, value: number, b2: boolean): void;

/**
 * Sets the ped chance of firing blanks.
 *
 * Native `0x6DD4FCE4589628AC`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param xBias The x bias.
 * @param yBias The y bias.
 */
declare function SetPedChanceOfFiringBlanks(
  this: void,
  ped: AmericasmEntity,
  xBias: number,
  yBias: number
): void;

/**
 * Sets the ped combat ability.
 *
 * Native `0xC94D0257389DD3F2`.
 * @param ped The ped (a person or animal).
 * @param abilityLevel How skilled the ped is in combat.
 */
declare function SetPedCombatAbility(this: void, ped: AmericasmEntity, abilityLevel: number): void;

/**
 * Sets the ped combat attribute hash.
 *
 * Native `0xBE1B8DA3428AAFFE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 What it selects is not known yet. Takes a hash or a name. The game's scripts use `LAW`,
 * `law_heli_combat`, `DEFAULT`.
 */
declare function SetPedCombatAttributeHash(
  this: void,
  ped: AmericasmEntity,
  p1: number | string
): void;

/**
 * Sets the ped combat attributes.
 *
 * Native `0xF86A1FE660886B8C`.
 * @param ped The ped (a person or animal).
 * @param attributeId Which attribute to use.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetPedCombatAttributes(
  this: void,
  ped: AmericasmEntity,
  attributeId: number,
  enabled: boolean
): void;

/**
 * Sets the ped combat behaviour.
 *
 * Native `0x8F444F566DC75C26`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param behaviour The behaviour. Takes a hash or a name.
 */
declare function SetPedCombatBehaviour(
  this: void,
  ped: AmericasmEntity,
  behaviour: number | string
): void;

/**
 * Sets the ped combat movement.
 *
 * Native `0x65042FA8B2635EFF`.
 * @param ped The ped (a person or animal).
 * @param combatMovement How the ped moves in combat.
 */
declare function SetPedCombatMovement(
  this: void,
  ped: AmericasmEntity,
  combatMovement: number
): void;

/**
 * Sets the ped combat profile.
 *
 * Native `0x65906998C42CE8FF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param profileKey The profile. Takes a hash or a name. The game's scripts use `aggressive`,
 * `gangcompounddefault`, `LAW`.
 */
declare function SetPedCombatProfile(
  this: void,
  ped: AmericasmEntity,
  profileKey: number | string
): void;

/**
 * Sets the ped combat range.
 *
 * Native `0x4DC1B684C39F98B8`.
 * @param ped The ped (a person or animal).
 * @param combatRange The distance the ped prefers to fight at.
 */
declare function SetPedCombatRange(this: void, ped: AmericasmEntity, combatRange: number): void;

/**
 * Sets the ped combat style.
 *
 * Native `0x8BC575A37533FAF9`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param combatStyleHash The combat style. Takes a hash or a name. The game's scripts use
 * `script_aggressivenocover`, `script_aggressivemissionped`, `script_attackclose`.
 * @param arg2 Whole number. What it does is not known yet.
 * @param duration The duration.
 */
declare function SetPedCombatStyle(
  this: void,
  ped: AmericasmEntity,
  combatStyleHash: number | string,
  arg2: number,
  duration: number
): void;

/**
 * Sets the ped combat style mod.
 *
 * Native `0x5917EB1574E171CA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param combatStyleModHash The combat style mod. Takes a hash or a name. The game's scripts use
 * `script_blocksuppressionmod`, `script_usecombatloco`, `script_allowcharge`.
 * @param duration The duration.
 */
declare function SetPedCombatStyleMod(
  this: void,
  ped: AmericasmEntity,
  combatStyleModHash: number | string,
  duration: number
): void;

/**
 * Sets the ped component 20 flag.
 *
 * Native `0x1E9DC3DD4AF70C88`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param useAlternateWord `true` or `false` for the option “use alternate word”.
 */
declare function SetPedComponent_20Flag(
  this: void,
  ped: AmericasmEntity,
  flagIndex: number,
  enabled: boolean,
  useAlternateWord: boolean
): void;

/**
 * Sets the ped component 2a flag.
 *
 * Native `0x934298353F8068EE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function SetPedComponent_2aFlag(this: void, ped: AmericasmEntity, flagIndex: number): void;

/**
 * Sets the ped component 3b mode.
 *
 * Native `0x575318448FBD32EA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param mode Which mode to use.
 * @param value The value to use.
 */
declare function SetPedComponent_3bMode(
  this: void,
  ped: AmericasmEntity,
  mode: number,
  value: number
): void;

/**
 * Sets the ped component flag 15d4 bit 6.
 *
 * Native `0xB296653CEE857CE8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetPedComponentFlag_15d4Bit_6(
  this: void,
  ped: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the ped component mode index.
 *
 * Native `0xD4284D0DB6C62766`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param modeIndex Which mode to use.
 */
declare function SetPedComponentModeIndex(
  this: void,
  ped: AmericasmEntity,
  modeIndex: number
): void;

/**
 * Sets the ped config flag.
 *
 * Native `0x40BE3B9CE6EC01B3`.
 * @param ped The ped (a person or animal).
 * @param flagId Which flag or flags to use. The values are not documented yet.
 * @param value `true` to turn it on, `false` to turn it off.
 */
declare function SetPedConfigFlag(
  this: void,
  ped: AmericasmEntity,
  flagId: number,
  value: boolean
): void;

/**
 * Sets the ped controller flag.
 *
 * Native `0xEB91589DF2AD15B8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function SetPedControllerFlag(this: void, ped: AmericasmEntity, flagIndex: number): void;

/**
 * Sets the ped crime list membership.
 *
 * Native `0x6943D1B100141A55`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param crimeKey The crime. Takes a hash or a name. The game's scripts use `crime_assault`,
 * `crime_unarmed_assault`, `crime_battery`.
 * @param present `true` to add it, `false` to remove it.
 */
declare function SetPedCrimeListMembership(
  this: void,
  ped: AmericasmEntity,
  crimeKey: number | string,
  present: boolean
): void;

/**
 * Sets the ped current weapon visible.
 *
 * Native `0x0212658FF8DA5B33`.
 * @param ped The ped (a person or animal).
 * @param deselectWeapon `true` to deselect the weapon.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function SetPedCurrentWeaponVisible(
  this: void,
  ped: AmericasmEntity,
  deselectWeapon: boolean,
  p3: boolean,
  p4: boolean
): void;

/**
 * Sets the ped damage cleanliness.
 *
 * Native `0xFE57F85A8AD78DFE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param damageCleanliness The damage cleanliness.
 */
declare function SetPedDamageCleanliness(
  this: void,
  ped: AmericasmEntity,
  damageCleanliness: number
): void;

/**
 * Sets the ped defensive area direction.
 *
 * Native `0xC5B50052BEC39389`.
 * @param ped The ped (a person or animal).
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function SetPedDefensiveAreaDirection(
  this: void,
  ped: AmericasmEntity,
  vec1: vector3,
  p4: boolean
): void;

/**
 * Sets the ped defensive area volume.
 *
 * Native `0x7EBB327E03C24663`.
 * @param ped The ped (a person or animal).
 * @param volume Id of the volume (a 3D area made by a script).
 * @param arg2 `true` or `false`. What it does is not known yet.
 * @param arg3 `true` or `false`. What it does is not known yet.
 * @param arg4 `true` or `false`. What it does is not known yet.
 */
declare function SetPedDefensiveAreaVolume(
  this: void,
  ped: AmericasmEntity,
  volume: number,
  arg2: boolean,
  arg3: boolean,
  arg4: boolean
): void;

/**
 * Sets the ped defensive sphere attached to entity.
 *
 * Native `0x9BF4C613E7ABDE83`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function SetPedDefensiveSphereAttachedToEntity(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  coords: vector3,
  radius: number,
  p6: boolean,
  p7: boolean
): void;

/**
 * Sets the ped density multiplier this frame.
 *
 * Native `0x20E10293D13ADD21`. Its name is unconfirmed.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetPedDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the ped desired heading.
 *
 * Native `0xD557018F55A58131`.
 * @param ped The ped (a person or animal).
 * @param heading Direction in degrees.
 */
declare function SetPedDesiredHeading(this: void, ped: AmericasmEntity, heading: number): void;

/**
 * Sets the ped desired loco motion type.
 *
 * Native `0x13334B63760A1852`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param locoMotionType The loco motion type. The game's scripts pass the hash of `scared`,
 * `normal`, `anxious`.
 */
declare function SetPedDesiredLocoMotionType(
  this: void,
  ped: AmericasmEntity,
  locoMotionType: number
): void;

/**
 * Sets the ped desired move blend ratio.
 *
 * Native `0x8E96ED3AE167D537`.
 * @param ped The ped (a person or animal).
 * @param newMoveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 */
declare function SetPedDesiredMoveBlendRatio(
  this: void,
  ped: AmericasmEntity,
  newMoveBlendRatio: number
): void;

/**
 * Sets the ped desires group.
 *
 * Native `0x9985AF28452D5CEE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedDesiresGroup(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped distraction profile.
 *
 * Native `0x7E61DEB7D20A1709`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param profileKey The profile. Takes a hash or a name. The game's scripts use `gang_guard`,
 * `medium_distraction`, `low_distraction`.
 */
declare function SetPedDistractionProfile(
  this: void,
  ped: AmericasmEntity,
  profileKey: number | string
): void;

/**
 * Sets the ped drops inventory weapon.
 *
 * Native `0xFF803F19DF75E777`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_heavy_gpmg_default`.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param ammoCount The database calls this “ammo count”, but the game reads `true` or `false`.
 * Check it before you rely on it.
 */
declare function SetPedDropsInventoryWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  vec2: vector3,
  ammoCount: boolean
): void;

/**
 * Sets the ped drunkness.
 *
 * Native `0xA4FB052CBF9330AA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param drunknessLevel How drunk the ped is.
 */
declare function SetPedDrunkness(
  this: void,
  ped: AmericasmEntity,
  enabled: boolean,
  drunknessLevel: number
): void;

/**
 * Sets the ped emissive scale.
 *
 * Native `0x904A2993EA9F3327`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param intensity How strong the effect is.
 */
declare function SetPedEmissiveScale(this: void, ped: AmericasmEntity, intensity: number): void;

/**
 * Sets the ped firing pattern.
 *
 * Native `0x5ED52756653A880A`.
 * @param ped The ped (a person or animal).
 * @param patternHash How the ped fires, for example in bursts. Takes a hash or a name. The game's
 * scripts use `firing_pattern_full_auto`, `firing_pattern_burst_fire`, `firing_pattern_slow_shot`.
 */
declare function SetPedFiringPattern(
  this: void,
  ped: AmericasmEntity,
  patternHash: number | string
): void;

/**
 * Sets the ped gravity.
 *
 * Native `0x495269F5600BB849`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedGravity(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped group member passenger index.
 *
 * Native `0x139430C3F4224726`.
 * @param ped The ped (a person or animal).
 * @param index Which entry to use.
 */
declare function SetPedGroupMemberPassengerIndex(
  this: void,
  ped: AmericasmEntity,
  index: number
): void;

/**
 * Sets the ped headshot damage multiplier.
 *
 * Native `0xDC4745A9D456E737`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetPedHeadshotDamageMultiplier(
  this: void,
  ped: AmericasmEntity,
  multiplier: number
): void;

/**
 * Sets the ped health config.
 *
 * Native `0xFC4BC5C80947D031`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param configHash The config. Takes a hash or a name. The game's scripts use
 * `health_billionaire_pickup_dirty_cops`, `health_enemy_hardest`, `health_enemy_easy`.
 */
declare function SetPedHealthConfig(
  this: void,
  ped: AmericasmEntity,
  configHash: number | string
): void;

/**
 * Sets the ped incapacitation flags.
 *
 * Native `0x307E45B8298490C4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function SetPedIncapacitationFlags(
  this: void,
  ped: AmericasmEntity,
  flags: number,
  b2: boolean
): void;

/**
 * Sets the ped indexed component flag bit 2.
 *
 * Native `0xBB571B3FB0D89FC1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param entryIndex Which entry to use.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetPedIndexedComponentFlagBit_2(
  this: void,
  ped: AmericasmEntity,
  entryIndex: number,
  enabled: boolean
): void;

/**
 * Sets the ped indexed component float.
 *
 * Native `0x3E81CFC1C0233E07`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param entryIndex Which entry to use.
 * @param value The value to use.
 */
declare function SetPedIndexedComponentFloat(
  this: void,
  ped: AmericasmEntity,
  entryIndex: number,
  value: number
): void;

/**
 * Sets the ped infinite ammo clip.
 *
 * Native `0x494358BE0455E1F9`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedInfiniteAmmoClip(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped interaction personality.
 *
 * Native `0xF8EFA055DB37D109`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param personality The personality. Takes a hash or a name. The game's scripts use `aggressive`,
 * `timid`, `gang`.
 */
declare function SetPedInteractionPersonality(
  this: void,
  ped: AmericasmEntity,
  personality: number | string
): void;

/**
 * Sets the ped is ignored by auto open doors.
 *
 * Native `0x2291AF73CC59F274`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetPedIsIgnoredByAutoOpenDoors(
  this: void,
  ped: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the ped keep task.
 *
 * Native `0xF043FD1068E2C789`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedKeepTask(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped lasso hogtie flag.
 *
 * Native `0xF3E72068519FFBED`.
 * @param ped The ped (a person or animal).
 * @param flagId Which flag or flags to use. The values are not documented yet.
 * @param value `true` to turn it on, `false` to turn it off.
 */
declare function SetPedLassoHogtieFlag(
  this: void,
  ped: AmericasmEntity,
  flagId: number,
  value: boolean
): void;

/**
 * Sets the ped law behaviour.
 *
 * Native `0x0E8BD0B87E6522A1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param behaviour The behaviour.
 */
declare function SetPedLawBehaviour(this: void, ped: AmericasmEntity, behaviour: number): void;

/**
 * Sets the ped leg ik mode.
 *
 * Native `0x900601423C690A47`.
 * @param ped The ped (a person or animal).
 * @param mode Which mode to use.
 */
declare function SetPedLegIkMode(this: void, ped: AmericasmEntity, mode: number): void;

/**
 * Sets the ped max health.
 *
 * Native `0xB0CBE62C0A09C873`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function SetPedMaxHealth(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Sets the ped max move blend ratio.
 *
 * Native `0xBD882D146BFE0D2D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function SetPedMaxMoveBlendRatio(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Sets the ped max time in water.
 *
 * Native `0xF99DEEC2BC37AE96`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function SetPedMaxTimeInWater(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Sets the ped max time underwater.
 *
 * Native `0xD7261ADD945BD73A`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function SetPedMaxTimeUnderwater(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Sets the ped melee action.
 *
 * Native `0xC8E38BF83B750BDF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param actionHash The action. Takes a hash or a name.
 */
declare function SetPedMeleeAction(
  this: void,
  ped: AmericasmEntity,
  actionHash: number | string
): boolean;

/**
 * Sets the ped money.
 *
 * Native `0x797B3E4A563769F1`.
 * @param ped The ped (a person or animal).
 * @param amount The amount.
 */
declare function SetPedMoney(this: void, ped: AmericasmEntity, amount: number): void;

/**
 * Sets the ped move rate override.
 *
 * Native `0x5AF5C62EF7A407F0`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function SetPedMoveRateOverride(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Sets the ped off transport seat.
 *
 * Native `0xBCFAC802777927C5`.
 * @param ped The ped (a person or animal).
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function SetPedOffTransportSeat(this: void, ped: AmericasmEntity, flags: number): void;

/**
 * Sets the ped personality.
 *
 * Native `0x52D2DBC84749BCF1`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param personality The personality. Takes a hash or a name. The game's scripts use
 * `gang_finalchapter`, `gang_koltandassoc`.
 */
declare function SetPedPersonality(
  this: void,
  ped: AmericasmEntity,
  personality: number | string
): void;

/**
 * Sets the ped ragdoll bone scale.
 *
 * Native `0x703C39E53E856B33`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param boneId Id of the bone.
 * @param scale Size along each axis.
 */
declare function SetPedRagdollBoneScale(
  this: void,
  ped: AmericasmEntity,
  boneId: number,
  scale: vector3
): void;

/**
 * Sets the ped relationship group default hash.
 *
 * Native `0xAE786617524C0DF9`.
 * @param ped The ped (a person or animal).
 * @param hash What to use, by name. Takes a hash or a name. The game's scripts use
 * `rel_player_enemy`, `rel_player_dislike`, `rel_player_ally`.
 */
declare function SetPedRelationshipGroupDefaultHash(
  this: void,
  ped: AmericasmEntity,
  hash: number | string
): void;

/**
 * Sets the ped relationship group hash.
 *
 * Native `0x7D62226D37F58B53`.
 * @param ped The ped (a person or animal).
 * @param hash What to use, by name. Takes a hash or a name. The game's scripts use
 * `rel_player_enemy`, `rel_player_ally`, `rel_player_like`.
 */
declare function SetPedRelationshipGroupHash(
  this: void,
  ped: AmericasmEntity,
  hash: number | string
): void;

/**
 * Sets the ped script flag in bank 628.
 *
 * Native `0xA57AD1B55EB4E1D8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function SetPedScriptFlagInBank_628(
  this: void,
  ped: AmericasmEntity,
  flagIndex: number
): void;

/**
 * Sets the ped shoot rate.
 *
 * Native `0x66F8AD239EB25FDD`.
 * @param ped The ped (a person or animal).
 * @param shootRate How often the ped shoots. Higher is faster.
 */
declare function SetPedShootRate(this: void, ped: AmericasmEntity, shootRate: number): void;

/**
 * Sets the ped should ignore avoidance volumes.
 *
 * Native `0xBFE6D77B08B1ECB0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function SetPedShouldIgnoreAvoidanceVolumes(
  this: void,
  ped: AmericasmEntity,
  p1: number
): void;

/**
 * Sets the ped should play combat scenario exit.
 *
 * Native `0x81C4E1157FDF6D4F`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param lookIntensity How strongly the ped looks at the target.
 */
declare function SetPedShouldPlayCombatScenarioExit(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  lookIntensity: number
): boolean;

/**
 * Sets the ped should play directed normal scenario exit.
 *
 * Native `0x1F7B846F1396CA14`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 */
declare function SetPedShouldPlayDirectedNormalScenarioExit(
  this: void,
  ped: AmericasmEntity,
  coords: vector3
): boolean;

/**
 * Sets the ped should play flee scenario exit.
 *
 * Native `0x13CCE58F11127050`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param lookIntensity How strongly the ped looks at the target.
 */
declare function SetPedShouldPlayFleeScenarioExit(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  lookIntensity: number
): boolean;

/**
 * Sets the ped should play immediate scenario exit.
 *
 * Native `0xADDBC5CF0E3FC5AC`.
 * @param ped The ped (a person or animal).
 */
declare function SetPedShouldPlayImmediateScenarioExit(this: void, ped: AmericasmEntity): void;

/**
 * Sets the ped should play normal scenario exit.
 *
 * Native `0xB0D524675C56D663`.
 * @param ped The ped (a person or animal).
 */
declare function SetPedShouldPlayNormalScenarioExit(this: void, ped: AmericasmEntity): void;

/**
 * Sets the ped should play quick scenario exit.
 *
 * Native `0x6D68EE83B9C7FCBD`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param lookIntensity How strongly the ped looks at the target.
 */
declare function SetPedShouldPlayQuickScenarioExit(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  lookIntensity: number
): boolean;

/**
 * Sets the ped side flags.
 *
 * Native `0x4B82B05DFBDE3A99`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function SetPedSideFlags(this: void, ped: AmericasmEntity, flags: number): void;

/**
 * Sets the ped sphere defensive area.
 *
 * Native `0x8C68B7FB62CEAE5C`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param flags The database calls this “flags”, but the game reads `true` or `false`. Check it
 * before you rely on it.
 * @param areaIndex The database calls this “area index”, but the game reads `true` or `false`.
 * Check it before you rely on it.
 * @param arg5 `true` or `false`. What it does is not known yet.
 */
declare function SetPedSphereDefensiveArea(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number,
  flags: boolean,
  areaIndex: boolean,
  arg5: boolean
): void;

/**
 * Sets the ped sweat.
 *
 * Native `0xA69C82E0D84FBFA0`.
 * @param ped The ped (a person or animal).
 * @param sweat How sweaty the ped looks.
 */
declare function SetPedSweat(this: void, ped: AmericasmEntity, sweat: number): void;

/**
 * Sets the ped target loss response.
 *
 * Native `0x67DC25B5F8FC46F8`.
 * @param ped The ped (a person or animal).
 * @param responseType What the ped does when it loses its target.
 */
declare function SetPedTargetLossResponse(
  this: void,
  ped: AmericasmEntity,
  responseType: number
): void;

/**
 * Sets the ped task de flag 1c0.
 *
 * Native `0xB6B00B5C2A0CCECA`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetPedTaskDeFlag_1c0(this: void, ped: AmericasmEntity, enabled: boolean): void;

/**
 * Sets the ped upper body damage only.
 *
 * Native `0xAA6EFD3E734DAAC3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedUpperBodyDamageOnly(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ped use transport seat preference.
 *
 * Native `0x8D7698A948F860B3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param transportEntity The transport the seats belong to.
 * @param preferenceSlot The preference slot.
 * @param p3 Whole number. What it does is not known yet.
 * @param seatIndex Index of the vehicle seat.
 */
declare function SetPedUseTransportSeatPreference(
  this: void,
  ped: AmericasmEntity,
  transportEntity: AmericasmEntity,
  preferenceSlot: number,
  p3: number,
  seatIndex: number
): void;

/**
 * Sets the ped using action mode.
 *
 * Native `0x1F04AC9828A5330A`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function SetPedUsingActionMode(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: number
): void;

/**
 * Sets the ped voice volume.
 *
 * Native `0xDBD39D942FA529E0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param volume The volume.
 */
declare function SetPedVoiceVolume(this: void, ped: AmericasmEntity, volume: number): void;

/**
 * Sets the ped weapon attach point visibility.
 *
 * Native `0xA3F368F3981DE533`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param attachPoint Which weapon attach point of the ped to use.
 * @param visible `true` to show it, `false` to hide it.
 */
declare function SetPedWeaponAttachPointVisibility(
  this: void,
  ped: AmericasmEntity,
  attachPoint: number,
  visible: boolean
): void;

/**
 * Sets the ped wetness amount.
 *
 * Native `0x8F175D3406300A44`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param amount The amount.
 */
declare function SetPedWetnessAmount(this: void, ped: AmericasmEntity, amount: number): void;

/**
 * Sets the ped wetness enabled this frame.
 *
 * Native `0xF84ACFE64AB7A1B6`.
 * @param ped The ped (a person or animal).
 */
declare function SetPedWetnessEnabledThisFrame(this: void, ped: AmericasmEntity): void;

/**
 * Sets the ped wetness height.
 *
 * Native `0x2DA8E55FBB349BB8`.
 * @param ped The ped (a person or animal).
 * @param height Height in metres.
 */
declare function SetPedWetnessHeight(this: void, ped: AmericasmEntity, height: number): void;

/**
 * Sets the player greet disabled for ped.
 *
 * Native `0xEAC984ABE6E8C3C0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet.
 * @param duration How long it lasts, normally in milliseconds.
 */
declare function SetPlayerGreetDisabledForPed(
  this: void,
  ped: AmericasmEntity,
  i1: number,
  duration: number
): void;

/**
 * Sets the position for null conv ped.
 *
 * Native `0x0D0F4AF9CC1C3939`.
 * @param p0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of
 * `andrea`, `karim`, `kat`.
 * @param vec2 Position, direction or size: which one is not known yet.
 */
declare function SetPositionForNullConvPed(this: void, p0: number, i1: number, vec2: vector3): void;

/**
 * Sets the remove ped networked.
 *
 * Native `0x0AA5AD4EC65D03A5`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function SetRemovePedNetworked(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Sets the scenario ped density multiplier this frame.
 *
 * Native `0x5E3FC76785AA9EBC`.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetScenarioPedDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the script playback ped participant.
 *
 * Native `0x4ADBA08B32C26691`. Its name is unconfirmed.
 * @param playback The playback.
 * @param participantIndex Which participant to use.
 * @param ped The ped (a person or animal).
 */
declare function SetScriptPlaybackPedParticipant(
  this: void,
  playback: AmericasmEntity,
  participantIndex: number,
  ped: AmericasmEntity
): void;

/**
 * Sets the staged ped flag.
 *
 * Native `0x45F42D03FD7184C4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function SetStagedPedFlag(this: void, ped: AmericasmEntity): void;

/**
 * Sets the total ped damage from AI.
 *
 * Native `0x46EC379F8C4906F8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param totalDamage The total damage.
 */
declare function SetTotalPedDamageFromAi(
  this: void,
  ped: AmericasmEntity,
  totalDamage: number
): void;

/**
 * Sets the whistle config for ped.
 *
 * Native `0x7439640C669C97E5`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param whistleConfig The whistle config.
 * @param value The value to use.
 */
declare function SetWhistleConfigForPed(
  this: void,
  ped: AmericasmEntity,
  whistleConfig: number,
  value: number
): void;

/**
 * Gives a ped the task “arrest ped”.
 *
 * Native `0xE87A8D4E0C465875`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 */
declare function TaskArrestPed(this: void, ped: AmericasmEntity, target: AmericasmEntity): void;

/**
 * Gives a ped the task “combat animal charge ped”.
 *
 * Native `0x30660C9711C55BEB`.
 * @param ped The ped (a person or animal).
 * @param targetPed The target ped.
 * @param p5 Neither its type nor its purpose is known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function TaskCombatAnimalChargePed(
  this: void,
  ped: AmericasmEntity,
  targetPed: AmericasmEntity,
  p5: unknown,
  p6: boolean
): void;

/**
 * Gives a ped the task “combat ped”.
 *
 * Native `0xF8453B7B0E991B7B`.
 * @param ped The ped (a person or animal).
 * @param targetPed The target ped.
 * @param arg2 What it selects is not known yet. Takes a hash or a name.
 * @param arg3 Whole number. What it does is not known yet.
 * @param combatFlags Combat options, as bits.
 * @param threatResponseFlags Combat options, as bits. The game's scripts pass the hash of
 * `aggressive`, `LAW`, `standardpedaggressive`.
 */
declare function TaskCombatPed(
  this: void,
  ped: AmericasmEntity,
  targetPed: AmericasmEntity,
  arg2: number | string,
  arg3: number,
  combatFlags: number,
  threatResponseFlags: number
): void;

/**
 * Gives a ped the task “flee ped”.
 *
 * Native `0x9202831602BAE8A5`.
 * @param ped The ped (a person or animal).
 * @param fleeFromTarget The ped to run away from.
 * @param arg2 Whole number. What it does is not known yet.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function TaskFleePed(
  this: void,
  ped: AmericasmEntity,
  fleeFromTarget: AmericasmEntity,
  arg2: number,
  flags: number
): void;

/**
 * Gives a ped the task “flee ped via”.
 *
 * Native `0xEF1B30E2A7FD1F06`.
 * @param p5 Handle of an entity. Its role is not known yet.
 * @param p6 Handle of an entity. Its role is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p8 Whole number. What it does is not known yet.
 * @param p9 Neither its type nor its purpose is known yet.
 */
declare function TaskFleePedVia(
  this: void,
  p5: AmericasmEntity,
  p6: AmericasmEntity,
  vec2: vector3,
  p8: number,
  p9: unknown
): void;

/**
 * Gives a ped the task “move to ped with params”.
 *
 * Native `0xEEA36FAE7FABEB0A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param target The target.
 * @param arg2 Whole number. What it does is not known yet.
 * @param flags The flags. Its type is not known yet.
 * @param arg4 Decimal number. What it does is not known yet.
 * @param arg5 Whole number. What it does is not known yet.
 * @param position The position.
 */
declare function TaskMoveToPedWithParams(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity,
  arg2: number,
  flags: unknown,
  arg4: number,
  arg5: number,
  position: AmericasmEntity
): void;

/**
 * Gives a ped the task “put ped directly into cover”.
 *
 * Native `0x941E0131BE8DC6C1`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param timeout Time limit, normally in milliseconds.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param coverpoint The coverpoint.
 * @param p10 `true` or `false`. What it does is not known yet.
 * @param p11 `true` or `false`. What it does is not known yet.
 * @param p12 `true` or `false`. What it does is not known yet.
 */
declare function TaskPutPedDirectlyIntoCover(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  timeout: number,
  p5: boolean,
  p6: number,
  p7: boolean,
  p8: boolean,
  coverpoint: number,
  p10: boolean,
  p11: boolean,
  p12: boolean
): void;

/**
 * Gives a ped the task “put ped directly into cover from position”.
 *
 * Native `0x460656842075A7AA`. Its name is unconfirmed.
 * @param entity0 The first entity.
 * @param entity1 The second entity.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param from Start position.
 * @param timeout Time limit, normally in milliseconds.
 * @param p10 `true` or `false`. What it does is not known yet.
 * @param p11 Neither its type nor its purpose is known yet.
 * @param p12 `true` or `false`. What it does is not known yet.
 * @param p13 `true` or `false`. What it does is not known yet.
 * @param p14 Whole number. What it does is not known yet.
 * @param p15 `true` or `false`. What it does is not known yet.
 * @param p16 `true` or `false`. What it does is not known yet.
 * @param p17 `true` or `false`. What it does is not known yet.
 */
declare function TaskPutPedDirectlyIntoCoverFromCoords(
  this: void,
  entity0: AmericasmEntity,
  entity1: AmericasmEntity,
  ped: AmericasmEntity,
  coords: vector3,
  from: vector3,
  timeout: number,
  p10: boolean,
  p11: unknown,
  p12: boolean,
  p13: boolean,
  p14: number,
  p15: boolean,
  p16: boolean,
  p17: boolean
): void;

/**
 * Gives a ped the task “put ped directly into grapple”.
 *
 * Native `0x776285A45FA0C0DF`.
 * @param p6 Whole number. What it does is not known yet.
 */
declare function TaskPutPedDirectlyIntoGrapple(this: void, p6: number): void;

/**
 * Gives a ped the task “put ped directly into melee”.
 *
 * Native `0x789001C6E3932EB5`.
 * @param aiCombatFlags Combat options, as bits.
 */
declare function TaskPutPedDirectlyIntoMelee(this: void, aiCombatFlags: number): void;

/**
 * Gives a ped the task “turn ped to face position”.
 *
 * Native `0xF53C7A8EE2256CF5`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param duration How long it lasts, normally in milliseconds.
 */
declare function TaskTurnPedToFaceCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  duration: number
): void;

/**
 * Gives a ped the task “turn ped to face entity”.
 *
 * Native `0xEEACAC53A52DC2BF`.
 * @param ped The ped (a person or animal).
 * @param targetEntity The target entity.
 * @param duration How long it lasts, normally in milliseconds.
 * @param arg3 Decimal number. What it does is not known yet.
 * @param angle Angle in degrees.
 * @param arg5 Decimal number. What it does is not known yet.
 */
declare function TaskTurnPedToFaceEntity(
  this: void,
  ped: AmericasmEntity,
  targetEntity: AmericasmEntity,
  duration: number,
  arg3: number,
  angle: number,
  arg5: number
): void;

/**
 * Gives a ped the task “turn to face closest ped”.
 *
 * Native `0x2422C90D7BE86BE6`.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function TaskTurnToFaceClosestPed(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/**
 * Gives a ped the task “wander and converse with ped”.
 *
 * Native `0xF78CE8CD753892EB`.
 * @param ped The ped (a person or animal).
 * @param p1 Handle of a ped. Its role is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function TaskWanderAndConverseWithPed(
  this: void,
  ped: AmericasmEntity,
  p1: AmericasmEntity,
  p2: boolean,
  p3: boolean
): void;

/**
 * Time since ped last shot.
 *
 * Native `0x38D4FA96D7A2C93A`.
 * @param ped The ped (a person or animal).
 */
declare function TimeSincePedLastShot(this: void, ped: AmericasmEntity): number;

/**
 * Toggle player ped flinch.
 *
 * Native `0xD4EBCC4AF61C873A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param scale Size factor: 1.0 is normal size.
 */
declare function TogglePlayerPedFlinch(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  scale: number
): void;

/**
 * Uncuff ped.
 *
 * Native `0x707803B098BF90D3`.
 * @param ped The ped (a person or animal).
 */
declare function UncuffPed(this: void, ped: AmericasmEntity): void;

/**
 * Update ped wound effect.
 *
 * Native `0x726EE0B6994E3488`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 */
declare function UpdatePedWoundEffect(this: void, ped: AmericasmEntity, value: number): void;

/**
 * Create ped async.
 *
 * Native `0x84FAC91ED5FE7B56`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param any7 Neither its type nor its purpose is known yet.
 * @param i8 Whole number. What it does is not known yet.
 * @param b9 `true` or `false`. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param i11 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedAsync(
  this: void,
  any0: unknown,
  vec1: vector3,
  f2: number,
  b3: boolean,
  b4: boolean,
  b5: boolean,
  any6: unknown,
  any7: unknown,
  i8: number,
  b9: boolean,
  entity: AmericasmEntity,
  i11: number
): number;

/**
 * Create ped async V2.
 *
 * Native `0x0565F19B487129C6`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param b7 `true` or `false`. What it does is not known yet.
 * @param f8 Decimal number. What it does is not known yet.
 * @param any9 Neither its type nor its purpose is known yet.
 * @param i10 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedAsyncV2(
  this: void,
  i0: number,
  vec1: vector3,
  f2: number,
  b3: boolean,
  b4: boolean,
  b5: boolean,
  any6: unknown,
  b7: boolean,
  f8: number,
  any9: unknown,
  i10: number
): number;

/**
 * Create ped async V3.
 *
 * Native `0x2871A7B6560A108E`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param b7 `true` or `false`. What it does is not known yet.
 * @param f8 Decimal number. What it does is not known yet.
 * @param any9 Neither its type nor its purpose is known yet.
 * @param i10 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedAsyncV3(
  this: void,
  i0: number,
  vec1: vector3,
  f2: number,
  b3: boolean,
  b4: boolean,
  b5: boolean,
  any6: unknown,
  b7: boolean,
  f8: number,
  any9: unknown,
  i10: number
): number;

/**
 * Create ped async V4.
 *
 * Native `0xCF902F3C2A90438D`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param b7 `true` or `false`. What it does is not known yet.
 * @param f8 Decimal number. What it does is not known yet.
 * @param any9 Neither its type nor its purpose is known yet.
 * @param i10 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedAsyncV4(
  this: void,
  i0: number,
  vec1: vector3,
  f2: number,
  b3: boolean,
  b4: boolean,
  b5: boolean,
  any6: unknown,
  b7: boolean,
  f8: number,
  any9: unknown,
  i10: number
): number;

/**
 * Create ped from model async.
 *
 * Native `0xC3A8018F37C83A00`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param any5 Neither its type nor its purpose is known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param i7 Whole number. What it does is not known yet.
 * @param b8 `true` or `false`. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param i10 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedFromModelAsync(
  this: void,
  any0: unknown,
  vec1: vector3,
  f2: number,
  b3: boolean,
  b4: boolean,
  any5: unknown,
  any6: unknown,
  i7: number,
  b8: boolean,
  entity: AmericasmEntity,
  i10: number
): number;

/**
 * Gets the ped vital.
 *
 * Native `0x8A0D044446E8FB87`.
 * @param ped The ped (a person or animal).
 * @param index Which entry to use.
 */
declare function ViGetPedVital(this: void, ped: AmericasmEntity, index: number): number;

/**
 * Gets the ped vital max.
 *
 * Native `0x9B2B5774602469A3`.
 * @param ped The ped (a person or animal).
 * @param index Which entry to use.
 */
declare function ViGetPedVitalMax(this: void, ped: AmericasmEntity, index: number): number;

/**
 * Gets the secondary player ped.
 *
 * Native `0xDA47D31E9BE29968`.
 * @returns Handle of an entity.
 */
declare function ViGetSecondaryPlayerPed(this: void): AmericasmEntity;

/**
 * Has ped profile loaded? Returns `true` or `false`.
 *
 * Native `0x6123E19EF13A5583`. Its name is unconfirmed.
 * @param profile The profile.
 */
declare function ViHasPedProfileLoaded(this: void, profile: number): boolean;

/**
 * Is ped usable? Returns `true` or `false`.
 *
 * Native `0x2E7315027B8AAD03`.
 * @param ped The ped (a person or animal).
 * @param allowFlags Options, as bits.
 */
declare function ViIsPedUsable(this: void, ped: AmericasmEntity, allowFlags: number): boolean;

/**
 * Release ped profile.
 *
 * Native `0xFA3EA7E79BDE845D`. Its name is unconfirmed.
 * @param profileHash The profile. Takes a hash or a name.
 */
declare function ViReleasePedProfile(this: void, profileHash: number | string): void;

/**
 * Request ped outfit async.
 *
 * Native `0x0D705C30D6E46F42`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param outfit The outfit.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViRequestPedOutfitAsync(
  this: void,
  ped: AmericasmEntity,
  outfit: number,
  cancellationToken: unknown,
  taskType: number
): number;

/**
 * Request ped profile.
 *
 * Native `0xDF53BC95D788C9F5`. Its name is unconfirmed.
 * @param profileHash The profile. Takes a hash or a name.
 */
declare function ViRequestPedProfile(this: void, profileHash: number | string): void;

/**
 * Sets the ped vital.
 *
 * Native `0xC3357AF4A6E5DEC9`.
 * @param ped The ped (a person or animal).
 * @param value The value to use.
 * @param index Which entry to use.
 */
declare function ViSetPedVital(
  this: void,
  ped: AmericasmEntity,
  value: number,
  index: number
): void;

/**
 * Was ped killed by stealth? Returns `true` or `false`.
 *
 * Native `0x588E4FFF067FF55E`.
 * @param ped The ped (a person or animal).
 */
declare function WasPedKilledByStealth(this: void, ped: AmericasmEntity): boolean;

/**
 * Was ped killed by takedown? Returns `true` or `false`.
 *
 * Native `0xC638CB8380F71D9F`.
 * @param ped The ped (a person or animal).
 */
declare function WasPedKilledByTakedown(this: void, ped: AmericasmEntity): boolean;

/**
 * Was ped knocked out? Returns `true` or `false`.
 *
 * Native `0x153112DE9E89808C`.
 * @param ped The ped (a person or animal).
 */
declare function WasPedKnockedOut(this: void, ped: AmericasmEntity): boolean;

/**
 * Was ped skeleton updated? Returns `true` or `false`.
 *
 * Native `0x1F007AA6EE4B663E`.
 * @param ped The ped (a person or animal).
 */
declare function WasPedSkeletonUpdated(this: void, ped: AmericasmEntity): boolean;

/**
 * Waypoint playback start aiming at ped.
 *
 * Native `0x83C662D6DF1CCF6C`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param f3 Decimal number. What it does is not known yet.
 */
declare function WaypointPlaybackStartAimingAtPed(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity,
  p2: boolean,
  f3: number
): void;

/**
 * Waypoint playback start shooting at ped.
 *
 * Native `0xF07C6F2318F45846`.
 * @param ped The ped (a person or animal).
 * @param ped2 The second ped.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param hash3 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `firing_pattern_burst_fire`, `firing_pattern_full_auto`.
 * @param f4 Decimal number. What it does is not known yet.
 */
declare function WaypointPlaybackStartShootingAtPed(
  this: void,
  ped: AmericasmEntity,
  ped2: AmericasmEntity,
  p2: boolean,
  hash3: number | string,
  f4: number
): void;

// Players

/**
 * Clear player wanted level.
 *
 * Native `0x6D738559B1B46693`.
 * @param player The player's ped.
 */
declare function ClearPlayerWantedLevel(this: void, player: AmericasmEntity): void;

/**
 * Disable player firing.
 *
 * Native `0x2A060376D68F6D60`.
 * @param player The player. Its type is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function DisablePlayerFiring(this: void, player: unknown, toggle: boolean): void;

/**
 * Disable player interactive focus preset.
 *
 * Native `0xBDA0EE0E3985B6EF`. Its name is unconfirmed.
 * @param playerIndex The player's index.
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function DisablePlayerInteractiveFocusPreset(
  this: void,
  playerIndex: number,
  name: number
): void;

/**
 * Does player vehicle have radio? Returns `true` or `false`.
 *
 * Native `0x0045375EEF69681D`.
 */
declare function DoesPlayerVehHaveRadio(this: void): boolean;

/**
 * Force law on local player immediately.
 *
 * Native `0x3C94A39B6A9AEF07`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param i1 Whole number. What it does is not known yet.
 * @param hash2 What it selects is not known yet. Takes a hash or a name.
 */
declare function ForceLawOnLocalPlayerImmediately(
  this: void,
  entity: AmericasmEntity,
  i1: number,
  hash2: number | string
): number;

/**
 * Gets the accuracy against local player modifier.
 *
 * Native `0xA68945DD236D8C26`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetAccuracyAgainstLocalPlayerModifier(this: void, ped: AmericasmEntity): number;

/**
 * Gets the crime dispatch type for player.
 *
 * Native `0xEBE3619BEB718537`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function GetCrimeDispatchTypeForPlayer(
  this: void,
  player: AmericasmEntity,
  i1: number,
  b2: boolean
): number;

/**
 * Gets the has player discovered character name sp.
 *
 * Native `0x84F88E65F88D0782`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 * @param discoveryHash The character name that is discovered. Takes a hash or a name.
 */
declare function GetHasPlayerDiscoveredCharacterNameSp(
  this: void,
  i0: number,
  p1: number,
  discoveryHash: number | string
): boolean;

/**
 * Gets the local player record id.
 *
 * Native `0x726FFB7950D1EB82`. Its name is unconfirmed.
 */
declare function GetLocalPlayerRecordId(this: void): number;

/**
 * Gets the player index.
 *
 * Native `0x26A8372BB81C7A4F`.
 */
declare function GetPlayerIndex(this: void): number;

/**
 * Gets the player radio station genre.
 *
 * Native `0x0329D4DB2FC4C2D5`. Its name is unconfirmed.
 */
declare function GetPlayerRadioStationGenre(this: void): number;

/**
 * Gets the player radio station index.
 *
 * Native `0x3F95236C1750883B`.
 */
declare function GetPlayerRadioStationIndex(this: void): number;

/**
 * Gets the player wanted level.
 *
 * Native `0xF6740262543ACD06`.
 * @param player The player's ped.
 */
declare function GetPlayerWantedLevel(this: void, player: AmericasmEntity): number;

/**
 * Give player ragdoll control.
 *
 * Native `0xC10B2518DEDEC47C`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function GivePlayerRagdollControl(
  this: void,
  player: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Has player been found by law active search? Returns `true` or `false`.
 *
 * Native `0xAD75FD1766BA5C1D`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of `LAW`.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function HasPlayerBeenFoundByLawActiveSearch(
  this: void,
  player: AmericasmEntity,
  i1: number,
  b2: boolean
): boolean;

/**
 * Has player got mission inventory? Returns `true` or `false`.
 *
 * Native `0xFDF92E7C584EED5A`. Its name is unconfirmed.
 */
declare function HasPlayerGotMissionInventory(this: void): boolean;

/**
 * Inventory is player inventory mirroring transactions.
 *
 * Native `0x5D62B2105F6B4819`. Its name is unconfirmed.
 */
declare function InventoryIsPlayerInventoryMirroringTransactions(this: void): boolean;

/**
 * Is player being arrested c7f3? Returns `true` or `false`.
 *
 * Native `0xC7F3EAEFAB7558ED`. Its name is unconfirmed.
 */
declare function IsPlayerBeingArrestedC7f3(this: void): boolean;

/**
 * Is player dead? Returns `true` or `false`.
 *
 * Native `0x98670C68D163C034`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function IsPlayerDead(this: void, i0: number): boolean;

/**
 * Is player free aiming? Returns `true` or `false`.
 *
 * Native `0xB41E31626C906982`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function IsPlayerFreeAiming(this: void, i0: number): boolean;

/**
 * Is player free aiming at entity? Returns `true` or `false`.
 *
 * Native `0x978EC2DA73983EE3`.
 * @param i0 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsPlayerFreeAimingAtEntity(
  this: void,
  i0: number,
  entity: AmericasmEntity
): boolean;

/**
 * Is player free focusing? Returns `true` or `false`.
 *
 * Native `0xF8F71B7DE5AE4019`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function IsPlayerFreeFocusing(this: void, i0: number): boolean;

/**
 * Is player online? Returns `true` or `false`.
 *
 * Native `0xBD224F14ACBC17C1`. Its name is unconfirmed.
 */
declare function IsPlayerOnline(this: void): boolean;

/**
 * Is player playing? Returns `true` or `false`.
 *
 * Native `0x93551A734004CA67`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function IsPlayerPlaying(this: void, i0: number): boolean;

/**
 * Is player switch in progress? Returns `true` or `false`.
 *
 * Native `0xAD6886E212DF34E0`.
 */
declare function IsPlayerSwitchInProgress(this: void): boolean;

/**
 * Is player targetting anything? Returns `true` or `false`.
 *
 * Native `0xF06CA07CB9FA3991`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function IsPlayerTargettingAnything(this: void, i0: number): boolean;

/**
 * Is player targetting entity? Returns `true` or `false`.
 *
 * Native `0xE9977585D8076023`.
 * @param i0 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function IsPlayerTargettingEntity(
  this: void,
  i0: number,
  entity: AmericasmEntity,
  p2: boolean
): boolean;

/**
 * Is player teleport active? Returns `true` or `false`.
 *
 * Native `0x787C014AF7A11514`.
 */
declare function IsPlayerTeleportActive(this: void): boolean;

/**
 * Is player wanted level greater? Returns `true` or `false`.
 *
 * Native `0xDBCDB3C91E3F52B3`.
 * @param player The player's ped.
 * @param wantedLevel The wanted level.
 */
declare function IsPlayerWantedLevelGreater(
  this: void,
  player: AmericasmEntity,
  wantedLevel: number
): boolean;

/**
 * Modify player UI prompt.
 *
 * Native `0x0F91BE31F8AE2B9E`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param promptType The prompt type. Takes a hash or a name.
 * @param promptMode Which mode to use.
 * @param disabled `true` to turn it off, `false` to turn it on.
 */
declare function ModifyPlayerUiPrompt(
  this: void,
  i0: number,
  promptType: number | string,
  promptMode: number,
  disabled: boolean
): void;

/**
 * Network get player owner of network id.
 *
 * Native `0xBC36A7C1593F878B`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkGetPlayerOwnerOfNetworkId(this: void, entity: AmericasmEntity): number;

/**
 * Network is player active.
 *
 * Native `0x968C1ECA47202CF2`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function NetworkIsPlayerActive(this: void, i0: number): boolean;

/**
 * Network is player a participant.
 *
 * Native `0x4834287BC35A7093`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function NetworkIsPlayerAParticipant(this: void, i0: number): boolean;

/**
 * Network is player index valid.
 *
 * Native `0xA1256E98DAA5A109`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function NetworkIsPlayerIndexValid(this: void, i0: number): boolean;

/**
 * Network resurrect local player.
 *
 * Native `0x557C530415DC3B61`.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param p4 Whole number. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 Handle of an entity. Its role is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function NetworkResurrectLocalPlayer(
  this: void,
  coords: vector3,
  heading: number,
  p4: number,
  p5: boolean,
  p6: AmericasmEntity,
  p7: boolean
): void;

/**
 * Remove player reason override.
 *
 * Native `0xCCFB5B184D9361EA`. Its name is unconfirmed.
 * @param playerRecord The player record. The game's scripts pass the hash of `lucia`, `jason`.
 * @param reasonIndex The reason index.
 * @param reasonKey The reason. Takes a number: a text name becomes 0.
 */
declare function RemovePlayerReasonOverride(
  this: void,
  playerRecord: number,
  reasonIndex: number,
  reasonKey: number
): void;

/**
 * Report police spotted player.
 *
 * Native `0x05963394343308C0`.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of `LAW`.
 */
declare function ReportPoliceSpottedPlayer(this: void, player: AmericasmEntity, i1: number): void;

/**
 * Reset player arrest state.
 *
 * Native `0x3CE0E8AFED6E86CE`.
 * @param player The player's ped.
 */
declare function ResetPlayerArrestState(this: void, player: AmericasmEntity): void;

/**
 * Reset player input gait.
 *
 * Native `0x4D8B7D649E5D1135`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function ResetPlayerInputGait(this: void, i0: number): void;

/**
 * Reset player profile selection.
 *
 * Native `0x39D4C7A1A4BE6172`. Its name is unconfirmed.
 * @param playerIndex The player's index.
 */
declare function ResetPlayerProfileSelection(this: void, playerIndex: number): void;

/**
 * Sets the accuracy against local player modifier.
 *
 * Native `0xE899752C3DD99559`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param modifier Factor: 1.0 changes nothing.
 */
declare function SetAccuracyAgainstLocalPlayerModifier(
  this: void,
  ped: AmericasmEntity,
  modifier: number
): void;

/**
 * Sets the AI player defense modifier against AI.
 *
 * Native `0x6C50D96D6EBF8E00`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param modifier Factor: 1.0 changes nothing.
 */
declare function SetAiPlayerDefenseModifierAgainstAi(
  this: void,
  i0: number,
  modifier: number
): void;

/**
 * Sets the blip name to player name.
 *
 * Native `0xE43D4BA6F6C22A5C`.
 * @param blip The blip's handle.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function SetBlipNameToPlayerName(this: void, blip: number, i1: number): void;

/**
 * Sets the disable player wanted level.
 *
 * Native `0xC6E004E4798B2EC7`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param disable `true` to turn it off, `false` to turn it on.
 */
declare function SetDisablePlayerWantedLevel(
  this: void,
  player: AmericasmEntity,
  disable: boolean
): void;

/**
 * Sets the entity only damaged by player.
 *
 * Native `0xCF6A2BCFB8CA6797`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityOnlyDamagedByPlayer(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the everyone ignore player.
 *
 * Native `0x76DA47ADCB9CF589`.
 * @param player The player's ped.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEveryoneIgnorePlayer(
  this: void,
  player: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the player can pickup hat.
 *
 * Native `0x109F8E3B535BA223`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param enable `true` to turn it on, `false` to turn it off.
 */
declare function SetPlayerCanPickupHat(this: void, i0: number, enable: boolean): void;

/**
 * Sets the player dead eye aura by hash.
 *
 * Native `0xD7A5B49889717E51`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param auraHash The aura. Takes a hash or a name.
 */
declare function SetPlayerDeadEyeAuraByHash(
  this: void,
  player: AmericasmEntity,
  i1: number,
  auraHash: number | string
): void;

/**
 * Sets the player defense type modifier.
 *
 * Native `0x1AC032FA6C0B6635`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param type Which type to use.
 * @param defenseModifier Factor: 1.0 changes nothing.
 */
declare function SetPlayerDefenseTypeModifier(
  this: void,
  i0: number,
  type: number,
  defenseModifier: number
): void;

/**
 * Sets the player forced aim.
 *
 * Native `0x514D02F02A033E99`.
 * @param i0 Whole number. What it does is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param ped The ped (a person or animal).
 * @param p3 Whole number. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function SetPlayerForcedAim(
  this: void,
  i0: number,
  toggle: boolean,
  ped: AmericasmEntity,
  p3: number,
  b4: boolean,
  p4: boolean
): void;

/**
 * Sets the player has discovered character name sp.
 *
 * Native `0x920468BD6B92B932`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 * @param discoveryHash The character name that is discovered. Takes a hash or a name.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 */
declare function SetPlayerHasDiscoveredCharacterNameSp(
  this: void,
  i0: number,
  p1: number,
  discoveryHash: number | string,
  b3: boolean,
  b4: boolean
): void;

/**
 * Sets the player health recharge multiplier.
 *
 * Native `0x14308F2177663DBB`.
 * @param i0 Whole number. What it does is not known yet.
 * @param regenRate How fast health comes back.
 */
declare function SetPlayerHealthRechargeMultiplier(this: void, i0: number, regenRate: number): void;

/**
 * Sets the player local accuracy floor modifier.
 *
 * Native `0x04319582B1596E77`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param accuracy Accuracy. Higher is better.
 */
declare function SetPlayerLocalAccuracyFloorModifier(
  this: void,
  i0: number,
  accuracy: number
): void;

/**
 * Sets the player model.
 *
 * Native `0x895CEAF912BFC7FF`.
 * @param i0 Whole number. What it does is not known yet.
 * @param modelHash The model. Takes a hash or a name.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetPlayerModel(
  this: void,
  i0: number,
  modelHash: number | string,
  p2: boolean
): void;

/**
 * Sets the player simulate aiming.
 *
 * Native `0x7E33202D1FBB8210`.
 * @param i0 Whole number. What it does is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPlayerSimulateAiming(this: void, i0: number, toggle: boolean): void;

/**
 * Sets the player switch outro.
 *
 * Native `0xC13AA2AD9E8B21B2`. Its name is unconfirmed.
 * @param cameraCoord Position of the camera.
 * @param camRotation Rotation in degrees around each axis.
 * @param camFov Field of view in degrees.
 * @param camFarClip Nothing farther than this distance is drawn.
 * @param rotationOrder Order the rotation axes are applied in.
 */
declare function SetPlayerSwitchOutro(
  this: void,
  cameraCoord: vector3,
  camRotation: vector3,
  camFov: number,
  camFarClip: number,
  rotationOrder: number
): void;

/**
 * Sets the player targeting mode.
 *
 * Native `0xBFE18CFD29956BE0`.
 * @param targetMode Which targeting mode to use.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function SetPlayerTargetingMode(this: void, targetMode: number, b1: boolean): void;

/**
 * Sets the police ignore player.
 *
 * Native `0x3CDC5451252F7504`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPoliceIgnorePlayer(this: void, player: AmericasmEntity, toggle: boolean): void;

/**
 * Simulate player input gait.
 *
 * Native `0xBDD3BCAA05F3F9C3`.
 * @param i0 Whole number. What it does is not known yet.
 * @param speed How fast to move.
 * @param duration How long it lasts, normally in milliseconds.
 * @param heading Direction in degrees.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function SimulatePlayerInputGait(
  this: void,
  i0: number,
  speed: number,
  duration: number,
  heading: number,
  p4: boolean,
  p5: boolean
): void;

/**
 * Start player teleport.
 *
 * Native `0xA12259A42077DD3A`.
 * @param i0 Whole number. What it does is not known yet.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 */
declare function StartPlayerTeleport(
  this: void,
  i0: number,
  coords: vector3,
  heading: number,
  b3: boolean,
  b4: boolean,
  p5: boolean,
  p6: boolean,
  p7: boolean,
  p8: boolean
): void;

/**
 * Stop player teleport.
 *
 * Native `0xB99FE417F7A7479E`.
 */
declare function StopPlayerTeleport(this: void): void;

/**
 * Update player teleport.
 *
 * Native `0x8D34043E3C6231B9`.
 * @param i0 Whole number. What it does is not known yet.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function UpdatePlayerTeleport(this: void, i0: number, b1: boolean): boolean;

/**
 * Fill player special ability part.
 *
 * Native `0xFBAEC2554BC03245`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param abilityType Which special ability to use.
 * @param part Which part of the ability to fill.
 */
declare function ViFillPlayerSpecialAbilityPart(
  this: void,
  ped: AmericasmEntity,
  abilityType: number,
  part: number
): void;

/**
 * Gets the player character hash.
 *
 * Native `0x6BB683FC651CCE47`.
 * @param playerIndex The player's index.
 */
declare function ViGetPlayerCharacterHash(this: void, playerIndex: number): number;

/**
 * Gets the player special ability amount.
 *
 * Native `0xCB46515410D66217`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param abilityType Which special ability to use.
 */
declare function ViGetPlayerSpecialAbilityAmount(
  this: void,
  ped: AmericasmEntity,
  abilityType: number
): number;

/**
 * Raise player wanted level.
 *
 * Native `0x88C97E5E37D82C5F`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param level The level.
 */
declare function ViRaisePlayerWantedLevel(this: void, player: AmericasmEntity, level: number): void;

/**
 * Reset player special ability.
 *
 * Native `0x5C6F8422C801AE63`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param abilityType Which special ability to use.
 */
declare function ViResetPlayerSpecialAbility(
  this: void,
  ped: AmericasmEntity,
  abilityType: number
): void;

/**
 * Switch player character async.
 *
 * Native `0xA0A1CFBB9A79C349`. Its name is unconfirmed.
 * @param characterHash The persistent character. Takes a hash or a name. The game's scripts use
 * `player_lucia`, `player_jason`.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViSwitchPlayerCharacterAsync(
  this: void,
  characterHash: number | string,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  cancellationToken: unknown,
  taskType: number
): number;

// Streaming

/**
 * Activate interior entity set.
 *
 * Native `0xEE3128C6E8B2F554`.
 * @param interior The interior.
 * @param entitySetName The entity set name. Takes a number: a text name becomes 0.
 * @param p2 Whole number. What it does is not known yet.
 * @param b3 `true` or `false`. What it does is not known yet.
 */
declare function ActivateInteriorEntitySet(
  this: void,
  interior: number,
  entitySetName: number,
  p2: number,
  b3: boolean
): void;

/**
 * Add map state request.
 *
 * Native `0xEB259A73699446F5`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param f6 Decimal number. What it does is not known yet.
 * @param i7 Whole number. What it does is not known yet.
 */
declare function AddMapStateRequest(
  this: void,
  i0: number,
  i1: number,
  i2: number,
  i3: number,
  b4: boolean,
  b5: boolean,
  f6: number,
  i7: number
): void;

/**
 * Add model to event monitor.
 *
 * Native `0x9BB568019F752C95`. Its name is unconfirmed.
 * @param model The model. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function AddModelToEventMonitor(
  this: void,
  model: number | string,
  p1: boolean,
  p2: boolean
): void;

/**
 * Cancel stage request.
 *
 * Native `0x30A139CBBDC97C89`. Its name is unconfirmed.
 * @param stageKey The stage. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `intro`.
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function CancelStageRequest(
  this: void,
  stageKey: number,
  arg1: boolean,
  arg2: boolean
): void;

/**
 * Create model hide.
 *
 * Native `0x04C3BBD9F967B74C`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param modelHash The model. Takes a hash or a name.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function CreateModelHide(
  this: void,
  coords: vector3,
  radius: number,
  modelHash: number | string,
  b3: boolean,
  p5: boolean
): void;

/**
 * Create model hide excluding script objects.
 *
 * Native `0x65554E822EC9F6F5`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param modelHash The model. Takes a hash or a name.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function CreateModelHideExcludingScriptObjects(
  this: void,
  coords: vector3,
  radius: number,
  modelHash: number | string,
  p5: boolean
): void;

/**
 * Create model swap.
 *
 * Native `0xDF490A53EF4DDE7C`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param originalModel The model to replace. Takes a hash or a name.
 * @param newModel The model to use instead. Takes a hash or a name.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function CreateModelSwap(
  this: void,
  coords: vector3,
  radius: number,
  originalModel: number | string,
  newModel: number | string,
  p6: boolean
): void;

/**
 * Deactivate interior entity set.
 *
 * Native `0xF85AE000CC47E5D3`.
 * @param interior The interior.
 * @param entitySetName The entity set name. Takes a number: a text name becomes 0.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function DeactivateInteriorEntitySet(
  this: void,
  interior: number,
  entitySetName: number,
  p2: boolean
): void;

/**
 * Gets the entity model.
 *
 * Native `0x6DEF2C9A2589560C`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetEntityModel(this: void, entity: AmericasmEntity): number;

/**
 * Gets the interior at position.
 *
 * Native `0xA3B96F8F322C9361`.
 * @param coords Position in the world.
 * @returns Handle of an interior.
 */
declare function GetInteriorAtCoords(this: void, coords: vector3): number;

/**
 * Gets the interior at position with type.
 *
 * Native `0x5CC4EC3F5529E8F5`.
 * @param coords Position in the world.
 * @param interiorType Name of the interior type.
 * @returns Handle of an interior.
 */
declare function GetInteriorAtCoordsWithType(
  this: void,
  coords: vector3,
  interiorType: string
): number;

/**
 * Gets the interior from collision.
 *
 * Native `0xDE705969AFAB2E5A`.
 * @param coords Position in the world.
 * @returns Handle of an interior.
 */
declare function GetInteriorFromCollision(this: void, coords: vector3): number;

/**
 * Gets the interior from entity.
 *
 * Native `0xA89B909E4BE89767`.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of an interior.
 */
declare function GetInteriorFromEntity(this: void, entity: AmericasmEntity): number;

/**
 * Gets the interior from primary view.
 *
 * Native `0x0EDA39AA4375D7E0`.
 * @returns Handle of an interior.
 */
declare function GetInteriorFromPrimaryView(this: void): number;

/**
 * Gets the interior location and namehash.
 *
 * Native `0xC3D4FD797BAE1782`.
 * @param interior The interior.
 * @returns position: The position. nameHash: The name.
 */
declare function GetInteriorLocationAndNamehash(
  this: void,
  interior: number
): LuaMultiReturn<[position: vector3, nameHash: number]>;

/**
 * Gets the model dimensions.
 *
 * Native `0x2FAB58182347222A`.
 * @param modelHash The model. Takes a hash or a name.
 * @returns minimum: Lowest corner. maximum: Highest corner.
 */
declare function GetModelDimensions(
  this: void,
  modelHash: number | string
): LuaMultiReturn<[minimum: vector3, maximum: vector3]>;

/**
 * Gets the number of streaming requests.
 *
 * Native `0x5E5F5D677AF55278`. Its name is unconfirmed.
 */
declare function GetNumberOfStreamingRequests(this: void): number;

/**
 * Gets the persistent character model name.
 *
 * Native `0x39FE8C2E5FF208F9`. Its name is unconfirmed.
 * @param persCharHash The persistent character. Takes a hash or a name. The game's scripts use
 * `zach`.
 */
declare function GetPerscharModelName(this: void, persCharHash: number | string): number;

/**
 * Gets the volume lock request status.
 *
 * Native `0xBA0A7DFD4CC59FBC`.
 * @param volLockRequestId Id of the volume lock request.
 */
declare function GetVolumeLockRequestStatus(this: void, volLockRequestId: number): number;

/**
 * Has collision for model loaded? Returns `true` or `false`.
 *
 * Native `0xAF22F749C8DEC91C`. Its name is unconfirmed.
 * @param model The model. Takes a hash or a name.
 * @param ped The ped (a person or animal).
 */
declare function HasCollisionForModelLoaded(
  this: void,
  model: number | string,
  ped: AmericasmEntity
): boolean;

/**
 * Has model loaded? Returns `true` or `false`.
 *
 * Native `0x622A2E49ED7C4747`.
 * @param model The model. Takes a hash or a name.
 */
declare function HasModelLoaded(this: void, model: number | string): boolean;

/**
 * IPL group swap is active.
 *
 * Native `0x0F62045B14D3B3B1`. Its name is unconfirmed.
 */
declare function IplGroupSwapIsActive(this: void): boolean;

/**
 * Is entity touching model? Returns `true` or `false`.
 *
 * Native `0x21468974D51C1437`.
 * @param entity The entity: a ped, vehicle or object.
 * @param modelHash The model. Takes a hash or a name.
 */
declare function IsEntityTouchingModel(
  this: void,
  entity: AmericasmEntity,
  modelHash: number | string
): boolean;

/**
 * Is interior entity set active? Returns `true` or `false`.
 *
 * Native `0xEDA0A7BDCD7EF35D`.
 * @param interior The interior.
 * @param entitySetName The entity set name. Takes a number: a text name becomes 0.
 */
declare function IsInteriorEntitySetActive(
  this: void,
  interior: number,
  entitySetName: number
): boolean;

/**
 * Is interior entity set valid? Returns `true` or `false`.
 *
 * Native `0x8EF037D92A900E8F`. Its name is unconfirmed.
 * @param interior The interior.
 * @param entitySetName The entity set name. Takes a number: a text name becomes 0.
 */
declare function IsInteriorEntitySetValid(
  this: void,
  interior: number,
  entitySetName: number
): boolean;

/**
 * Is interior ready? Returns `true` or `false`.
 *
 * Native `0x2BA240376BEA9F2D`.
 * @param interior The interior.
 */
declare function IsInteriorReady(this: void, interior: number): boolean;

/**
 * Is interior scene? Returns `true` or `false`.
 *
 * Native `0xAF04EFE13F20E9E6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsInteriorScene(this: void, ped: AmericasmEntity): boolean;

/**
 * Is model in cdimage? Returns `true` or `false`.
 *
 * Native `0x8E930071290C4928`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsModelInCdimage(this: void, model: number | string): boolean;

/**
 * Is model valid? Returns `true` or `false`.
 *
 * Native `0xF848F103C6D37271`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsModelValid(this: void, model: number | string): boolean;

/**
 * Is valid interior? Returns `true` or `false`.
 *
 * Native `0xA6086093FE83E4CE`.
 * @param interior The interior.
 */
declare function IsValidInterior(this: void, interior: number): boolean;

/**
 * Is volume lock request valid 2? Returns `true` or `false`.
 *
 * Native `0x594E7932095759AD`. Its name is unconfirmed.
 * @param volLockRequestId Id of the volume lock request.
 */
declare function IsVolumeLockRequestValid_2(this: void, volLockRequestId: number): boolean;

/**
 * Load camera data dictionary.
 *
 * Native `0x389BC6BE95B2DDB0`. Its name is unconfirmed.
 * @param cameraDictionary The camera dictionary. Takes a number: a text name becomes 0.
 */
declare function LoadCameraDataDict(this: void, cameraDictionary: number): void;

/**
 * Network request control of network id.
 *
 * Native `0xD050042F598F4C99`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function NetworkRequestControlOfNetworkId(this: void, entity: AmericasmEntity): void;

/**
 * New load scene start.
 *
 * Native `0x1C49648FC78528B6`. Its name is unconfirmed.
 * @param pos Position in the world.
 * @param offset Offset from the entity.
 * @param radius Radius in metres.
 * @param p7 Whole number. What it does is not known yet.
 */
declare function NewLoadSceneStart(
  this: void,
  pos: vector3,
  offset: vector3,
  radius: number,
  p7: number
): boolean;

/**
 * New load scene start sphere.
 *
 * Native `0x40D0E830AEC0755A`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param p4 Whole number. What it does is not known yet.
 */
declare function NewLoadSceneStartSphere(
  this: void,
  coords: vector3,
  radius: number,
  p4: number
): boolean;

/**
 * New load scene stop.
 *
 * Native `0x63C1863CA574FEE6`. Its name is unconfirmed.
 */
declare function NewLoadSceneStop(this: void): void;

/**
 * Parsed data: load file hash.
 *
 * Native `0xA0EA9D0D2682726F`. Its name is unconfirmed.
 * @param p0 What it selects is not known yet. Takes a hash or a name.
 */
declare function ParseddataLoadFileHash(this: void, p0: number | string): number;

/**
 * Pin interior in memory.
 *
 * Native `0x4097FE9742C2CC15`.
 * @param interior The interior.
 */
declare function PinInteriorInMemory(this: void, interior: number): void;

/**
 * Register control flag request ex.
 *
 * Native `0xFCF521ABE199E7EF`. Its name is unconfirmed.
 * @param controlFlagKey The control flag. Takes a hash or a name. The game's scripts use
 * `MKUltraDrugTrip`.
 * @param value The value to use.
 * @param options Options. The values are not documented yet.
 */
declare function RegisterControlFlagRequestEx(
  this: void,
  controlFlagKey: number | string,
  value: number,
  options: number
): number;

/**
 * Remove control flag request.
 *
 * Native `0xB02B860C01D73770`. Its name is unconfirmed.
 * @param requestId The request id.
 */
declare function RemoveControlFlagRequest(this: void, requestId: number): boolean;

/**
 * Remove IPL.
 *
 * Native `0x4BFEB469A5C1A308`. Its name is unconfirmed.
 * @param iplName Name of the map section (IPL).
 */
declare function RemoveIpl(this: void, iplName: string): void;

/**
 * Remove map state request.
 *
 * Native `0xE52EA7D1124F58AF`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function RemoveMapStateRequest(this: void, i0: number, i1: number, b2: boolean): void;

/**
 * Remove model hide.
 *
 * Native `0x8909DEC5C0C7567A`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param modelHash The model. Takes a hash or a name.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function RemoveModelHide(
  this: void,
  coords: vector3,
  radius: number,
  modelHash: number | string,
  p5: boolean
): void;

/**
 * Remove model swap.
 *
 * Native `0x5EB347E87DB1E3D9`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param originalModel The model to replace. Takes a hash or a name.
 * @param newModel The model to use instead. Takes a hash or a name.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function RemoveModelSwap(
  this: void,
  coords: vector3,
  radius: number,
  originalModel: number | string,
  newModel: number | string,
  p6: boolean
): void;

/**
 * Request additional collision at position.
 *
 * Native `0xAF2E76B07C5728E9`.
 * @param coords Position in the world.
 */
declare function RequestAdditionalCollisionAtCoord(this: void, coords: vector3): void;

/**
 * Request carriable config.
 *
 * Native `0xB91E61D3008BA4FC`. Its name is unconfirmed.
 * @param carriableConfig How the item is carried. Takes a hash or a name.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function RequestCarriableConfig(
  this: void,
  carriableConfig: number | string,
  entity: AmericasmEntity
): void;

/**
 * Request collision at position.
 *
 * Native `0x9D5FCC36F5C8DF0E`.
 * @param coords Position in the world.
 */
declare function RequestCollisionAtCoord(this: void, coords: vector3): void;

/**
 * Request collision for model.
 *
 * Native `0x8C866061FC2240D2`. Its name is unconfirmed.
 * @param model The model. Takes a hash or a name.
 */
declare function RequestCollisionForModel(this: void, model: number | string): void;

/**
 * Request entity visibility tracking.
 *
 * Native `0xC5B54E29C0F739E9`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function RequestEntityVisibilityTracking(this: void, entity: AmericasmEntity): void;

/**
 * Request model.
 *
 * Native `0x9DB903CF05D701C5`.
 * @param model The model. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RequestModel(this: void, model: number | string, p1: boolean): void;

/**
 * Request motion type asset.
 *
 * Native `0x656E61FC0815DAF4`. Its name is unconfirmed.
 * @param nameHash The name. Takes a hash or a name.
 * @param ped The ped (a person or animal).
 */
declare function RequestMotionTypeAsset(
  this: void,
  nameHash: number | string,
  ped: AmericasmEntity
): void;

/**
 * Request outfit collection.
 *
 * Native `0xF3C87E2F9F2FF6B1`. Its name is unconfirmed.
 */
declare function RequestOutfitCollection(this: void): number;

/**
 * Request prop set 2.
 *
 * Native `0xA70C535418D0A6E6`. Its name is unconfirmed.
 * @param hash What to use, by name. Takes a hash or a name.
 */
declare function RequestPropSet_2(this: void, hash: number | string): boolean;

/**
 * Request streamed texture dictionary.
 *
 * Native `0x7564A64B94C1FF5E`. Its name is unconfirmed.
 * @param textureDict Name of the texture dictionary.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RequestStreamedTextureDict(this: void, textureDict: string, p1: boolean): void;

/**
 * Request streamed texture dictionary.
 *
 * Native `0x4B9BA7B224E42F80`.
 * @param txdHash The texture dictionary. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RequestStreamedTxd(this: void, txdHash: number | string, p1: boolean): void;

/**
 * Request thread exit.
 *
 * Native `0xA8529B93821B9BCE`. Its name is unconfirmed.
 * @param threadId The thread id.
 */
declare function RequestThreadExit(this: void, threadId: number): void;

/**
 * Request waypoint recording.
 *
 * Native `0x4D84A86D611049D1`.
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function RequestWaypointRecording(this: void, name: number): void;

/**
 * Retain entity in interior.
 *
 * Native `0xA0E940A3A429E98C`.
 * @param entity The entity: a ped, vehicle or object.
 * @param interior The interior.
 */
declare function RetainEntityInInterior(
  this: void,
  entity: AmericasmEntity,
  interior: number
): void;

/**
 * Sets the entity load collision flag.
 *
 * Native `0x12B7F8D164611CE5`.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEntityLoadCollisionFlag(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the model as no longer needed.
 *
 * Native `0xD742B065B5269106`.
 * @param model The model. Takes a hash or a name.
 */
declare function SetModelAsNoLongerNeeded(this: void, model: number | string): void;

/**
 * Unpin interior.
 *
 * Native `0x7EB09FAAF802E5F4`.
 * @param interior The interior.
 */
declare function UnpinInterior(this: void, interior: number): void;

/**
 * Request model async.
 *
 * Native `0x8D3BF9249A7145EE`. Its name is unconfirmed.
 * @param model The model. Its type is not known yet.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViRequestModelAsync(
  this: void,
  model: unknown,
  cancellationToken: unknown,
  taskType: number
): number;

/**
 * Sets the model bink movie.
 *
 * Native `0x8355B9036B837360`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function ViSetModelBinkMovie(this: void, any0: unknown, i1: number, i2: number): boolean;

// Tasks & AI

/**
 * Add navmesh blocking object.
 *
 * Native `0x91AFD0A5032A371F`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function AddNavmeshBlockingObject(
  this: void,
  vec0: vector3,
  vec1: vector3,
  p6: number,
  p7: boolean,
  p8: number
): number;

/**
 * Add navmesh blocking volume.
 *
 * Native `0xD0DD7829E638A982`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function AddNavmeshBlockingVolume(this: void, volume: number, flags: number): boolean;

/**
 * Add navmesh required region.
 *
 * Native `0x3C5403F730DEC5A0`. Its name is unconfirmed.
 * @param x X coordinate.
 * @param y Y coordinate.
 * @param radius Radius in metres.
 */
declare function AddNavmeshRequiredRegion(this: void, x: number, y: number, radius: number): void;

/**
 * Add scenario blocking volume.
 *
 * Native `0x1A24ECD6B3C636A5`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function AddScenarioBlockingVolume(
  this: void,
  volume: number,
  p1: boolean,
  flag: number
): number;

/**
 * Are all navmesh regions loaded? Returns `true` or `false`.
 *
 * Native `0xE6B5C5157BEA26A4`.
 */
declare function AreAllNavmeshRegionsLoaded(this: void): boolean;

/**
 * Clear facial idle animation override.
 *
 * Native `0xE114E7D08D9DA933`.
 * @param ped The ped (a person or animal).
 */
declare function ClearFacialIdleAnimOverride(this: void, ped: AmericasmEntity): void;

/**
 * Clear scenario spawn history.
 *
 * Native `0x06F0F25CE8AA699A`. Its name is unconfirmed.
 */
declare function ClearScenarioSpawnHistory(this: void): void;

/**
 * Clear sequence task.
 *
 * Native `0x63B77273C7BEBDD1`.
 * @returns The task sequence id.
 */
declare function ClearSequenceTask(this: void): number;

/**
 * Close sequence task.
 *
 * Native `0x619C9F34C618D436`.
 * @param taskSequenceId Id of the task sequence.
 */
declare function CloseSequenceTask(this: void, taskSequenceId: number): void;

/**
 * Create scenario point hash.
 *
 * Native `0xBE24A75E6B48BA31`.
 * @param entity The entity: a ped, vehicle or object.
 * @param scenarioHash The scenario: what a ped does at a spot. Takes a hash or a name. The game's
 * scripts use `teeter`.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param p5 Neither its type nor its purpose is known yet.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function CreateScenarioPointHash(
  this: void,
  entity: AmericasmEntity,
  scenarioHash: number | string,
  coords: vector3,
  heading: number,
  p5: unknown,
  p6: number,
  p7: boolean
): AmericasmEntity;

/**
 * Create scenario point hash attached to entity.
 *
 * Native `0x658BF9B286B54EC8`.
 * @param entity0 The first entity.
 * @param entity The entity: a ped, vehicle or object.
 * @param scenarioHash The scenario: what a ped does at a spot. Takes a hash or a name. The game's
 * scripts use `sit_chair`.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param p6 Neither its type nor its purpose is known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function CreateScenarioPointHashAttachedToEntity(
  this: void,
  entity0: AmericasmEntity,
  entity: AmericasmEntity,
  scenarioHash: number | string,
  coords: vector3,
  heading: number,
  p6: unknown,
  p7: number,
  p8: boolean
): AmericasmEntity;

/**
 * Does animation dictionary exist? Returns `true` or `false`.
 *
 * Native `0xF280EAF2AC80BB34`.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0.
 */
declare function DoesAnimDictExist(this: void, animDict: number): boolean;

/**
 * Does navmesh blocking object exist? Returns `true` or `false`.
 *
 * Native `0xB4ECDC66F1514F24`.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function DoesNavmeshBlockingObjectExist(this: void, p0: number): boolean;

/**
 * Does scenario group exist hash? Returns `true` or `false`.
 *
 * Native `0xC965D763891674AD`. Its name is unconfirmed.
 * @param scenarioGroup The scenario group. Takes a hash or a name.
 */
declare function DoesScenarioGroupExistHash(this: void, scenarioGroup: number | string): boolean;

/**
 * Find scenario of type hash.
 *
 * Native `0x068F2E6F0ACC2970`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param scenarioType The scenario: what a ped does at a spot. Takes a hash or a name.
 * @param distance Distance in metres.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function FindScenarioOfTypeHash(
  this: void,
  vec0: vector3,
  scenarioType: number | string,
  distance: number,
  p5: boolean,
  p6: boolean
): AmericasmEntity;

/**
 * Gets the animation scene auxiliary state.
 *
 * Native `0x2CD66CE71C0564AB`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function GetAnimSceneAuxiliaryState(this: void, scene: number): number;

/**
 * Gets the animation scene entity by index.
 *
 * Native `0x169B4BAFDAB4FDBE`. Its name is unconfirmed.
 * @param scene The scene.
 * @param entityIndex Which entity to use.
 * @returns Handle of an entity.
 */
declare function GetAnimSceneEntityByIndex(
  this: void,
  scene: number,
  entityIndex: number
): AmericasmEntity;

/**
 * Gets the animation scene playback state.
 *
 * Native `0x8B8397A4EF56FD70`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function GetAnimScenePlaybackState(this: void, scene: number): number;

/**
 * Gets the animation scene state.
 *
 * Native `0x61728345F34C2E6E`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function GetAnimSceneState(this: void, scene: number): number;

/**
 * Gets the entity animation current time.
 *
 * Native `0x61D7758C9D8ADFC7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0.
 * @param animName The animation name. Takes a number: a text name becomes 0. The game's scripts
 * pass the hash of `attack_idle_monster`.
 */
declare function GetEntityAnimCurrentTime(
  this: void,
  entity: AmericasmEntity,
  animDict: number,
  animName: number
): number;

/**
 * Gets the is task active.
 *
 * Native `0x3855BEAA4F89FCCE`.
 * @param ped The ped (a person or animal).
 * @param taskType Number of the task type to look for.
 */
declare function GetIsTaskActive(this: void, ped: AmericasmEntity, taskType: number): boolean;

/**
 * Gets the navmesh route distance remaining.
 *
 * Native `0x238B29D2390A3F43`.
 * @param ped The ped (a person or animal).
 * @returns distanceRemaining: Distance left on the route. isPathReady: `true` once the path is
 * ready.
 */
declare function GetNavmeshRouteDistanceRemaining(
  this: void,
  ped: AmericasmEntity
): LuaMultiReturn<[result: number, distanceRemaining: vector3, isPathReady: boolean]>;

/**
 * Gets the navmesh route result.
 *
 * Native `0xC7D5F0579CD17CE0`.
 * @param ped The ped (a person or animal).
 */
declare function GetNavmeshRouteResult(this: void, ped: AmericasmEntity): number;

/**
 * Gets the scenario point position.
 *
 * Native `0xDE9F8FD657BAD22C`. Its name is unconfirmed.
 * @param point The point.
 * @param useResolvedPosition `true` or `false` for the option “use resolved position”.
 */
declare function GetScenarioPointCoords(
  this: void,
  point: AmericasmEntity,
  useResolvedPosition: boolean
): vector3;

/**
 * Gets the scenario point entity.
 *
 * Native `0x1682C3978B98E9A1`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of an entity.
 */
declare function GetScenarioPointEntity(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Gets the scenario point heading.
 *
 * Native `0xB4557A3C46C158E7`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function GetScenarioPointHeading(this: void, entity: AmericasmEntity, p1: boolean): number;

/**
 * Gets the scenario point type.
 *
 * Native `0x5197855056DBAF4A`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param scenario The scenario.
 */
declare function GetScenarioPointType(this: void, any0: unknown, scenario: number): number;

/**
 * Gets the script named scenario point.
 *
 * Native `0x0C201D841C5F1050`. Its name is unconfirmed.
 * @param pointKey The point. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function GetScriptNamedScenarioPoint(
  this: void,
  pointKey: number | string
): AmericasmEntity;

/**
 * Gets the script task action time.
 *
 * Native `0xDA0746BD58EF23A2`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param task The task. Takes a hash or a name.
 */
declare function GetScriptTaskActionTime(
  this: void,
  ped: AmericasmEntity,
  task: number | string
): number;

/**
 * Gets the script task status.
 *
 * Native `0x79CD772A880E4147`.
 * @param ped The ped (a person or animal).
 * @param taskHash The task. Takes a hash or a name.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function GetScriptTaskStatus(
  this: void,
  ped: AmericasmEntity,
  taskHash: number | string,
  arg2: boolean
): number;

/**
 * Gets the sequence progress.
 *
 * Native `0x01E1CACCFF56FEF3`.
 * @param ped The ped (a person or animal).
 */
declare function GetSequenceProgress(this: void, ped: AmericasmEntity): number;

/**
 * Has animation dictionary loaded? Returns `true` or `false`.
 *
 * Native `0xFF64BF35D8009017`.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0. The game's
 * scripts pass the hash of `gameplay@vehicles@transitions@target@sport@convertible@rear_center`,
 * `gameplay@vehicles@transitions@target@sport@convertible@rear_right`,
 * `gameplay@vehicles@transitions@target@sport@convertible@rear_left`.
 */
declare function HasAnimDictLoaded(this: void, animDict: number): boolean;

/**
 * Has animation event fired? Returns `true` or `false`.
 *
 * Native `0xBFA0B5F8A7AE33B7`.
 * @param entity The entity: a ped, vehicle or object.
 * @param actionHash The action. Takes a hash or a name. The game's scripts use `inair`.
 */
declare function HasAnimEventFired(
  this: void,
  entity: AmericasmEntity,
  actionHash: number | string
): boolean;

/**
 * Has animation set loaded? Returns `true` or `false`.
 *
 * Native `0xAA54B6477A470FBA`. Its name is unconfirmed.
 * @param animSet The animation set. Takes a number: a text name becomes 0.
 */
declare function HasAnimSetLoaded(this: void, animSet: number): boolean;

/**
 * Has clip set loaded? Returns `true` or `false`.
 *
 * Native `0x25E33C4DE0DC2949`.
 * @param clipSet The clip set. Takes a number: a text name becomes 0.
 */
declare function HasClipSetLoaded(this: void, clipSet: number): boolean;

/**
 * Has scenario type loaded? Returns `true` or `false`.
 *
 * Native `0xD1BF6B5B6BD836B2`. Its name is unconfirmed.
 * @param scenarioType The scenario: what a ped does at a spot. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function HasScenarioTypeLoaded(
  this: void,
  scenarioType: number | string,
  p1: boolean
): boolean;

/**
 * Is entity playing animation? Returns `true` or `false`.
 *
 * Native `0x593B6EB7211B62A3`.
 * @param entity The entity: a ped, vehicle or object.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0.
 * @param animName The animation name. Takes a number: a text name becomes 0. The game's scripts
 * pass the hash of `attack_idle_monster`.
 * @param taskFlag Task options, as bits.
 */
declare function IsEntityPlayingAnim(
  this: void,
  entity: AmericasmEntity,
  animDict: number,
  animName: number,
  taskFlag: number
): boolean;

/**
 * Is navmesh loaded in area? Returns `true` or `false`.
 *
 * Native `0xC06F9D5A07EC3819`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsNavmeshLoadedInArea(this: void, vec0: vector3, entity: AmericasmEntity): boolean;

/**
 * Is scenario blocking area valid? Returns `true` or `false`.
 *
 * Native `0x144626C96E5A0634`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function IsScenarioBlockingAreaValid(this: void, p0: number): boolean;

/**
 * Is scenario point active? Returns `true` or `false`.
 *
 * Native `0xA9FF9AF6F33C92BE`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsScenarioPointActive(this: void, entity: AmericasmEntity): boolean;

/**
 * Is scenario point flag set? Returns `true` or `false`.
 *
 * Native `0xD047F9AF7A963C72`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param scenario The scenario.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function IsScenarioPointFlagSet(
  this: void,
  any0: unknown,
  scenario: number,
  flag: number
): boolean;

/**
 * Navmesh activate swap.
 *
 * Native `0x26DEA6ED83CCB00B`. Its name is unconfirmed.
 * @param name The name.
 */
declare function NavmeshActivateSwap(this: void, name: string): number;

/**
 * Navmesh clear requested path.
 *
 * Native `0x00888BD299E44E1E`. Its name is unconfirmed.
 * @param path Handle of the path request.
 */
declare function NavmeshClearRequestedPath(this: void, path: number): boolean;

/**
 * Navmesh deactivate swap.
 *
 * Native `0xFC4479F9AD84683D`. Its name is unconfirmed.
 * @param name The name.
 */
declare function NavmeshDeactivateSwap(this: void, name: string): number;

/**
 * Navmesh is swap active.
 *
 * Native `0xEA91A0BBA53F6BB3`. Its name is unconfirmed.
 * @param name The name.
 */
declare function NavmeshIsSwapActive(this: void, name: string): boolean;

/**
 * Navmesh requested path num waypoints.
 *
 * Native `0xF8FC2DD02B8F8DA1`. Its name is unconfirmed.
 * @param path Handle of the path request.
 */
declare function NavmeshRequestedPathNumWaypoints(this: void, path: number): number;

/**
 * Navmesh requested path query status.
 *
 * Native `0x11DD6E37C5F07D09`. Its name is unconfirmed.
 * @param path Handle of the path request.
 */
declare function NavmeshRequestedPathQueryStatus(this: void, path: number): number;

/**
 * Navmesh requested path waypoint by index.
 *
 * Native `0x51A93756BCF07CE6`. Its name is unconfirmed.
 * @param path Handle of the path request.
 * @param waypointIndex Which waypoint to use.
 */
declare function NavmeshRequestedPathWaypointByIndex(
  this: void,
  path: number,
  waypointIndex: number
): vector3;

/**
 * Navmesh requested path waypoints found.
 *
 * Native `0xBEF1499677FF8891`. Its name is unconfirmed.
 * @param path Handle of the path request.
 */
declare function NavmeshRequestedPathWaypointsFound(this: void, path: number): boolean;

/**
 * Navmesh requested path waypoints terrain.
 *
 * Native `0x549D840509E30121`. Its name is unconfirmed.
 * @param path Handle of the path request.
 */
declare function NavmeshRequestedPathWaypointsTerrain(this: void, path: number): number;

/**
 * Navmesh request path.
 *
 * Native `0x5DBFBFC6CB70DEE3`.
 * @param ped The ped (a person or animal).
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param bitFlag Options, as bits.
 */
declare function NavmeshRequestPath(
  this: void,
  ped: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  bitFlag: number
): number;

/**
 * Open sequence task.
 *
 * Native `0xD9461ED4177AB5BC`.
 * @returns The task sequence id.
 */
declare function OpenSequenceTask(this: void): number;

/**
 * Play facial animation.
 *
 * Native `0x5363FF121E19A357`.
 * @param ped The ped (a person or animal).
 * @param animName The animation name. Takes a number: a text name becomes 0.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0.
 */
declare function PlayFacialAnim(
  this: void,
  ped: AmericasmEntity,
  animName: number,
  animDict: number
): void;

/**
 * Release animation scene by secondary key.
 *
 * Native `0x812D762A67DFAAF8`. Its name is unconfirmed.
 * @param secondaryKey The secondary. Takes a number: a text name becomes 0.
 */
declare function ReleaseAnimSceneBySecondaryKey(this: void, secondaryKey: number): void;

/**
 * Remove animation dictionary.
 *
 * Native `0xAC5CC2B9B89CEBAF`.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0. The game's
 * scripts pass the hash of `gameplay@vehicles@transitions@target@sport@convertible@rear_center`,
 * `gameplay@vehicles@transitions@target@sport@convertible@rear_right`,
 * `gameplay@vehicles@transitions@target@sport@convertible@rear_left`.
 */
declare function RemoveAnimDict(this: void, animDict: number): void;

/**
 * Remove animation set.
 *
 * Native `0x8FBDCB9F60CB7219`. Its name is unconfirmed.
 * @param animSet The animation set. Takes a number: a text name becomes 0.
 */
declare function RemoveAnimSet(this: void, animSet: number): void;

/**
 * Remove clip set.
 *
 * Native `0x1183290F7E805E4E`.
 * @param clipSet The clip set. Takes a number: a text name becomes 0.
 */
declare function RemoveClipSet(this: void, clipSet: number): void;

/**
 * Remove navmesh blocking volume.
 *
 * Native `0x3846911DD3783C1E`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function RemoveNavmeshBlockingVolume(this: void, volume: number): void;

/**
 * Remove scenario asset.
 *
 * Native `0x35A5067AB1222616`. Its name is unconfirmed.
 * @param scenarioType The scenario: what a ped does at a spot. Takes a hash or a name.
 */
declare function RemoveScenarioAsset(this: void, scenarioType: number | string): boolean;

/**
 * Remove scenario blocking area.
 *
 * Native `0x391D6299CE2E948B`.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RemoveScenarioBlockingArea(this: void, p0: number, p1: boolean): void;

/**
 * Remove scenario blocking areas.
 *
 * Native `0x756D65B62C8BFE28`.
 */
declare function RemoveScenarioBlockingAreas(this: void): void;

/**
 * Request animation dictionary.
 *
 * Native `0xCDE06B4B579D5D52`.
 * @param animDict The animation dictionary. Takes a number: a text name becomes 0. The game's
 * scripts pass the hash of `ambient@iteminteraction@policeradio@rifle@lh@male`,
 * `ambient@iteminteraction@misc@moneystack@righthand@male@1h@mid`,
 * `gameplay@vehicles@transitions@target@sport@convertible@rear_center`.
 */
declare function RequestAnimDict(this: void, animDict: number): void;

/**
 * Request clip set.
 *
 * Native `0x857DFED91089EE4A`.
 * @param clipSet The clip set. Takes a number: a text name becomes 0.
 */
declare function RequestClipSet(this: void, clipSet: number): void;

/**
 * Sets the animation scene flag 21b bit 5.
 *
 * Native `0xF19471FB56B0CACB`. Its name is unconfirmed.
 * @param scene The scene.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetAnimSceneFlag_21bBit_5(this: void, scene: number, enabled: boolean): void;

/**
 * Sets the animation scene manager scene id.
 *
 * Native `0xB953E92F0DCD3D3A`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function SetAnimSceneManagerSceneId(this: void, scene: number): void;

/**
 * Sets the animation scene option value.
 *
 * Native `0x46272AFABF3599A5`. Its name is unconfirmed.
 * @param scene The scene.
 * @param value The value to use.
 */
declare function SetAnimSceneOptionValue(this: void, scene: number, value: number): void;

/**
 * Sets the drive task cruise speed.
 *
 * Native `0x82CE26F7A3647B42`.
 * @param driver The ped that drives.
 * @param cruiseSpeed The driving speed to keep.
 */
declare function SetDriveTaskCruiseSpeed(
  this: void,
  driver: AmericasmEntity,
  cruiseSpeed: number
): void;

/**
 * Sets the drive task driving style.
 *
 * Native `0x827750982531E41C`.
 * @param ped The ped (a person or animal).
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 */
declare function SetDriveTaskDrivingStyle(
  this: void,
  ped: AmericasmEntity,
  drivingStyle: number | string
): void;

/**
 * Sets the drive task max cruise speed.
 *
 * Native `0x460F48B9BFB5A556`.
 * @param ped The ped (a person or animal).
 * @param maxCruiseSpeed Highest driving speed.
 */
declare function SetDriveTaskMaxCruiseSpeed(
  this: void,
  ped: AmericasmEntity,
  maxCruiseSpeed: number
): void;

/**
 * Sets the scenario group enabled hash.
 *
 * Native `0x9154773266DA1224`. Its name is unconfirmed.
 * @param scenarioGroup The scenario group. Takes a hash or a name.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetScenarioGroupEnabledHash(
  this: void,
  scenarioGroup: number | string,
  toggle: boolean
): void;

/**
 * Sets the scenario point active.
 *
 * Native `0xFB06C111111B7D6C`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param active `true` to turn it on, `false` to turn it off.
 */
declare function SetScenarioPointActive(this: void, entity: AmericasmEntity, active: boolean): void;

/**
 * Sets the scenario point flag.
 *
 * Native `0x3DEEA2CBA50E6493`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param flag Which flag or flags to use. The values are not documented yet.
 * @param value `true` to turn it on, `false` to turn it off.
 */
declare function SetScenarioPointFlag(
  this: void,
  entity: AmericasmEntity,
  flag: number,
  value: boolean
): void;

/**
 * Sets the scripted animation seat offset.
 *
 * Native `0xD9020AF1FD9C13AF`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function SetScriptedAnimSeatOffset(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Sets the sequence to repeat.
 *
 * Native `0x5BE1B518A738F30C`.
 * @param taskSequenceId Id of the task sequence.
 * @param repeatMode Whether the sequence repeats.
 */
declare function SetSequenceToRepeat(this: void, taskSequenceId: number, repeatMode: number): void;

/**
 * Stop animation playback.
 *
 * Native `0x2DC73A2E11F7366D`.
 * @param entity The entity: a ped, vehicle or object.
 * @param priority The priority.
 * @param secondary `true` or `false` for the option “secondary”.
 */
declare function StopAnimPlayback(
  this: void,
  entity: AmericasmEntity,
  priority: number,
  secondary: boolean
): void;

/**
 * Stop animation task.
 *
 * Native `0x2BF15FF56800C95E`.
 * @param entity The entity: a ped, vehicle or object.
 * @param animDictionary The animation dictionary. Takes a number: a text name becomes 0.
 * @param animationName The animation name. Takes a number: a text name becomes 0.
 * @param blendDelta How fast the animation blends out.
 */
declare function StopAnimTask(
  this: void,
  entity: AmericasmEntity,
  animDictionary: number,
  animationName: number,
  blendDelta: number
): void;

/**
 * Stop entity animation.
 *
 * Native `0x79216EA6879A6E26`.
 * @param entity The entity: a ped, vehicle or object.
 * @param animation The animation. Takes a number: a text name becomes 0.
 * @param animGroup The animation group. Takes a number: a text name becomes 0.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function StopEntityAnim(
  this: void,
  entity: AmericasmEntity,
  animation: number,
  animGroup: number,
  p3: number
): void;

/**
 * Gives a ped the task “achieve heading”.
 *
 * Native `0x6780E0C26C46C5C8`.
 * @param ped The ped (a person or animal).
 * @param heading Direction in degrees.
 * @param timeout Time limit, normally in milliseconds.
 */
declare function TaskAchieveHeading(
  this: void,
  ped: AmericasmEntity,
  heading: number,
  timeout: number
): void;

/**
 * Gives a ped the task “animal alerted”.
 *
 * Native `0xD0373A9A68626CC8`.
 * @param ped The ped (a person or animal).
 * @param p1 Handle of a ped. Its role is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function TaskAnimalAlerted(
  this: void,
  ped: AmericasmEntity,
  p1: AmericasmEntity,
  p2: number
): void;

/**
 * Gives a ped the task “bark”.
 *
 * Native `0xC94D0C0D7C403E07`.
 * @param ped The ped (a person or animal).
 * @param barkAtTarget The ped to bark at.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function TaskBark(
  this: void,
  ped: AmericasmEntity,
  barkAtTarget: AmericasmEntity,
  b2: boolean
): void;

/**
 * Gives a ped the task “carriable”.
 *
 * Native `0x0CA3380A0F4B08A6`.
 * @param entity The entity: a ped, vehicle or object.
 * @param carryConfig How the item is carried. Takes a hash or a name.
 * @param carrier The ped that carries.
 * @param carriableSlot Where the item is carried. Takes a hash or a name. The game's scripts use
 * `human_duffle_back`, `human_right_hand`, `human_left_hand`.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function TaskCarriable(
  this: void,
  entity: AmericasmEntity,
  carryConfig: number | string,
  carrier: AmericasmEntity,
  carriableSlot: number | string,
  flags: number
): void;

/**
 * Gives a ped the task “clear defensive area”.
 *
 * Native `0xCE2E6E826A593B95`.
 * @param ped The ped (a person or animal).
 */
declare function TaskClearDefensiveArea(this: void, ped: AmericasmEntity): void;

/**
 * Gives a ped the task “clear look at”.
 *
 * Native `0x4E646976F07FB0E2`.
 * @param ped The ped (a person or animal).
 */
declare function TaskClearLookAt(this: void, ped: AmericasmEntity): void;

/**
 * Gives a ped the task “climb”.
 *
 * Native `0xBCAEED0E7626033D`.
 * @param ped The ped (a person or animal).
 * @param usePlayerLaunchForce `true` or `false` for the option “use player launch force”.
 */
declare function TaskClimb(this: void, ped: AmericasmEntity, usePlayerLaunchForce: boolean): void;

/**
 * Gives a ped the task “climb ladder”.
 *
 * Native `0xD7A5C7EB49367806`.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param f4 Decimal number. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param vec6 Position, direction or size: which one is not known yet.
 */
declare function TaskClimbLadder(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  b2: boolean,
  p2: boolean,
  f4: number,
  p3: boolean,
  vec6: vector3
): void;

/**
 * Gives a ped the task “combat animal warn”.
 *
 * Native `0x8499F169069F0C2A`.
 * @param ped The ped (a person or animal).
 * @param p1 Handle of a ped. Its role is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function TaskCombatAnimalWarn(
  this: void,
  ped: AmericasmEntity,
  p1: AmericasmEntity,
  p2: number
): void;

/**
 * Gives a ped the task “combat hated targets”.
 *
 * Native `0x5D642A687E7D4A9E`.
 * @param ped The ped (a person or animal).
 * @param center Centre of the area.
 * @param f2 Decimal number. What it does is not known yet.
 * @param duration How long it lasts, normally in milliseconds.
 * @param arg4 Whole number. What it does is not known yet.
 * @param arg5 Whole number. What it does is not known yet.
 * @param combatStyleKey The combat style. Takes a number: a text name becomes 0. The game's scripts
 * pass the hash of `aggressive`, `LAW`, `nonlethalpursuit`.
 * @param radius Radius in metres.
 */
declare function TaskCombatHatedTargets(
  this: void,
  ped: AmericasmEntity,
  center: vector3,
  f2: number,
  duration: number,
  arg4: number,
  arg5: number,
  combatStyleKey: number,
  radius: number
): void;

/**
 * Gives a ped the task “confront”.
 *
 * Native `0x20A33A96C5D5DF8E`.
 * @param targetPed The target ped.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function TaskConfront(this: void, targetPed: AmericasmEntity, p2: number): boolean;

/**
 * Gives a ped the task “cower”.
 *
 * Native `0x716F71EAC14E0161`.
 * @param ped The ped (a person or animal).
 * @param duration How long it lasts, normally in milliseconds.
 * @param pedToCowerFrom The ped to cower from.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function TaskCower(
  this: void,
  ped: AmericasmEntity,
  duration: number,
  pedToCowerFrom: AmericasmEntity,
  p3: number
): void;

/**
 * Gives a ped the task “drive by”.
 *
 * Native `0xD88C5E8ED0750F17`.
 * @param driverPed The ped that drives.
 * @param targetPed The target ped.
 * @param targetVehicle The target vehicle.
 * @param target Position of the target.
 * @param distanceToShoot Farthest distance to shoot from, in metres.
 * @param pedAccuracy How well the ped shoots. Higher is better.
 * @param pushUnderneathDrivingTaskIfDriving `true` or `false` for the option “push underneath
 * driving task if driving”.
 * @param firingPattern How the ped fires, for example in bursts. Takes a hash or a name. The game's
 * scripts use `firing_pattern_burst_fire_driveby`, `firing_pattern_burst_fire`,
 * `full_auto_entire_clip`.
 */
declare function TaskDriveBy(
  this: void,
  driverPed: AmericasmEntity,
  targetPed: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  target: vector3,
  distanceToShoot: number,
  pedAccuracy: number,
  pushUnderneathDrivingTaskIfDriving: boolean,
  firingPattern: number | string
): void;

/**
 * Gives a ped the task “duck”.
 *
 * Native `0x679453DC5EB4A040`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function TaskDuck(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Gives a ped the task “enter animation scene”.
 *
 * Native `0xF9BD99BB3DCD64FD`.
 * @param ped The ped (a person or animal).
 * @param animScene The animation scene.
 * @returns The meaning of this value is not known yet.
 */
declare function TaskEnterAnimScene(this: void, ped: AmericasmEntity, animScene: number): number;

/**
 * Gives a ped the task “flee position”.
 *
 * Native `0x40B49B1BA7BD7DB7`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param duration How long it lasts, normally in milliseconds.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function TaskFleeCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  duration: number,
  p8: number
): void;

/**
 * Gives a ped the task “flee position via”.
 *
 * Native `0x82DA150AC6F1F496`.
 * @param p7 Handle of an entity. Its role is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p10 Whole number. What it does is not known yet.
 * @param p11 Neither its type nor its purpose is known yet.
 */
declare function TaskFleeCoordVia(
  this: void,
  p7: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  p10: number,
  p11: unknown
): void;

/**
 * Gives a ped the task “fly away”.
 *
 * Native `0xA5C3D6831795AC84`.
 * @param ped The ped (a person or animal).
 * @param fleeFromTarget The ped to run away from.
 */
declare function TaskFlyAway(
  this: void,
  ped: AmericasmEntity,
  fleeFromTarget: AmericasmEntity
): void;

/**
 * Gives a ped the task “flying circle”.
 *
 * Native `0x404713338D66876C`.
 * @param ped The ped (a person or animal).
 * @param p3 Decimal number. What it does is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p5 Decimal number. What it does is not known yet.
 * @param p6 Decimal number. What it does is not known yet.
 */
declare function TaskFlyingCircle(
  this: void,
  ped: AmericasmEntity,
  p3: number,
  vec2: vector3,
  p5: number,
  p6: number
): void;

/**
 * Gives a ped the task “fly to position”.
 *
 * Native `0x6258DFBD29303D2A`.
 * @param ped The ped (a person or animal).
 * @param travelMbr How fast to move.
 * @param coords Position in the world.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function TaskFlyToCoord(
  this: void,
  ped: AmericasmEntity,
  travelMbr: number,
  coords: vector3,
  p5: boolean,
  p6: boolean
): void;

/**
 * Gives a ped the task “follow nav mesh to position”.
 *
 * Native `0xB1BB46ECEA2C5862`.
 * @param ped The ped (a person or animal).
 * @param targetHeading Direction in degrees.
 */
declare function TaskFollowNavMeshToCoord(
  this: void,
  ped: AmericasmEntity,
  targetHeading: number
): void;

/**
 * Gives a ped the task “follow to offset of entity”.
 *
 * Native `0xCA847381CFB51BD1`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param offset Offset from the entity.
 * @param movementSpeed How fast to move.
 * @param timeout Time limit, normally in milliseconds.
 * @param stoppingRange How close counts as arrived, in metres.
 * @param p9 `true` or `false`. What it does is not known yet.
 * @param walkOnly `true` to make the ped walk.
 * @param p11 `true` or `false`. What it does is not known yet.
 * @param p12 `true` or `false`. What it does is not known yet.
 * @param p13 `true` or `false`. What it does is not known yet.
 */
declare function TaskFollowToOffsetOfEntity(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  offset: vector3,
  movementSpeed: number,
  timeout: number,
  stoppingRange: number,
  p9: boolean,
  walkOnly: boolean,
  p11: boolean,
  p12: boolean,
  p13: boolean
): void;

/**
 * Gives a ped the task “force fire at entity while aiming”.
 *
 * Native `0xCE08AD99DBE913D0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param targetEntity The target entity.
 * @param durationMs Time in milliseconds.
 * @param p3 Whole number. What it does is not known yet. The game's scripts pass the hash of
 * `firing_pattern_slow_shot`, `firing_pattern_single_shot`.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function TaskForceFireAtEntityWhileAiming(
  this: void,
  ped: AmericasmEntity,
  targetEntity: AmericasmEntity,
  durationMs: number,
  p3: number,
  p4: boolean
): void;

/**
 * Gives a ped the task “force motion state”.
 *
 * Native `0x0010E854B0FA91E5`.
 * @param ped The ped (a person or animal).
 * @param state The state. Takes a hash or a name. The game's scripts use `MotionState_Walk`,
 * `MotionState_Crouch_Run`, `MotionState_Sprint`.
 * @param forceRestart `true` to restart it if it is already running.
 */
declare function TaskForceMotionState(
  this: void,
  ped: AmericasmEntity,
  state: number | string,
  forceRestart: boolean
): void;

/**
 * Gives a ped the task “go straight to position relative to entity”.
 *
 * Native `0x1FBF2ED19E1C9F48`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param coords Position in the world.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 * @param i4 Whole number. What it does is not known yet.
 * @param time The time.
 */
declare function TaskGoStraightToCoordRelativeToEntity(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  coords: vector3,
  moveBlendRatio: number,
  i4: number,
  time: number
): void;

/**
 * Gives a ped the task “go to position and aim at hated entities near position”.
 *
 * Native `0xE14CCE035AAAB87F`.
 * @param pedHandle The ped (a person or animal).
 * @param goToLocation Position to go to.
 * @param focusLocation Position to aim at.
 * @param distanceToStopAt How close counts as arrived, in metres.
 * @param noRoadsDistance Closer than this, the driver may leave the roads.
 * @param navFlags Navigation options, as bits.
 * @param taskFlags Task options, as bits.
 * @param firingPattern How the ped fires, for example in bursts. Takes a hash or a name. The game's
 * scripts use `firing_pattern_burst_fire`, `firing_pattern_full_auto`, `firing_pattern_slow_shot`.
 */
declare function TaskGoToCoordAndAimAtHatedEntitiesNearCoord(
  this: void,
  pedHandle: AmericasmEntity,
  goToLocation: vector3,
  focusLocation: vector3,
  distanceToStopAt: number,
  noRoadsDistance: number,
  navFlags: number,
  taskFlags: number,
  firingPattern: number | string
): void;

/**
 * Gives a ped the task “go to position any means”.
 *
 * Native `0x8705C177A43BB734`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param speed How fast to move.
 * @param entity The entity: a ped, vehicle or object.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param walkingStyle How the ped walks. Takes a hash or a name.
 * @param p8 Decimal number. What it does is not known yet.
 */
declare function TaskGoToCoordAnyMeans(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  speed: number,
  entity: AmericasmEntity,
  p6: boolean,
  walkingStyle: number | string,
  p8: number
): void;

/**
 * Gives a ped the task “go to position any means extra params”.
 *
 * Native `0x3024E436E22BA061`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 * @param vehicle The vehicle.
 * @param useLongRangeVehiclePathing `true` to use long-range road routes.
 * @param drivingFlags Driving behaviour. Takes a hash or a name.
 * @param maxRangeToShootTargets Farthest distance to shoot from, in metres.
 * @param extraVehToTargetDistToPreferVehicle Extra distance at which the ped still prefers to use a
 * vehicle.
 * @param driveStraightLineDistance Closer than this, go straight to the target.
 * @param extraFlags Task options, as bits.
 * @param warpTimerMS Time after which the ped is teleported, in milliseconds.
 */
declare function TaskGoToCoordAnyMeansExtraParams(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  moveBlendRatio: number,
  vehicle: AmericasmEntity,
  useLongRangeVehiclePathing: boolean,
  drivingFlags: number | string,
  maxRangeToShootTargets: number,
  extraVehToTargetDistToPreferVehicle: number,
  driveStraightLineDistance: number,
  extraFlags: number,
  warpTimerMS: number
): void;

/**
 * Gives a ped the task “go to position any means extra params with cruise speed”.
 *
 * Native `0xACE584FD471329E0`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 * @param vehicle The vehicle.
 * @param useLongRangeVehiclePathing `true` to use long-range road routes.
 * @param drivingFlags Driving behaviour. Takes a hash or a name.
 * @param maxRangeToShootTargets Farthest distance to shoot from, in metres.
 * @param extraVehToTargetDistToPreferVehicle Extra distance at which the ped still prefers to use a
 * vehicle.
 * @param driveStraightLineDistance Closer than this, go straight to the target.
 * @param extraFlags Task options, as bits.
 * @param cruiseSpeed The driving speed to keep.
 * @param targetArriveDist How close counts as arrived, in metres.
 * @param str12 Text. What it is used for is not known yet.
 */
declare function TaskGoToCoordAnyMeansExtraParamsWithCruiseSpeed(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  moveBlendRatio: number,
  vehicle: AmericasmEntity,
  useLongRangeVehiclePathing: boolean,
  drivingFlags: number | string,
  maxRangeToShootTargets: number,
  extraVehToTargetDistToPreferVehicle: number,
  driveStraightLineDistance: number,
  extraFlags: number,
  cruiseSpeed: number,
  targetArriveDist: number,
  str12: string
): void;

/**
 * Gives a ped the task “go to position while aiming at position”.
 *
 * Native `0xC7A4753FEECEA54C`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param aimAt Position to aim at.
 * @param targetRadius Radius in metres.
 * @param slowDistance Distance at which to slow down, in metres.
 * @param navFlags Navigation options, as bits.
 * @param instantBlendToAim Whether to start aiming without a blend.
 * @param firingPattern How the ped fires, for example in bursts. Takes a hash or a name. The game's
 * scripts use `firing_pattern_burst_fire`, `firing_pattern_full_auto`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function TaskGoToCoordWhileAimingAtCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  aimAt: vector3,
  targetRadius: number,
  slowDistance: number,
  navFlags: number,
  instantBlendToAim: number,
  firingPattern: number | string,
  entity: AmericasmEntity
): void;

/**
 * Gives a ped the task “go to entity”.
 *
 * Native `0x14F2E77D95F8EDBA`.
 * @param entity The entity: a ped, vehicle or object.
 * @param target The target.
 * @param duration How long it lasts, normally in milliseconds.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 * @param slowDownDistance Distance at which to slow down, in metres.
 */
declare function TaskGoToEntity(
  this: void,
  entity: AmericasmEntity,
  target: AmericasmEntity,
  duration: number,
  moveBlendRatio: number,
  slowDownDistance: number
): void;

/**
 * Gives a ped the task “goto entity offset”.
 *
 * Native `0x021421D81C64B00B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param time The time.
 * @param seekRadius How close to get, in metres.
 * @param seekAngleDeg Angle in degrees.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 * @param gotoEntityOffsetFlags Options, as bits.
 */
declare function TaskGotoEntityOffset(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  time: number,
  seekRadius: number,
  seekAngleDeg: number,
  moveBlendRatio: number,
  gotoEntityOffsetFlags: number
): void;

/**
 * Gives a ped the task “go to entity while aiming at position”.
 *
 * Native `0x48C6231AFB8FE7CD`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param aim Position to aim at.
 * @param targetRadius Radius in metres.
 * @param slowDistance Distance at which to slow down, in metres.
 * @param useNavMesh Whether to use the navigation mesh.
 * @param instantBlendToAim Whether to start aiming without a blend.
 * @param firingPattern How the ped fires, for example in bursts. Takes a hash or a name. The game's
 * scripts use `firing_pattern_burst_fire`.
 */
declare function TaskGoToEntityWhileAimingAtCoord(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  aim: vector3,
  targetRadius: number,
  slowDistance: number,
  useNavMesh: number,
  instantBlendToAim: number,
  firingPattern: number | string
): void;

/**
 * Gives a ped the task “grapple”.
 *
 * Native `0x310515848865D005`.
 * @param p6 Whole number. What it does is not known yet.
 */
declare function TaskGrapple(this: void, p6: number): number;

/**
 * Gives a ped the task “guard assigned defensive area”.
 *
 * Native `0x420677642D5DF811`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param maxPatrolProximity How far the ped may move from the spot it guards, in metres.
 * @param timer The timer.
 */
declare function TaskGuardAssignedDefensiveArea(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  heading: number,
  maxPatrolProximity: number,
  timer: number
): void;

/**
 * Gives a ped the task “guard current position”.
 *
 * Native `0x8D1C034BB5A75B85`.
 * @param ped The ped (a person or animal).
 * @param maxPatrolProximity How far the ped may move from the spot it guards, in metres.
 * @param defensiveAreaRadius Radius in metres.
 * @param setDefensiveArea `true` to set the area as the one the ped defends.
 */
declare function TaskGuardCurrentPosition(
  this: void,
  ped: AmericasmEntity,
  maxPatrolProximity: number,
  defensiveAreaRadius: number,
  setDefensiveArea: boolean
): void;

/**
 * Gives a ped the task “guard defensive area”.
 *
 * Native `0x89453293E0364CC6`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param volume Id of the volume (a 3D area made by a script).
 * @param entity The entity: a ped, vehicle or object.
 * @param heading Direction in degrees.
 * @param patrolProximity How far the ped may move from the spot it guards, in metres.
 * @param duration How long it lasts, normally in milliseconds.
 */
declare function TaskGuardDefensiveArea(
  this: void,
  ped: AmericasmEntity,
  volume: number,
  entity: AmericasmEntity,
  heading: number,
  patrolProximity: number,
  duration: number
): void;

/**
 * Gives a ped the task “hands up”.
 *
 * Native `0x865806EF0D154CE6`.
 * @param ped The ped (a person or animal).
 * @param duration How long it lasts, normally in milliseconds.
 * @param facingPed The ped to face.
 * @param timeToFacePed How long the ped faces the other ped.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function TaskHandsUp(
  this: void,
  ped: AmericasmEntity,
  duration: number,
  facingPed: AmericasmEntity,
  timeToFacePed: number,
  flags: number
): void;

/**
 * Gives a ped the task “intimidated 2”.
 *
 * Native `0xE88E5D776CC533E5`. Its name is unconfirmed.
 * @param victim The ped that is attacked.
 * @param attacker The ped that attacks.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param everyFrame `true` to repeat it every frame.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function TaskIntimidated_2(
  this: void,
  victim: AmericasmEntity,
  attacker: AmericasmEntity,
  p2: number,
  p3: boolean,
  p4: boolean,
  everyFrame: boolean,
  p6: boolean,
  p7: boolean
): boolean;

/**
 * Gives a ped the task “investigate”.
 *
 * Native `0xF2D80404A37AEBAB`.
 * @param ped The ped (a person or animal).
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param p4 Neither its type nor its purpose is known yet.
 * @param p5 Whole number. What it does is not known yet.
 */
declare function TaskInvestigate(
  this: void,
  ped: AmericasmEntity,
  vec1: vector3,
  p4: unknown,
  p5: number
): void;

/**
 * Gives a ped the task “jump”.
 *
 * Native `0xFB1F984EF51BF79E`.
 * @param ped The ped (a person or animal).
 * @param unused Has no known effect.
 */
declare function TaskJump(this: void, ped: AmericasmEntity, unused: boolean): void;

/**
 * Gives a ped the task “jump 2”.
 *
 * Native `0xEC828DAB6EF7CEFC`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function TaskJump_2(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  entity: AmericasmEntity
): void;

/**
 * Gives a ped the task “knocked out”.
 *
 * Native `0xF5B6A5D706FBD80F`.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet.
 * @param permanently `true` to make it permanent.
 */
declare function TaskKnockedOut(
  this: void,
  ped: AmericasmEntity,
  i1: number,
  permanently: boolean
): void;

/**
 * Gives a ped the task “knocked out set duration”.
 *
 * Native `0x1E908484004ADF5C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param i1 Whole number. What it does is not known yet.
 */
declare function TaskKnockedOutSetDuration(this: void, ped: AmericasmEntity, i1: number): void;

/**
 * Gives a ped the task “knocked out set tuning”.
 *
 * Native `0x3CE6C12574E0209C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param tuning The tuning.
 */
declare function TaskKnockedOutSetTuning(this: void, ped: AmericasmEntity, tuning: number): void;

/**
 * Gives a ped the task “melee”.
 *
 * Native `0x4C72E4F5B7D3662F`.
 * @param p6 Neither its type nor its purpose is known yet.
 */
declare function TaskMelee(this: void, p6: unknown): number;

/**
 * Gives a ped the task “move while aiming at entity”.
 *
 * Native `0x152651B84D5E9BBB`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param destination Position to go to.
 * @param aimTarget The entity to aim at.
 * @param arg3 Decimal number. What it does is not known yet.
 * @param arg4 Decimal number. What it does is not known yet.
 * @param arg5 Whole number. What it does is not known yet.
 * @param arg6 Whole number. What it does is not known yet.
 * @param firingPatternKey How the ped fires, for example in bursts. Takes a hash or a name.
 * @param anchor The anchor.
 */
declare function TaskMoveWhileAimingAtEntity(
  this: void,
  ped: AmericasmEntity,
  destination: vector3,
  aimTarget: AmericasmEntity,
  arg3: number,
  arg4: number,
  arg5: number,
  arg6: number,
  firingPatternKey: number | string,
  anchor: AmericasmEntity
): void;

/**
 * Gives a ped the task “parachute”.
 *
 * Native `0x68117E542D0E3AC3`.
 * @param ped The ped (a person or animal).
 * @param giveParachuteItem `true` to give the ped a parachute.
 * @param instant `true` to do it at once.
 */
declare function TaskParachute(
  this: void,
  ped: AmericasmEntity,
  giveParachuteItem: boolean,
  instant: boolean
): void;

/**
 * Gives a ped the task “pause”.
 *
 * Native `0x4F356FBD18C5D992`.
 * @param ped The ped (a person or animal).
 * @param ms Time in milliseconds.
 */
declare function TaskPause(this: void, ped: AmericasmEntity, ms: number): void;

/**
 * Gives a ped the task “perform sequence”.
 *
 * Native `0x26F275C4A545C679`.
 * @param ped The ped (a person or animal).
 * @param taskSequenceId Id of the task sequence.
 */
declare function TaskPerformSequence(
  this: void,
  ped: AmericasmEntity,
  taskSequenceId: number
): void;

/**
 * Gives a ped the task “perform sequence 2”.
 *
 * Native `0x6291CF62B03F5079`. Its name is unconfirmed.
 * @param p0 Handle of an entity. Its role is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function TaskPerformSequence_2(
  this: void,
  p0: AmericasmEntity,
  p1: number,
  p2: number,
  p3: number
): void;

/**
 * Gives a ped the task “perform sequence from progress”.
 *
 * Native `0x8CFDCB0F76DDE4E9`.
 * @param ped The ped (a person or animal).
 * @param taskIndex Which task of the sequence to start from.
 * @param progress1 The progress1.
 * @param progress2 The progress2.
 */
declare function TaskPerformSequenceFromProgress(
  this: void,
  ped: AmericasmEntity,
  taskIndex: number,
  progress1: number,
  progress2: number
): void;

/**
 * Gives a ped the task “persistent character”.
 *
 * Native `0x42763C27BC6E8FF3`.
 * @param ped The ped (a person or animal).
 */
declare function TaskPersistentCharacter(this: void, ped: AmericasmEntity): void;

/**
 * Gives a ped the task “plant bomb”.
 *
 * Native `0x77F8B2C300962D33`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function TaskPlantBomb(this: void, ped: AmericasmEntity, coords: vector3, i2: number): void;

/**
 * Gives a ped the task “police”.
 *
 * Native `0xA3F46D34A1C2DB17`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function TaskPolice(this: void, ped: AmericasmEntity, p1: boolean): boolean;

/**
 * Gives a ped the task “react”.
 *
 * Native `0x6DF1E48F3B3CD3CE`.
 * @param ped The ped (a person or animal).
 * @param reactingTo The entity to react to.
 * @param coords Position in the world.
 * @param reactionNameHash The reaction name. Takes a hash or a name. The game's scripts use
 * `default_panic`.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function TaskReact(
  this: void,
  ped: AmericasmEntity,
  reactingTo: AmericasmEntity,
  coords: vector3,
  reactionNameHash: number | string,
  p6: number,
  p7: number,
  p8: number
): void;

/**
 * Gives a ped the task “seek clear los to entity”.
 *
 * Native `0x9773DF5B7280D59C`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function TaskSeekClearLosToEntity(
  this: void,
  ped: AmericasmEntity,
  entity: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number
): void;

/**
 * Gives a ped the task “set blocking of non temporary events”.
 *
 * Native `0x677CE2966F2DEA9E`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function TaskSetBlockingOfNonTemporaryEvents(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Gives a ped the task “set sphere defensive area”.
 *
 * Native `0x74AD565B6CC3F9AE`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function TaskSetSphereDefensiveArea(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number
): void;

/**
 * Gives a ped the task “shocking event react”.
 *
 * Native `0x27C7F9A4BADBE634`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function TaskShockingEventReact(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  p2: boolean
): void;

/**
 * Gives a ped the task “sky dive”.
 *
 * Native `0x1AC94F5F9FE8C930`.
 * @param ped The ped (a person or animal).
 * @param instant `true` to do it at once.
 */
declare function TaskSkyDive(this: void, ped: AmericasmEntity, instant: boolean): void;

/**
 * Gives a ped the task “stand still”.
 *
 * Native `0x126CE6A66E641EC1`.
 * @param ped The ped (a person or animal).
 * @param time The time.
 */
declare function TaskStandStill(this: void, ped: AmericasmEntity, time: number): void;

/**
 * Gives a ped the task “start scenario at position”.
 *
 * Native `0xCB50C32EB2E09E03`.
 * @param ped The ped (a person or animal).
 * @param scenarioHash The scenario: what a ped does at a spot. Takes a hash or a name.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param duration How long it lasts, normally in milliseconds.
 * @param sittingScenario `true` or `false` for the option “sitting scenario”.
 * @param teleport `true` to move the ped there at once.
 * @param arg7 Whole number. What it does is not known yet.
 * @param arg8 Decimal number. What it does is not known yet.
 * @param arg9 `true` or `false`. What it does is not known yet.
 */
declare function TaskStartScenarioAtPosition(
  this: void,
  ped: AmericasmEntity,
  scenarioHash: number | string,
  coords: vector3,
  heading: number,
  duration: number,
  sittingScenario: boolean,
  teleport: boolean,
  arg7: number,
  arg8: number,
  arg9: boolean
): void;

/**
 * Gives a ped the task “start scenario in place 2”.
 *
 * Native `0xD3102DEA56E81C60`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Handle of an entity. Its role is not known yet.
 * @param p2 Text. What it is used for is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 Decimal number. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 */
declare function TaskStartScenarioInPlace_2(
  this: void,
  ped: AmericasmEntity,
  p1: AmericasmEntity,
  p2: string,
  p3: number,
  p4: boolean,
  p5: number,
  p6: boolean
): void;

/**
 * Gives a ped the task “start scenario in place hash”.
 *
 * Native `0xEDD6EAB0ADB4ABC9`.
 * @param ped The ped (a person or animal).
 * @param scenarioHash The scenario: what a ped does at a spot. Takes a hash or a name.
 * @param duration How long it lasts, normally in milliseconds.
 * @param playEnterAnim `true` to play the enter animation.
 * @param conditionalHash Variant of the scenario to use. Takes a hash or a name.
 * @param heading Direction in degrees.
 * @param arg6 `true` or `false`. What it does is not known yet.
 */
declare function TaskStartScenarioInPlaceHash(
  this: void,
  ped: AmericasmEntity,
  scenarioHash: number | string,
  duration: number,
  playEnterAnim: boolean,
  conditionalHash: number | string,
  heading: number,
  arg6: boolean
): void;

/**
 * Gives a ped the task “use nearest scenario chain to position”.
 *
 * Native `0x818FD74C6025E4C2`.
 * @param entity The entity: a ped, vehicle or object.
 * @param ped The ped (a person or animal).
 * @param distance Distance in metres.
 * @param p5 Whole number. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 */
declare function TaskUseNearestScenarioChainToCoord(
  this: void,
  entity: AmericasmEntity,
  ped: AmericasmEntity,
  distance: number,
  p5: number,
  p6: boolean,
  p7: boolean,
  p8: boolean
): void;

/**
 * Gives a ped the task “use nearest scenario to position”.
 *
 * Native `0x9991D4F1CDD40215`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param distance Distance in metres.
 * @param duration How long it lasts, normally in milliseconds.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param p9 `true` or `false`. What it does is not known yet.
 */
declare function TaskUseNearestScenarioToCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  distance: number,
  duration: number,
  p6: boolean,
  p7: boolean,
  p8: boolean,
  p9: boolean
): void;

/**
 * Gives a ped the task “use nearest scenario to position warp”.
 *
 * Native `0xC094893CA71D1F0D`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param distance Distance in metres.
 * @param duration How long it lasts, normally in milliseconds.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param p9 `true` or `false`. What it does is not known yet.
 */
declare function TaskUseNearestScenarioToCoordWarp(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  distance: number,
  duration: number,
  p6: boolean,
  p7: boolean,
  p8: boolean,
  p9: boolean
): void;

/**
 * Gives a ped the task “use scenario point”.
 *
 * Native `0xB4957DE3332519CD`.
 * @param ped The ped (a person or animal).
 * @param point The point.
 * @param conditionalAnim The conditional animation. Takes a number: a text name becomes 0.
 * @param arg3 Whole number. What it does is not known yet.
 * @param arg4 `true` or `false`. What it does is not known yet.
 * @param arg5 `true` or `false`. What it does is not known yet.
 * @param arg6 What it selects is not known yet. Takes a hash or a name.
 * @param arg7 `true` or `false`. What it does is not known yet.
 * @param arg8 Decimal number. What it does is not known yet.
 * @param arg9 `true` or `false`. What it does is not known yet.
 * @param arg10 `true` or `false`. What it does is not known yet.
 */
declare function TaskUseScenarioPoint(
  this: void,
  ped: AmericasmEntity,
  point: AmericasmEntity,
  conditionalAnim: number,
  arg3: number,
  arg4: boolean,
  arg5: boolean,
  arg6: number | string,
  arg7: boolean,
  arg8: number,
  arg9: boolean,
  arg10: boolean
): void;

/**
 * Gives a ped the task “walk away”.
 *
 * Native `0xE197A706FB530538`.
 * @param ped The ped (a person or animal).
 * @param entity The entity: a ped, vehicle or object.
 */
declare function TaskWalkAway(this: void, ped: AmericasmEntity, entity: AmericasmEntity): void;

/**
 * Gives a ped the task “wander in area”.
 *
 * Native `0x5C5F0CEA1FABCB93`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param p5 Decimal number. What it does is not known yet.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function TaskWanderInArea(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number,
  p5: number,
  p6: number,
  p7: boolean
): void;

/**
 * Gives a ped the task “wander in volume”.
 *
 * Native `0x884D7BDB6025E978`.
 * @param ped The ped (a person or animal).
 * @param volume Id of the volume (a 3D area made by a script).
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function TaskWanderInVolume(
  this: void,
  ped: AmericasmEntity,
  volume: number,
  p2: number,
  p3: number,
  p4: boolean
): void;

/**
 * Gives a ped the task “wander standard”.
 *
 * Native `0xD8B095E444631F88`.
 * @param ped The ped (a person or animal).
 * @param heading Direction in degrees.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function TaskWanderStandard(
  this: void,
  ped: AmericasmEntity,
  heading: number,
  flags: number
): void;

/**
 * Gives a ped the task “wander swim”.
 *
 * Native `0x74380FC4AD815C24`.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function TaskWanderSwim(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Try register animation scene.
 *
 * Native `0x584C4944E94361AA`. Its name is unconfirmed.
 * @param scene The scene.
 * @param registrationOption The registration option.
 */
declare function TryRegisterAnimScene(
  this: void,
  scene: number,
  registrationOption: number
): boolean;

/**
 * Update navmesh blocking object.
 *
 * Native `0xC0D6F978EF6166C8`.
 * @param p0 Whole number. What it does is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function UpdateNavmeshBlockingObject(
  this: void,
  p0: number,
  vec1: vector3,
  vec2: vector3,
  p7: number,
  p8: number
): void;

/**
 * Update task hands up duration.
 *
 * Native `0x876C37CB56703502`.
 * @param ped The ped (a person or animal).
 * @param duration How long it lasts, normally in milliseconds.
 */
declare function UpdateTaskHandsUpDuration(
  this: void,
  ped: AmericasmEntity,
  duration: number
): void;

/**
 * Update task sweep aim position.
 *
 * Native `0x2018D503E01EC7B9`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 */
declare function UpdateTaskSweepAimPosition(
  this: void,
  ped: AmericasmEntity,
  coords: vector3
): void;

// Vehicles

/**
 * Add prop set for vehicle.
 *
 * Native `0x65D1A91527F0506E`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param propset The prop set. Takes a hash or a name.
 */
declare function AddPropSetForVehicle(
  this: void,
  vehicle: AmericasmEntity,
  propset: number | string
): void;

/**
 * Apply vehicle preset by hash.
 *
 * Native `0x6641A3E95C5A9BCF`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function ApplyVehiclePresetByHash(this: void, vehicle: AmericasmEntity, i1: number): void;

/**
 * Are any vehicle seats free? Returns `true` or `false`.
 *
 * Native `0xA5E49BD65F5BDBAF`.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function AreAnyVehicleSeatsFree(this: void, vehicle: AmericasmEntity, b1: boolean): boolean;

/**
 * Are law peds enabled for train? Returns `true` or `false`.
 *
 * Native `0x9CA6B8E35DD3B90E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function AreLawPedsEnabledForTrain(this: void, ped: AmericasmEntity): boolean;

/**
 * Are plane control panels intact? Returns `true` or `false`.
 *
 * Native `0x5D6E3ED8190FB1A0`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function ArePlaneControlPanelsIntact(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): boolean;

/**
 * Are wings of plane intact? Returns `true` or `false`.
 *
 * Native `0x4563A26F481C4259`. Its name is unconfirmed.
 * @param plane The plane: handle of a vehicle.
 */
declare function AreWingsOfPlaneIntact(this: void, plane: AmericasmEntity): boolean;

/**
 * Attach vehicle to trailer.
 *
 * Native `0x7423906E9A963923`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param trailer The trailer: handle of a vehicle.
 * @param radius Radius in metres.
 */
declare function AttachVehicleToTrailer(
  this: void,
  vehicle: AmericasmEntity,
  trailer: AmericasmEntity,
  radius: number
): void;

/**
 * Bake vehicle setup from data.
 *
 * Native `0x07F708582FFBA237`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 * @param any2 Neither its type nor its purpose is known yet.
 */
declare function BakeVehicleSetupFromData(
  this: void,
  i0: number,
  i1: number,
  any2: unknown
): number;

/**
 * Bring vehicle to halt.
 *
 * Native `0x61CD95DFD9F4170F`.
 * @param vehicle The vehicle.
 * @param distance Distance in metres.
 * @param duration How long it lasts, normally in milliseconds.
 * @param b3 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function BringVehicleToHalt(
  this: void,
  vehicle: AmericasmEntity,
  distance: number,
  duration: number,
  b3: boolean,
  p3: boolean
): void;

/**
 * Cleanup baked vehicle setup.
 *
 * Native `0xCB47A028930DA6E8`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function CleanupBakedVehicleSetup(this: void, i0: number): void;

/**
 * Clear vehicle tasks.
 *
 * Native `0x7283AAD6EBE439B3`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function ClearVehicleTasks(this: void, vehicle: AmericasmEntity): void;

/**
 * Clear vehicle tasks secondary.
 *
 * Native `0xF5A0B2E8145DF7E1`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function ClearVehicleTasksSecondary(this: void, vehicle: AmericasmEntity): void;

/**
 * Explode vehicle.
 *
 * Native `0x13A896288A231261`.
 * @param vehicle The vehicle.
 * @param isAudible `true` to play the sound.
 * @param isInvisible `true` to hide the effect.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ExplodeVehicle(
  this: void,
  vehicle: AmericasmEntity,
  isAudible: boolean,
  isInvisible: boolean,
  entity: AmericasmEntity
): void;

/**
 * Gets the active vehicle mission type.
 *
 * Native `0x1A12B354ACB51459`.
 * @param vehicle The vehicle.
 */
declare function GetActiveVehicleMissionType(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the closest vehicle.
 *
 * Native `0xC9BAE7E4AD0BA2FC`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param modelHash The model. Takes a hash or a name.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @returns Handle of a vehicle.
 */
declare function GetClosestVehicle(
  this: void,
  coords: vector3,
  radius: number,
  modelHash: number | string,
  flags: number
): AmericasmEntity;

/**
 * Gets the closest vehicle node with heading.
 *
 * Native `0x34DBCCABDC3002B3`.
 * @param coords Position in the world.
 * @param nodeType Which kinds of road nodes to look for.
 * @param p6 Decimal number. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @returns position: The position. heading: Direction in degrees.
 */
declare function GetClosestVehicleNodeWithHeading(
  this: void,
  coords: vector3,
  nodeType: number,
  p6: number,
  b5: boolean
): LuaMultiReturn<[result: boolean, position: vector3, heading: number]>;

/**
 * Gets the current ped vehicle weapon.
 *
 * Native `0x32C7CD23EFE8A7D4`.
 * @param ped The ped (a person or animal).
 * @returns weaponHash: The weapon.
 */
declare function GetCurrentPedVehicleWeapon(
  this: void,
  ped: AmericasmEntity
): LuaMultiReturn<[result: boolean, weaponHash: number]>;

/**
 * Gets the driver of vehicle.
 *
 * Native `0x9C8175D8D69C4A3E`.
 * @param vehicle The vehicle.
 * @returns Handle of a ped.
 */
declare function GetDriverOfVehicle(this: void, vehicle: AmericasmEntity): AmericasmEntity;

/**
 * Gets the last ped in vehicle seat.
 *
 * Native `0x011502588BA7C4E6`.
 * @param vehicle The vehicle.
 * @param seatIndex Index of the vehicle seat.
 * @returns Handle of a ped.
 */
declare function GetLastPedInVehicleSeat(
  this: void,
  vehicle: AmericasmEntity,
  seatIndex: number
): AmericasmEntity;

/**
 * Gets the line plane intersection.
 *
 * Native `0x3BD7DA745495FB31`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @returns p12: Decimal number. Its meaning is not known yet.
 */
declare function GetLinePlaneIntersection(
  this: void,
  vec0: vector3,
  vec1: vector3,
  vec2: vector3,
  vec3: vector3
): LuaMultiReturn<[result: boolean, p12: number]>;

/**
 * Gets the nth closest vehicle node favour direction.
 *
 * Native `0x9F9D0EB5D053DCA5`.
 * @param coords Position in the world.
 * @param desired The position to look towards.
 * @param nthClosest Which match to return, counted from the closest.
 * @param nodetype Which kinds of road nodes to look for.
 * @param p10 Handle of an entity. Its role is not known yet.
 * @param p11 Whole number. What it does is not known yet.
 */
declare function GetNthClosestVehicleNodeFavourDirection(
  this: void,
  coords: vector3,
  desired: vector3,
  nthClosest: number,
  nodetype: number,
  p10: AmericasmEntity,
  p11: number
): boolean;

/**
 * Gets the nth closest vehicle node id with heading.
 *
 * Native `0x58088992BEEB1557`.
 * @param coords Position in the world.
 * @param nthClosest Which match to return, counted from the closest.
 * @param nodeFlags Filter for road nodes, as bits.
 * @param zMeasureMult How much height counts when measuring distance.
 * @param b6 `true` or `false`. What it does is not known yet.
 * @returns heading: Direction in degrees. numLanes: Number of lanes.
 */
declare function GetNthClosestVehicleNodeIdWithHeading(
  this: void,
  coords: vector3,
  nthClosest: number,
  nodeFlags: number,
  zMeasureMult: number,
  b6: boolean
): LuaMultiReturn<[result: number, heading: number, numLanes: number]>;

/**
 * Gets the number of vehicle colours.
 *
 * Native `0xED2A9000E44053EB`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetNumberOfVehicleColours(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the number of vehicle doors.
 *
 * Native `0x187C68171888220C`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetNumberOfVehicleDoors(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the num cars from train config.
 *
 * Native `0xA357B0379CABDC2A`. Its name is unconfirmed.
 * @param trainConfig The train config. Takes a hash or a name. The game's scripts use
 * `freight_config11`, `passenger_config4`, `metromule_config1`.
 */
declare function GetNumCarsFromTrainConfig(this: void, trainConfig: number | string): number;

/**
 * Gets the ped in vehicle seat.
 *
 * Native `0x8F49AC9944BF22DD`.
 * @param vehicle The vehicle.
 * @param seatIndex Index of the vehicle seat.
 * @returns Handle of a ped.
 */
declare function GetPedInVehicleSeat(
  this: void,
  vehicle: AmericasmEntity,
  seatIndex: number
): AmericasmEntity;

/**
 * Gets the players last vehicle.
 *
 * Native `0xF4F4E615D069188D`.
 * @returns Handle of a vehicle.
 */
declare function GetPlayersLastVehicle(this: void): AmericasmEntity;

/**
 * Gets the random vehicle node.
 *
 * Native `0xBF48C5826C1F247B`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 `true` or `false`. What it does is not known yet.
 * @returns position: The position. nodeId: The node id.
 */
declare function GetRandomVehicleNode(
  this: void,
  coords: vector3,
  radius: number,
  p4: boolean,
  p5: boolean,
  p6: boolean
): LuaMultiReturn<[result: boolean, position: vector3, nodeId: number]>;

/**
 * Gets the train car.
 *
 * Native `0x5E32AF5A98E5F836`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 * @returns Handle of an entity.
 */
declare function GetTrainCar(this: void, train: AmericasmEntity): AmericasmEntity;

/**
 * Gets the train carriage.
 *
 * Native `0xB3246CD32F04F6C5`.
 * @param train The train: handle of a vehicle.
 * @param trailerNumber Which car of the train to use.
 * @returns Handle of a vehicle.
 */
declare function GetTrainCarriage(
  this: void,
  train: AmericasmEntity,
  trailerNumber: number
): AmericasmEntity;

/**
 * Gets the train carriage trailer number.
 *
 * Native `0x3CED96829F482E23`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 */
declare function GetTrainCarriageTrailerNumber(this: void, train: AmericasmEntity): number;

/**
 * Gets the train model from train config by car index.
 *
 * Native `0x60660F2A720A095E`. Its name is unconfirmed.
 * @param trainConfig The train config. Takes a hash or a name. The game's scripts use
 * `freight_config11`, `passenger_config4`.
 * @param trainCarIndex Which car of the train to use.
 */
declare function GetTrainModelFromTrainConfigByCarIndex(
  this: void,
  trainConfig: number | string,
  trainCarIndex: number
): number;

/**
 * Gets the vehicle acceleration.
 *
 * Native `0xD4D958DC886674C1`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function GetVehicleAcceleration(this: void, vehicle: AmericasmEntity, i1: number): number;

/**
 * Gets the vehicle attached to cargobob.
 *
 * Native `0xA6C187F86AE53D5F`. Its name is unconfirmed.
 * @param cargobob The cargobob: handle of a vehicle.
 * @returns Handle of a vehicle.
 */
declare function GetVehicleAttachedToCargobob(
  this: void,
  cargobob: AmericasmEntity
): AmericasmEntity;

/**
 * Gets the vehicle body health.
 *
 * Native `0x81CC3E91BDEEC47A`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleBodyHealth(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle colours.
 *
 * Native `0x9CD285459F2C40F9`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @returns colorPrimary: Primary colour. colorSecondary: Secondary colour.
 */
declare function GetVehicleColours(
  this: void,
  vehicle: AmericasmEntity
): LuaMultiReturn<[colorPrimary: number, colorSecondary: number]>;

/**
 * Gets the vehicle customization value by key.
 *
 * Native `0x5F92584040AFFA8B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param customizationKey The customization. Takes a number: a text name becomes 0. The game's
 * scripts pass the hash of `tracker`, `alarm`, `dirt`.
 */
declare function GetVehicleCustomizationValueByKey(
  this: void,
  vehicle: AmericasmEntity,
  customizationKey: number
): number;

/**
 * Gets the vehicle door lock status.
 *
 * Native `0xB0DB962C379802EB`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleDoorLockStatus(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle doors locked for player.
 *
 * Native `0xBE533EC3A71E2B6E`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param player The player's ped.
 */
declare function GetVehicleDoorsLockedForPlayer(
  this: void,
  vehicle: AmericasmEntity,
  player: AmericasmEntity
): boolean;

/**
 * Gets the vehicle engine health.
 *
 * Native `0xBC4DDF7E6F240053`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleEngineHealth(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle enveff scale.
 *
 * Native `0xC69FD0AC27EBDCDC`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehicleEnveffScale(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle estimated max speed.
 *
 * Native `0x6EAD60F401AD0CBB`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleEstimatedMaxSpeed(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle from indexed item.
 *
 * Native `0xE8C8E64C1A873751`. Its name is unconfirmed.
 * @param item The item.
 * @returns Handle of a vehicle.
 */
declare function GetVehicleFromIndexedItem(this: void, item: number): AmericasmEntity;

/**
 * Gets the vehicle individual door lock status.
 *
 * Native `0xE972168150B97EF6`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 */
declare function GetVehicleIndividualDoorLockStatus(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number
): number;

/**
 * Gets the vehicle is dummy.
 *
 * Native `0x34EC359184E16AE4`. Its name is unconfirmed.
 * @param p0 Neither its type nor its purpose is known yet.
 */
declare function GetVehicleIsDummy(this: void, p0: unknown): boolean;

/**
 * Gets the vehicle layout hash.
 *
 * Native `0xB9DE77E58B70307F`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehicleLayoutHash(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle max number of passengers.
 *
 * Native `0xEA19D1F9563AA0E3`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleMaxNumberOfPassengers(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle model number of seats.
 *
 * Native `0x00C5E83C65A878C9`.
 * @param modelHash The model. Takes a hash or a name.
 */
declare function GetVehicleModelNumberOfSeats(this: void, modelHash: number | string): number;

/**
 * Gets the vehicle node is GPS allowed.
 *
 * Native `0xB3A68B1C60FDF6F6`. Its name is unconfirmed.
 * @param nodeID Id of the road node.
 */
declare function GetVehicleNodeIsGpsAllowed(this: void, nodeID: number): boolean;

/**
 * Gets the vehicle node is switched off.
 *
 * Native `0x2083D368D7ACC242`.
 * @param nodeID Id of the road node.
 */
declare function GetVehicleNodeIsSwitchedOff(this: void, nodeID: number): number;

/**
 * Gets the vehicle node position.
 *
 * Native `0xDB211E0471728D00`.
 * @param nodeId Id of the road node.
 * @returns The position.
 */
declare function GetVehicleNodePosition(this: void, nodeId: number): vector3;

/**
 * Gets the vehicle node properties.
 *
 * Native `0x578EFCBCA05A775E`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @returns density: The density. flags: The flags.
 */
declare function GetVehicleNodeProperties(
  this: void,
  coords: vector3
): LuaMultiReturn<[result: boolean, density: number, flags: number]>;

/**
 * Gets the vehicle number of passengers.
 *
 * Native `0x8832864DA60C0E9A`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleNumberOfPassengers(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle num of broken loosen parts.
 *
 * Native `0x44D7211106D733B8`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehicleNumOfBrokenLoosenParts(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle num of broken off parts.
 *
 * Native `0x0C94A506AA60A6C2`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehicleNumOfBrokenOffParts(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle ped is entering.
 *
 * Native `0x27C85A0306D96E51`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 * @returns Handle of a vehicle.
 */
declare function GetVehiclePedIsEntering(
  this: void,
  ped: AmericasmEntity,
  b1: boolean
): AmericasmEntity;

/**
 * Gets the vehicle ped is using.
 *
 * Native `0xE5D157829F6B52FE`.
 * @param ped The ped (a person or animal).
 * @param allowFallback `true` or `false` for the option “allow fallback”.
 * @returns Handle of a vehicle.
 */
declare function GetVehiclePedIsUsing(
  this: void,
  ped: AmericasmEntity,
  allowFallback: boolean
): AmericasmEntity;

/**
 * Gets the vehicle petrol capacity and level.
 *
 * Native `0x9D3825FF88C2ACF0`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @returns capacity: Tank capacity in the game's own units. level: Fuel in the tank, in the same
 * units.
 */
declare function GetVehiclePetrolCapacityAndLevel(
  this: void,
  vehicle: AmericasmEntity
): LuaMultiReturn<[capacity: number, level: number]>;

/**
 * Gets the vehicle petrol tank health.
 *
 * Native `0x92AF6741E1A564CA`.
 * @param vehicle The vehicle.
 */
declare function GetVehiclePetrolTankHealth(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle plate type.
 *
 * Native `0x326D86CE4371B078`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehiclePlateType(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle prop set.
 *
 * Native `0x9FD7FC1A31D53290`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param i1 Whole number. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function GetVehiclePropSet(
  this: void,
  vehicle: AmericasmEntity,
  i1: number
): AmericasmEntity;

/**
 * Gets the vehicle tyres can burst.
 *
 * Native `0x04A118052839F2CC`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetVehicleTyresCanBurst(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Gets the vehicle waypoint progress.
 *
 * Native `0x03991EA667DB3007`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleWaypointProgress(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the vehicle waypoint target point.
 *
 * Native `0x7461A442BE949D53`.
 * @param vehicle The vehicle.
 */
declare function GetVehicleWaypointTargetPoint(this: void, vehicle: AmericasmEntity): number;

/**
 * Has entity been damaged by any vehicle? Returns `true` or `false`.
 *
 * Native `0x219A3BDC96A283D9`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasEntityBeenDamagedByAnyVehicle(this: void, entity: AmericasmEntity): boolean;

/**
 * Has instant fill vehicle population finished? Returns `true` or `false`.
 *
 * Native `0xA1E703CED8FE2FE2`.
 */
declare function HasInstantFillVehiclePopulationFinished(this: void): boolean;

/**
 * Has train loaded? Returns `true` or `false`.
 *
 * Native `0x2AF6DFA142C3B5D1`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 */
declare function HasTrainLoaded(this: void, train: AmericasmEntity): boolean;

/**
 * Has vehicle asset loaded? Returns `true` or `false`.
 *
 * Native `0xB436EC3746CA0CEA`.
 * @param vehicleAsset The vehicle asset. Takes a number: a text name becomes 0.
 */
declare function HasVehicleAssetLoaded(this: void, vehicleAsset: number): boolean;

/**
 * Has vehicle got projectile attached? Returns `true` or `false`.
 *
 * Native `0xB82FF7B0B35A7223`. Its name is unconfirmed.
 * @param driver The ped that drives.
 * @param vehicle The vehicle.
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_thrown_bomb_default`.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function HasVehicleGotProjectileAttached(
  this: void,
  driver: AmericasmEntity,
  vehicle: AmericasmEntity,
  weaponHash: number | string,
  p3: number
): boolean;

/**
 * Instantly fill vehicle population.
 *
 * Native `0xCFD94ED0E00FF24B`.
 */
declare function InstantlyFillVehiclePopulation(this: void): void;

/**
 * Is boat grounded? Returns `true` or `false`.
 *
 * Native `0x89DD2F14CF2794D4`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param f1 Decimal number. What it does is not known yet.
 * @param f2 Decimal number. What it does is not known yet.
 */
declare function IsBoatGrounded(
  this: void,
  vehicle: AmericasmEntity,
  f1: number,
  f2: number
): boolean;

/**
 * Is cinematic first person vehicle interior camera rendering? Returns `true` or `false`.
 *
 * Native `0x7A1B32DF74B52D9A`. Its name is unconfirmed.
 */
declare function IsCinematicFirstPersonVehicleInteriorCamRendering(this: void): boolean;

/**
 * Is entity attached to any vehicle? Returns `true` or `false`.
 *
 * Native `0xD18C98B6ED2091F2`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAttachedToAnyVehicle(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity a vehicle? Returns `true` or `false`.
 *
 * Native `0xA03313B33C26950B`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityAVehicle(this: void, entity: AmericasmEntity): boolean;

/**
 * Is entity on train track? Returns `true` or `false`.
 *
 * Native `0x4B42F2AA7A8534F5`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function IsEntityOnTrainTrack(this: void, entity: AmericasmEntity): boolean;

/**
 * Is heli part broken? Returns `true` or `false`.
 *
 * Native `0x573F05454566636A`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function IsHeliPartBroken(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): boolean;

/**
 * Is model a vehicle? Returns `true` or `false`.
 *
 * Native `0xD21824F5CAB09D98`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsModelAVehicle(this: void, model: number | string): boolean;

/**
 * Is ped getting into a vehicle? Returns `true` or `false`.
 *
 * Native `0xA8DDB87144F9D4D4`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedGettingIntoAVehicle(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped in any vehicle? Returns `true` or `false`.
 *
 * Native `0xE2DA35F466854298`.
 * @param ped The ped (a person or animal).
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 * @param atGetIn `true` to count a ped that is still getting in.
 */
declare function IsPedInAnyVehicle(
  this: void,
  ped: AmericasmEntity,
  arg1: boolean,
  arg2: boolean,
  atGetIn: boolean
): boolean;

/**
 * Is ped in vehicle? Returns `true` or `false`.
 *
 * Native `0xD86446245C11B5F8`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param arg2 `true` or `false`. What it does is not known yet.
 * @param arg3 `true` or `false`. What it does is not known yet.
 * @param atGetIn `true` to count a ped that is still getting in.
 */
declare function IsPedInVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  arg2: boolean,
  arg3: boolean,
  atGetIn: boolean
): boolean;

/**
 * Is ped jumping out of vehicle? Returns `true` or `false`.
 *
 * Native `0xDFBB49C9BCC22001`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedJumpingOutOfVehicle(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped sitting in any vehicle? Returns `true` or `false`.
 *
 * Native `0x124601077D955A79`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedSittingInAnyVehicle(this: void, ped: AmericasmEntity): boolean;

/**
 * Is ped sitting in vehicle? Returns `true` or `false`.
 *
 * Native `0x86DCF03D57F755E2`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 */
declare function IsPedSittingInVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity
): boolean;

/**
 * Is ped trying to enter a locked vehicle? Returns `true` or `false`.
 *
 * Native `0x201A0973BB2D72A2`.
 * @param ped The ped (a person or animal).
 */
declare function IsPedTryingToEnterALockedVehicle(this: void, ped: AmericasmEntity): boolean;

/**
 * Is this model a boat? Returns `true` or `false`.
 *
 * Native `0xA48BC4EA86630383`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsThisModelABoat(this: void, model: number | string): boolean;

/**
 * Is this model a train? Returns `true` or `false`.
 *
 * Native `0x3E120E8B03F73707`.
 * @param model The model. Takes a hash or a name.
 */
declare function IsThisModelATrain(this: void, model: number | string): boolean;

/**
 * Is vehicle a convertible? Returns `true` or `false`.
 *
 * Native `0x4393C2F18484220C`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function IsVehicleAConvertible(this: void, vehicle: AmericasmEntity, p1: boolean): boolean;

/**
 * Is vehicle alarm activated? Returns `true` or `false`.
 *
 * Native `0xBADBA0A62170658B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleAlarmActivated(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle brought to halt? Returns `true` or `false`.
 *
 * Native `0xFC25F193BFBAD843`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleBroughtToHalt(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle door broken? Returns `true` or `false`.
 *
 * Native `0xFD52CBFD168644A9`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 */
declare function IsVehicleDoorBroken(this: void, vehicle: AmericasmEntity, doorId: number): boolean;

/**
 * Is vehicle door fully open? Returns `true` or `false`.
 *
 * Native `0xC3856EF8851E6EEB`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 */
declare function IsVehicleDoorFullyOpen(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number
): boolean;

/**
 * Is vehicle driveable? Returns `true` or `false`.
 *
 * Native `0xF09D8C864792D64E`.
 * @param vehicle The vehicle.
 * @param checkDamage `true` to take damage into account.
 * @param checkSubtype `true` or `false` for the option “check subtype”.
 */
declare function IsVehicleDriveable(
  this: void,
  vehicle: AmericasmEntity,
  checkDamage: boolean,
  checkSubtype: boolean
): boolean;

/**
 * Is vehicle extra turned on? Returns `true` or `false`.
 *
 * Native `0xDAE82BAE3137EEBD`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param extraId Index of the vehicle extra.
 */
declare function IsVehicleExtraTurnedOn(
  this: void,
  vehicle: AmericasmEntity,
  extraId: number
): boolean;

/**
 * Is vehicle in burnout? Returns `true` or `false`.
 *
 * Native `0x03F9F3B7C0AFD657`.
 * @param vehicle The vehicle.
 */
declare function IsVehicleInBurnout(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle model? Returns `true` or `false`.
 *
 * Native `0x385DDBAAFFBA5AB1`.
 * @param vehicle The vehicle.
 * @param model The model. Takes a hash or a name.
 */
declare function IsVehicleModel(
  this: void,
  vehicle: AmericasmEntity,
  model: number | string
): boolean;

/**
 * Is vehicle node id valid? Returns `true` or `false`.
 *
 * Native `0x0B0F4C34A7D65FD5`.
 * @param vehicleNodeId Id of the road node.
 */
declare function IsVehicleNodeIdValid(this: void, vehicleNodeId: number): boolean;

/**
 * Is vehicle on all wheels? Returns `true` or `false`.
 *
 * Native `0xD69AB11FF2A2EE6A`.
 * @param vehicle The vehicle.
 */
declare function IsVehicleOnAllWheels(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle seat free? Returns `true` or `false`.
 *
 * Native `0x355B131B1FAD3E4E`.
 * @param vehicle The vehicle.
 * @param seatIndex Index of the vehicle seat.
 */
declare function IsVehicleSeatFree(
  this: void,
  vehicle: AmericasmEntity,
  seatIndex: number
): boolean;

/**
 * Is vehicle siren audio on? Returns `true` or `false`.
 *
 * Native `0xC32047AEEAF9E21B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleSirenAudioOn(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle siren on? Returns `true` or `false`.
 *
 * Native `0x2BD8340A7E0612F6`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleSirenOn(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle sprayable? Returns `true` or `false`.
 *
 * Native `0x72A056E47F0055EC`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleSprayable(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle stolen? Returns `true` or `false`.
 *
 * Native `0x14E9193CDDCCA2CF`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleStolen(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle stopped? Returns `true` or `false`.
 *
 * Native `0x8CECADBE873CCEE5`.
 * @param vehicle The vehicle.
 */
declare function IsVehicleStopped(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle stopped at traffic lights? Returns `true` or `false`.
 *
 * Native `0xA6F8F9EADD35F464`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleStoppedAtTrafficLights(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle stuck on roof? Returns `true` or `false`.
 *
 * Native `0x7A7FC329F4A12926`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleStuckOnRoof(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle stuck timer up? Returns `true` or `false`.
 *
 * Native `0x6C6AFC3AE54568AC`.
 * @param vehicle The vehicle.
 * @param p1 Whole number. What it does is not known yet.
 * @param ms Time in milliseconds.
 */
declare function IsVehicleStuckTimerUp(
  this: void,
  vehicle: AmericasmEntity,
  p1: number,
  ms: number
): boolean;

/**
 * Is vehicle tyre burst? Returns `true` or `false`.
 *
 * Native `0x0522993D57192214`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param wheelID Index of the wheel.
 * @param completely `true` to count only tyres that are completely burst.
 */
declare function IsVehicleTyreBurst(
  this: void,
  vehicle: AmericasmEntity,
  wheelID: number,
  completely: boolean
): boolean;

/**
 * Is vehicle weapon disabled? Returns `true` or `false`.
 *
 * Native `0x8153E3B13D5ED0D2`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleWeaponDisabled(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is vehicle window intact? Returns `true` or `false`.
 *
 * Native `0xC1FA4ED3F186EF59`.
 * @param vehicle The vehicle.
 * @param windowIndex Index of the window.
 */
declare function IsVehicleWindowIntact(
  this: void,
  vehicle: AmericasmEntity,
  windowIndex: number
): boolean;

/**
 * Is vehicle wrecked? Returns `true` or `false`.
 *
 * Native `0x3F617F44825B0699`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function IsVehicleWrecked(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Is waypoint playback going on for vehicle? Returns `true` or `false`.
 *
 * Native `0x15D679730AECB6BC`.
 * @param p0 Handle of an entity. Its role is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function IsWaypointPlaybackGoingOnForVehicle(
  this: void,
  p0: AmericasmEntity,
  p1: number
): boolean;

/**
 * Knock ped off vehicle.
 *
 * Native `0x83D657BEBA443458`.
 * @param ped The ped (a person or animal).
 */
declare function KnockPedOffVehicle(this: void, ped: AmericasmEntity): void;

/**
 * Modify vehicle top speed.
 *
 * Native `0x8B353295CA526C73`.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function ModifyVehicleTopSpeed(this: void, vehicle: AmericasmEntity, value: number): void;

/**
 * Remove decals from vehicle.
 *
 * Native `0x28D1EA2EEAD34512`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function RemoveDecalsFromVehicle(this: void, vehicle: AmericasmEntity): void;

/**
 * Remove vehicle asset.
 *
 * Native `0xA4C70A527775B198`.
 * @param vehicleAsset The vehicle asset. Takes a number: a text name becomes 0.
 */
declare function RemoveVehicleAsset(this: void, vehicleAsset: number): void;

/**
 * Remove vehicle combat avoidance area.
 *
 * Native `0xBCFFB9AACDAD9EAE`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function RemoveVehicleCombatAvoidanceArea(this: void, p0: number): void;

/**
 * Remove vehicle crew emblem.
 *
 * Native `0x80843699C4B400F2`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function RemoveVehicleCrewEmblem(this: void, vehicle: AmericasmEntity, p1: number): void;

/**
 * Remove vehicle window.
 *
 * Native `0xEA0D220E8BA0EA5D`.
 * @param vehicle The vehicle.
 * @param windowIndex Index of the window.
 */
declare function RemoveVehicleWindow(
  this: void,
  vehicle: AmericasmEntity,
  windowIndex: number
): void;

/**
 * Request vehicle asset.
 *
 * Native `0xB9F054C57E5EA7EE`.
 * @param vehicleHash The vehicle model. Takes a hash or a name.
 * @param vehicleAsset The vehicle asset. Takes a number: a text name becomes 0.
 */
declare function RequestVehicleAsset(
  this: void,
  vehicleHash: number | string,
  vehicleAsset: number
): void;

/**
 * Request vehicle high detail model.
 *
 * Native `0x742DDCA87B47E108`.
 * @param vehicle The vehicle.
 */
declare function RequestVehicleHighDetailModel(this: void, vehicle: AmericasmEntity): void;

/**
 * Reset ped last vehicle.
 *
 * Native `0x9572274444721730`.
 * @param ped The ped (a person or animal).
 */
declare function ResetPedLastVehicle(this: void, ped: AmericasmEntity): void;

/**
 * Reset vehicle stuck timer.
 *
 * Native `0x70827749DCD674B9`.
 * @param vehicle The vehicle.
 * @param nullAttributes The null attributes.
 */
declare function ResetVehicleStuckTimer(
  this: void,
  vehicle: AmericasmEntity,
  nullAttributes: number
): void;

/**
 * Reset vehicle wheels.
 *
 * Native `0x2D591A002FDD2F1D`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function ResetVehicleWheels(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the air drag multiplier for players vehicle.
 *
 * Native `0x17B625E9A259AFF0`.
 * @param i0 Whole number. What it does is not known yet.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetAirDragMultiplierForPlayersVehicle(
  this: void,
  i0: number,
  multiplier: number
): void;

/**
 * Sets the allow vehicle explodes on contact.
 *
 * Native `0x12821C6072CDCF5F`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetAllowVehicleExplodesOnContact(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the all vehicle generators active.
 *
 * Native `0x775FD3DBC2A69191`.
 */
declare function SetAllVehicleGeneratorsActive(this: void): void;

/**
 * Sets the all vehicle generators active in area.
 *
 * Native `0x62AF3F33444ECB04`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param p7 `true` or `false`. What it does is not known yet.
 */
declare function SetAllVehicleGeneratorsActiveInArea(
  this: void,
  vec0: vector3,
  vec1: vector3,
  toggle: boolean,
  p7: boolean
): void;

/**
 * Sets the all vehicle generators disabled for volume.
 *
 * Native `0x0F2D2B4ABDB00346`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetAllVehicleGeneratorsDisabledForVolume(
  this: void,
  volume: number,
  b1: boolean,
  toggle: boolean
): void;

/**
 * Sets the ambient vehicle range multiplier this frame.
 *
 * Native `0xFA3FF61B2CBDA50C`. Its name is unconfirmed.
 * @param value The value to use.
 */
declare function SetAmbientVehicleRangeMultiplierThisFrame(this: void, value: number): void;

/**
 * Sets the boat anchor.
 *
 * Native `0xFA46D9A65154FBB0`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetBoatAnchor(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the boat disable avoidance.
 *
 * Native `0xC680D1B468E61AB3`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetBoatDisableAvoidance(this: void, vehicle: AmericasmEntity, p1: boolean): void;

/**
 * Sets the boat ignore land probes.
 *
 * Native `0x5CFCF7E3AD0088ED`. Its name is unconfirmed.
 * @param p0 Handle of a vehicle. Its role is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetBoatIgnoreLandProbes(this: void, p0: AmericasmEntity, p1: boolean): void;

/**
 * Sets the boat low lod anchor distance.
 *
 * Native `0xAAF295601CD9EACD`.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function SetBoatLowLodAnchorDistance(
  this: void,
  vehicle: AmericasmEntity,
  value: number
): void;

/**
 * Sets the boat remains anchored while player is driver.
 *
 * Native `0xFA65C858D7988E0C`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetBoatRemainsAnchoredWhilePlayerIsDriver(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Sets the boat sinks when wrecked.
 *
 * Native `0x5FEE15E29D592CE8`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetBoatSinksWhenWrecked(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the current ped vehicle weapon.
 *
 * Native `0x3D3C62558A3AA67C`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function SetCurrentPedVehicleWeapon(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string
): boolean;

/**
 * Sets the disable vehicle engine fires.
 *
 * Native `0xD4F946A12EB911A0`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableVehicleEngineFires(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the disable vehicle petrol tank damage.
 *
 * Native `0x5DFFE3EBA86A0418`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableVehiclePetrolTankDamage(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the disable vehicle petrol tank fires.
 *
 * Native `0xE64FB50048F67954`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableVehiclePetrolTankFires(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the dont allow player to enter vehicle if locked for player.
 *
 * Native `0x36FC48F69C23E0DD`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetDontAllowPlayerToEnterVehicleIfLockedForPlayer(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the emergency vehicle siren state.
 *
 * Native `0x23E82748BCEE97B8`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param i1 Whole number. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 */
declare function SetEmergencyVehicleSirenState(
  this: void,
  vehicle: AmericasmEntity,
  i1: number,
  i2: number,
  i3: number
): void;

/**
 * Sets the enable vehicle slipstreaming.
 *
 * Native `0x20D901CF8C0E1B09`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEnableVehicleSlipstreaming(this: void, toggle: boolean): void;

/**
 * Sets the force HD vehicle.
 *
 * Native `0xEDCA3A43F7A24C2B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetForceHdVehicle(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the force vehicle engine damage by bullet.
 *
 * Native `0xE1E235938071D4EC`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetForceVehicleEngineDamageByBullet(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the mission train position.
 *
 * Native `0xADCBB200795B4854`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 * @param coords Position in the world.
 * @param f2 Decimal number. What it does is not known yet.
 */
declare function SetMissionTrainCoords(
  this: void,
  train: AmericasmEntity,
  coords: vector3,
  f2: number
): void;

/**
 * Sets the parked vehicle density multiplier this frame.
 *
 * Native `0xC729E2B501205689`.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetParkedVehicleDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the ped can be knocked off vehicle.
 *
 * Native `0xE4B883B7859ACA96`.
 * @param ped The ped (a person or animal).
 * @param state The state.
 */
declare function SetPedCanBeKnockedOffVehicle(
  this: void,
  ped: AmericasmEntity,
  state: number
): void;

/**
 * Sets the ped into vehicle.
 *
 * Native `0x61E3F9C208A4F29D`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param seatIndex Index of the vehicle seat.
 */
declare function SetPedIntoVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  seatIndex: number
): void;

/**
 * Sets the ped plays head on horn animation when dies in vehicle.
 *
 * Native `0x58A512C26B26B40E`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetPedPlaysHeadOnHornAnimWhenDiesInVehicle(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the ped vehicle component flag bit 4.
 *
 * Native `0xD7E6EB2F7F2ABEB3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetPedVehicleComponentFlagBit_4(
  this: void,
  ped: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the random vehicle density multiplier this frame.
 *
 * Native `0x6F1E15F3E06E2BBB`.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetRandomVehicleDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the task vehicle chase behaviour flag.
 *
 * Native `0xC9F2CE183399A553`.
 * @param ped The ped (a person or animal).
 * @param flag Which flag or flags to use. The values are not documented yet.
 * @param set `true` to turn it on, `false` to turn it off.
 */
declare function SetTaskVehicleChaseBehaviorFlag(
  this: void,
  ped: AmericasmEntity,
  flag: number,
  set: boolean
): void;

/**
 * Sets the task vehicle chase ideal pursuit distance.
 *
 * Native `0x5341B1229C649BD0`.
 * @param ped The ped (a person or animal).
 * @param distance Distance in metres.
 */
declare function SetTaskVehicleChaseIdealPursuitDistance(
  this: void,
  ped: AmericasmEntity,
  distance: number
): void;

/**
 * Sets the train cruise speed.
 *
 * Native `0x169486C3FEFDE14D`.
 * @param train The train: handle of a vehicle.
 * @param speed How fast to move.
 */
declare function SetTrainCruiseSpeed(this: void, train: AmericasmEntity, speed: number): void;

/**
 * Sets the train destruction enabled.
 *
 * Native `0x866F7F5FF81D1DE1`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetTrainDestructionEnabled(
  this: void,
  train: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the train leave station.
 *
 * Native `0x88B978908781BCB8`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 */
declare function SetTrainLeaveStation(this: void, train: AmericasmEntity): void;

/**
 * Sets the train speed.
 *
 * Native `0x0833504420459440`.
 * @param train The train: handle of a vehicle.
 * @param speed How fast to move.
 */
declare function SetTrainSpeed(this: void, train: AmericasmEntity, speed: number): void;

/**
 * Sets the train stops for stations.
 *
 * Native `0x55E0FF6EBE7D3FC8`.
 * @param train The train: handle of a vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetTrainStopsForStations(
  this: void,
  train: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle act as if has siren on.
 *
 * Native `0x313396396BBC68B5`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleActAsIfHasSirenOn(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the vehicle act as if high speed for frag smashing.
 *
 * Native `0x17DF6BE4854EEE0A`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleActAsIfHighSpeedForFragSmashing(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the vehicle active during playback.
 *
 * Native `0xCEE10C4718B0D4AD`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleActiveDuringPlayback(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle active for ped navigation.
 *
 * Native `0x10F7701F2CDFDC59`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle The toggle.
 */
declare function SetVehicleActiveForPedNavigation(
  this: void,
  vehicle: AmericasmEntity,
  toggle: number
): void;

/**
 * Sets the vehicle AI can use exclusive seats.
 *
 * Native `0x0598EEF1F76C2504`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleAiCanUseExclusiveSeats(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle alarm.
 *
 * Native `0xAF1B44ADE11A2AB3`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param state `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleAlarm(this: void, vehicle: AmericasmEntity, state: boolean): void;

/**
 * Sets the vehicle allow homing missle lockon.
 *
 * Native `0x957CF746EDBF17A6`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleAllowHomingMissleLockon(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle allow homing missle lockon synced.
 *
 * Native `0x330984446DA4D737`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleAllowHomingMissleLockonSynced(
  this: void,
  vehicle: AmericasmEntity,
  p2: boolean
): void;

/**
 * Sets the vehicle automatically attaches.
 *
 * Native `0xE326BD21AFECAB6A`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleAutomaticallyAttaches(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Sets the vehicle body health.
 *
 * Native `0x0D73985FAA33551B`.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function SetVehicleBodyHealth(this: void, vehicle: AmericasmEntity, value: number): void;

/**
 * Sets the vehicle burnout.
 *
 * Native `0x59D3075D3CDA5945`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleBurnout(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle can be targetted.
 *
 * Native `0x4BB523E9FADAB45F`.
 * @param vehicle The vehicle.
 * @param state `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleCanBeTargetted(
  this: void,
  vehicle: AmericasmEntity,
  state: boolean
): void;

/**
 * Sets the vehicle can be used by fleeing peds.
 *
 * Native `0x1BB2A2C634077DA9`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleCanBeUsedByFleeingPeds(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle can be visibly damaged.
 *
 * Native `0x17EEABE3B407ECE5`.
 * @param vehicle The vehicle.
 * @param state `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleCanBeVisiblyDamaged(
  this: void,
  vehicle: AmericasmEntity,
  state: boolean
): void;

/**
 * Sets the vehicle can break.
 *
 * Native `0x4B9B99EE3A1262A6`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleCanBreak(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle cheat power increase.
 *
 * Native `0xAD41E5E73182066B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function SetVehicleCheatPowerIncrease(
  this: void,
  vehicle: AmericasmEntity,
  value: number
): void;

/**
 * Sets the vehicle component byte 3c00.
 *
 * Native `0x54C380911DBA2857`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function SetVehicleComponentByte_3c00(
  this: void,
  vehicle: AmericasmEntity,
  value: number
): void;

/**
 * Sets the vehicle conversations persist.
 *
 * Native `0x13832A0BA744C884`.
 * @param b0 `true` or `false`. What it does is not known yet.
 * @param p0 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleConversationsPersist(
  this: void,
  b0: boolean,
  p0: boolean,
  p1: boolean
): void;

/**
 * Sets the vehicle density multiplier this frame.
 *
 * Native `0x03D84ECC9F9C8B14`.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetVehicleDensityMultiplierThisFrame(this: void, multiplier: number): void;

/**
 * Sets the vehicle dirt level.
 *
 * Native `0x116EA2F58A73CB9F`.
 * @param vehicle The vehicle.
 * @param dirtLevel How dirty the vehicle is.
 */
declare function SetVehicleDirtLevel(this: void, vehicle: AmericasmEntity, dirtLevel: number): void;

/**
 * Sets the vehicle door broken.
 *
 * Native `0x5E39287F699930DF`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param deleteDoor `true` to delete the door.
 */
declare function SetVehicleDoorBroken(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  deleteDoor: boolean
): void;

/**
 * Sets the vehicle door control.
 *
 * Native `0x457EB1302A80EF14`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param speed The speed.
 * @param angle Angle in degrees.
 */
declare function SetVehicleDoorControl(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  speed: number,
  angle: number
): void;

/**
 * Sets the vehicle door latched.
 *
 * Native `0x14CED5C3F9075DFD`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleDoorLatched(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/**
 * Sets the vehicle door open.
 *
 * Native `0x5B98DBEDAAF31C6D`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param loose `true` or `false` for the option “loose”.
 * @param openInstantly `true` to do it at once.
 */
declare function SetVehicleDoorOpen(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  loose: boolean,
  openInstantly: boolean
): void;

/**
 * Sets the vehicle door shut.
 *
 * Native `0xE02F15F695C3DB46`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param closeInstantly `true` to do it at once.
 */
declare function SetVehicleDoorShut(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  closeInstantly: boolean
): void;

/**
 * Sets the vehicle doors locked.
 *
 * Native `0xF8A2AA2669087595`.
 * @param vehicle The vehicle.
 * @param doorLockStatus The lock state to set.
 */
declare function SetVehicleDoorsLocked(
  this: void,
  vehicle: AmericasmEntity,
  doorLockStatus: number
): void;

/**
 * Sets the vehicle doors locked for all players.
 *
 * Native `0x56B70723DC7E6882`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleDoorsLockedForAllPlayers(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle doors locked for player.
 *
 * Native `0x047290F0CA65715E`.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param vehicle The vehicle. Its type is not known yet.
 * @param player The player. Its type is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleDoorsLockedForPlayer(
  this: void,
  any0: unknown,
  vehicle: unknown,
  player: unknown,
  toggle: boolean
): void;

/**
 * Sets the vehicle doors shut.
 *
 * Native `0xA4EE0DA55B00329B`.
 * @param vehicle The vehicle.
 * @param closeInstantly `true` to do it at once.
 */
declare function SetVehicleDoorsShut(
  this: void,
  vehicle: AmericasmEntity,
  closeInstantly: boolean
): void;

/**
 * Sets the vehicle engine can degrade.
 *
 * Native `0x58E3D977B71B3EC8`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleEngineCanDegrade(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle engine health.
 *
 * Native `0x74B9AB107423A466`.
 * @param vehicle The vehicle.
 * @param health The health to set.
 */
declare function SetVehicleEngineHealth(this: void, vehicle: AmericasmEntity, health: number): void;

/**
 * Sets the vehicle engine on.
 *
 * Native `0x3465D18749B305EB`.
 * @param vehicle The vehicle.
 * @param value `true` to turn it on, `false` to turn it off.
 * @param instantly `true` to do it at once.
 * @param disableAutoStart `true` or `false` for the option “disable auto start”.
 */
declare function SetVehicleEngineOn(
  this: void,
  vehicle: AmericasmEntity,
  value: boolean,
  instantly: boolean,
  disableAutoStart: boolean
): void;

/**
 * Sets the vehicle exclusive driver.
 *
 * Native `0xC46B9C49394640ED`.
 * @param vehicle The vehicle.
 * @param ped The ped (a person or animal).
 * @param index Which entry to use.
 */
declare function SetVehicleExclusiveDriver(
  this: void,
  vehicle: AmericasmEntity,
  ped: AmericasmEntity,
  index: number
): void;

/**
 * Sets the vehicle explodes on high explosion damage.
 *
 * Native `0x989E1E5C5BFD6C63`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleExplodesOnHighExplosionDamage(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle fixed.
 *
 * Native `0x562E51A9867EED7D`.
 * @param vehicle The vehicle.
 */
declare function SetVehicleFixed(this: void, vehicle: AmericasmEntity): void;

/**
 * Sets the vehicle forward speed.
 *
 * Native `0x60ED09180606D50B`.
 * @param vehicle The vehicle.
 * @param speed How fast to move.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleForwardSpeed(
  this: void,
  vehicle: AmericasmEntity,
  speed: number,
  arg2: boolean
): void;

/**
 * Sets the vehicle friction override.
 *
 * Native `0x080B82B65DBB2DCF`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param friction The friction.
 */
declare function SetVehicleFrictionOverride(
  this: void,
  vehicle: AmericasmEntity,
  friction: number
): void;

/**
 * Sets the vehicle fullbeam.
 *
 * Native `0x9408EC238C9C66B2`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleFullbeam(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle gravity.
 *
 * Native `0x588ADBCC60B33179`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleGravity(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle handbrake.
 *
 * Native `0x3B1668EF6E41AE51`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleHandbrake(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle has been owned by player.
 *
 * Native `0x12C6863A44A5C057`.
 * @param vehicle The vehicle.
 * @param owned `true` if a player has owned the vehicle.
 */
declare function SetVehicleHasBeenOwnedByPlayer(
  this: void,
  vehicle: AmericasmEntity,
  owned: boolean
): void;

/**
 * Sets the vehicle has muted sirens.
 *
 * Native `0xA8F21F3C1960BF50`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleHasMutedSirens(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle has strong axles.
 *
 * Native `0x5BA55E03DADDAC37`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleHasStrongAxles(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle has unbreakable lights.
 *
 * Native `0xFD75FA0D36FC7AA1`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleHasUnbreakableLights(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle indexed component value 230.
 *
 * Native `0x1AD3930C68CFA872`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param entryIndex Which entry to use.
 * @param value The value to use.
 */
declare function SetVehicleIndexedComponentValue_230(
  this: void,
  vehicle: AmericasmEntity,
  entryIndex: number,
  value: number
): void;

/**
 * Sets the vehicle indicator lights.
 *
 * Native `0x1561A233A564614A`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param turnSignal `true` or `false` for the option “turn signal”.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleIndicatorLights(
  this: void,
  vehicle: AmericasmEntity,
  turnSignal: boolean,
  toggle: boolean
): void;

/**
 * Sets the vehicle individual doors locked.
 *
 * Native `0x6A33BF09560E28AE`.
 * @param vehicle The vehicle.
 * @param doorId Index of the door.
 * @param doorLockStatus The lock state to set.
 */
declare function SetVehicleIndividualDoorsLocked(
  this: void,
  vehicle: AmericasmEntity,
  doorId: number,
  doorLockStatus: number
): void;

/**
 * Sets the vehicle influences wanted level.
 *
 * Native `0x02AFE25D3E7BD0BF`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleInfluencesWantedLevel(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle interiorlight.
 *
 * Native `0x0A0EB658A09199B2`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleInteriorlight(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle is considered by player.
 *
 * Native `0x93A7DA1AAB7FF2C7`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleIsConsideredByPlayer(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle is racing.
 *
 * Native `0x8B9E8081D61EC556`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleIsRacing(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle is stolen.
 *
 * Native `0x200DA36593CD037E`.
 * @param vehicle The vehicle.
 * @param isStolen `true` to mark the vehicle as stolen.
 */
declare function SetVehicleIsStolen(this: void, vehicle: AmericasmEntity, isStolen: boolean): void;

/**
 * Sets the vehicle keep engine on when abandoned.
 *
 * Native `0x17C5DC7CEAB64580`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleKeepEngineOnWhenAbandoned(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle light multiplier.
 *
 * Native `0xD5CB7CBD91099B78`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleLightMultiplier(this: void, vehicle: AmericasmEntity, b1: boolean): void;

/**
 * Sets the vehicle lights.
 *
 * Native `0x6AD351829D60F5F1`.
 * @param vehicle The vehicle.
 * @param state The state.
 */
declare function SetVehicleLights(this: void, vehicle: AmericasmEntity, state: number): void;

/**
 * Sets the vehicle limit speed when player inactive.
 *
 * Native `0x79114035708A6BE3`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleLimitSpeedWhenPlayerInactive(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle lod multiplier.
 *
 * Native `0x615133F0A0A1D4E4`.
 * @param vehicle The vehicle.
 * @param multiplier Factor: 1.0 changes nothing.
 */
declare function SetVehicleLodMultiplier(
  this: void,
  vehicle: AmericasmEntity,
  multiplier: number
): void;

/**
 * Sets the vehicle max speed.
 *
 * Native `0xD264EE6C33562751`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param speed How fast to move.
 */
declare function SetVehicleMaxSpeed(this: void, vehicle: AmericasmEntity, speed: number): void;

/**
 * Sets the vehicle model is suppressed.
 *
 * Native `0x7991D342A806DA20`. Its name is unconfirmed.
 * @param model The model. Takes a hash or a name.
 * @param suppressed `true` to suppress the model.
 */
declare function SetVehicleModelIsSuppressed(
  this: void,
  model: number | string,
  suppressed: boolean
): void;

/**
 * Sets the vehicle mod kit.
 *
 * Native `0x3A33F4F946FA55EE`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param modKit Index of the mod kit.
 */
declare function SetVehicleModKit(this: void, vehicle: AmericasmEntity, modKit: number): void;

/**
 * Sets the vehicle mud level.
 *
 * Native `0x9B34CD75B2EA1B68`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param mudLevel How muddy the vehicle is.
 */
declare function SetVehicleMudLevel(this: void, vehicle: AmericasmEntity, mudLevel: number): void;

/**
 * Sets the vehicle not stealable ambiently.
 *
 * Native `0xA654094DF6368F51`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleNotStealableAmbiently(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the vehicle on ground properly.
 *
 * Native `0xFE1F80AD8D9CCCDA`.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param i2 Whole number. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleOnGroundProperly(
  this: void,
  vehicle: AmericasmEntity,
  b1: boolean,
  i2: number,
  p1: boolean
): boolean;

/**
 * Sets the vehicle out of control.
 *
 * Native `0x6F3C6EA75E7D4D13`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param killDriver `true` to kill the driver.
 * @param explodeOnImpact `true` to make the vehicle explode on impact.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function SetVehicleOutOfControl(
  this: void,
  vehicle: AmericasmEntity,
  killDriver: boolean,
  explodeOnImpact: boolean,
  entity: AmericasmEntity
): void;

/**
 * Sets the vehicle petrol tank health.
 *
 * Native `0x1C4136B3954D6E71`.
 * @param vehicle The vehicle.
 * @param health The health to set.
 */
declare function SetVehiclePetrolTankHealth(
  this: void,
  vehicle: AmericasmEntity,
  health: number
): void;

/**
 * Sets the vehicle provides cover.
 *
 * Native `0x70E8DE0B9AD8EDB8`.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleProvidesCover(
  this: void,
  vehicle: AmericasmEntity,
  b1: boolean,
  toggle: boolean
): void;

/**
 * Sets the vehicle road link forced.
 *
 * Native `0x29FD7AC33D19D987`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param startPos Start position.
 * @param endPos End position.
 */
declare function SetVehicleRoadLinkForced(
  this: void,
  vehicle: AmericasmEntity,
  startPos: vector3,
  endPos: vector3
): void;

/**
 * Sets the vehicle script flag by index.
 *
 * Native `0x9329D1192BF3BB2D`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function SetVehicleScriptFlagByIndex(
  this: void,
  vehicle: AmericasmEntity,
  flagIndex: number
): void;

/**
 * Sets the vehicle shoot at target.
 *
 * Native `0x99A4C19248641873`.
 * @param p1 Handle of a ped. Its role is not known yet.
 * @param p2 Handle of an entity. Its role is not known yet.
 * @param p3 Handle of an entity. Its role is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 */
declare function SetVehicleShootAtTarget(
  this: void,
  p1: AmericasmEntity,
  p2: AmericasmEntity,
  p3: AmericasmEntity,
  p4: boolean,
  p5: boolean
): void;

/**
 * Sets the vehicle stays frozen when cleaned up.
 *
 * Native `0x1F7F88DEDC5C5479`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleStaysFrozenWhenCleanedUp(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle steer bias.
 *
 * Native `0x1611B03C7B2551EE`.
 * @param vehicle The vehicle.
 * @param value The value to use.
 */
declare function SetVehicleSteerBias(this: void, vehicle: AmericasmEntity, value: number): void;

/**
 * Sets the vehicle stop instantly when player inactive.
 *
 * Native `0xB7AF8A9837B1EC7B`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleStopInstantlyWhenPlayerInactive(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle strong.
 *
 * Native `0x36077FC254CEAAEA`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleStrong(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle tyre burst.
 *
 * Native `0x7EBEF0D1E7E88C8D`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param index Which entry to use.
 * @param onRim `true` or `false` for the option “on rim”.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function SetVehicleTyreBurst(
  this: void,
  vehicle: AmericasmEntity,
  index: number,
  onRim: boolean,
  p3: number
): void;

/**
 * Sets the vehicle tyre fixed.
 *
 * Native `0xE96DF8FD94B93678`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param tyreIndex Index of the wheel.
 */
declare function SetVehicleTyreFixed(this: void, vehicle: AmericasmEntity, tyreIndex: number): void;

/**
 * Sets the vehicle tyres can burst.
 *
 * Native `0xCAEF901A142F5B16`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleTyresCanBurst(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the vehicle undriveable.
 *
 * Native `0x8EC5D56B9177B454`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleUndriveable(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the vehicle wet level.
 *
 * Native `0x9042E078A5544F60`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param wetLevel How wet the vehicle is.
 */
declare function SetVehicleWetLevel(this: void, vehicle: AmericasmEntity, wetLevel: number): void;

/**
 * Sets the vehicle wheels can break.
 *
 * Native `0xFD8A04887C6EC83B`.
 * @param vehicle The vehicle.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleWheelsCanBreak(
  this: void,
  vehicle: AmericasmEntity,
  enabled: boolean
): void;

/**
 * Sets the vehicle wheels can break off when blow up.
 *
 * Native `0x8654434E3B9D386C`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetVehicleWheelsCanBreakOffWhenBlowUp(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Skip time in playback recorded vehicle.
 *
 * Native `0xAB0EAE71BC5183FC`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param time The time.
 */
declare function SkipTimeInPlaybackRecordedVehicle(
  this: void,
  vehicle: AmericasmEntity,
  time: number
): void;

/**
 * Smash vehicle window.
 *
 * Native `0x6E20D1C36CF323AE`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function SmashVehicleWindow(this: void, vehicle: AmericasmEntity, i1: number): void;

/**
 * Stat is player vehicle above ocean.
 *
 * Native `0xA9D50FC8EDC2D109`. Its name is unconfirmed.
 */
declare function StatIsPlayerVehicleAboveOcean(this: void): boolean;

/**
 * Stop bringing vehicle to halt.
 *
 * Native `0x0225E7D183F9CCF4`.
 * @param vehicle The vehicle.
 */
declare function StopBringingVehicleToHalt(this: void, vehicle: AmericasmEntity): void;

/**
 * Stop playback recorded vehicle.
 *
 * Native `0x528B413D75A2E3E8`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function StopPlaybackRecordedVehicle(this: void, vehicle: AmericasmEntity): void;

/**
 * Suppress neons on vehicle.
 *
 * Native `0x2D3301DFFC5A2B99`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SuppressNeonsOnVehicle(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Gives a ped the task “board vehicle”.
 *
 * Native `0x7C8340831AC2E852`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 * @param f4 Decimal number. What it does is not known yet.
 * @param boardingFlags Options, as bits.
 */
declare function TaskBoardVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  p2: number,
  p3: number,
  f4: number,
  boardingFlags: number
): void;

/**
 * Gives a ped the task “boat mission”.
 *
 * Native `0xED8319C0EA379FEC`.
 * @param pedDriver The ped that drives.
 * @param vehicle The vehicle.
 * @param targetVehicle The target vehicle.
 * @param targetPed The target ped.
 * @param coords Position in the world.
 * @param mission Which vehicle mission to run.
 * @param maxSpeed Highest speed.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param targetReached How close counts as arrived, in metres.
 * @param boatFlags Mission options, as bits.
 */
declare function TaskBoatMission(
  this: void,
  pedDriver: AmericasmEntity,
  vehicle: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  targetPed: AmericasmEntity,
  coords: vector3,
  mission: number,
  maxSpeed: number,
  drivingStyle: number | string,
  targetReached: number,
  boatFlags: number
): void;

/**
 * Gives a ped the task “disembark vehicle”.
 *
 * Native `0x4A5BE6D558397AB4`. Its name is unconfirmed.
 * @param p0 Handle of an entity. Its role is not known yet.
 * @param vehicle The vehicle.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 * @param p5 Whole number. What it does is not known yet.
 */
declare function TaskDisembarkVehicle(
  this: void,
  p0: AmericasmEntity,
  vehicle: AmericasmEntity,
  p2: number,
  p3: number,
  p4: number,
  p5: number
): void;

/**
 * Gives a ped the task “enter vehicle”.
 *
 * Native `0xB92F63573DF1AF55`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param timeout Time limit, normally in milliseconds.
 * @param seat Index of the vehicle seat.
 * @param speed How fast to move.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function TaskEnterVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  timeout: number,
  seat: number,
  speed: number,
  flag: number
): void;

/**
 * Gives a ped the task “everyone leave vehicle”.
 *
 * Native `0x4B46DD8D806C96E5`.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function TaskEveryoneLeaveVehicle(this: void, vehicle: AmericasmEntity, b1: boolean): void;

/**
 * Gives a ped the task “heli chase”.
 *
 * Native `0xC72F525F537C4E24`.
 * @param pilot The ped that flies.
 * @param entityToFollow The entity to follow.
 * @param coords Position in the world.
 */
declare function TaskHeliChase(
  this: void,
  pilot: AmericasmEntity,
  entityToFollow: AmericasmEntity,
  coords: vector3
): void;

/**
 * Gives a ped the task “heli mission”.
 *
 * Native `0x785D414B252FD61E`.
 * @param pilot The ped that flies.
 * @param aircraft The helicopter or plane.
 * @param targetVehicle The target vehicle.
 * @param targetPed The target ped.
 * @param destination Position to go to.
 * @param missionFlag Mission options, as bits.
 * @param maxSpeed Highest speed.
 * @param radius Radius in metres.
 * @param targetHeading Direction in degrees.
 * @param minHeight Lowest height to fly at.
 * @param slowDownDistance Distance at which to slow down, in metres.
 * @param behaviorFlags Mission options, as bits.
 * @param vec12 Position, direction or size: which one is not known yet.
 * @param vec13 Position, direction or size: which one is not known yet.
 */
declare function TaskHeliMission(
  this: void,
  pilot: AmericasmEntity,
  aircraft: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  targetPed: AmericasmEntity,
  destination: vector3,
  missionFlag: number,
  maxSpeed: number,
  radius: number,
  targetHeading: number,
  minHeight: number,
  slowDownDistance: number,
  behaviorFlags: number,
  vec12: vector3,
  vec13: vector3
): void;

/**
 * Gives a ped the task “leave any vehicle”.
 *
 * Native `0xC090DDB8AFB2AB20`.
 * @param ped The ped (a person or animal).
 * @param delayTime Time to wait first, normally in milliseconds.
 * @param flags Which flag or flags to use. The values are not documented yet.
 */
declare function TaskLeaveAnyVehicle(
  this: void,
  ped: AmericasmEntity,
  delayTime: number,
  flags: number
): void;

/**
 * Gives a ped the task “leave vehicle”.
 *
 * Native `0x5B6F41FD2C24319E`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param unkPed A ped. Its role is not known yet.
 * @param any4 Neither its type nor its purpose is known yet.
 * @param i5 Whole number. What it does is not known yet.
 */
declare function TaskLeaveVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  flags: number,
  unkPed: AmericasmEntity,
  any4: unknown,
  i5: number
): void;

/**
 * Gives a ped the task “open vehicle door”.
 *
 * Native `0x5B775F9D69A86E56`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param timeOut Time limit, normally in milliseconds.
 * @param seat Index of the vehicle seat.
 * @param speed How fast to move.
 */
declare function TaskOpenVehicleDoor(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  timeOut: number,
  seat: number,
  speed: number
): void;

/**
 * Gives a ped the task “plane mission”.
 *
 * Native `0xAB17C477DC8FC32E`.
 * @param pilot The ped that flies.
 * @param aircraft The helicopter or plane.
 * @param targetVehicle The target vehicle.
 * @param targetPed The target ped.
 * @param destination Position to go to.
 * @param missionFlag Mission options, as bits.
 * @param targetHeading Direction in degrees.
 * @param maxZ Highest height to fly at.
 * @param minZ Lowest height to fly at.
 * @param precise Whether the approach is precise.
 * @param vec10 Position, direction or size: which one is not known yet.
 * @param vec11 Position, direction or size: which one is not known yet.
 */
declare function TaskPlaneMission(
  this: void,
  pilot: AmericasmEntity,
  aircraft: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  targetPed: AmericasmEntity,
  destination: vector3,
  missionFlag: number,
  targetHeading: number,
  maxZ: number,
  minZ: number,
  precise: number,
  vec10: vector3,
  vec11: vector3
): void;

/**
 * Gives a ped the task “plane taxi”.
 *
 * Native `0xBF6EE7295731A94A`. Its name is unconfirmed.
 * @param pilot The ped that flies.
 * @param aircraft The helicopter or plane.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param coords Position in the world.
 * @param targetReached How close counts as arrived, in metres.
 */
declare function TaskPlaneTaxi(
  this: void,
  pilot: AmericasmEntity,
  aircraft: AmericasmEntity,
  vec2: vector3,
  coords: vector3,
  targetReached: number
): void;

/**
 * Gives a ped the task “rappel from heli”.
 *
 * Native `0xED06E9B6F696C4FC`.
 * @param ped The ped (a person or animal).
 * @param minHeightAboveGround Lowest height above the ground, in metres.
 */
declare function TaskRappelFromHeli(
  this: void,
  ped: AmericasmEntity,
  minHeightAboveGround: number
): void;

/**
 * Gives a ped the task “shuffle to next vehicle seat”.
 *
 * Native `0x4259BC148557FDF6`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param useAlternateShuffle The use alternate shuffle.
 */
declare function TaskShuffleToNextVehicleSeat(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  useAlternateShuffle: number
): void;

/**
 * Gives a ped the task “vehicle add next destination”.
 *
 * Native `0x143AE814E2EDA7EB`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 */
declare function TaskVehicleAddNextDestination(
  this: void,
  vehicle: AmericasmEntity,
  coords: vector3
): void;

/**
 * Gives a ped the task “vehicle aim at position”.
 *
 * Native `0x07BB43F0BB83E161`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 */
declare function TaskVehicleAimAtCoord(this: void, ped: AmericasmEntity, coords: vector3): void;

/**
 * Gives a ped the task “vehicle aim at ped”.
 *
 * Native `0xD4F74F681BE77AA6`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 */
declare function TaskVehicleAimAtPed(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity
): void;

/**
 * Gives a ped the task “vehicle chase”.
 *
 * Native `0xFC9C4CACC3F7571C`.
 * @param driver The ped that drives.
 * @param targetEnt The target entity.
 * @param i2 Whole number. What it does is not known yet.
 */
declare function TaskVehicleChase(
  this: void,
  driver: AmericasmEntity,
  targetEnt: AmericasmEntity,
  i2: number
): void;

/**
 * Gives a ped the task “vehicle drive to position”.
 *
 * Native `0x9A6288581D5D55D0`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param speed How fast to move.
 * @param drivingStyle Driving behaviour, as bits.
 * @param vehicleModel The vehicle model. Takes a hash or a name.
 * @param drivingMode Driving behaviour, as bits.
 * @param stopRange How close counts as arrived, in metres.
 * @param straightLineDist Closer than this, go straight to the target.
 */
declare function TaskVehicleDriveToCoord(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  coords: vector3,
  speed: number,
  drivingStyle: number,
  vehicleModel: number | string,
  drivingMode: number,
  stopRange: number,
  straightLineDist: number
): void;

/**
 * Gives a ped the task “vehicle drive to position 2”.
 *
 * Native `0x04EFA25D0FEF70FE`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 * @param p5 Whole number. What it does is not known yet.
 * @param p6 Whole number. What it does is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Decimal number. What it does is not known yet.
 */
declare function TaskVehicleDriveToCoord_2(
  this: void,
  ped: AmericasmEntity,
  vec1: vector3,
  p4: number,
  p5: number,
  p6: number,
  p7: number,
  p8: number
): void;

/**
 * Gives a ped the task “vehicle drive to destination”.
 *
 * Native `0xEBCABA7C80DBE5F2`.
 * @param driver The ped that drives.
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param speed How fast to move.
 * @param drivingFlags Driving behaviour. Takes a hash or a name.
 * @param p7 Whole number. What it does is not known yet.
 * @param stoppingRange1 How close counts as arrived, in metres.
 * @param stoppingRange2 Second arrival distance, in metres.
 * @param b8 `true` or `false`. What it does is not known yet.
 * @param p10 `true` or `false`. What it does is not known yet.
 */
declare function TaskVehicleDriveToDestination(
  this: void,
  driver: AmericasmEntity,
  vehicle: AmericasmEntity,
  coords: vector3,
  speed: number,
  drivingFlags: number | string,
  p7: number,
  stoppingRange1: number,
  stoppingRange2: number,
  b8: boolean,
  p10: boolean
): void;

/**
 * Gives a ped the task “vehicle drive to destination 2”.
 *
 * Native `0x2C331D45C6EF8C46`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param speed How fast to move.
 * @param p5 What it selects is not known yet. Takes a hash or a name.
 * @param p6 Whole number. What it does is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Decimal number. What it does is not known yet.
 */
declare function TaskVehicleDriveToDestination_2(
  this: void,
  vehicle: AmericasmEntity,
  coords: vector3,
  speed: number,
  p5: number | string,
  p6: number,
  p7: number,
  p8: number
): void;

/**
 * Gives a ped the task “vehicle drive to point 2”.
 *
 * Native `0xE17418369ADB5767`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param p4 Decimal number. What it does is not known yet.
 * @param p5 Decimal number. What it does is not known yet.
 * @param p6 What it selects is not known yet. Takes a hash or a name.
 */
declare function TaskVehicleDriveToPoint_2(
  this: void,
  vehicle: AmericasmEntity,
  coords: vector3,
  p4: number,
  p5: number,
  p6: number | string
): void;

/**
 * Gives a ped the task “vehicle drive wander”.
 *
 * Native `0x62CC82FFB7FEBD6A`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param speed How fast to move.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param b4 `true` or `false`. What it does is not known yet.
 */
declare function TaskVehicleDriveWander(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  speed: number,
  drivingStyle: number | string,
  b4: boolean
): void;

/**
 * Gives a ped the task “vehicle escort”.
 *
 * Native `0xA0CFDBFFF0591B48`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param targetVehicle The target vehicle.
 * @param drivingStyle Driving behaviour, as bits.
 * @param minDistance Smallest distance in metres.
 * @param minHeightAboveTerrain The min height above terrain. Takes a hash or a name.
 * @param noRoadsDistance Closer than this, the driver may leave the roads.
 */
declare function TaskVehicleEscort(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  drivingStyle: number,
  minDistance: number,
  minHeightAboveTerrain: number | string,
  noRoadsDistance: number
): void;

/**
 * Gives a ped the task “vehicle follow”.
 *
 * Native `0xF9D91C4903ABA560`.
 * @param driver The ped that drives.
 * @param vehicle The vehicle.
 * @param targetEntity The target entity.
 * @param speed How fast to move.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param minDistance The min distance.
 * @param b6 `true` or `false`. What it does is not known yet.
 */
declare function TaskVehicleFollow(
  this: void,
  driver: AmericasmEntity,
  vehicle: AmericasmEntity,
  targetEntity: AmericasmEntity,
  speed: number,
  drivingStyle: number | string,
  minDistance: number,
  b6: boolean
): void;

/**
 * Gives a ped the task “vehicle goto navmesh”.
 *
 * Native `0xC3101D11E6A5114E`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param speed How fast to move.
 * @param behaviorFlag The behaviour flag. Takes a hash or a name.
 * @param stoppingRange How close counts as arrived, in metres.
 */
declare function TaskVehicleGotoNavmesh(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  coords: vector3,
  speed: number,
  behaviorFlag: number | string,
  stoppingRange: number
): void;

/**
 * Gives a ped the task “vehicle mission”.
 *
 * Native `0x10C943219A6BD81F`.
 * @param driver The ped that drives.
 * @param vehicle The vehicle.
 * @param vehicleTarget The target vehicle.
 * @param missionType Which vehicle mission to run.
 * @param cruiseSpeed The driving speed to keep.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param targetReached How close counts as arrived, in metres.
 * @param straightLineDistance Closer than this, go straight to the target.
 * @param driveAgainstTraffic `true` to allow driving against traffic.
 */
declare function TaskVehicleMission(
  this: void,
  driver: AmericasmEntity,
  vehicle: AmericasmEntity,
  vehicleTarget: AmericasmEntity,
  missionType: number,
  cruiseSpeed: number,
  drivingStyle: number | string,
  targetReached: number,
  straightLineDistance: number,
  driveAgainstTraffic: boolean
): void;

/**
 * Gives a ped the task “vehicle mission coors target”.
 *
 * Native `0x88CE073C0F50DF55`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param mission Which vehicle mission to run.
 * @param cruiseSpeed The driving speed to keep.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param targetReached How close counts as arrived, in metres.
 * @param straightLineDistance Closer than this, go straight to the target.
 * @param driveAgainstTraffic `true` to allow driving against traffic.
 */
declare function TaskVehicleMissionCoorsTarget(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  coords: vector3,
  mission: number,
  cruiseSpeed: number,
  drivingStyle: number | string,
  targetReached: number,
  straightLineDistance: number,
  driveAgainstTraffic: boolean
): void;

/**
 * Gives a ped the task “vehicle mission ped target”.
 *
 * Native `0x0EA29A856BABAD72`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param pedTarget The target ped.
 * @param missionType Which vehicle mission to run.
 * @param maxSpeed Highest speed.
 * @param drivingStyle Driving behaviour. Takes a hash or a name.
 * @param minDistance Smallest distance in metres.
 * @param straightLineDistance Closer than this, go straight to the target.
 * @param driveAgainstTraffic `true` to allow driving against traffic.
 */
declare function TaskVehicleMissionPedTarget(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  pedTarget: AmericasmEntity,
  missionType: number,
  maxSpeed: number,
  drivingStyle: number | string,
  minDistance: number,
  straightLineDistance: number,
  driveAgainstTraffic: boolean
): void;

/**
 * Gives a ped the task “vehicle park”.
 *
 * Native `0x9715C8B1F0C1CB16`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param coords Position in the world.
 * @param heading Direction in degrees.
 * @param mode Which mode to use.
 * @param radius Radius in metres.
 * @param keepEngineOn `true` to leave the engine running.
 */
declare function TaskVehiclePark(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  coords: vector3,
  heading: number,
  mode: number,
  radius: number,
  keepEngineOn: boolean
): void;

/**
 * Gives a ped the task “vehicle shoot at position”.
 *
 * Native `0x2C636492AE6F8691`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param fireTolerance How far off target the aim may be when shooting.
 */
declare function TaskVehicleShootAtCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  fireTolerance: number
): void;

/**
 * Gives a ped the task “vehicle shoot at ped”.
 *
 * Native `0x778DEB27EF54EF84`.
 * @param ped The ped (a person or animal).
 * @param target The target: handle of a ped.
 * @param fireTolerance How far off target the aim may be when shooting.
 */
declare function TaskVehicleShootAtPed(
  this: void,
  ped: AmericasmEntity,
  target: AmericasmEntity,
  fireTolerance: number
): void;

/**
 * Gives a ped the task “vehicle temp action”.
 *
 * Native `0x4CC61ED63BD62311`.
 * @param driver The ped that drives.
 * @param vehicle The vehicle.
 * @param action Id of the action.
 * @param time The time.
 */
declare function TaskVehicleTempAction(
  this: void,
  driver: AmericasmEntity,
  vehicle: AmericasmEntity,
  action: number,
  time: number
): void;

/**
 * Gives a ped the task “warp ped into vehicle”.
 *
 * Native `0xEE3A097B6582F6EB`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param seat Index of the vehicle seat.
 */
declare function TaskWarpPedIntoVehicle(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  seat: number
): void;

/**
 * Track vehicle visibility.
 *
 * Native `0x868063AAEC38E430`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function TrackVehicleVisibility(this: void, vehicle: AmericasmEntity): void;

/**
 * Trigger train whistle.
 *
 * Native `0x9CA33D4D301EDD13`. Its name is unconfirmed.
 * @param train The train: handle of a vehicle.
 * @param whistleSequence The whistle sequence.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function TriggerTrainWhistle(
  this: void,
  train: AmericasmEntity,
  whistleSequence: number,
  p2: boolean,
  p3: boolean
): void;

/**
 * Vehicle waypoint playback get is paused.
 *
 * Native `0xE74F4F76B292CF54`.
 * @param vehicle The vehicle.
 */
declare function VehicleWaypointPlaybackGetIsPaused(this: void, vehicle: AmericasmEntity): boolean;

/**
 * Vehicle waypoint playback override speed.
 *
 * Native `0x1F5BCE28EDE0FA6C`.
 * @param vehicle The vehicle.
 * @param speed How fast to move.
 */
declare function VehicleWaypointPlaybackOverrideSpeed(
  this: void,
  vehicle: AmericasmEntity,
  speed: number
): void;

/**
 * Vehicle waypoint playback pause.
 *
 * Native `0x8C99943A75B1953C`.
 * @param vehicle The vehicle.
 */
declare function VehicleWaypointPlaybackPause(this: void, vehicle: AmericasmEntity): void;

/**
 * Vehicle waypoint playback resume.
 *
 * Native `0x87C62B6D23FB0355`.
 * @param vehicle The vehicle.
 */
declare function VehicleWaypointPlaybackResume(this: void, vehicle: AmericasmEntity): void;

/**
 * Vehicle waypoint playback use default speed.
 *
 * Native `0x2D7B769CA314DA58`.
 * @param vehicle The vehicle.
 */
declare function VehicleWaypointPlaybackUseDefaultSpeed(this: void, vehicle: AmericasmEntity): void;

/**
 * Create ped inside vehicle async.
 *
 * Native `0xC66E5C39D8F38065`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 Whole number. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePedInsideVehicleAsync(
  this: void,
  vehicle: AmericasmEntity,
  p1: number,
  p2: number,
  p3: boolean,
  p4: boolean,
  p5: boolean,
  cancellationToken: unknown,
  taskType: number
): number;

/**
 * Gets the players last vehicle b.
 *
 * Native `0x4696A1E656B0C1F5`.
 * @returns Handle of an entity.
 */
declare function ViGetPlayersLastVehicleB(this: void): AmericasmEntity;

/**
 * Gets the script vehicle by name.
 *
 * Native `0xEB4FCC8E8A932C82`.
 * @param nameHash The name. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function ViGetScriptVehicleByName(this: void, nameHash: number | string): AmericasmEntity;

/**
 * Sets the script vehicle by name.
 *
 * Native `0x926D3FF8C25A2A61`. Its name is unconfirmed.
 * @param nameHash The name. Takes a hash or a name.
 * @param vehicle The vehicle.
 */
declare function ViSetScriptVehicleByName(
  this: void,
  nameHash: number | string,
  vehicle: AmericasmEntity
): boolean;

/**
 * Warp ped out of vehicle.
 *
 * Native `0x44C88ED01F49E127`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function WarpPedOutOfVehicle(this: void, ped: AmericasmEntity): void;

/**
 * Wash decals from vehicle.
 *
 * Native `0x4DBA312A4981EA48`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function WashDecalsFromVehicle(this: void, vehicle: AmericasmEntity, p1: number): void;

// Weapons

/**
 * Gets the ammo recommended type for weapon.
 *
 * Native `0x70CEED7D1368EFE5`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_smg_machine_default`.
 */
declare function GetAmmoRecommendedTypeForWeapon(this: void, weaponHash: number | string): number;

/**
 * Gets the position of projectile type within distance.
 *
 * Native `0x97EFAD2028C369F5`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name.
 * @param distance Distance in metres.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param mustBeOwnedByThisPed `true` to count only those that belong to this ped.
 * @returns coords: The position.
 */
declare function GetCoordsOfProjectileTypeWithinDistance(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  distance: number,
  p4: boolean,
  mustBeOwnedByThisPed: boolean
): LuaMultiReturn<[result: boolean, coords: vector3]>;

/**
 * Gets the default unarmed weapon hash.
 *
 * Native `0x12D191DEF700EF66`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetDefaultUnarmedWeaponHash(this: void, ped: AmericasmEntity): number;

/**
 * Gets the max ammo.
 *
 * Native `0x85DF36CC23E9EDD3`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_thrown_bomb_default`, `weaponspec_thrown_grenade_default`,
 * `weaponspec_thrown_molotov_default`.
 * @returns ammo: Number of rounds.
 */
declare function GetMaxAmmo(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string
): LuaMultiReturn<[result: boolean, ammo: number]>;

/**
 * Gets the max ammo in clip.
 *
 * Native `0x15769D055C723003`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_smg_machine_default`, `weaponspec_smg_combatpdw_default`.
 */
declare function GetMaxAmmoInClip(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string
): number;

/**
 * Gets the task combat ready to shoot.
 *
 * Native `0xE26C9985A159AA0F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetTaskCombatReadyToShoot(this: void, ped: AmericasmEntity): boolean;

/**
 * Gets the weapon object tint index.
 *
 * Native `0xCBF8B37FBB89EB79`. Its name is unconfirmed.
 * @param weapon The weapon: handle of an object.
 */
declare function GetWeaponObjectTintIndex(this: void, weapon: AmericasmEntity): number;

/**
 * Is projectile in area? Returns `true` or `false`.
 *
 * Native `0x020376BEFA4FF9E1`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param ownedByPlayer `true` to count only those from a player.
 */
declare function IsProjectileInArea(
  this: void,
  vec0: vector3,
  vec1: vector3,
  ownedByPlayer: boolean
): boolean;

/**
 * Is projectile type in area? Returns `true` or `false`.
 *
 * Native `0x1EBDCA38FB69A046`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param weaponType The weapon. Takes a hash or a name.
 * @param isPlayer `true` to count only those from a player.
 */
declare function IsProjectileTypeInArea(
  this: void,
  vec0: vector3,
  vec1: vector3,
  weaponType: number | string,
  isPlayer: boolean
): boolean;

/**
 * Is projectile type within distance? Returns `true` or `false`.
 *
 * Native `0x26129B3B0AE36455`.
 * @param coords Position in the world.
 * @param projectileHash The projectile's weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_thrown_grenade_default`, `weaponspec_launched_rpg_default`,
 * `weaponspec_launched_rpg_homing`.
 * @param radius Radius in metres.
 * @param ownedByPlayer `true` to count only those from a player.
 */
declare function IsProjectileTypeWithinDistance(
  this: void,
  coords: vector3,
  projectileHash: number | string,
  radius: number,
  ownedByPlayer: boolean
): boolean;

/**
 * Is weapon a gun? Returns `true` or `false`.
 *
 * Native `0x114246A28FA41D68`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponAGun(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon binoculars? Returns `true` or `false`.
 *
 * Native `0x895EAD2037ACDCF1`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponBinoculars(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon kit? Returns `true` or `false`.
 *
 * Native `0x57AB07049545284F`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponKit(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon kit 2? Returns `true` or `false`.
 *
 * Native `0x6B750F9DB61BFB7C`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponKit_2(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon knife? Returns `true` or `false`.
 *
 * Native `0x936EE6A686D1C108`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponKnife(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon melee weapon? Returns `true` or `false`.
 *
 * Native `0x2BDFBF256A6C7C23`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponMeleeWeapon(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon one handed? Returns `true` or `false`.
 *
 * Native `0x478505F826AA011B`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponOneHanded(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon pistol? Returns `true` or `false`.
 *
 * Native `0xCE1125492239B0A1`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponPistol(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon repeater? Returns `true` or `false`.
 *
 * Native `0x4FF564622CF523FA`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponRepeater(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon revolver? Returns `true` or `false`.
 *
 * Native `0xA57DCD443DED0E2F`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponRevolver(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon rifle? Returns `true` or `false`.
 *
 * Native `0x81403BDFF57DCE84`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponRifle(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon shotgun? Returns `true` or `false`.
 *
 * Native `0xB1316A2A38AC79E8`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponShotgun(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon silent? Returns `true` or `false`.
 *
 * Native `0xF5C837D4A7F62435`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponSilent(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon sniper? Returns `true` or `false`.
 *
 * Native `0x7BFB8D1A95299AB7`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponSniper(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon throwable? Returns `true` or `false`.
 *
 * Native `0xED257DEECF183E94`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponThrowable(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon two handed? Returns `true` or `false`.
 *
 * Native `0x130C62FEFAA9162D`. Its name is unconfirmed.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponTwoHanded(this: void, weaponHash: number | string): boolean;

/**
 * Is weapon valid? Returns `true` or `false`.
 *
 * Native `0xA30CCB4C6C838EE9`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function IsWeaponValid(this: void, weaponHash: number | string): boolean;

/**
 * Reset AI melee weapon damage modifier.
 *
 * Native `0x2E29C3C0B91A9583`.
 */
declare function ResetAiMeleeWeaponDamageModifier(this: void): void;

/**
 * Reset AI weapon damage modifier.
 *
 * Native `0xE6FAEF125DAE0161`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function ResetAiWeaponDamageModifier(this: void, ped: AmericasmEntity): void;

/**
 * Sets the AI melee weapon damage modifier.
 *
 * Native `0x22BE8DAB99B9F212`.
 * @param modifier Factor: 1.0 changes nothing.
 */
declare function SetAiMeleeWeaponDamageModifier(this: void, modifier: number): void;

/**
 * Sets the AI weapon damage modifier.
 *
 * Native `0x102CF7460E47B459`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function SetAiWeaponDamageModifier(this: void, ped: AmericasmEntity): void;

/**
 * Sets the allow any weapon drop.
 *
 * Native `0x9827464987FCF387`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetAllowAnyWeaponDrop(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ammo in clip.
 *
 * Native `0x29A34B68232D56CB`.
 * @param ped The ped (a person or animal).
 * @param weaponHash The weapon. Takes a hash or a name.
 * @param ammo Number of rounds.
 */
declare function SetAmmoInClip(
  this: void,
  ped: AmericasmEntity,
  weaponHash: number | string,
  ammo: number
): boolean;

/**
 * Sets the mounted weapon target.
 *
 * Native `0xD392D44633276DE6`.
 * @param shootingPed The ped that shoots.
 * @param targetPed The target ped.
 * @param targetVehicle The target vehicle.
 * @param coords Position in the world.
 */
declare function SetMountedWeaponTarget(
  this: void,
  shootingPed: AmericasmEntity,
  targetPed: AmericasmEntity,
  targetVehicle: AmericasmEntity,
  coords: vector3
): void;

/**
 * Shoot single bullet between position.
 *
 * Native `0x389F90D37989AB34`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param damage Amount of damage.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_sniper_service_default`, `weaponspec_pistol_polymer_default`,
 * `weaponspec_sniper_hunter_default`.
 * @param ownerPed The ped that counts as the shooter.
 * @param isInvisible `true` to hide the effect.
 * @param speed How fast to move.
 * @param p13 `true` or `false`. What it does is not known yet.
 */
declare function ShootSingleBulletBetweenCoords(
  this: void,
  vec0: vector3,
  vec1: vector3,
  damage: number,
  p7: boolean,
  weaponHash: number | string,
  ownerPed: AmericasmEntity,
  isInvisible: boolean,
  speed: number,
  p13: boolean
): void;

/**
 * Shoot single bullet between position ignore entity.
 *
 * Native `0xF485D0741C588BD1`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param damage Amount of damage.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_pistol_polymer_default`.
 * @param ownerPed The ped that counts as the shooter.
 * @param isAudible `true` to play the sound.
 * @param f7 Decimal number. What it does is not known yet.
 * @param isInvisible `true` to hide the effect.
 * @param entity The entity: a ped, vehicle or object.
 * @param p14 Handle of an entity. Its role is not known yet.
 */
declare function ShootSingleBulletBetweenCoordsIgnoreEntity(
  this: void,
  vec0: vector3,
  vec1: vector3,
  damage: number,
  p7: boolean,
  weaponHash: number | string,
  ownerPed: AmericasmEntity,
  isAudible: boolean,
  f7: number,
  isInvisible: boolean,
  entity: AmericasmEntity,
  p14: AmericasmEntity
): void;

/**
 * Shoot single bullet between position ignore entity new.
 *
 * Native `0x8BF8F9B5401A8A91`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param damage Amount of damage.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param weaponHash The weapon. Takes a hash or a name. The game's scripts use
 * `weaponspec_sniper_heavy_default`.
 * @param ownerPed The ped that counts as the shooter.
 * @param isInvisible `true` to hide the effect.
 * @param speed How fast to move.
 * @param entity The entity: a ped, vehicle or object.
 * @param p14 `true` or `false`. What it does is not known yet.
 * @param p15 `true` or `false`. What it does is not known yet.
 * @param p17 `true` or `false`. What it does is not known yet.
 * @param p20 Handle of an entity. Its role is not known yet.
 */
declare function ShootSingleBulletBetweenCoordsIgnoreEntityNew(
  this: void,
  vec0: vector3,
  vec1: vector3,
  damage: number,
  p7: boolean,
  weaponHash: number | string,
  ownerPed: AmericasmEntity,
  isInvisible: boolean,
  speed: number,
  entity: AmericasmEntity,
  p14: boolean,
  p15: boolean,
  p17: boolean,
  p20: AmericasmEntity
): void;

/**
 * Shoot trigger at position.
 *
 * Native `0xEAAB194FB3A80D82`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param p5 Decimal number. What it does is not known yet.
 * @param p6 Whole number. What it does is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @returns Handle of an entity.
 */
declare function ShootTriggerAtCoords(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  p4: boolean,
  p5: number,
  p6: number,
  p7: number
): AmericasmEntity;

/**
 * Gives a ped the task “reload weapon”.
 *
 * Native `0xA94632D29D2D6E90`.
 * @param ped The ped (a person or animal).
 * @param drawWeapon `true` to draw the weapon.
 */
declare function TaskReloadWeapon(this: void, ped: AmericasmEntity, drawWeapon: boolean): void;

// World

/**
 * Add dispatch spawn blocking area.
 *
 * Native `0xF7BDEBD95D2A5D9D`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function AddDispatchSpawnBlockingArea(this: void, volume: number): number;

/**
 * Add explosion.
 *
 * Native `0x6256DACF8290A709`.
 * @param coords Position in the world.
 * @param explosionType Which kind of explosion to use.
 * @param damageScale Factor: 1.0 changes nothing.
 * @param isAudible `true` to play the sound.
 * @param isInvisible `true` to hide the effect.
 * @param cameraShake How strong the camera shake is.
 */
declare function AddExplosion(
  this: void,
  coords: vector3,
  explosionType: number,
  damageScale: number,
  isAudible: boolean,
  isInvisible: boolean,
  cameraShake: number
): void;

/**
 * Add explosion with user vfx.
 *
 * Native `0xC5985661AC45DA60`.
 * @param coords Position in the world.
 * @param explosionType Which kind of explosion to use.
 * @param explosionFx The effect. Takes a hash or a name.
 * @param damageScale Factor: 1.0 changes nothing.
 * @param isAudible `true` to play the sound.
 * @param isInvisible `true` to hide the effect.
 * @param cameraShake How strong the camera shake is.
 */
declare function AddExplosionWithUserVfx(
  this: void,
  coords: vector3,
  explosionType: number,
  explosionFx: number | string,
  damageScale: number,
  isAudible: boolean,
  isInvisible: boolean,
  cameraShake: number
): void;

/**
 * Add to clock time.
 *
 * Native `0x88FE2CC95483DAE3`.
 * @param hours Hours to add.
 * @param minutes Minutes to add.
 * @param seconds Number of seconds.
 */
declare function AddToClockTime(this: void, hours: number, minutes: number, seconds: number): void;

/**
 * Add veg modifier zone.
 *
 * Native `0xE17466CC42CCDBD7`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param p1 Whole number. What it does is not known yet.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function AddVegModifierZone(
  this: void,
  volume: number,
  p1: number,
  flags: number,
  entity: AmericasmEntity
): number;

/**
 * Advance clock time to.
 *
 * Native `0x1772F4E2FE7B8AF5`.
 * @param hour Hour, 0 to 23.
 * @param minute Minute, 0 to 59.
 * @param second Second, 0 to 59.
 */
declare function AdvanceClockTimeTo(this: void, hour: number, minute: number, second: number): void;

/**
 * Apply preset to script area.
 *
 * Native `0xD83ECC83805F6A82`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param hash1 What it selects is not known yet. Takes a hash or a name.
 */
declare function ApplyPresetToScriptArea(this: void, i0: number, hash1: number | string): boolean;

/**
 * Clear area.
 *
 * Native `0x15882A4EC477D569`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function ClearArea(this: void, coords: vector3, radius: number, flag: number): void;

/**
 * Clear HD area.
 *
 * Native `0xB1AD8D7227C4DDBC`.
 */
declare function ClearHdArea(this: void): void;

/**
 * Clear override weather.
 *
 * Native `0x9001C33C7F5C670E`.
 */
declare function ClearOverrideWeather(this: void): void;

/**
 * Clear volume area.
 *
 * Native `0xC681A377D032AD75`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param flag Which flag or flags to use. The values are not documented yet.
 */
declare function ClearVolumeArea(this: void, volume: number, flag: number): void;

/**
 * Clear weather type persist.
 *
 * Native `0xECE1B51627A201A3`.
 */
declare function ClearWeatherTypePersist(this: void): void;

/**
 * Data binding: add data container from path by hash.
 *
 * Native `0x8717141B28246B54`. Its name is unconfirmed.
 * @param p0 Text. What it is used for is not known yet.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 */
declare function DatabindingAddDataContainerFromPathByHash(
  this: void,
  p0: string,
  p1: number | string
): number;

/**
 * Decor set time.
 *
 * Native `0xD7B73299BFA908E6`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 * @param timestamp The time to store.
 */
declare function DecorSetTime(
  this: void,
  entity: AmericasmEntity,
  propertyName: number,
  timestamp: number
): boolean;

/**
 * Disable ambient road population.
 *
 * Native `0x577DA37A39233D5C`.
 * @param b0 `true` or `false`. What it does is not known yet.
 * @param unk `true` or `false`. What it does is not known yet.
 */
declare function DisableAmbientRoadPopulation(this: void, b0: boolean, unk: boolean): void;

/**
 * Enable ambient road population.
 *
 * Native `0x1ADD715E436F420B`.
 */
declare function EnableAmbientRoadPopulation(this: void): void;

/**
 * Event get time since event.
 *
 * Native `0x916B012A395823AB`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param eventType The event type. Takes a hash or a name.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function EventGetTimeSinceEvent(
  this: void,
  entity: AmericasmEntity,
  eventType: number | string,
  p2: number,
  p3: number
): number;

/**
 * Find script area at position.
 *
 * Native `0xD502D51366AA74F3`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 */
declare function FindScriptAreaAtCoords(this: void, vec0: vector3): number;

/**
 * Gets the bink movie time.
 *
 * Native `0xCACA84DF879BF2D4`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function GetBinkMovieTime(this: void, i0: number): number;

/**
 * Gets the bounding radius of script area.
 *
 * Native `0x8F093A0F13461EC2`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function GetBoundingRadiusOfScriptArea(this: void, i0: number): number;

/**
 * Gets the clock day of month.
 *
 * Native `0x3ABB7F5A20D02869`.
 */
declare function GetClockDayOfMonth(this: void): number;

/**
 * Gets the clock day of week.
 *
 * Native `0x804CFF89B22FD2B3`.
 */
declare function GetClockDayOfWeek(this: void): number;

/**
 * Gets the clock hours.
 *
 * Native `0x3D4E6E6637D30DF7`.
 */
declare function GetClockHours(this: void): number;

/**
 * Gets the clock minutes.
 *
 * Native `0x47DC2440B1E9DDCE`.
 */
declare function GetClockMinutes(this: void): number;

/**
 * Gets the clock month.
 *
 * Native `0x86154E53D2BB1703`.
 */
declare function GetClockMonth(this: void): number;

/**
 * Gets the clock seconds.
 *
 * Native `0x9D4A0F7F49EFE541`.
 */
declare function GetClockSeconds(this: void): number;

/**
 * Gets the clock year.
 *
 * Native `0x73B5B7451EC9235D`.
 */
declare function GetClockYear(this: void): number;

/**
 * Gets the closest fire pos.
 *
 * Native `0x80BB7D9E49B9049A`.
 * @param coords Position in the world.
 * @returns position: The position.
 */
declare function GetClosestFirePos(
  this: void,
  coords: vector3
): LuaMultiReturn<[result: boolean, position: vector3]>;

/**
 * Gets the curr weather state.
 *
 * Native `0xCBD0EB0DF539864D`.
 * @returns weatherType1: The main weather type. weatherType2: The weather type that is mixed in.
 * percentWeather2: How much of the second weather type is mixed in.
 */
declare function GetCurrWeatherState(
  this: void
): LuaMultiReturn<[weatherType1: number, weatherType2: number, percentWeather2: vector3]>;

/**
 * Gets the forced weather.
 *
 * Native `0x0A2C87B322A9F541`. Its name is unconfirmed.
 * @returns weather: The weather. p1: Whole number. Its meaning is not known yet.
 */
declare function GetForcedWeather(this: void): LuaMultiReturn<[weather: number, p1: number]>;

/**
 * Gets the ground z and material for 3d position.
 *
 * Native `0x004F7197441A49C1`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param i2 Whole number. What it does is not known yet.
 * @param entity The entity: a ped, vehicle or object.
 * @returns materialHash: The material.
 */
declare function GetGroundZAndMaterialFor_3dCoord(
  this: void,
  coords: vector3,
  flags: number,
  i2: number,
  entity: AmericasmEntity
): LuaMultiReturn<[result: boolean, materialHash: vector3]>;

/**
 * Gets the ground z and normal for 3d position.
 *
 * Native `0x9CE61954D5D63565`.
 * @param coords Position in the world.
 * @returns groundZ: Vector. Its meaning is not known yet. normal: Direction the surface faces.
 */
declare function GetGroundZAndNormalFor_3dCoord(
  this: void,
  coords: vector3
): LuaMultiReturn<[result: boolean, groundZ: vector3, normal: vector3]>;

/**
 * Gets the next weather type hash name.
 *
 * Native `0x09D5557CAEFDE2C9`.
 */
declare function GetNextWeatherTypeHashName(this: void): number;

/**
 * Gets the position by side of road.
 *
 * Native `0x737FF61BE90B904E`.
 * @param coords Position in the world.
 * @param p3 Whole number. What it does is not known yet.
 * @returns position: The position.
 */
declare function GetPositionBySideOfRoad(
  this: void,
  coords: vector3,
  p3: number
): LuaMultiReturn<[result: boolean, position: vector3]>;

/**
 * Gets the posix time.
 *
 * Native `0x587B1BAA6FCC752B`.
 * @param entity The entity: a ped, vehicle or object.
 * @returns month: The month. day: The day. hour: The hour. minute: The minute.
 */
declare function GetPosixTime(
  this: void,
  entity: AmericasmEntity
): LuaMultiReturn<[month: number, day: number, hour: number, minute: number]>;

/**
 * Gets the prev weather type hash name.
 *
 * Native `0x4358CD16B414BD51`.
 */
declare function GetPrevWeatherTypeHashName(this: void): number;

/**
 * Gets the rain level.
 *
 * Native `0x3ECFDDB46CE4A0B3`.
 */
declare function GetRainLevel(this: void): number;

/**
 * Gets the real world time.
 *
 * Native `0x7F4740FDD1FC90FB`.
 */
declare function GetRealWorldTime(this: void): number;

/**
 * Gets the script area name hash.
 *
 * Native `0x17FA81CF6B917402`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 */
declare function GetScriptAreaNameHash(this: void, volumeId: number): number;

/**
 * Gets the script time within frame in microseconds.
 *
 * Native `0x3A7999839CDE6897`.
 */
declare function GetScriptTimeWithinFrameInMicroseconds(this: void): number;

/**
 * Gets the spawn data for road node.
 *
 * Native `0xA4747B395C86E46E`. Its name is unconfirmed.
 * @param nodeId Id of the road node.
 * @param coords Position in the world.
 * @returns coords2: The position. heading: Direction in degrees.
 */
declare function GetSpawnDataForRoadNode(
  this: void,
  nodeId: number,
  coords: vector3
): LuaMultiReturn<[coords2: vector3, heading: number]>;

/**
 * Gets the system time.
 *
 * Native `0xE81CA5834180DDAB`.
 */
declare function GetSystemTime(this: void): number;

/**
 * Gets the system time step.
 *
 * Native `0x51C501E3C0CE8D01`.
 */
declare function GetSystemTimeStep(this: void): number;

/**
 * Gets the time difference.
 *
 * Native `0xE2B9000F5D3903FC`.
 * @param timeA First time value.
 * @param timeB Second time value.
 */
declare function GetTimeDifference(this: void, timeA: number, timeB: number): number;

/**
 * Gets the time since last seen by law.
 *
 * Native `0xE206F7AA8E825DD7`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet. The game's scripts pass the hash of `LAW`.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function GetTimeSinceLastSeenByLaw(
  this: void,
  player: AmericasmEntity,
  i1: number,
  b2: boolean
): number;

/**
 * Gets the water height.
 *
 * Native `0xD77EC09603574DC0`.
 * @param coords Position in the world.
 * @returns height: The height.
 */
declare function GetWaterHeight(
  this: void,
  coords: vector3
): LuaMultiReturn<[result: boolean, height: vector3]>;

/**
 * Gets the water height no waves.
 *
 * Native `0x5D9D3FC0230C96F5`.
 * @param coords Position in the world.
 * @returns height: The height.
 */
declare function GetWaterHeightNoWaves(
  this: void,
  coords: vector3
): LuaMultiReturn<[result: boolean, height: vector3]>;

/**
 * Gets the wind speed.
 *
 * Native `0xFBEEAF5B004818B1`.
 */
declare function GetWindSpeed(this: void): number;

/**
 * Has bullet impacted in area? Returns `true` or `false`.
 *
 * Native `0x30BEE7EB3EAC1A43`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param isPlayer `true` to count only those from a player.
 * @param isEntry `true` or `false` for the option “is entry”.
 */
declare function HasBulletImpactedInArea(
  this: void,
  coords: vector3,
  radius: number,
  isPlayer: boolean,
  isEntry: boolean
): boolean;

/**
 * Is bullet in area? Returns `true` or `false`.
 *
 * Native `0x788D286139AD02CF`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param ownedByPlayer `true` to count only those from a player.
 */
declare function IsBulletInArea(
  this: void,
  coords: vector3,
  radius: number,
  ownedByPlayer: boolean
): boolean;

/**
 * Is explosion active in area? Returns `true` or `false`.
 *
 * Native `0x4005500F26917D51`.
 * @param explosionType Which kind of explosion to use.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 */
declare function IsExplosionActiveInArea(
  this: void,
  explosionType: number,
  vec1: vector3,
  vec2: vector3
): boolean;

/**
 * Is explosion in area? Returns `true` or `false`.
 *
 * Native `0xEC5DA52C7C6E45BC`.
 * @param explosionType Which kind of explosion to use.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 */
declare function IsExplosionInArea(
  this: void,
  explosionType: number,
  vec1: vector3,
  vec2: vector3
): boolean;

/**
 * Is explosion in sphere? Returns `true` or `false`.
 *
 * Native `0x27D3446F29D227B9`.
 * @param explosionType Which kind of explosion to use.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function IsExplosionInSphere(
  this: void,
  explosionType: number,
  coords: vector3,
  radius: number
): boolean;

/**
 * Is explosion in volume? Returns `true` or `false`.
 *
 * Native `0x3036EF851DB7DD5B`. Its name is unconfirmed.
 * @param explosionType Which kind of explosion to use.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function IsExplosionInVolume(this: void, explosionType: number, volume: number): boolean;

/**
 * Is point in angled area? Returns `true` or `false`.
 *
 * Native `0x77C1B37ED58F4517`.
 * @param entity The entity: a ped, vehicle or object.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param width Width in metres.
 * @param debug `true` or `false` for the option “debug”.
 * @param includeZ `true` to check the height as well.
 */
declare function IsPointInAngledArea(
  this: void,
  entity: AmericasmEntity,
  vec1: vector3,
  vec2: vector3,
  width: number,
  debug: boolean,
  includeZ: boolean
): boolean;

/**
 * Is point on road? Returns `true` or `false`.
 *
 * Native `0x03AC94F6EDA40B54`.
 * @param coords Position in the world.
 * @param vehicle The vehicle.
 */
declare function IsPointOnRoad(this: void, coords: vector3, vehicle: AmericasmEntity): boolean;

/**
 * Pause clock.
 *
 * Native `0x6D40C881B2E5A6F3`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 * @param unused Has no known effect.
 */
declare function PauseClock(this: void, toggle: boolean, unused: boolean): void;

/**
 * Register hated targets in area.
 *
 * Native `0x5C7123A3278C9102`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param b3 `true` or `false`. What it does is not known yet.
 */
declare function RegisterHatedTargetsInArea(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number,
  b3: boolean
): void;

/**
 * Remove dispatch spawn blocking area.
 *
 * Native `0x797223A4B608AE09`.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function RemoveDispatchSpawnBlockingArea(this: void, p0: number): void;

/**
 * Remove script fire position.
 *
 * Native `0x35DECF1A3B15507B`. Its name is unconfirmed.
 */
declare function RemoveScriptFirePosition(this: void): void;

/**
 * Sets the ambient zone state.
 *
 * Native `0xAFF7A1B9425F81A6`.
 * @param zoneName The zone name. Takes a number: a text name becomes 0.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetAmbientZoneState(this: void, zoneName: number, p1: boolean, p2: boolean): void;

/**
 * Sets the bink movie time.
 *
 * Native `0x68E60CFD8037E898`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetBinkMovieTime(this: void, i0: number, f1: number): void;

/**
 * Sets the can adjust ground clearance.
 *
 * Native `0x12BF570B582320B2`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetCanAdjustGroundClearance(
  this: void,
  vehicle: AmericasmEntity,
  p1: boolean
): void;

/**
 * Sets the clock date.
 *
 * Native `0xA9D6BE1DFD52CF6D`.
 * @param day Day of the month.
 * @param month The month.
 * @param year The year.
 */
declare function SetClockDate(this: void, day: number, month: number, year: number): void;

/**
 * Sets the clock time.
 *
 * Native `0x04D21127C5AD3A60`.
 * @param hour Hour, 0 to 23.
 * @param minute Minute, 0 to 59.
 * @param second Second, 0 to 59.
 * @param notify `true` or `false` for the option “notify”.
 */
declare function SetClockTime(
  this: void,
  hour: number,
  minute: number,
  second: number,
  notify: boolean
): void;

/**
 * Sets the curr weather state.
 *
 * Native `0x5E2192A205C1C357`.
 * @param weatherType1 The weather type. Takes a hash or a name.
 * @param weatherType2 The weather type to mix in. Takes a hash or a name.
 * @param percentWeather2 How much of the second weather type is mixed in.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetCurrWeatherState(
  this: void,
  weatherType1: number | string,
  weatherType2: number | string,
  percentWeather2: number,
  enabled: boolean
): void;

/**
 * Sets the HD area.
 *
 * Native `0x05CA34B247746FA5`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function SetHdArea(this: void, coords: vector3, radius: number): void;

/**
 * Sets the rain.
 *
 * Native `0xD97CF029E6C203FA`.
 * @param intensity How strong the effect is.
 */
declare function SetRain(this: void, intensity: number): void;

/**
 * Sets the random weather type.
 *
 * Native `0x1354C38D91A58041`.
 * @param p0 `true` or `false`. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetRandomWeatherType(this: void, p0: boolean, p1: boolean): void;

/**
 * Sets the time scale.
 *
 * Native `0xAF7AB7A9697D509F`.
 * @param timeScale Game speed: 1.0 is normal, lower is slow motion.
 */
declare function SetTimeScale(this: void, timeScale: number): void;

/**
 * Sets the weather type.
 *
 * Native `0x01F6A4A5A6E8B0E5`.
 * @param weatherType The weather type. Takes a hash or a name. The game's scripts use `am_clear`,
 * `sunny`, `am_sunny`.
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 * @param transition The database calls this “transition”, but the game reads `true` or `false`.
 * Check it before you rely on it.
 * @param transitionTime How long the change takes.
 * @param arg5 `true` or `false`. What it does is not known yet.
 * @param arg6 `true` or `false`. What it does is not known yet.
 */
declare function SetWeatherType(
  this: void,
  weatherType: number | string,
  arg1: boolean,
  arg2: boolean,
  transition: boolean,
  transitionTime: number,
  arg5: boolean,
  arg6: boolean
): void;

/**
 * Sets the weather type frozen.
 *
 * Native `0x247EEB5028B53208`. Its name is unconfirmed.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetWeatherTypeFrozen(this: void, toggle: boolean): void;

/**
 * Sets the wind direction.
 *
 * Native `0xA0A82DD5D52BBF6E`. Its name is unconfirmed.
 * @param direction The direction.
 */
declare function SetWindDirection(this: void, direction: number): void;

/**
 * Sets the wind speed.
 *
 * Native `0x23FB56602FF3D27D`.
 * @param speed How fast to move.
 */
declare function SetWindSpeed(this: void, speed: number): void;

/**
 * Should use 24 hour clock? Returns `true` or `false`.
 *
 * Native `0xCBA0BB22FE8830DF`. Its name is unconfirmed.
 */
declare function ShouldUse_24HourClock(this: void): boolean;

/**
 * Start script fire.
 *
 * Native `0xFBAFC777947C9E81`.
 * @param coords Position in the world.
 * @param p4 Decimal number. What it does is not known yet.
 * @param soundsetName Name of the sound set.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function StartScriptFire(
  this: void,
  coords: vector3,
  p4: number,
  soundsetName: string,
  p7: number,
  p8: number
): number;

/**
 * Stop fire in range.
 *
 * Native `0x42BDE8F724C70DB8`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function StopFireInRange(this: void, coords: vector3, radius: number): void;

/**
 * Test vertical probe against all water.
 *
 * Native `0xE1CEBD1DD4CBAE05`.
 * @param coords Position in the world.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @returns waterHeight: Height of the water.
 */
declare function TestVerticalProbeAgainstAllWater(
  this: void,
  coords: vector3,
  flags: number
): LuaMultiReturn<[result: number, waterHeight: vector3]>;

/**
 * Gets the area position.
 *
 * Native `0xF77F6F37AB9B41BA`.
 * @param area The area.
 */
declare function ViGetAreaCoords(this: void, area: number): vector3;

/**
 * Gets the clock epoch seconds.
 *
 * Native `0xED1BC94D87027417`.
 */
declare function ViGetClockEpochSeconds(this: void): number;

/**
 * Gets the script area by name.
 *
 * Native `0x2C024B662D58A645`.
 * @param nameHash The name.
 */
declare function ViGetScriptAreaByName(this: void, nameHash: number): number;

/**
 * Is point in area? Returns `true` or `false`.
 *
 * Native `0x0EC7D28323E8FF56`.
 * @param area The area.
 * @param coords Position in the world.
 */
declare function ViIsPointInArea(this: void, area: number, coords: vector3): boolean;

/**
 * Water override set strength.
 *
 * Native `0x4D39395F74FBE457`. Its name is unconfirmed.
 * @param strength How strong the effect is.
 */
declare function WaterOverrideSetStrength(this: void, strength: number): void;

// Other

/**
 * Acquire scoped resource key.
 *
 * Native `0xA2BD4F18E965537B`. Its name is unconfirmed.
 * @param resourceKey The resource. Takes a number: a text name becomes 0.
 */
declare function AcquireScopedResourceKey(this: void, resourceKey: number): number;

/**
 * Activate physics.
 *
 * Native `0x0F1DF8CF8EFCEE52`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function ActivatePhysics(this: void, entity: AmericasmEntity): void;

/**
 * Add ambient avoidance restriction.
 *
 * Native `0x6B1BD1794A92BE59`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param includeFlags Filter, as bits. Takes a hash or a name.
 * @param excludeFlags Filter, as bits.
 * @param p3 What it selects is not known yet. Takes a hash or a name.
 * @param p4 What it selects is not known yet. Takes a hash or a name.
 * @param p5 What it selects is not known yet. Takes a hash or a name.
 * @param p6 Whole number. What it does is not known yet.
 * @param b7 `true` or `false`. What it does is not known yet.
 */
declare function AddAmbientAvoidanceRestriction(
  this: void,
  volume: number,
  includeFlags: number | string,
  excludeFlags: number,
  p3: number | string,
  p4: number | string,
  p5: number | string,
  p6: number,
  b7: boolean
): void;

/**
 * Add blood pool.
 *
 * Native `0x59FEB2B005D13387`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param unused Has no known effect.
 */
declare function AddBloodPool(this: void, coords: vector3, unused: boolean): void;

/**
 * Add blood pool 2.
 *
 * Native `0x8A54239508F7D679`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param p3 Decimal number. What it does is not known yet.
 * @param size The size.
 * @param p5 Decimal number. What it does is not known yet.
 * @param permanent `true` to make it permanent.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 */
declare function AddBloodPool_2(
  this: void,
  coords: vector3,
  p3: number,
  size: number,
  p5: number,
  permanent: boolean,
  p7: number,
  p8: boolean
): void;

/**
 * Add bounds to aggregate volume.
 *
 * Native `0x7D72588C91F2C3C0`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param aggregate Id of the combined volume.
 */
declare function AddBoundsToAggregateVolume(this: void, volume: number, aggregate: number): void;

/**
 * Add flee target position.
 *
 * Native `0x312C8DA5170E5A4B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function AddFleeTargetCoords(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  p4: number
): void;

/**
 * Add interaction action flag.
 *
 * Native `0x48226A6B6C29437C`. Its name is unconfirmed.
 * @param action Id of the action.
 * @param flagKey The flag. Takes a hash or a name.
 */
declare function AddInteractionActionFlag(
  this: void,
  action: number,
  flagKey: number | string
): void;

/**
 * Add interaction prompt flag.
 *
 * Native `0xCD4EDA6803090AFB`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param flagKey The flag. Takes a hash or a name.
 */
declare function AddInteractionPromptFlag(
  this: void,
  prompt: number,
  flagKey: number | string
): void;

/**
 * Add relationship group.
 *
 * Native `0xD6A6DBC9C781CF9A`. Its name is unconfirmed.
 * @param name The name. Takes a number: a text name becomes 0.
 * @returns groupHash: The group.
 */
declare function AddRelationshipGroup(
  this: void,
  name: number
): LuaMultiReturn<[result: boolean, groupHash: number]>;

/**
 * Add veg modifier sphere.
 *
 * Native `0xA88BA18B05AF086D`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param modType The mod type.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function AddVegModifierSphere(
  this: void,
  coords: vector3,
  radius: number,
  modType: number,
  flags: number,
  entity: AmericasmEntity
): number;

/**
 * Add volume key.
 *
 * Native `0x8077C1877E7F2923`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 * @param entryKey The entry. Takes a number: a text name becomes 0.
 */
declare function AddVolumeKey(this: void, volumeId: number, entryKey: number): void;

/**
 * Allow motion blur decay.
 *
 * Native `0xD1FA2EF6BD12A94F`.
 * @param cam The camera's handle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function AllowMotionBlurDecay(this: void, cam: number, p1: boolean): void;

/**
 * Animpostfx get stackhash.
 *
 * Native `0x6E0032647BD3336B`. Its name is unconfirmed.
 * @param effectName The effect name. Takes a number: a text name becomes 0.
 */
declare function AnimpostfxGetStackhash(this: void, effectName: number): number;

/**
 * Animpostfx is stackhash playing.
 *
 * Native `0x651F95D81107C58A`. Its name is unconfirmed.
 * @param effectNameHash The effect. Takes a hash or a name. The game's scripts use
 * `mission_ieufoabductiondamageradiationroom`.
 */
declare function AnimpostfxIsStackhashPlaying(this: void, effectNameHash: number | string): boolean;

/**
 * Animpostfx play tag.
 *
 * Native `0x4750A74C6472A2B3`. Its name is unconfirmed.
 * @param effectNameHash The effect. Takes a hash or a name. The game's scripts use
 * `mission_ieufoabductiondamageradiationroom`, `mission_ieufoabductiondamagefireroom`.
 */
declare function AnimpostfxPlayTag(this: void, effectNameHash: number | string): void;

/**
 * Animpostfx preload postfx by stackhash.
 *
 * Native `0xD4042B270C1FC6CD`. Its name is unconfirmed.
 * @param effectNameHash The effect. Takes a hash or a name. The game's scripts use
 * `mission_ieufoabductiondamageradiationroom`, `mission_ieufoabductiondamagefireroom`.
 */
declare function AnimpostfxPreloadPostfxByStackhash(
  this: void,
  effectNameHash: number | string
): void;

/**
 * Animpostfx set potency.
 *
 * Native `0xE923AD9F068D0F54`. Its name is unconfirmed.
 * @param effectName The effect name. Takes a number: a text name becomes 0.
 * @param p1 Whole number. What it does is not known yet.
 * @param potency How strong the effect is.
 */
declare function AnimpostfxSetPotency(
  this: void,
  effectName: number,
  p1: number,
  potency: number
): void;

/**
 * Animpostfx set strength.
 *
 * Native `0xA4D48DB9354B22D2`. Its name is unconfirmed.
 * @param effectName The effect name. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `mission_ieufoabductiondamageradiationroom`.
 * @param strength How strong the effect is.
 */
declare function AnimpostfxSetStrength(this: void, effectName: number, strength: number): void;

/**
 * Animpostfx stop all.
 *
 * Native `0xB39B02DE99A9F5F2`.
 */
declare function AnimpostfxStopAll(this: void): void;

/**
 * Animpostfx stop stackhash postfx.
 *
 * Native `0x0A91EC79125A3413`. Its name is unconfirmed.
 * @param effectNameHash The effect. Takes a hash or a name. The game's scripts use `bullettime`,
 * `player_bullettime`, `mission_ieufoabductiondamageradiationroom`.
 */
declare function AnimpostfxStopStackhashPostfx(this: void, effectNameHash: number | string): void;

/**
 * Animpostfx stop tag.
 *
 * Native `0xABE54678528B3DD5`. Its name is unconfirmed.
 * @param effectName The effect name. Takes a number: a text name becomes 0.
 */
declare function AnimpostfxStopTag(this: void, effectName: number): void;

/**
 * Apply control flag update.
 *
 * Native `0x395269F19E3F424E`. Its name is unconfirmed.
 * @param target The target. Its type is not known yet.
 * @param useAlternateLayer `true` or `false` for the option “use alternate layer”.
 * @param overrideMask Bit mask of the controls this changes.
 * @param valueMask Bit mask of the controls this changes.
 * @param releaseMask Bit mask of the controls this changes.
 */
declare function ApplyControlFlagUpdate(
  this: void,
  target: unknown,
  useAlternateLayer: boolean,
  overrideMask: number,
  valueMask: number,
  releaseMask: number
): void;

/**
 * Apply pending stage requests.
 *
 * Native `0xD061D7EC020433E7`. Its name is unconfirmed.
 * @param arg0 `true` or `false`. What it does is not known yet.
 */
declare function ApplyPendingStageRequests(this: void, arg0: boolean): void;

/**
 * Are any law peds investigating.
 *
 * Native `0xD8FBD72A131C3CB4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function AreAnyLawPedsInvestigating(this: void, ped: AmericasmEntity, b1: boolean): void;

/**
 * Are witnesses active? Returns `true` or `false`.
 *
 * Native `0xD7790B74961E7E88`.
 * @param player The player's ped.
 */
declare function AreWitnessesActive(this: void, player: AmericasmEntity): boolean;

/**
 * Assisted movement set route properties.
 *
 * Native `0x48E9D1E42AFFD287`.
 * @param route The route.
 * @param props The properties to set.
 */
declare function AssistedMovementSetRouteProperties(this: void, route: number, props: number): void;

/**
 * Associate script context keys.
 *
 * Native `0xB3B3ABAD40F11A62`. Its name is unconfirmed.
 * @param sourceKey The source. Takes a hash or a name.
 * @param associatedKey The key to associate. Takes a hash or a name. The game's scripts use
 * `fight`, `intro`.
 * @param options Options. The values are not documented yet.
 */
declare function AssociateScriptContextKeys(
  this: void,
  sourceKey: number | string,
  associatedKey: number | string,
  options: number
): void;

/**
 * Attach container to handler frame when lined up.
 *
 * Native `0x3834F382E4AF4596`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function AttachContainerToHandlerFrameWhenLinedUp(
  this: void,
  vehicle: AmericasmEntity,
  entity: AmericasmEntity
): void;

/**
 * Begin create mission creator photo preview.
 *
 * Native `0x9A94E2D4E005DF1F`. Its name is unconfirmed.
 */
declare function BeginCreateMissionCreatorPhotoPreview(this: void): boolean;

/**
 * Begin take high quality photo.
 *
 * Native `0x5FE4CB1E5EA4003F`.
 */
declare function BeginTakeHighQualityPhoto(this: void): boolean;

/**
 * Busyspinner is on.
 *
 * Native `0x209EC5DE7DC4084E`.
 */
declare function BusyspinnerIsOn(this: void): boolean;

/**
 * Busyspinner off.
 *
 * Native `0xF157B2F9A70BBE46`.
 */
declare function BusyspinnerOff(this: void): void;

/**
 * Cancel all police reports.
 *
 * Native `0x898F4E904B06F050`.
 */
declare function CancelAllPoliceReports(this: void): void;

/**
 * Cancel script callback.
 *
 * Native `0x6E17E8E6D54EB2D2`. Its name is unconfirmed.
 * @param callbackId The callback id. Its type is not known yet.
 */
declare function CancelScriptCallback(this: void, callbackId: unknown): void;

/**
 * Chal is goal active.
 *
 * Native `0x68691478FB253C6D`.
 * @param chalHash The challenge. Takes a hash or a name.
 * @param goalHash The goal. Takes a hash or a name.
 */
declare function ChalIsGoalActive(
  this: void,
  chalHash: number | string,
  goalHash: number | string
): boolean;

/**
 * Chal mission is goal complete.
 *
 * Native `0x964F8E147088502A`. Its name is unconfirmed.
 * @param missionHash The mission. Takes a hash or a name.
 * @param goalHash The goal. Takes a hash or a name.
 */
declare function ChalMissionIsGoalComplete(
  this: void,
  missionHash: number | string,
  goalHash: number | string
): boolean;

/**
 * Clear all seat preference slots.
 *
 * Native `0x6DD87725A9C60415`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function ClearAllSeatPreferenceSlots(this: void, ped: AmericasmEntity): void;

/**
 * Clear character state flag 1a0 by name.
 *
 * Native `0x22C463A247D0F0B6`. Its name is unconfirmed.
 * @param characterKey The persistent character. Takes a hash or a name. The game's scripts use
 * `ss_22_counter_clerk_1`, `brian`, `wyman`.
 */
declare function ClearCharacterStateFlag_1a0ByName(this: void, characterKey: number | string): void;

/**
 * Clear control override.
 *
 * Native `0xADC134C21B0AB75D`. Its name is unconfirmed.
 * @param target The target. Its type is not known yet.
 * @param useAlternateLayer `true` or `false` for the option “use alternate layer”.
 */
declare function ClearControlOverride(
  this: void,
  target: unknown,
  useAlternateLayer: boolean
): void;

/**
 * Clear conversation history.
 *
 * Native `0xE34E91B0CC2AE07F`.
 */
declare function ClearConversationHistory(this: void): void;

/**
 * Clear conversation history for scripted conversation.
 *
 * Native `0xCADBD4B810AEDBD1`. Its name is unconfirmed.
 * @param convoRoot Id of the conversation.
 */
declare function ClearConversationHistoryForScriptedConversation(
  this: void,
  convoRoot: number
): void;

/**
 * Clear focus.
 *
 * Native `0x1B6C104179335083`.
 */
declare function ClearFocus(this: void): void;

/**
 * Clear interaction action flag bit 1.
 *
 * Native `0x1E2183CFA8476A5B`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function ClearInteractionActionFlagBit_1(this: void, action: number): void;

/**
 * Clear interaction action flag bit 5.
 *
 * Native `0x9D6986B2C94D16FD`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function ClearInteractionActionFlagBit_5(this: void, action: number): void;

/**
 * Clear interaction prompt flag bit 1.
 *
 * Native `0x2BE0C75F0255927C`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function ClearInteractionPromptFlagBit_1(this: void, prompt: number): void;

/**
 * Clear item set.
 *
 * Native `0xF6411EB9DF5B40F1`. Its name is unconfirmed.
 * @param itemset The item set.
 */
declare function ClearItemset(this: void, itemset: number): void;

/**
 * Clear pausemap position.
 *
 * Native `0xBFD357D58360B320`. Its name is unconfirmed.
 */
declare function ClearPausemapCoords(this: void): void;

/**
 * Clear ragdoll blocking flags.
 *
 * Native `0x302FF5B42792EFE0`.
 * @param ped The ped (a person or animal).
 * @param blockingFlag The blocking flag. Takes a hash or a name.
 */
declare function ClearRagdollBlockingFlags(
  this: void,
  ped: AmericasmEntity,
  blockingFlag: number | string
): void;

/**
 * Close all uiapps.
 *
 * Native `0xDCF3A5ED52848F08`. Its name is unconfirmed.
 */
declare function CloseAllUiapps(this: void): boolean;

/**
 * Collectable category get num collectables.
 *
 * Native `0x9D152BCB9D354824`. Its name is unconfirmed.
 * @param collectableCategory The collectable's category. Takes a hash or a name.
 * @param collectableSubcategory The collectable's subcategory. Takes a hash or a name.
 */
declare function CollectableCategoryGetNumCollectables(
  this: void,
  collectableCategory: number | string,
  collectableSubcategory: number | string
): number;

/**
 * Collectable category get num found.
 *
 * Native `0x2FF01EA5AB9E37DE`. Its name is unconfirmed.
 * @param collectableCategory The collectable's category. Takes a hash or a name.
 * @param collectableSubcategory The collectable's subcategory. Takes a hash or a name.
 */
declare function CollectableCategoryGetNumFound(
  this: void,
  collectableCategory: number | string,
  collectableSubcategory: number | string
): number;

/**
 * Collectable category get num turned in.
 *
 * Native `0xB6EC5FB8C59A0B7B`. Its name is unconfirmed.
 * @param collectableCategory The collectable's category. Takes a hash or a name.
 * @param collectableSubcategory The collectable's subcategory. Takes a hash or a name.
 */
declare function CollectableCategoryGetNumTurnedIn(
  this: void,
  collectableCategory: number | string,
  collectableSubcategory: number | string
): number;

/**
 * Collectable get category.
 *
 * Native `0xE5A161098DA2AD0D`. Its name is unconfirmed.
 * @param collectableItem The collectable. Takes a hash or a name.
 */
declare function CollectableGetCategory(this: void, collectableItem: number | string): number;

/**
 * Collectable get num found.
 *
 * Native `0xB2C37E9607C2C225`. Its name is unconfirmed.
 * @param collectableItem The collectable. Takes a hash or a name. The game's scripts use
 * `wymantransgressorvehicle`.
 */
declare function CollectableGetNumFound(this: void, collectableItem: number | string): number;

/**
 * Collectable get num turned in.
 *
 * Native `0x2BB9115365FC0DD5`. Its name is unconfirmed.
 * @param collectableItem The collectable. Takes a hash or a name.
 */
declare function CollectableGetNumTurnedIn(this: void, collectableItem: number | string): number;

/**
 * Collectable get subcategory.
 *
 * Native `0x99A897B09FAD4B21`. Its name is unconfirmed.
 * @param collectableItem The collectable. Takes a hash or a name.
 */
declare function CollectableGetSubcategory(this: void, collectableItem: number | string): number;

/**
 * Collectable increment num found.
 *
 * Native `0x0C793668C159D1A9`. Its name is unconfirmed.
 * @param collectableItem The collectable. Takes a hash or a name. The game's scripts use
 * `wymantransgressorvehicle`, `wymandeviantvehicle`.
 * @param amount The amount.
 */
declare function CollectableIncrementNumFound(
  this: void,
  collectableItem: number | string,
  amount: number
): void;

/**
 * Count peds in combat with target.
 *
 * Native `0x72FB8748ABF848D7`.
 * @param ped The ped (a person or animal).
 * @param flag The flag. Takes a hash or a name.
 */
declare function CountPedsInCombatWithTarget(
  this: void,
  ped: AmericasmEntity,
  flag: number | string
): number;

/**
 * Count peds in combat with target within radius.
 *
 * Native `0xF54FF834CC94C2DF`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param flag Which flag or flags to use. The values are not documented yet. The game's scripts
 * pass the hash of `ai_combat@aim_sweeps_under_fire@cowboy@injured_l_leg@upperbody@dual`.
 */
declare function CountPedsInCombatWithTargetWithinRadius(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  radius: number,
  flag: number
): number;

/**
 * Create anti grief volume.
 *
 * Native `0xEA99CA4EF14873D4`. Its name is unconfirmed.
 * @param volumeType The shape of the volume. Takes a hash or a name.
 * @param coords Position in the world.
 * @param rot Rotation in degrees around each axis.
 * @param scale Size along each axis.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @returns Handle of a volume.
 */
declare function CreateAntiGriefVolume(
  this: void,
  volumeType: number | string,
  coords: vector3,
  rot: vector3,
  scale: vector3,
  b4: boolean
): number;

/**
 * Create camera.
 *
 * Native `0x15B993B9A8320786`.
 * @param camHash The camera type. Takes a hash or a name. The game's scripts use
 * `default_scripted_camera`.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @returns Handle of a camera.
 */
declare function CreateCamera(this: void, camHash: number | string, p1: boolean): number;

/**
 * Create camera with params.
 *
 * Native `0xD81D29F467466460`.
 * @param camHash The camera type. Takes a hash or a name. The game's scripts use
 * `default_scripted_camera`.
 * @param pos Position in the world.
 * @param rot Rotation in degrees around each axis.
 * @param fov Field of view in degrees.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param p9 Whole number. What it does is not known yet.
 * @returns Handle of a camera.
 */
declare function CreateCameraWithParams(
  this: void,
  camHash: number | string,
  pos: vector3,
  rot: vector3,
  fov: number,
  p8: boolean,
  p9: number
): number;

/**
 * Create footpath trail.
 *
 * Native `0xCDE1A593D6456087`. Its name is unconfirmed.
 * @param p0 Handle of an entity. Its role is not known yet.
 * @param waypointRecord The waypoint record.
 * @param useSnowOffset `true` or `false` for the option “use snow offset”.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 * @param p5 `true` or `false`. What it does is not known yet.
 * @param p6 Decimal number. What it does is not known yet.
 * @param p7 Decimal number. What it does is not known yet.
 * @param p8 Decimal number. What it does is not known yet.
 * @param p9 Decimal number. What it does is not known yet.
 * @param p10 `true` or `false`. What it does is not known yet.
 * @param init `true` or `false` for the option “init”.
 */
declare function CreateFootpathTrail(
  this: void,
  p0: AmericasmEntity,
  waypointRecord: number,
  useSnowOffset: boolean,
  p3: number,
  p4: number,
  p5: boolean,
  p6: number,
  p7: number,
  p8: number,
  p9: number,
  p10: boolean,
  init: boolean
): boolean;

/**
 * Create group.
 *
 * Native `0xF011E5C26FC8F141`.
 * @param unused Has no known effect.
 * @returns Handle of an entity.
 */
declare function CreateGroup(this: void, unused: number): AmericasmEntity;

/**
 * Create interaction prompt with params.
 *
 * Native `0xD3CF049D2B06083D`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param any1 Neither its type nor its purpose is known yet.
 * @param any2 Neither its type nor its purpose is known yet.
 * @param any3 Neither its type nor its purpose is known yet.
 * @param any4 Neither its type nor its purpose is known yet.
 * @param any5 Neither its type nor its purpose is known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param any7 Neither its type nor its purpose is known yet.
 * @param any8 Neither its type nor its purpose is known yet.
 * @param any9 Neither its type nor its purpose is known yet.
 * @param any10 Neither its type nor its purpose is known yet.
 * @param any11 Neither its type nor its purpose is known yet.
 * @param any12 Neither its type nor its purpose is known yet.
 * @param any13 Neither its type nor its purpose is known yet.
 * @param any14 Neither its type nor its purpose is known yet.
 * @param any15 Neither its type nor its purpose is known yet.
 * @param any16 Neither its type nor its purpose is known yet.
 * @param any17 Neither its type nor its purpose is known yet.
 */
declare function CreateInteractionPromptWithParams(
  this: void,
  any0: unknown,
  any1: unknown,
  any2: unknown,
  any3: unknown,
  any4: unknown,
  any5: unknown,
  any6: unknown,
  any7: unknown,
  any8: unknown,
  any9: unknown,
  any10: unknown,
  any11: unknown,
  any12: unknown,
  any13: unknown,
  any14: unknown,
  any15: unknown,
  any16: unknown,
  any17: unknown
): number;

/**
 * Create item set.
 *
 * Native `0xCCDFF9A55E50E9F7`.
 * @param p0 `true` or `false`. What it does is not known yet.
 */
declare function CreateItemset(this: void, p0: boolean): number;

/**
 * Create law dispatch response for position.
 *
 * Native `0x5B81B0768A340DF4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param i2 Whole number. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 * @param dispatchResponseHash The dispatch response. Takes a hash or a name. The game's scripts use
 * `aggressive`, `LAW`, `nonlethalpursuit`.
 * @param i5 Whole number. What it does is not known yet.
 * @param b6 `true` or `false`. What it does is not known yet.
 */
declare function CreateLawDispatchResponseForCoords(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  i2: number,
  i3: number,
  dispatchResponseHash: number | string,
  i5: number,
  b6: boolean
): number;

/**
 * Create persistent character.
 *
 * Native `0x9A7C26AEB0891C98`. Its name is unconfirmed.
 * @param hash What to use, by name. Takes a hash or a name. The game's scripts use `player_jason`,
 * `player_lucia`, `sb_14_deli_2_clerk_1`.
 * @returns Handle of an entity.
 */
declare function CreatePersistentCharacter(this: void, hash: number | string): AmericasmEntity;

/**
 * Create speed volume.
 *
 * Native `0x51891F834418971C`. Its name is unconfirmed.
 * @param p6 Neither its type nor its purpose is known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param vec3 Position, direction or size: which one is not known yet.
 * @param p10 Neither its type nor its purpose is known yet.
 * @param p11 Neither its type nor its purpose is known yet.
 * @param p12 Neither its type nor its purpose is known yet.
 * @param p13 `true` or `false`. What it does is not known yet.
 * @param p14 `true` or `false`. What it does is not known yet.
 * @returns Handle of a volume.
 */
declare function CreateSpeedVolume(
  this: void,
  p6: unknown,
  vec1: vector3,
  vec2: vector3,
  vec3: vector3,
  p10: unknown,
  p11: unknown,
  p12: unknown,
  p13: boolean,
  p14: boolean
): number;

/**
 * Create tracked point.
 *
 * Native `0xA839634604BFA34C`.
 */
declare function CreateTrackedPoint(this: void): number;

/**
 * Create volume aggregate.
 *
 * Native `0x2ED60EF9A6090A3E`.
 * @returns Handle of a volume.
 */
declare function CreateVolumeAggregate(this: void): number;

/**
 * Create volume by hash.
 *
 * Native `0xE5062379AFDFDD05`. Its name is unconfirmed.
 * @param volumeType The shape of the volume. Takes a hash or a name.
 * @param coords Position in the world.
 * @param rot Rotation in degrees around each axis.
 * @param scale Size along each axis.
 * @returns Handle of a volume.
 */
declare function CreateVolumeByHash(
  this: void,
  volumeType: number | string,
  coords: vector3,
  rot: vector3,
  scale: vector3
): number;

/**
 * Data binding: add data bool by hash.
 *
 * Native `0xD1358F29436A2C51`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function DatabindingAddDataBoolByHash(
  this: void,
  p0: number,
  p1: number | string,
  p2: boolean
): number;

/**
 * Data binding: add data container by hash.
 *
 * Native `0xA4497DA86744EBCB`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 */
declare function DatabindingAddDataContainerByHash(
  this: void,
  p0: number,
  p1: number | string
): number;

/**
 * Data binding: add data int by hash.
 *
 * Native `0x0BCAF521D9806AD8`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function DatabindingAddDataIntByHash(
  this: void,
  p0: number,
  p1: number | string,
  p2: number
): number;

/**
 * Data binding: read data bool.
 *
 * Native `0x92832914A11042B4`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function DatabindingReadDataBool(this: void, p0: number): boolean;

/**
 * Data binding: remove data entry.
 *
 * Native `0xFABE0D25F5166C72`. Its name is unconfirmed.
 * @param entryId The entry id. Takes a hash or a name.
 */
declare function DatabindingRemoveDataEntry(this: void, entryId: number | string): void;

/**
 * Data binding: write data bool.
 *
 * Native `0x6EFB988F547774B4`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function DatabindingWriteDataBool(this: void, p0: number, p1: boolean): void;

/**
 * Data binding: write data float.
 *
 * Native `0x14EA256C20AFB413`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function DatabindingWriteDataFloat(this: void, p0: number, p1: number): void;

/**
 * Data binding: write data int.
 *
 * Native `0xC8994726CCA3C094`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function DatabindingWriteDataInt(this: void, p0: number, p1: number): void;

/**
 * Decor exist on.
 *
 * Native `0xCB9B2320262E3240`.
 * @param entity The entity: a ped, vehicle or object.
 * @param propertyName The property name. Takes a number: a text name becomes 0. The game's scripts
 * pass the hash of `safehousevehicle`.
 */
declare function DecorExistOn(this: void, entity: AmericasmEntity, propertyName: number): boolean;

/**
 * Decor get bool.
 *
 * Native `0x8E544E68210C0E4F`.
 * @param entity The entity: a ped, vehicle or object.
 * @param propertyName The property name. Takes a number: a text name becomes 0. The game's scripts
 * pass the hash of `safehousevehicle`.
 */
declare function DecorGetBool(this: void, entity: AmericasmEntity, propertyName: number): boolean;

/**
 * Decor get int.
 *
 * Native `0x889D0264BB249D8D`.
 * @param entity The entity: a ped, vehicle or object.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 */
declare function DecorGetInt(this: void, entity: AmericasmEntity, propertyName: number): number;

/**
 * Decor is registered as type.
 *
 * Native `0x3F960D8D8DCAAD87`.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 * @param type Which type to use.
 */
declare function DecorIsRegisteredAsType(this: void, propertyName: number, type: number): boolean;

/**
 * Decor register.
 *
 * Native `0xB1C3C94CF4DAC29B`.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 * @param type Which type to use.
 */
declare function DecorRegister(this: void, propertyName: number, type: number): void;

/**
 * Decor register lock.
 *
 * Native `0x973E4D2E393FF19E`. Its name is unconfirmed.
 */
declare function DecorRegisterLock(this: void): void;

/**
 * Decor register networked.
 *
 * Native `0x7748093DBA78C8B0`. Its name is unconfirmed.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 * @param type Which type to use.
 * @param isNetworked `true` to share it with other players.
 */
declare function DecorRegisterNetworked(
  this: void,
  propertyName: number,
  type: number,
  isNetworked: boolean
): void;

/**
 * Decor remove.
 *
 * Native `0x85F775E2D4580A78`.
 * @param entity The entity: a ped, vehicle or object.
 * @param propertyName The property name. Takes a number: a text name becomes 0.
 */
declare function DecorRemove(this: void, entity: AmericasmEntity, propertyName: number): boolean;

/**
 * Delete all trains.
 *
 * Native `0x7A0E80085CEDF5EC`.
 */
declare function DeleteAllTrains(this: void): void;

/**
 * Delete incident.
 *
 * Native `0x9551F511A302F0F2`.
 * @param incidentId The incident id.
 */
declare function DeleteIncident(this: void, incidentId: number): void;

/**
 * Delete persistent character.
 *
 * Native `0xB2A0083F03883A4B`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function DeletePerschar(this: void, persChar: AmericasmEntity): void;

/**
 * Delete prop set.
 *
 * Native `0xAA26284BA753E8C5`. Its name is unconfirmed.
 * @param propSet The prop set.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function DeletePropSet(
  this: void,
  propSet: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Delete volume.
 *
 * Native `0xA3B9C5ACBC079810`.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function DeleteVolume(this: void, volume: number): void;

/**
 * Destroy item set.
 *
 * Native `0xEFAB646D8ED43960`.
 * @param itemset The item set.
 */
declare function DestroyItemset(this: void, itemset: number): void;

/**
 * Destroy tracked point.
 *
 * Native `0xEF6070E3C85A66DD`.
 * @param point Id of the tracked point.
 */
declare function DestroyTrackedPoint(this: void, point: number): void;

/**
 * Disable entitymask.
 *
 * Native `0x5C23C2F2A366875D`.
 */
declare function DisableEntitymask(this: void): void;

/**
 * Disable far artificial lights.
 *
 * Native `0x953D811632D7B1D0`. Its name is unconfirmed.
 * @param disable `true` to turn it off, `false` to turn it on.
 */
declare function DisableFarArtificialLights(this: void, disable: boolean): void;

/**
 * Disable world layer.
 *
 * Native `0xB0584804833510A0`. Its name is unconfirmed.
 * @param packageKey The package. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `americasstory000`, `americascommon`.
 * @param layerKey The layer. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `air_recru`, `int_plnsh_donnie_speedzone`, `air_hack`.
 * @param sourceKey The source. Takes a number: a text name becomes 0.
 */
declare function DisableWorldLayer(
  this: void,
  packageKey: number,
  layerKey: number,
  sourceKey: number
): boolean;

/**
 * Does character script binding match? Returns `true` or `false`.
 *
 * Native `0x9AD9ECF1F2C77EED`. Its name is unconfirmed.
 * @param character The persistent character.
 * @param script The script. Takes a number: a text name becomes 0.
 * @param binding The binding.
 */
declare function DoesCharacterScriptBindingMatch(
  this: void,
  character: AmericasmEntity,
  script: number,
  binding: number
): boolean;

/**
 * Does group exist? Returns `true` or `false`.
 *
 * Native `0x060BF4418394F3DD`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function DoesGroupExist(this: void, entity: AmericasmEntity): boolean;

/**
 * Does item have valid base? Returns `true` or `false`.
 *
 * Native `0x36387E8742391C9B`. Its name is unconfirmed.
 * @param item The item.
 */
declare function DoesItemHaveValidBase(this: void, item: number): boolean;

/**
 * Does latest brief string exist? Returns `true` or `false`.
 *
 * Native `0x9A14672A29C1B934`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function DoesLatestBriefStringExist(this: void, p0: number): boolean;

/**
 * Does scripted cover point exist at position? Returns `true` or `false`.
 *
 * Native `0xAAE34B2F8AF34C8E`. Its name is unconfirmed.
 * @param p0 Handle of a ped. Its role is not known yet.
 * @param p1 Handle of a vehicle. Its role is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function DoesScriptedCoverPointExistAtCoords(
  this: void,
  p0: AmericasmEntity,
  p1: AmericasmEntity,
  p2: boolean,
  p3: boolean
): boolean;

/**
 * Does script exist? Returns `true` or `false`.
 *
 * Native `0xA30F4C78C1697E9D`. Its name is unconfirmed.
 * @param scriptName The script name. Takes a number: a text name becomes 0.
 */
declare function DoesScriptExist(this: void, scriptName: number): boolean;

/**
 * Does script with name hash exist? Returns `true` or `false`.
 *
 * Native `0x609D7D7B5CB1768B`.
 * @param scriptHash The script. Takes a hash or a name.
 */
declare function DoesScriptWithNameHashExist(this: void, scriptHash: number | string): boolean;

/**
 * Does streamed texture dictionary exist? Returns `true` or `false`.
 *
 * Native `0x883D2D2F45FE9C4D`.
 * @param txdHash The texture dictionary. Takes a hash or a name.
 */
declare function DoesStreamedTxdExist(this: void, txdHash: number | string): boolean;

/**
 * Does volume exist? Returns `true` or `false`.
 *
 * Native `0x124CCD5C6D5872F4`.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function DoesVolumeExist(this: void, volume: number): boolean;

/**
 * Drop ambient prop.
 *
 * Native `0x16949799D9A3FD3A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function DropAmbientProp(this: void, ped: AmericasmEntity): void;

/**
 * Enable character by name.
 *
 * Native `0x06270AD55E098FD2`. Its name is unconfirmed.
 * @param characterKey The persistent character. Takes a hash or a name. The game's scripts use
 * `ds_33_bartender_2`, `sb_14_deli_2_clerk_1`, `ss_25_modshop_clerk_2`.
 */
declare function EnableCharacterByName(this: void, characterKey: number | string): void;

/**
 * Enable dispatch law 2.
 *
 * Native `0xB59B3DEC8EFBB72B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function EnableDispatchLaw_2(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Enable entitymask.
 *
 * Native `0x85AB03EB0552DC21`.
 */
declare function EnableEntitymask(this: void): void;

/**
 * Enable movie subtitles.
 *
 * Native `0xCBF612621AD6D7E4`. Its name is unconfirmed.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function EnableMovieSubtitles(this: void, toggle: boolean): void;

/**
 * Enable procobj creation.
 *
 * Native `0xE7A3904D7ED3EA9C`. Its name is unconfirmed.
 */
declare function EnableProcobjCreation(this: void): void;

/**
 * Enable stall warning sounds.
 *
 * Native `0x9808304D3EA6F829`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function EnableStallWarningSounds(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Enable world layer.
 *
 * Native `0x7191C011FD1040FD`. Its name is unconfirmed.
 * @param packageKey The package. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `americasstory000`, `americascommon`.
 * @param layerKey The layer. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `int_plnsh_donnie_speedzone`, `air_recru`, `mtl_drive`.
 * @param sourceKey The source. Takes a number: a text name becomes 0.
 */
declare function EnableWorldLayer(
  this: void,
  packageKey: number,
  layerKey: number,
  sourceKey: number
): boolean;

/**
 * End petrol trail decals.
 *
 * Native `0x6CC0C4A9F1ED9551`.
 */
declare function EndPetrolTrailDecals(this: void): void;

/**
 * Event flush all event trackers.
 *
 * Native `0x391E1C575270DBDB`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function EventFlushAllEventTrackers(this: void, ped: AmericasmEntity): void;

/**
 * Find all attached carriable entities.
 *
 * Native `0xC5BC713F4A53174D`.
 * @param ped The ped (a person or animal).
 * @param itemset The item set.
 */
declare function FindAllAttachedCarriableEntities(
  this: void,
  ped: AmericasmEntity,
  itemset: number
): void;

/**
 * Find interaction action by input.
 *
 * Native `0xE6BEECFBD2FD1986`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param inputKey The input. Takes a hash or a name.
 */
declare function FindInteractionActionByInput(
  this: void,
  prompt: number,
  inputKey: number | string
): number;

/**
 * Find interaction action by name.
 *
 * Native `0xBBCCC7479BF59946`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param actionKey The action. Takes a hash or a name. The game's scripts use `taunt`, `provoke`,
 * `rob`.
 */
declare function FindInteractionActionByName(
  this: void,
  prompt: number,
  actionKey: number | string
): number;

/**
 * Force despawn persistent character.
 *
 * Native `0x093C2D7884DFB077`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function ForceDespawnPerschar(this: void, persChar: AmericasmEntity): void;

/**
 * Force exposure readback.
 *
 * Native `0x03A0BBFA38903B3D`. Its name is unconfirmed.
 * @param toggle The toggle. The game's scripts pass the hash of
 * `mission_ieufoabductiondamageradiationroom`, `mission_ieufoabductiondamagefireroom`.
 */
declare function ForceExposureReadback(this: void, toggle: number): void;

/**
 * Force instant leg ik setup.
 *
 * Native `0x0592F83B12C38952`.
 * @param ped The ped (a person or animal).
 */
declare function ForceInstantLegIkSetup(this: void, ped: AmericasmEntity): void;

/**
 * Force lightning flash.
 *
 * Native `0xAEF05F7FC9624A4D`.
 */
declare function ForceLightningFlash(this: void): void;

/**
 * Force lightning flash at position.
 *
 * Native `0x2E86A683986BCAC8`. Its name is unconfirmed.
 * @param coords Position in the world.
 */
declare function ForceLightningFlashAtCoords(this: void, coords: vector3): void;

/**
 * Force spawn persistent character.
 *
 * Native `0x88668B8DF3523C56`. Its name is unconfirmed.
 * @param persChar The persistent character.
 * @returns Handle of an entity.
 */
declare function ForceSpawnPerschar(this: void, persChar: AmericasmEntity): AmericasmEntity;

/**
 * Free memory for high quality photo.
 *
 * Native `0xC690FFD52BAAB827`.
 */
declare function FreeMemoryForHighQualityPhoto(this: void): void;

/**
 * Gets the active map state.
 *
 * Native `0xD27A19DCD53DA5DB`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function GetActiveMapState(this: void, i0: number): number;

/**
 * Gets the angle between 2d vectors.
 *
 * Native `0x79F684442F201E3B`.
 * @param x1 X of the first vector.
 * @param y1 Y of the first vector.
 * @param x2 X of the second vector.
 * @param y2 Y of the second vector.
 */
declare function GetAngleBetween_2dVectors(
  this: void,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number;

/**
 * Gets the approx floor for point.
 *
 * Native `0xB0D1AE7ACC9AEE5C`.
 * @param x X coordinate.
 * @param y Y coordinate.
 */
declare function GetApproxFloorForPoint(this: void, x: number, y: number): number;

/**
 * Gets the approx height for point.
 *
 * Native `0x12754704D63DB404`.
 * @param x X coordinate.
 * @param y Y coordinate.
 */
declare function GetApproxHeightForPoint(this: void, x: number, y: number): number;

/**
 * Gets the attribute rank.
 *
 * Native `0xD6FBF21F5B371DC1`.
 * @param ped The ped (a person or animal).
 * @param attributeIndex Which attribute to use.
 */
declare function GetAttributeRank(this: void, ped: AmericasmEntity, attributeIndex: number): number;

/**
 * Gets the blocking of non temporary events.
 *
 * Native `0x0FCD5772D974C514`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetBlockingOfNonTemporaryEvents(this: void, ped: AmericasmEntity): boolean;

/**
 * Gets the carrier as human.
 *
 * Native `0x3720BA1186BBC2A9`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @returns Handle of a ped.
 */
declare function GetCarrierAsHuman(this: void, entity: AmericasmEntity): AmericasmEntity;

/**
 * Gets the cgoffset.
 *
 * Native `0x585CC9ED7DEB5B4A`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetCgoffset(this: void, entity: AmericasmEntity): vector3;

/**
 * Gets the city density.
 *
 * Native `0x026AE368712401DA`. Its name is unconfirmed.
 */
declare function GetCityDensity(this: void): number;

/**
 * Gets the closest point on line.
 *
 * Native `0x65313A107C5339A2`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param clamp `true` to keep the result between the two ends of the line.
 */
declare function GetClosestPointOnLine(
  this: void,
  vec0: vector3,
  vec1: vector3,
  vec2: vector3,
  clamp: boolean
): vector3;

/**
 * Gets the collision intensity.
 *
 * Native `0x9DDC7D7B92A7E980`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetCollisionIntensity(this: void, entity: AmericasmEntity): number;

/**
 * Gets the colour from name.
 *
 * Native `0x05064E36467E22D2`. Its name is unconfirmed.
 * @param colorNameHash The colour's name. Takes a hash or a name.
 * @returns red: Red, 0 to 255. green: Green, 0 to 255. blue: Blue, 0 to 255. alpha: Opacity, 0 to
 * 255.
 */
declare function GetColorFromName(
  this: void,
  colorNameHash: number | string
): LuaMultiReturn<[red: number, green: number, blue: number, alpha: number]>;

/**
 * Gets the combat float.
 *
 * Native `0xFAF7F6F5AD20075E`.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 */
declare function GetCombatFloat(this: void, ped: AmericasmEntity, p1: number): number;

/**
 * Gets the constructed discovered character name.
 *
 * Native `0xDC3E99DC717BEE65`. Its name is unconfirmed.
 * @param p0 What it selects is not known yet. Takes a hash or a name.
 * @param model The model. Takes a number: a text name becomes 0.
 * @param hash2 What it selects is not known yet. Takes a hash or a name. The game's scripts use
 * `zach`.
 */
declare function GetConstructedDiscoveredCharacterName(
  this: void,
  p0: number | string,
  model: number,
  hash2: number | string
): number;

/**
 * Gets the control how long ago.
 *
 * Native `0x6D512745282DD0AA`.
 * @param control Control index, 0 to 360.
 */
declare function GetControlHowLongAgo(this: void, control: number): number;

/**
 * Gets the control target id by key.
 *
 * Native `0xB8F41C8FCC445A9F`. Its name is unconfirmed.
 * @param archetypeKey The archetype. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `prop_am_door_jason_slidingrear_01a`.
 * @returns The meaning of this value is not known yet.
 */
declare function GetControlTargetIdByKey(this: void, archetypeKey: number): number;

/**
 * Gets the control target ratio E4.
 *
 * Native `0x568293CB26F4DBBC`. Its name is unconfirmed.
 * @param target The target. Its type is not known yet.
 */
declare function GetControlTargetRatioE4(this: void, target: unknown): number;

/**
 * Gets the control unbound normal.
 *
 * Native `0x13ADF63AA47B2F63`.
 * @param control Control index, 0 to 360.
 * @param action The action. Takes a hash or a name. The game's scripts use `INPUT_MOVE_LR`,
 * `INPUT_MOVE_UD`, `INPUT_LOOK_UD`.
 */
declare function GetControlUnboundNormal(
  this: void,
  control: number,
  action: number | string
): number;

/**
 * Gets the control value.
 *
 * Native `0x9792D3D826A18617`.
 * @param control Control index, 0 to 360.
 * @param action The action. Takes a hash or a name. The game's scripts use `INPUT_MOVE_LR`,
 * `INPUT_MOVE_UD`, `INPUT_MOVE_UP_ONLY`.
 */
declare function GetControlValue(this: void, control: number, action: number | string): number;

/**
 * Gets the current language.
 *
 * Native `0x397CA033246E825A`.
 */
declare function GetCurrentLanguage(this: void): number;

/**
 * Gets the current number of local photos.
 *
 * Native `0x84E2FFF3873A9475`. Its name is unconfirmed.
 */
declare function GetCurrentNumberOfLocalPhotos(this: void): number;

/**
 * Gets the default item slot info.
 *
 * Native `0xA827E8BD9BAD4E2C`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param item The item. Takes a hash or a name.
 * @param p1 What it selects is not known yet. Takes a hash or a name.
 */
declare function GetDefaultItemSlotInfo(
  this: void,
  i0: number,
  item: number | string,
  p1: number | string
): number;

/**
 * Gets the entities from prop set.
 *
 * Native `0x9F01F96A8C7D8E49`. Its name is unconfirmed.
 * @param propSet The prop set.
 * @param itemSet The item set.
 * @param model The model. Takes a hash or a name.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function GetEntitiesFromPropSet(
  this: void,
  propSet: AmericasmEntity,
  itemSet: number,
  model: number | string,
  p3: boolean,
  p4: boolean
): number;

/**
 * Gets the entities in volume.
 *
 * Native `0xD0BFF476779E8E5E`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param itemSet The item set.
 * @param entityType Which kinds of entities to return.
 */
declare function GetEntitiesInVolume(
  this: void,
  volume: number,
  itemSet: number,
  entityType: number
): number;

/**
 * Gets the entities near point.
 *
 * Native `0xF9ACE1E1A64A83B4`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param itemSet The item set.
 * @param p5 Whole number. What it does is not known yet.
 */
declare function GetEntitiesNearPoint(
  this: void,
  coords: vector3,
  radius: number,
  itemSet: number,
  p5: number
): number;

/**
 * Gets the game timer non scaled clipped.
 *
 * Native `0xDEFC528DB7C473AB`. Its name is unconfirmed.
 */
declare function GetGameTimerNonScaledClipped(this: void): number;

/**
 * Gets the group formation.
 *
 * Native `0xFF836F94EC5E4F9E`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetGroupFormation(this: void, entity: AmericasmEntity): number;

/**
 * Gets the hash key.
 *
 * Native `0x36D40BF6D8EA1B16`. Its name is unconfirmed.
 * @param text The text to use.
 */
declare function GetHashKey(this: void, text: string): number;

/**
 * Gets the hash of this script name.
 *
 * Native `0xA3D9B69F43D36D80`.
 */
declare function GetHashOfThisScriptName(this: void): number;

/**
 * Gets the hash of thread.
 *
 * Native `0xCA4D7C2F8DB34762`. Its name is unconfirmed.
 * @param threadId The thread id.
 */
declare function GetHashOfThread(this: void, threadId: number): number;

/**
 * Gets the hold to reel setting enabled.
 *
 * Native `0x705AD601A6AD205C`. Its name is unconfirmed.
 */
declare function GetHoldToReelSettingEnabled(this: void): number;

/**
 * Gets the hour from epoch seconds.
 *
 * Native `0xBF3452B158BC08F6`. Its name is unconfirmed.
 * @param epochSeconds Unix time in seconds.
 */
declare function GetHourFromEpochSeconds(this: void, epochSeconds: number): number;

/**
 * Gets the id of this thread.
 *
 * Native `0x9410969FAAADA3CB`.
 */
declare function GetIdOfThisThread(this: void): number;

/**
 * Gets the indexed item in item set.
 *
 * Native `0xF05489EDD8A5D1D3`.
 * @param index Which entry to use.
 * @param itemset The item set.
 */
declare function GetIndexedItemInItemset(this: void, index: number, itemset: number): number;

/**
 * Gets the interaction action by index.
 *
 * Native `0xCA41C9B9C49CCCF3`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param actionIndex Which interaction action to use.
 */
declare function GetInteractionActionByIndex(
  this: void,
  prompt: number,
  actionIndex: number
): number;

/**
 * Gets the interaction action id.
 *
 * Native `0xA484B343073ABC02`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param actionKey The action. Takes a hash or a name.
 */
declare function GetInteractionActionId(
  this: void,
  prompt: number,
  actionKey: number | string
): number;

/**
 * Gets the interaction action type 3 value.
 *
 * Native `0x78981250A8645F75`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function GetInteractionActionType_3Value(this: void, action: number): number;

/**
 * Gets the is animal.
 *
 * Native `0x0BAB99D665EFF0E3`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetIsAnimal(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the is bird.
 *
 * Native `0x9ED3B6563CB95AB9`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function GetIsBird(this: void, entity: AmericasmEntity): boolean;

/**
 * Gets the is waypoint recording loaded.
 *
 * Native `0x5FF9C3A234B17417`.
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function GetIsWaypointRecordingLoaded(this: void, name: number): boolean;

/**
 * Gets the item interaction item id.
 *
 * Native `0x442FF77C7FBBDA3B`.
 * @param ped The ped (a person or animal).
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function GetItemInteractionItemId(this: void, ped: AmericasmEntity, b1: boolean): number;

/**
 * Gets the item interaction state.
 *
 * Native `0x390A1492955C235D`.
 * @param ped The ped (a person or animal).
 */
declare function GetItemInteractionState(this: void, ped: AmericasmEntity): number;

/**
 * Gets the item role max level count.
 *
 * Native `0xF130826A5222E183`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param inventoryId The inventory id.
 * @param eRoleMaxLevel The role. Takes a hash or a name.
 */
declare function GetItemRoleMaxLevelCount(
  this: void,
  i0: number,
  inventoryId: number,
  eRoleMaxLevel: number | string
): number;

/**
 * Gets the item set size.
 *
 * Native `0x539FE756AA0D1C8A`.
 * @param itemset The item set.
 */
declare function GetItemsetSize(this: void, itemset: number): number;

/**
 * Gets the item slot max count.
 *
 * Native `0x1D895AB517F1AF41`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param provision The provision. Takes a hash or a name.
 * @param slotId The slot. Takes a hash or a name.
 */
declare function GetItemSlotMaxCount(
  this: void,
  i0: number,
  provision: number | string,
  slotId: number | string
): number;

/**
 * Gets the item type.
 *
 * Native `0x87206AAC2372D00B`. Its name is unconfirmed.
 * @param handle The handle.
 */
declare function GetItemType(this: void, handle: number): number;

/**
 * Gets the jack target.
 *
 * Native `0x6042CBD2AB795862`.
 * @param ped The ped (a person or animal).
 * @returns Handle of a ped.
 */
declare function GetJackTarget(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the landing gear state.
 *
 * Native `0xE0A329F24C24000F`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function GetLandingGearState(this: void, vehicle: AmericasmEntity): number;

/**
 * Gets the matching entities.
 *
 * Native `0xD6BD37C27B33065E`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param itemSet The item set.
 * @param entityType Which kinds of entities to return.
 * @param p3 Whole number. What it does is not known yet.
 * @param p4 What it selects is not known yet. Takes a hash or a name.
 * @param p5 Text. What it is used for is not known yet.
 */
declare function GetMatchingEntities(
  this: void,
  volume: number,
  itemSet: number,
  entityType: number,
  p3: number,
  p4: number | string,
  p5: string
): number;

/**
 * Gets the max wanted level.
 *
 * Native `0x1D4867B52FB3052E`.
 */
declare function GetMaxWantedLevel(this: void): number;

/**
 * Gets the milliseconds per game minute.
 *
 * Native `0x9AFE13AD1B3472ED`.
 */
declare function GetMillisecondsPerGameMinute(this: void): number;

/**
 * Gets the named character indexed value.
 *
 * Native `0x191BF9A5317725A0`. Its name is unconfirmed.
 * @param characterKey The persistent character. Takes a hash or a name. The game's scripts use
 * `player_lucia`, `player_jason`.
 * @param arg1 `true` or `false`. What it does is not known yet.
 */
declare function GetNamedCharacterIndexedValue(
  this: void,
  characterKey: number | string,
  arg1: boolean
): number;

/**
 * Gets the number of fires in range.
 *
 * Native `0x0519E1F7069E8439`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function GetNumberOfFiresInRange(this: void, coords: vector3, radius: number): number;

/**
 * Gets the num models in population set.
 *
 * Native `0x2F1B8A9B5E1CE8E1`.
 * @param popSetHash The pop set. Takes a hash or a name.
 */
declare function GetNumModelsInPopulationSet(this: void, popSetHash: number | string): number;

/**
 * Gets the num reserved ambient peds desired.
 *
 * Native `0x9E355B979D21B90F`. Its name is unconfirmed.
 */
declare function GetNumReservedAmbientPedsDesired(this: void): number;

/**
 * Gets the num reserved ambient peds ready.
 *
 * Native `0x887E6440A3E97AAD`. Its name is unconfirmed.
 */
declare function GetNumReservedAmbientPedsReady(this: void): number;

/**
 * Gets the offset from position and heading in world position.
 *
 * Native `0x1FCA5ECCE9C1DAD2`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param xPos X coordinate.
 * @param vec2 Position, direction or size: which one is not known yet.
 */
declare function GetOffsetFromCoordAndHeadingInWorldCoords(
  this: void,
  vec0: vector3,
  xPos: number,
  vec2: vector3
): vector3;

/**
 * Gets the optimal carry config.
 *
 * Native `0x1B73B694CB0FF758`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param index Which entry to use.
 */
declare function GetOptimalCarryConfig(this: void, entity: AmericasmEntity, index: number): number;

/**
 * Gets the peds jacker.
 *
 * Native `0x93E1FB3064ED723C`.
 * @param ped The ped (a person or animal).
 * @returns Handle of a ped.
 */
declare function GetPedsJacker(this: void, ped: AmericasmEntity): AmericasmEntity;

/**
 * Gets the persistent character outfit.
 *
 * Native `0x8213FCAC2369AA2B`. Its name is unconfirmed.
 * @param persCharHash The persistent character. Takes a hash or a name.
 */
declare function GetPerscharOutfit(this: void, persCharHash: number | string): number;

/**
 * Gets the relationship between peds.
 *
 * Native `0xF1508EDE145A52C5`.
 * @param ped1 The first ped.
 * @param ped2 The second ped.
 */
declare function GetRelationshipBetweenPeds(
  this: void,
  ped1: AmericasmEntity,
  ped2: AmericasmEntity
): number;

/**
 * Gets the scoped byte setting.
 *
 * Native `0x455AEFACDC8EA909`. Its name is unconfirmed.
 * @param keyOffset Offset from the key.
 * @param defaultValue `true` or `false` for the option “default value”.
 */
declare function GetScopedByteSetting(
  this: void,
  keyOffset: number,
  defaultValue: boolean
): boolean;

/**
 * Gets the scripted cover point position.
 *
 * Native `0x03D5C17AA6B5EFD7`.
 * @param coverpoint The coverpoint.
 */
declare function GetScriptedCoverPointCoords(this: void, coverpoint: number): vector3;

/**
 * Gets the script instance guid.
 *
 * Native `0x6FBAC3921B05138F`. Its name is unconfirmed.
 * @param script The script. Takes a number: a text name becomes 0.
 * @returns Handle of an entity.
 */
declare function GetScriptInstanceGuid(this: void, script: number): AmericasmEntity;

/**
 * Gets the script placement key.
 *
 * Native `0x6B56EBD5447CE98C`. Its name is unconfirmed.
 * @param script The script. Takes a number: a text name becomes 0.
 */
declare function GetScriptPlacementKey(this: void, script: number): number;

/**
 * Gets the snow level.
 *
 * Native `0xBE41E8F6E1A28D8F`.
 */
declare function GetSnowLevel(this: void): number;

/**
 * Gets the stamina depletion multiplier.
 *
 * Native `0xA65F76A47DA0922A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetStaminaDepletionMultiplier(this: void, ped: AmericasmEntity): number;

/**
 * Gets the stamina recharge multiplier.
 *
 * Native `0x09CB540F1897814D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function GetStaminaRechargeMultiplier(this: void, ped: AmericasmEntity): number;

/**
 * Gets the status of savegame operation.
 *
 * Native `0x086AC7EAE4F9A5D4`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function GetStatusOfSavegameOperation(this: void, p0: number): number;

/**
 * Gets the status of save high quality photo.
 *
 * Native `0x8BF6DC7C2999C13C`.
 */
declare function GetStatusOfSaveHighQualityPhoto(this: void): number;

/**
 * Gets the status of sorted list operation.
 *
 * Native `0x8BF742F34D776B32`.
 */
declare function GetStatusOfSortedListOperation(this: void): number;

/**
 * Gets the status of take high quality photo.
 *
 * Native `0xC334E8DAB5C258B3`.
 */
declare function GetStatusOfTakeHighQualityPhoto(this: void): number;

/**
 * Gets the street name at position.
 *
 * Native `0x4B3E1B3FD14BEF8D`.
 * @param coords Position in the world.
 * @returns streetName: Hash of the street name. crossingRoad: Hash of the crossing street's name.
 */
declare function GetStreetNameAtCoord(
  this: void,
  coords: vector3
): LuaMultiReturn<[streetName: number, crossingRoad: number]>;

/**
 * Gets the transport config flag.
 *
 * Native `0x33E332430C7D36D3`.
 * @param transportEntity The transport the seats belong to.
 * @param flagId Which flag or flags to use. The values are not documented yet.
 */
declare function GetTransportConfigFlag(
  this: void,
  transportEntity: AmericasmEntity,
  flagId: number
): boolean;

/**
 * Gets the tv volume.
 *
 * Native `0xCEA3CA9CBC0E6009`. Its name is unconfirmed.
 */
declare function GetTvVolume(this: void): number;

/**
 * Gets the usingnightvision.
 *
 * Native `0x52ABE06D336CE110`. Its name is unconfirmed.
 */
declare function GetUsingnightvision(this: void): boolean;

/**
 * Gets the usingseethrough.
 *
 * Native `0x0B15CA92A2856813`. Its name is unconfirmed.
 */
declare function GetUsingseethrough(this: void): boolean;

/**
 * Gets the volume bounds.
 *
 * Native `0x0D239F60A8C8E665`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 * @returns min: Lowest corner. max: Highest corner.
 */
declare function GetVolumeBounds(
  this: void,
  volume: number
): LuaMultiReturn<[min: vector3, max: vector3]>;

/**
 * Gets the volume position.
 *
 * Native `0xC59D079908F0FFFE`.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function GetVolumeCoords(this: void, volume: number): vector3;

/**
 * Gets the volume id by key.
 *
 * Native `0x07DF407B3A0722FF`. Its name is unconfirmed.
 * @param volumeKey The volume. Takes a number: a text name becomes 0.
 */
declare function GetVolumeIdByKey(this: void, volumeKey: number): number;

/**
 * Gets the volume rotation.
 *
 * Native `0xEB76EEDDE798A436`.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function GetVolumeRotation(this: void, volume: number): vector3;

/**
 * Gets the volume scale.
 *
 * Native `0xBE922981C1D5DA4D`.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function GetVolumeScale(this: void, volume: number): vector3;

/**
 * Gets the wanted level threshold.
 *
 * Native `0x708270F8E4E5C4CA`.
 * @param wantedLevel The wanted level.
 */
declare function GetWantedLevelThreshold(this: void, wantedLevel: number): number;

/**
 * Gets the wanted score.
 *
 * Native `0xB7E09B7422A029FE`.
 * @param player The player's ped.
 */
declare function GetWantedScore(this: void, player: AmericasmEntity): number;

/**
 * Gets the waypoint position.
 *
 * Native `0x3C0878C4D64CF2F8`. Its name is unconfirmed.
 */
declare function GetWaypointCoords(this: void): vector3;

/**
 * Gets the waypoint distance along route.
 *
 * Native `0x789C1B685A4896FA`.
 * @param name The name. Takes a number: a text name becomes 0.
 * @param point Id of the tracked point.
 */
declare function GetWaypointDistanceAlongRoute(this: void, name: number, point: number): number;

/**
 * Gets the weapontype group.
 *
 * Native `0xAE6600DA1235EB35`.
 * @param weaponHash The weapon. Takes a hash or a name.
 */
declare function GetWeapontypeGroup(this: void, weaponHash: number | string): number;

/**
 * Has collision loaded around position? Returns `true` or `false`.
 *
 * Native `0xEC63BA54940423B9`.
 * @param vec0 Position, direction or size: which one is not known yet.
 */
declare function HasCollisionLoadedAroundPosition(this: void, vec0: vector3): boolean;

/**
 * Has flow flag? Returns `true` or `false`.
 *
 * Native `0xD0D3FDB70A5FEE95`. Its name is unconfirmed.
 * @param flagKey The flag. Takes a hash or a name. The game's scripts use `flowchapter1`.
 */
declare function HasFlowFlag(this: void, flagKey: number | string): boolean;

/**
 * Has motion type asset loaded? Returns `true` or `false`.
 *
 * Native `0x5E332FCB7AB4364E`.
 * @param nameHash The name. Takes a hash or a name.
 * @param ped The ped (a person or animal).
 */
declare function HasMotionTypeAssetLoaded(
  this: void,
  nameHash: number | string,
  ped: AmericasmEntity
): boolean;

/**
 * Has prop set loaded 2? Returns `true` or `false`.
 *
 * Native `0xB29582692F6F5410`. Its name is unconfirmed.
 * @param hash What to use, by name. Takes a hash or a name.
 */
declare function HasPropSetLoaded_2(this: void, hash: number | string): boolean;

/**
 * Has requested carriable config loaded? Returns `true` or `false`.
 *
 * Native `0x7B5833A6470AD5C0`. Its name is unconfirmed.
 * @param carriableConfig How the item is carried. Takes a hash or a name.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function HasRequestedCarriableConfigLoaded(
  this: void,
  carriableConfig: number | string,
  entity: AmericasmEntity
): boolean;

/**
 * Has streamed texture dictionary loaded? Returns `true` or `false`.
 *
 * Native `0xEAF6001B418DA6E2`.
 * @param txdHash The texture dictionary. Takes a hash or a name.
 */
declare function HasStreamedTxdLoaded(this: void, txdHash: number | string): boolean;

/**
 * Inventory get character inventory id.
 *
 * Native `0x1D700EA3D8997483`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function InventoryGetCharacterInventoryId(this: void, i0: number): number;

/**
 * Inventory get full inventory item data.
 *
 * Native `0x4FC0409EFDA5E4E0`. Its name is unconfirmed.
 * @param p3 Whole number. What it does is not known yet.
 * @param p4 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function InventoryGetFullInventoryItemData(this: void, p3: number, p4: number): number;

/**
 * Inventory get inventory is valid.
 *
 * Native `0x966C9177B27F5C85`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function InventoryGetInventoryIsValid(this: void, i0: number): boolean;

/**
 * Inventory get inventory item compatible slots.
 *
 * Native `0x6F84BBD7653AC349`. Its name is unconfirmed.
 * @param item The item. Takes a hash or a name.
 * @param maxResults Highest number of results to return.
 * @returns slotIds: The slot ids.
 */
declare function InventoryGetInventoryItemCompatibleSlots(
  this: void,
  item: number | string,
  maxResults: number
): LuaMultiReturn<[result: boolean, slotIds: number]>;

/**
 * Inventory get inventory item count with itemid.
 *
 * Native `0x0368842118780FA2`. Its name is unconfirmed.
 * @param inventoryId The inventory id.
 * @param eInventoryItem The item. Takes a hash or a name.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function InventoryGetInventoryItemCountWithItemid(
  this: void,
  inventoryId: number,
  eInventoryItem: number | string,
  p2: boolean
): number;

/**
 * Inventory get mission inventory id.
 *
 * Native `0xCB42F8FF25FC62F2`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function InventoryGetMissionInventoryId(this: void, i0: number): number;

/**
 * Inventory is reserved inventory id.
 *
 * Native `0x4C1CEDAD1A068D83`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function InventoryIsReservedInventoryId(this: void, i0: number): boolean;

/**
 * Inventory release item collection.
 *
 * Native `0xE6BD179ABD5D0CC5`. Its name is unconfirmed.
 * @param collectionId The collection id.
 */
declare function InventoryReleaseItemCollection(this: void, collectionId: number): boolean;

/**
 * Inverse kinematics is active.
 *
 * Native `0xAF2338BA9F67EC6E`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param ikIndex Which inverse-kinematics solver to use.
 */
declare function InverseKinematicsIsActive(
  this: void,
  ped: AmericasmEntity,
  ikIndex: number
): boolean;

/**
 * Is animal skinned? Returns `true` or `false`.
 *
 * Native `0xE63EAC6E775AA9B4`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function IsAnimalSkinned(this: void, ped: AmericasmEntity): boolean;

/**
 * Is any conversation playing? Returns `true` or `false`.
 *
 * Native `0x0FE6A1905D353621`. Its name is unconfirmed.
 * @param currentScriptOnly `true` to count only this script's conversations.
 */
declare function IsAnyConversationPlaying(this: void, currentScriptOnly: boolean): boolean;

/**
 * Is collision marked outside? Returns `true` or `false`.
 *
 * Native `0xAE81DA4D0D6EC694`.
 * @param coords Position in the world.
 */
declare function IsCollisionMarkedOutside(this: void, coords: vector3): boolean;

/**
 * Is compound flag by index set? Returns `true` or `false`.
 *
 * Native `0xCF5DB566FA7A2231`. Its name is unconfirmed.
 * @param compoundKey The compound. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `compoundkoltbowlingalley`, `compoundkoltabandonedhotel`,
 * `compoundkoltandassociatesdocks`.
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 */
declare function IsCompoundFlagByIndexSet(
  this: void,
  compoundKey: number,
  flagIndex: number
): boolean;

/**
 * Is control target flag 34 bit 0 set with filter? Returns `true` or `false`.
 *
 * Native `0x3ADEA79DDF95AD81`. Its name is unconfirmed.
 * @param target The target. Its type is not known yet.
 */
declare function IsControlTargetFlag_34Bit_0SetWithFilter(this: void, target: unknown): boolean;

/**
 * Is entry point for seat clear? Returns `true` or `false`.
 *
 * Native `0x0B5C14A87F22334D`.
 * @param ped The ped (a person or animal).
 * @param vehicle The vehicle.
 * @param seatIndex Index of the vehicle seat.
 * @param side `true` or `false` for the option “side”.
 * @param onEnter `true` or `false` for the option “on enter”.
 */
declare function IsEntryPointForSeatClear(
  this: void,
  ped: AmericasmEntity,
  vehicle: AmericasmEntity,
  seatIndex: number,
  side: boolean,
  onEnter: boolean
): boolean;

/**
 * Is gameplay hint active? Returns `true` or `false`.
 *
 * Native `0xFDDC69CD2E8ECC64`. Its name is unconfirmed.
 */
declare function IsGameplayHintActive(this: void): boolean;

/**
 * Is incident valid? Returns `true` or `false`.
 *
 * Native `0x2BEDDB95C60D4E45`.
 * @param incidentId The incident id.
 * @param b1 `true` or `false`. What it does is not known yet.
 */
declare function IsIncidentValid(this: void, incidentId: number, b1: boolean): boolean;

/**
 * Is interaction action flag bit 20 set? Returns `true` or `false`.
 *
 * Native `0xBBCAC00C33D6CC3C`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function IsInteractionActionFlagBit_20Set(this: void, action: number): boolean;

/**
 * Is interaction action in state 1? Returns `true` or `false`.
 *
 * Native `0x8BA5CC8DCA89ED52`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function IsInteractionActionInState_1(this: void, action: number): boolean;

/**
 * Is interpolating from script cams? Returns `true` or `false`.
 *
 * Native `0x138F8EF9DAEDBE35`.
 */
declare function IsInterpolatingFromScriptCams(this: void): boolean;

/**
 * Is interpolating to script cams? Returns `true` or `false`.
 *
 * Native `0x82BEAB87BC5462A5`.
 */
declare function IsInterpolatingToScriptCams(this: void): boolean;

/**
 * Is item set valid? Returns `true` or `false`.
 *
 * Native `0xAC10A3892CF89A2E`.
 * @param itemset The item set.
 */
declare function IsItemsetValid(this: void, itemset: number): boolean;

/**
 * Is look inverted? Returns `true` or `false`.
 *
 * Native `0xED7FFEF28849EDAC`.
 */
declare function IsLookInverted(this: void): boolean;

/**
 * Is move blend ratio running? Returns `true` or `false`.
 *
 * Native `0xFE6656C62B279C93`.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 */
declare function IsMoveBlendRatioRunning(this: void, moveBlendRatio: number): boolean;

/**
 * Is move blend ratio sprinting? Returns `true` or `false`.
 *
 * Native `0x0567EB1DDB5D528B`.
 * @param moveBlendRatio Movement speed: 0.0 stands still, higher is faster.
 */
declare function IsMoveBlendRatioSprinting(this: void, moveBlendRatio: number): boolean;

/**
 * Is other protagonist available? Returns `true` or `false`.
 *
 * Native `0x11826210DD9800F0`. Its name is unconfirmed.
 */
declare function IsOtherProtagonistAvailable(this: void): boolean;

/**
 * Is persistent character dead? Returns `true` or `false`.
 *
 * Native `0x59F8BD2814674C73`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function IsPersistentCharacterDead(this: void, persChar: AmericasmEntity): boolean;

/**
 * Is persistent character valid? Returns `true` or `false`.
 *
 * Native `0x6ECCAA0C7FF20C03`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function IsPersistentCharacterValid(this: void, persChar: AmericasmEntity): boolean;

/**
 * Is point in volume? Returns `true` or `false`.
 *
 * Native `0xEF3A3F140DA958AD`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param coords Position in the world.
 */
declare function IsPointInVolume(this: void, volume: number, coords: vector3): boolean;

/**
 * Is position occupied? Returns `true` or `false`.
 *
 * Native `0xBC7CEFEA7DA35C12`.
 * @param coords Position in the world.
 * @param range Distance in metres.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param checkVehicles `true` to count vehicles.
 * @param checkPeds `true` to count peds.
 * @param p7 `true` or `false`. What it does is not known yet.
 * @param p8 `true` or `false`. What it does is not known yet.
 * @param ignoreEntity An entity the test leaves out.
 * @param p10 `true` or `false`. What it does is not known yet.
 */
declare function IsPositionOccupied(
  this: void,
  coords: vector3,
  range: number,
  p4: boolean,
  checkVehicles: boolean,
  checkPeds: boolean,
  p7: boolean,
  p8: boolean,
  ignoreEntity: AmericasmEntity,
  p10: boolean
): boolean;

/**
 * Is scripted conversation created? Returns `true` or `false`.
 *
 * Native `0x282AFA82276AFB26`. Its name is unconfirmed.
 * @param convoRoot Id of the conversation.
 */
declare function IsScriptedConversationCreated(this: void, convoRoot: number): boolean;

/**
 * Is scripted conversation loaded? Returns `true` or `false`.
 *
 * Native `0x858898C820F2AB41`.
 * @param convoRoot Id of the conversation.
 */
declare function IsScriptedConversationLoaded(this: void, convoRoot: number): boolean;

/**
 * Is scripted conversation playing? Returns `true` or `false`.
 *
 * Native `0xD099E30AE1338986`.
 * @param scene The scene.
 */
declare function IsScriptedConversationPlaying(this: void, scene: number): boolean;

/**
 * Is scripted conversion ongoing? Returns `true` or `false`.
 *
 * Native `0xF5F5E1980FE3A8F1`. Its name is unconfirmed.
 * @param scene The scene.
 */
declare function IsScriptedConversionOngoing(this: void, scene: number): boolean;

/**
 * Is script global shaking? Returns `true` or `false`.
 *
 * Native `0x37FE7726C15C4CAF`. Its name is unconfirmed.
 */
declare function IsScriptGlobalShaking(this: void): boolean;

/**
 * Is shocking event in sphere? Returns `true` or `false`.
 *
 * Native `0xF9F29CAB624B81E9`.
 * @param eventType The event type.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function IsShockingEventInSphere(
  this: void,
  eventType: number,
  coords: vector3,
  radius: number
): boolean;

/**
 * Is special ability active? Returns `true` or `false`.
 *
 * Native `0x82569A0F4E9DDC34`.
 * @param player The player's ped.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function IsSpecialAbilityActive(this: void, player: AmericasmEntity, p1: number): boolean;

/**
 * Is special ability enabled? Returns `true` or `false`.
 *
 * Native `0xA062B76B21937A68`.
 * @param player The player's ped.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function IsSpecialAbilityEnabled(this: void, player: AmericasmEntity, p1: number): boolean;

/**
 * Is sphere visible? Returns `true` or `false`.
 *
 * Native `0x05D67639D16BE4A0`.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function IsSphereVisible(this: void, coords: vector3, radius: number): boolean;

/**
 * Is thread active? Returns `true` or `false`.
 *
 * Native `0x27059BE8B91651C9`.
 * @param threadId The thread id.
 * @param ignoreKilledState `true` or `false` for the option “ignore killed state”.
 */
declare function IsThreadActive(this: void, threadId: number, ignoreKilledState: boolean): boolean;

/**
 * Is thread exit requested? Returns `true` or `false`.
 *
 * Native `0x1CF8044161B109EA`.
 */
declare function IsThreadExitRequested(this: void): boolean;

/**
 * Is tracked point visible? Returns `true` or `false`.
 *
 * Native `0xEA604B72344FA945`.
 * @param point Id of the tracked point.
 */
declare function IsTrackedPointVisible(this: void, point: number): boolean;

/**
 * Is transport seat occupied? Returns `true` or `false`.
 *
 * Native `0xC2F89CE1D1D1F9FD`. Its name is unconfirmed.
 * @param transportEntity The transport the seats belong to.
 * @param seatIndex Index of the vehicle seat.
 */
declare function IsTransportSeatOccupied(
  this: void,
  transportEntity: AmericasmEntity,
  seatIndex: number
): boolean;

/**
 * Is using keyboard and mouse.
 *
 * Native `0xD81D48E75A8E2B98`.
 * @param control Control index, 0 to 360.
 */
declare function IsUsingKeyboardAndMouse(this: void, control: number): number;

/**
 * Is waypoint active? Returns `true` or `false`.
 *
 * Native `0x3954A11BDFD4E440`.
 */
declare function IsWaypointActive(this: void): boolean;

/**
 * Item database: can equip item on category.
 *
 * Native `0xA88BD51A7A9006D3`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param key What to use, by name. Takes a hash or a name.
 * @param category The category. Takes a hash or a name.
 * @param slotId The slot. Takes a hash or a name.
 */
declare function ItemdatabaseCanEquipItemOnCategory(
  this: void,
  i0: number,
  key: number | string,
  category: number | string,
  slotId: number | string
): boolean;

/**
 * Item database: does item have tag.
 *
 * Native `0xA52A97A900A04A9F`. Its name is unconfirmed.
 * @param item The item. Takes a hash or a name.
 * @param tag The tag to look for. Takes a hash or a name.
 * @param tagType The kind of tag. Takes a hash or a name.
 */
declare function ItemdatabaseDoesItemHaveTag(
  this: void,
  item: number | string,
  tag: number | string,
  tagType: number | string
): boolean;

/**
 * Item database: fillout award item info.
 *
 * Native `0x229BB694EDE2DFFA`. Its name is unconfirmed.
 * @param award The award. Takes a hash or a name.
 * @param index Which entry to use.
 * @param i3 Whole number. What it does is not known yet.
 * @returns data: Whole number. Its meaning is not known yet.
 */
declare function ItemdatabaseFilloutAwardItemInfo(
  this: void,
  award: number | string,
  index: number,
  i3: number
): LuaMultiReturn<[result: boolean, data: number]>;

/**
 * Item database: fillout buy award acquire costs.
 *
 * Native `0x8985F65D4AD1DF09`. Its name is unconfirmed.
 * @param award The award. Takes a hash or a name.
 * @param p3 Whole number. What it does is not known yet.
 * @returns unk: Whole number. Its meaning is not known yet.
 */
declare function ItemdatabaseFilloutBuyAwardAcquireCosts(
  this: void,
  award: number | string,
  p3: number
): LuaMultiReturn<[result: boolean, unk: number]>;

/**
 * Item database: get acquire costs count.
 *
 * Native `0x6D2FBEBBFE02252C`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param key What to use, by name. Takes a hash or a name.
 */
declare function ItemdatabaseGetAcquireCostsCount(
  this: void,
  i0: number,
  key: number | string
): number;

/**
 * Item database: get award item count.
 *
 * Native `0x86A6E89EC0556D75`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param award The award. Takes a hash or a name.
 */
declare function ItemdatabaseGetAwardItemCount(
  this: void,
  i0: number,
  award: number | string
): number;

/**
 * Item database: get award unlock flag count.
 *
 * Native `0x386C7DC8B7DD631F`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param award The award. Takes a hash or a name.
 */
declare function ItemdatabaseGetAwardUnlockFlagCount(
  this: void,
  i0: number,
  award: number | string
): number;

/**
 * Item database: get bundle acquire costs count.
 *
 * Native `0x96D4162485CA58D5`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param bundle The bundle. Takes a hash or a name.
 */
declare function ItemdatabaseGetBundleAcquireCostsCount(
  this: void,
  i0: number,
  bundle: number | string
): number;

/**
 * Item database: get bundle id.
 *
 * Native `0xF494897576E5BA69`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param bundle The bundle. Takes a hash or a name.
 */
declare function ItemdatabaseGetBundleId(this: void, i0: number, bundle: number | string): number;

/**
 * Item database: get component item.
 *
 * Native `0x8DF3D1BE78AF0965`. Its name is unconfirmed.
 * @param collectionId The collection id.
 * @param index Which entry to use.
 * @returns key: The key.
 */
declare function ItemdatabaseGetComponentItem(
  this: void,
  collectionId: number,
  index: number
): LuaMultiReturn<[result: boolean, key: number]>;

/**
 * Item database: get fits slot count.
 *
 * Native `0x403064B9D68F2E29`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param category The category. Takes a hash or a name.
 */
declare function ItemdatabaseGetFitsSlotCount(
  this: void,
  i0: number,
  category: number | string
): number;

/**
 * Item database: get fits slot info.
 *
 * Native `0x9312AD9E88DEF3EB`. Its name is unconfirmed.
 * @param category The category. Takes a hash or a name.
 * @param index Which entry to use.
 * @param i3 Whole number. What it does is not known yet.
 * @returns slotId: The slot id.
 */
declare function ItemdatabaseGetFitsSlotInfo(
  this: void,
  category: number | string,
  index: number,
  i3: number
): LuaMultiReturn<[result: boolean, slotId: number]>;

/**
 * Item database: get has slot count.
 *
 * Native `0xA86288EFBB6EAF97`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param category The category. Takes a hash or a name.
 */
declare function ItemdatabaseGetHasSlotCount(
  this: void,
  i0: number,
  category: number | string
): number;

/**
 * Item database: get has slot info.
 *
 * Native `0x817C893075642F24`. Its name is unconfirmed.
 * @param category The category. Takes a hash or a name.
 * @param index Which entry to use.
 * @param i3 Whole number. What it does is not known yet.
 * @returns slotId: The slot id.
 */
declare function ItemdatabaseGetHasSlotInfo(
  this: void,
  category: number | string,
  index: number,
  i3: number
): LuaMultiReturn<[result: boolean, slotId: number]>;

/**
 * Item database: get item pathset.
 *
 * Native `0xCEE738C70BBAD317`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet. The game's scripts pass the hash of
 * `currency_cash`.
 * @param key What to use, by name. Takes a hash or a name.
 * @param defaultPathset The default pathset. Takes a hash or a name.
 */
declare function ItemdatabaseGetItemPathset(
  this: void,
  i0: number,
  key: number | string,
  defaultPathset: number | string
): number;

/**
 * Item database: get priority access award.
 *
 * Native `0xB3F7481910DAB0E5`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param award The award. Takes a hash or a name.
 */
declare function ItemdatabaseGetPriorityAccessAward(
  this: void,
  i0: number,
  award: number | string
): boolean;

/**
 * Item database: is bundle valid.
 *
 * Native `0x916359D1BCF77ED5`. Its name is unconfirmed.
 * @param bundle The bundle. Takes a hash or a name.
 * @param mode Which mode to use.
 */
declare function ItemdatabaseIsBundleValid(
  this: void,
  bundle: number | string,
  mode: number
): boolean;

/**
 * Item database: is buyable award valid.
 *
 * Native `0xC05BDDEBB318ACDF`.
 * @param i0 Whole number. What it does is not known yet.
 * @param award The award. Takes a hash or a name.
 */
declare function ItemdatabaseIsBuyableAwardValid(
  this: void,
  i0: number,
  award: number | string
): boolean;

/**
 * Item database: is intrinsic item.
 *
 * Native `0x5F9C66A1CC80771C`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param key What to use, by name. Takes a hash or a name.
 */
declare function ItemdatabaseIsIntrinsicItem(this: void, i0: number, key: number | string): boolean;

/**
 * Item database: is key valid.
 *
 * Native `0x77CCC02E92A2AE4E`. Its name is unconfirmed.
 * @param key What to use, by name. Takes a hash or a name.
 * @param mode Which mode to use.
 */
declare function ItemdatabaseIsKeyValid(this: void, key: number | string, mode: number): boolean;

/**
 * Item database: localization get num label types.
 *
 * Native `0x76EFB79531395BE1`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function ItemdatabaseLocalizationGetNumLabelTypes(
  this: void,
  i0: number,
  p0: number
): number;

/**
 * Item database: localization get num values.
 *
 * Native `0x5EC11515B677A27D`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function ItemdatabaseLocalizationGetNumValues(
  this: void,
  i0: number,
  p0: number,
  p1: number
): number;

/**
 * Item database: localization get type.
 *
 * Native `0x2FF8C2B53540A2BE`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function ItemdatabaseLocalizationGetType(
  this: void,
  i0: number,
  p0: number,
  p1: number
): number;

/**
 * Item database: localization get value.
 *
 * Native `0x23129158651A9EF0`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param p0 Whole number. What it does is not known yet.
 * @param label The label. Takes a hash or a name.
 * @param p2 Whole number. What it does is not known yet.
 */
declare function ItemdatabaseLocalizationGetValue(
  this: void,
  i0: number,
  p0: number,
  label: number | string,
  p2: number
): number;

/**
 * Item database: release item collection.
 *
 * Native `0x056CC52134484912`. Its name is unconfirmed.
 * @param collectionId The collection id.
 */
declare function ItemdatabaseReleaseItemCollection(this: void, collectionId: number): boolean;

/**
 * Lower forklift forks.
 *
 * Native `0x5B0D1BD10525D76C`. Its name is unconfirmed.
 * @param forklift The forklift: handle of a vehicle.
 */
declare function LowerForkliftForks(this: void, forklift: AmericasmEntity): void;

/**
 * Modify infinite trail vision.
 *
 * Native `0x4FA3C27CD75EC409`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function ModifyInfiniteTrailVision(
  this: void,
  player: AmericasmEntity,
  i1: number,
  toggle: boolean
): void;

/**
 * Modify volume lock location.
 *
 * Native `0x48F1C0CF13BC3D00`. Its name is unconfirmed.
 * @param volLock Id of the volume lock request.
 * @param coords Position in the world.
 */
declare function ModifyVolumeLockLocation(this: void, volLock: number, coords: vector3): void;

/**
 * Num crimes suppressed.
 *
 * Native `0x6E0B837F3F717FB3`.
 * @param player The player's ped.
 * @param crimeType The crime. Takes a hash or a name. The game's scripts use `crime_hit_and_run`,
 * `crime_trample`.
 */
declare function NumCrimesSuppressed(
  this: void,
  player: AmericasmEntity,
  crimeType: number | string
): number;

/**
 * Num pixels visible at tracked point.
 *
 * Native `0x25901836201CCD5A`. Its name is unconfirmed.
 * @param iTrackedPoint Id of the tracked point.
 */
declare function NumPixelsVisibleAtTrackedPoint(this: void, iTrackedPoint: number): number;

/**
 * Open reportugc menu.
 *
 * Native `0x450048896ACC781D`. Its name is unconfirmed.
 */
declare function OpenReportugcMenu(this: void): void;

/**
 * Parsed data: get num children.
 *
 * Native `0xAE6A18549414E972`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Whole number. What it does is not known yet.
 */
declare function ParseddataGetNumChildren(this: void, p0: number, p1: number): number;

/**
 * Parsed data: is file loaded.
 *
 * Native `0x2B9FD3899FC53CA0`.
 * @param fileHandle Handle of the opened file.
 */
declare function ParseddataIsFileLoaded(this: void, fileHandle: number): boolean;

/**
 * Parsed data: unload file.
 *
 * Native `0x3FA07E46ED6A980F`. Its name is unconfirmed.
 * @param fileHandle Handle of the opened file.
 */
declare function ParseddataUnloadFile(this: void, fileHandle: number): void;

/**
 * Pause bink movie.
 *
 * Native `0xC8E7BC3D89BC19D4`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function PauseBinkMovie(this: void, i0: number): void;

/**
 * Pause scripted conversation.
 *
 * Native `0x9328D4ED7ACF5288`.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function PauseScriptedConversation(
  this: void,
  p0: number,
  p1: boolean,
  p2: boolean,
  p3: boolean,
  p4: boolean
): void;

/**
 * Play bink movie.
 *
 * Native `0xA5016779EEC949E3`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function PlayBinkMovie(this: void, i0: number): void;

/**
 * Pop volume component type C2.
 *
 * Native `0x4AF6ED37F0E84EF1`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 */
declare function PopVolumeComponentTypeC2(this: void, volumeId: number): boolean;

/**
 * Printbool.
 *
 * Native `0x62632AEC5980F4FC`.
 * @param b0 `true` or `false`. What it does is not known yet.
 */
declare function Printbool(this: void, b0: boolean): void;

/**
 * Printfloat.
 *
 * Native `0x9610EA9C780FFA36`.
 * @param f0 Decimal number. What it does is not known yet.
 */
declare function Printfloat(this: void, f0: number): void;

/**
 * Printint.
 *
 * Native `0xCF25848518D1DCB4`.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function Printint(this: void, i0: number): void;

/**
 * Printstring.
 *
 * Native `0x5B0F1F5A271C2DD5`.
 * @param str0 Text. What it is used for is not known yet.
 */
declare function Printstring(this: void, str0: string): void;

/**
 * Printvector.
 *
 * Native `0xBF463411DC335470`.
 * @param vec0 Position, direction or size: which one is not known yet.
 */
declare function Printvector(this: void, vec0: vector3): void;

/**
 * Push volume component type C2.
 *
 * Native `0x4EFAAA8B00E43911`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 * @param componentParamsAddress The component params address. Its type is not known yet.
 */
declare function PushVolumeComponentTypeC2(
  this: void,
  volumeId: number,
  componentParamsAddress: unknown
): boolean;

/**
 * Queue operation to create sorted list of photos.
 *
 * Native `0x778CB5815BD120E1`.
 */
declare function QueueOperationToCreateSortedListOfPhotos(this: void): boolean;

/**
 * Queue savegame operation.
 *
 * Native `0x25B9A814D864F969`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function QueueSavegameOperation(this: void, p0: number): boolean;

/**
 * Queue stage update.
 *
 * Native `0xD5CD19991353BE92`. Its name is unconfirmed.
 * @param stageKey The stage. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `intro`, `outro`, `main`.
 */
declare function QueueStageUpdate(this: void, stageKey: number): void;

/**
 * Queue stage update with options.
 *
 * Native `0x83B0DF0FFCBE9C28`. Its name is unconfirmed.
 * @param stageKey The stage. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `intro`, `outro`, `main`.
 * @param options Options. The values are not documented yet.
 */
declare function QueueStageUpdateWithOptions(this: void, stageKey: number, options: number): void;

/**
 * Register flow flag.
 *
 * Native `0xDB9375109C264048`. Its name is unconfirmed.
 * @param flagDescriptorAddress The flag descriptor address. Its type is not known yet.
 */
declare function RegisterFlowFlag(this: void, flagDescriptorAddress: unknown): number;

/**
 * Register scoped resource key alias.
 *
 * Native `0xB08642659114809D`. Its name is unconfirmed.
 * @param resourceKey The resource. Takes a number: a text name becomes 0.
 * @param aliasKey The alias. Takes a number: a text name becomes 0.
 * @param arg2 Whole number. What it does is not known yet.
 */
declare function RegisterScopedResourceKeyAlias(
  this: void,
  resourceKey: number,
  aliasKey: number,
  arg2: number
): void;

/**
 * Register target.
 *
 * Native `0x05CB045DD0DA2651`.
 * @param ped The ped (a person or animal).
 * @param targetPed The target ped.
 * @param applySecondaryUpdate `true` or `false` for the option “apply secondary update”.
 */
declare function RegisterTarget(
  this: void,
  ped: AmericasmEntity,
  targetPed: AmericasmEntity,
  applySecondaryUpdate: boolean
): void;

/**
 * Release all commerce item images.
 *
 * Native `0x5B9DDC114B38F026`. Its name is unconfirmed.
 */
declare function ReleaseAllCommerceItemImages(this: void): void;

/**
 * Release bink movie.
 *
 * Native `0x1F33DC2C833FD48B`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function ReleaseBinkMovie(this: void, i0: number): void;

/**
 * Release lock volume.
 *
 * Native `0x1BB6E1EE02013391`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param volLockRequestId Id of the volume lock request.
 */
declare function ReleaseLockVolume(this: void, i0: number, volLockRequestId: number): void;

/**
 * Release outfit collection.
 *
 * Native `0x8D7FC24751107432`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function ReleaseOutfitCollection(this: void, i0: number): void;

/**
 * Release scoped resource key.
 *
 * Native `0xEB6E2CA502645108`. Its name is unconfirmed.
 * @param resourceKey The resource. Takes a number: a text name becomes 0.
 */
declare function ReleaseScopedResourceKey(this: void, resourceKey: number): void;

/**
 * Release stage named handles.
 *
 * Native `0x245E17293069B62F`. Its name is unconfirmed.
 * @param groupKey The group. Takes a hash or a name.
 * @param stageKey The stage. Takes a hash or a name. The game's scripts use `intro`, `global`,
 * `chase`.
 */
declare function ReleaseStageNamedHandles(
  this: void,
  groupKey: number | string,
  stageKey: number | string
): void;

/**
 * Remove all shocking events.
 *
 * Native `0xD546F23B2B85E973`.
 * @param p0 `true` or `false`. What it does is not known yet.
 */
declare function RemoveAllShockingEvents(this: void, p0: boolean): void;

/**
 * Remove all shocking events of type.
 *
 * Native `0xAC7B6F4BEE778C22`.
 * @param eventType The event type. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RemoveAllShockingEventsOfType(
  this: void,
  eventType: number | string,
  p1: boolean
): void;

/**
 * Remove ambient avoidance restriction.
 *
 * Native `0xF4D6BEFD8B3D4C23`. Its name is unconfirmed.
 * @param volume Id of the volume (a 3D area made by a script).
 */
declare function RemoveAmbientAvoidanceRestriction(this: void, volume: number): void;

/**
 * Remove cover point.
 *
 * Native `0xC276E8EA51D7836D`.
 * @param coverpoint The coverpoint.
 */
declare function RemoveCoverPoint(this: void, coverpoint: number): void;

/**
 * Remove decals in range.
 *
 * Native `0xFD6FD4BF7921A605`.
 * @param coords Position in the world.
 * @param range Distance in metres.
 */
declare function RemoveDecalsInRange(this: void, coords: vector3, range: number): void;

/**
 * Remove from item set.
 *
 * Native `0x4BD623DB3A455BCD`.
 * @param item The item.
 * @param itemset The item set.
 */
declare function RemoveFromItemset(this: void, item: number, itemset: number): void;

/**
 * Remove group.
 *
 * Native `0x89508FAC714D096F`.
 * @param entity The entity: a ped, vehicle or object.
 */
declare function RemoveGroup(this: void, entity: AmericasmEntity): void;

/**
 * Remove interaction prompt.
 *
 * Native `0xD00BBC05BA38C563`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function RemoveInteractionPrompt(this: void, prompt: number): void;

/**
 * Remove motion type asset.
 *
 * Native `0xBB6F93202184D4BE`. Its name is unconfirmed.
 * @param nameHash The name. Takes a hash or a name.
 * @param ped The ped (a person or animal).
 */
declare function RemoveMotionTypeAsset(
  this: void,
  nameHash: number | string,
  ped: AmericasmEntity
): void;

/**
 * Remove outfit collection item.
 *
 * Native `0x015459341C6A1F83`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function RemoveOutfitCollectionItem(this: void, i0: number, i1: number): boolean;

/**
 * Remove relationship group.
 *
 * Native `0x54C6C25D4945DBBB`.
 * @param groupHash The relationship group. Takes a hash or a name.
 */
declare function RemoveRelationshipGroup(this: void, groupHash: number | string): void;

/**
 * Remove scoped key registration.
 *
 * Native `0x3354F168955D6D0C`. Its name is unconfirmed.
 * @param placementKey The placement. Takes a number: a text name becomes 0.
 * @param registrationKey The registration. Takes a number: a text name becomes 0.
 */
declare function RemoveScopedKeyRegistration(
  this: void,
  placementKey: number,
  registrationKey: number
): void;

/**
 * Remove shocking event.
 *
 * Native `0xAC5CBAA61744C33D`.
 * @param event The event.
 */
declare function RemoveShockingEvent(this: void, event: number): boolean;

/**
 * Remove shocking event spawn blocking areas.
 *
 * Native `0x9ADBDF3A24DB6FDE`.
 */
declare function RemoveShockingEventSpawnBlockingAreas(this: void): void;

/**
 * Remove target.
 *
 * Native `0xC2735C01B8F8163D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param targetPed The target ped.
 */
declare function RemoveTarget(this: void, ped: AmericasmEntity, targetPed: AmericasmEntity): void;

/**
 * Remove veg modifier sphere.
 *
 * Native `0xFC04985D630E7C93`.
 * @param vegModifierHandle The veg modifier handle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function RemoveVegModifierSphere(this: void, vegModifierHandle: number, p1: boolean): void;

/**
 * Remove volume by id.
 *
 * Native `0x375442F85CEAD890`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 */
declare function RemoveVolumeById(this: void, volumeId: number): number;

/**
 * Remove volume key.
 *
 * Native `0x09E3FC0CC35714E5`. Its name is unconfirmed.
 * @param volumeId Id of the volume (a 3D area made by a script).
 * @param entryKey The entry. Takes a number: a text name becomes 0.
 */
declare function RemoveVolumeKey(this: void, volumeId: number, entryKey: number): void;

/**
 * Remove waypoint recording.
 *
 * Native `0x5E3DA23700E474B5`.
 * @param name The name. Takes a number: a text name becomes 0.
 */
declare function RemoveWaypointRecording(this: void, name: number): void;

/**
 * Render script cams.
 *
 * Native `0x1B6BD1B0CCD7EE98`.
 * @param render `true` to show script cameras, `false` to go back to the game camera.
 * @param ease `true` to blend between the cameras.
 * @param easeTime How long the camera blend takes, normally in milliseconds.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param renderingFlags Options, as bits.
 */
declare function RenderScriptCams(
  this: void,
  render: boolean,
  ease: boolean,
  easeTime: number,
  p3: boolean,
  p4: boolean,
  renderingFlags: number
): void;

/**
 * Report crime.
 *
 * Native `0xF787567009FC7988`.
 * @param wantedLvlThresh Wanted level limit for this crime.
 */
declare function ReportCrime(this: void, wantedLvlThresh: number): void;

/**
 * Report script state.
 *
 * Native `0xE16D7CEF323886E4`. Its name is unconfirmed.
 * @param reportKey The report. Takes a number: a text name becomes 0.
 * @param arg1 Whole number. What it does is not known yet.
 * @param stateKey The state. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `attracted`, `exhausted`, `engaged`.
 * @param arg3 Whole number. What it does is not known yet.
 * @param scriptGuid The script guid.
 */
declare function ReportScriptState(
  this: void,
  reportKey: number,
  arg1: number,
  stateKey: number,
  arg3: number,
  scriptGuid: AmericasmEntity
): void;

/**
 * Reserve ambient peds.
 *
 * Native `0x2570FD4B126A7D4C`. Its name is unconfirmed.
 * @param numPeds Number of peds.
 */
declare function ReserveAmbientPeds(this: void, numPeds: number): void;

/**
 * Reserve ambient peds total.
 *
 * Native `0xE01E29BB0FF71F45`. Its name is unconfirmed.
 * @param numPeds Number of peds.
 */
declare function ReserveAmbientPedsTotal(this: void, numPeds: number): void;

/**
 * Reset persistent character schedule.
 *
 * Native `0x6D32BF9374BBD8C5`. Its name is unconfirmed.
 * @param persCharHash The persistent character. Takes a hash or a name.
 */
declare function ResetPerscharSchedule(this: void, persCharHash: number | string): void;

/**
 * Reset script playback slot.
 *
 * Native `0xBD6EFF58FEBCBE8E`. Its name is unconfirmed.
 * @param playback The playback.
 * @param slotIndex Which slot to use.
 */
declare function ResetScriptPlaybackSlot(
  this: void,
  playback: AmericasmEntity,
  slotIndex: number
): void;

/**
 * Reset wanted level difficulty.
 *
 * Native `0x7174F351F9D2EB0E`.
 * @param player The player's ped.
 */
declare function ResetWantedLevelDifficulty(this: void, player: AmericasmEntity): void;

/**
 * Retask persistent character.
 *
 * Native `0x8023FCE99CE32D28`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function RetaskPersistentCharacter(this: void, persChar: AmericasmEntity): void;

/**
 * Revive persistent character.
 *
 * Native `0x687EADEAB6573D32`. Its name is unconfirmed.
 * @param persChar The persistent character.
 */
declare function RevivePerschar(this: void, persChar: AmericasmEntity): boolean;

/**
 * Roll down window.
 *
 * Native `0x295C2A6C00FD3840`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param windowIndex Index of the window.
 */
declare function RollDownWindow(this: void, vehicle: AmericasmEntity, windowIndex: number): void;

/**
 * Roll down windows.
 *
 * Native `0x96BAA334B9DDFC73`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 */
declare function RollDownWindows(this: void, vehicle: AmericasmEntity): void;

/**
 * Roll up window.
 *
 * Native `0xDA11EA31D6B94BA3`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param windowIndex Index of the window.
 */
declare function RollUpWindow(this: void, vehicle: AmericasmEntity, windowIndex: number): void;

/**
 * Save high quality photo.
 *
 * Native `0x8949756EA89C6027`.
 * @param unused Has no known effect.
 */
declare function SaveHighQualityPhoto(this: void, unused: boolean): boolean;

/**
 * Script thread iterator get next thread id.
 *
 * Native `0x817C8283C31C04E9`.
 */
declare function ScriptThreadIteratorGetNextThreadId(this: void): number;

/**
 * Script thread iterator reset.
 *
 * Native `0x232797B2C6C7D147`.
 */
declare function ScriptThreadIteratorReset(this: void): void;

/**
 * Sets the all neutral random peds flee this frame.
 *
 * Native `0x8192C08DE98AD255`.
 * @param player The player's ped.
 */
declare function SetAllNeutralRandomPedsFleeThisFrame(this: void, player: AmericasmEntity): void;

/**
 * Sets the all random peds flee this frame.
 *
 * Native `0xD0E214F52A3E6759`.
 * @param player The player's ped.
 */
declare function SetAllRandomPedsFleeThisFrame(this: void, player: AmericasmEntity): void;

/**
 * Sets the animal is wild.
 *
 * Native `0x320C3FF45146827B`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle The toggle.
 */
declare function SetAnimalIsWild(this: void, ped: AmericasmEntity, toggle: number): void;

/**
 * Sets the attribute base rank.
 *
 * Native `0xA2B82B1AA25ED1FD`.
 * @param ped The ped (a person or animal).
 * @param attributeIndex Which attribute to use.
 * @param newValue The value to use.
 */
declare function SetAttributeBaseRank(
  this: void,
  ped: AmericasmEntity,
  attributeIndex: number,
  newValue: number
): void;

/**
 * Sets the bink movie.
 *
 * Native `0x41A3B779106F0024`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param f5 Decimal number. What it does is not known yet.
 */
declare function SetBinkMovie(
  this: void,
  i0: number,
  b1: boolean,
  b2: boolean,
  i3: number,
  b4: boolean,
  f5: number
): number;

/**
 * Sets the bink movie volume.
 *
 * Native `0x1EB7555E83290BD6`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetBinkMovieVolume(this: void, i0: number, f1: number): void;

/**
 * Sets the blocking of non temporary events.
 *
 * Native `0x9268240B607556B2`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetBlockingOfNonTemporaryEvents(
  this: void,
  ped: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the blocking of non temporary events for ambient peds this frame.
 *
 * Native `0xBB7A09AC66EE0B5D`.
 * @param p0 `true` or `false`. What it does is not known yet.
 */
declare function SetBlockingOfNonTemporaryEventsForAmbientPedsThisFrame(
  this: void,
  p0: boolean
): void;

/**
 * Sets the breakout archetype.
 *
 * Native `0x9AA2150E664D5D1C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param archetype The archetype.
 */
declare function SetBreakoutArchetype(this: void, ped: AmericasmEntity, archetype: number): number;

/**
 * Sets the calmed wave height scaler.
 *
 * Native `0x72311B09CC69CACF`. Its name is unconfirmed.
 * @param height Height in metres.
 */
declare function SetCalmedWaveHeightScaler(this: void, height: number): void;

/**
 * Sets the cargo compartment open.
 *
 * Native `0x962F0852091C2C77`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param b1 `true` or `false`. What it does is not known yet.
 * @param b2 `true` or `false`. What it does is not known yet.
 * @param i3 Whole number. What it does is not known yet.
 */
declare function SetCargoCompartmentOpen(
  this: void,
  vehicle: AmericasmEntity,
  b1: boolean,
  b2: boolean,
  i3: number
): void;

/**
 * Sets the character state flag 1a0 by name.
 *
 * Native `0x42C4796C12979D28`. Its name is unconfirmed.
 * @param characterKey The persistent character. Takes a hash or a name. The game's scripts use
 * `ds_33_bartender_2`, `ky_44_fleeca_bank_teller_2`, `ky_44_fleeca_bank_clerk_1`.
 */
declare function SetCharacterStateFlag_1a0ByName(this: void, characterKey: number | string): void;

/**
 * Sets the combat float.
 *
 * Native `0xBE1267E300BE4B4E`.
 * @param ped The ped (a person or animal).
 * @param combatType Which combat setting to change.
 * @param value The value to use.
 */
declare function SetCombatFloat(
  this: void,
  ped: AmericasmEntity,
  combatType: number,
  value: number
): void;

/**
 * Sets the compound flag by index.
 *
 * Native `0x36F111084DF563F4`. Its name is unconfirmed.
 * @param compoundKey The compound. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `compoundfinalchaptermethfacility`, `compoundkingfishersbreedingcamp`,
 * `frontcriminalgasstationmeth`.
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 * @param enabled `true` to turn it on, `false` to turn it off.
 * @param arg3 Whole number. What it does is not known yet.
 */
declare function SetCompoundFlagByIndex(
  this: void,
  compoundKey: number,
  flagIndex: number,
  enabled: boolean,
  arg3: number
): void;

/**
 * Sets the control shake.
 *
 * Native `0xECA72F2AB74C7793`.
 * @param control Control index, 0 to 360.
 * @param duration How long it lasts, normally in milliseconds.
 * @param frequency The frequency.
 */
declare function SetControlShake(
  this: void,
  control: number,
  duration: number,
  frequency: number
): void;

/**
 * Sets the control value next frame.
 *
 * Native `0x045C4FA1175DA798`.
 * @param control Control index, 0 to 360.
 * @param action The action. Takes a hash or a name. The game's scripts use
 * `INPUT_VEH_PASSENGER_AIM`, `INPUT_MOVE_UD`, `INPUT_VEH_HORN`.
 * @param value The value to use.
 */
declare function SetControlValueNextFrame(
  this: void,
  control: number,
  action: number | string,
  value: number
): boolean;

/**
 * Sets the corpse ragdoll friction.
 *
 * Native `0x8794E410D8CADCC5`.
 * @param ped The ped (a person or animal).
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function SetCorpseRagdollFriction(this: void, ped: AmericasmEntity, p1: number): void;

/**
 * Sets the create random cops.
 *
 * Native `0xFDB2AC92EFD1974D`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetCreateRandomCops(this: void, toggle: boolean): void;

/**
 * Sets the current defense against players modifier.
 *
 * Native `0x02B214F5F961220E`. Its name is unconfirmed.
 * @param horse The horse: handle of a ped.
 * @param modifier Factor: 1.0 changes nothing.
 */
declare function SetCurrentDefenseAgainstPlayersModifier(
  this: void,
  horse: AmericasmEntity,
  modifier: number
): void;

/**
 * Sets the custom law dispatch response.
 *
 * Native `0x668D3D67FF63065D`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param dispatchResponseHash The dispatch response. Takes a hash or a name.
 * @param overrideKey The override. Takes a number: a text name becomes 0. The game's scripts pass
 * the hash of `LAW`.
 */
declare function SetCustomLawDispatchResponse(
  this: void,
  ped: AmericasmEntity,
  dispatchResponseHash: number | string,
  overrideKey: number
): void;

/**
 * Sets the decision maker.
 *
 * Native `0x3224705B751D067E`.
 * @param ped The ped (a person or animal).
 * @param name The name. Takes a hash or a name. The game's scripts use `timid`, `EMPTY`.
 */
declare function SetDecisionMaker(this: void, ped: AmericasmEntity, name: number | string): void;

/**
 * Sets the decision maker to default.
 *
 * Native `0x7C7049199463A3C7`.
 * @param ped The ped (a person or animal).
 */
declare function SetDecisionMakerToDefault(this: void, ped: AmericasmEntity): void;

/**
 * Sets the disable ambient melee move.
 *
 * Native `0xE34DDDDEB5DCE9F9`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableAmbientMeleeMove(
  this: void,
  player: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the disable breaking.
 *
 * Native `0x9DF182A4A313E57B`.
 * @param object The object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableBreaking(this: void, object: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the disable frag damage.
 *
 * Native `0xDE3E9304FE45C512`.
 * @param object The object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableFragDamage(this: void, object: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the disable random trains this frame.
 *
 * Native `0x178990082BD779FC`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetDisableRandomTrainsThisFrame(this: void, toggle: boolean): void;

/**
 * Sets the disable superdummy.
 *
 * Native `0x2646BDFDE8E92878`.
 * @param vehicle The vehicle.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetDisableSuperdummy(this: void, vehicle: AmericasmEntity, p1: boolean): void;

/**
 * Sets the driver ability.
 *
 * Native `0xFBD03A3C4E6A0057`.
 * @param driver The ped that drives.
 * @param ability Driving skill. Higher is better.
 */
declare function SetDriverAbility(this: void, driver: AmericasmEntity, ability: number): void;

/**
 * Sets the driver aggressiveness.
 *
 * Native `0x35EFB1C358CE09F7`.
 * @param driver The ped that drives.
 * @param aggressiveness How aggressively the ped drives. Higher is more aggressive.
 */
declare function SetDriverAggressiveness(
  this: void,
  driver: AmericasmEntity,
  aggressiveness: number
): void;

/**
 * Sets the driver racing modifier.
 *
 * Native `0xF15B4D68212A50A5`.
 * @param driver The ped that drives.
 * @param modifier Factor: 1.0 changes nothing.
 */
declare function SetDriverRacingModifier(
  this: void,
  driver: AmericasmEntity,
  modifier: number
): void;

/**
 * Sets the enable bound ankles.
 *
 * Native `0xA3A703D13AD1F07A`.
 * @param ped The ped (a person or animal).
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetEnableBoundAnkles(this: void, ped: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the enable handcuffs.
 *
 * Native `0x2A9ABD0520E5074A`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function SetEnableHandcuffs(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean
): void;

/**
 * Sets the fishing bait.
 *
 * Native `0x9C1989D664F3805F`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param withoutBuoy The without buoy.
 * @param instantly `true` to do it at once.
 */
declare function SetFishingBait(
  this: void,
  ped: AmericasmEntity,
  withoutBuoy: number,
  instantly: boolean
): boolean;

/**
 * Sets the focus pos and vel.
 *
 * Native `0x99BABF1DDA091077`.
 * @param coords Position in the world.
 * @param offset Offset from the entity.
 */
declare function SetFocusPosAndVel(this: void, coords: vector3, offset: vector3): void;

/**
 * Sets the force footstep update.
 *
 * Native `0x8132D53686975CF3`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param toggle The toggle.
 */
declare function SetForceFootstepUpdate(this: void, ped: AmericasmEntity, toggle: number): void;

/**
 * Sets the formation auto assign position.
 *
 * Native `0xDFBB931DB8709466`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetFormationAutoAssignPosition(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the game paused.
 *
 * Native `0xD74E21B50513F772`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetGamePaused(this: void, toggle: boolean): void;

/**
 * Sets the gravity level.
 *
 * Native `0x469B4D7149A5CD26`. Its name is unconfirmed.
 * @param level The level.
 */
declare function SetGravityLevel(this: void, level: number): void;

/**
 * Sets the group formation.
 *
 * Native `0x508173E131D0A03C`.
 * @param entity The entity: a ped, vehicle or object.
 * @param formationType Which formation the group uses.
 */
declare function SetGroupFormation(
  this: void,
  entity: AmericasmEntity,
  formationType: number
): void;

/**
 * Sets the group formation spacing.
 *
 * Native `0xB3D736E9E262BAFF`.
 * @param entity The entity: a ped, vehicle or object.
 * @param x X coordinate.
 * @param y Y coordinate.
 * @param z Z coordinate (height).
 */
declare function SetGroupFormationSpacing(
  this: void,
  entity: AmericasmEntity,
  x: number,
  y: number,
  z: number
): void;

/**
 * Sets the group separation range.
 *
 * Native `0x73011B1BBEFD387A`.
 * @param entity The entity: a ped, vehicle or object.
 * @param separationRange How far members may be from the group, in metres.
 */
declare function SetGroupSeparationRange(
  this: void,
  entity: AmericasmEntity,
  separationRange: number
): void;

/**
 * Sets the health recharge multiplier.
 *
 * Native `0x57C5EAAF21E4E6F8`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetHealthRechargeMultiplier(this: void, ped: AmericasmEntity, f1: number): void;

/**
 * Sets the horn enabled.
 *
 * Native `0xF7A6B2F189297C3E`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetHornEnabled(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the ik target.
 *
 * Native `0x903113263CD8863E`.
 * @param ped The ped (a person or animal).
 * @param ikIndex Which inverse-kinematics solver to use.
 * @param entityLookAt The entity to look at.
 * @param boneLookAt The bone to look at.
 * @param offset Offset from the entity.
 * @param p7 Whole number. What it does is not known yet.
 * @param blendInDuration How long blending in takes.
 * @param blendOutDuration How long blending out takes.
 */
declare function SetIkTarget(
  this: void,
  ped: AmericasmEntity,
  ikIndex: number,
  entityLookAt: AmericasmEntity,
  boneLookAt: number,
  offset: vector3,
  p7: number,
  blendInDuration: number,
  blendOutDuration: number
): void;

/**
 * Sets the input exclusive.
 *
 * Native `0x11D6124E121B891A`.
 * @param control Control index, 0 to 360.
 * @param action The action. Takes a hash or a name. The game's scripts use `INPUT_LOOK_UD`,
 * `INPUT_MOVE_DOWN_ONLY`, `INPUT_PARACHUTE_PITCH_DOWN_ONLY`.
 */
declare function SetInputExclusive(this: void, control: number, action: number | string): void;

/**
 * Sets the interaction action flag bit 1.
 *
 * Native `0xE269CCAD7058F5EE`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function SetInteractionActionFlagBit_1(this: void, action: number): void;

/**
 * Sets the interaction action flag bit 2.
 *
 * Native `0x5CFF2D77BF7C43F5`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function SetInteractionActionFlagBit_2(this: void, action: number): void;

/**
 * Sets the interaction action flag bit 5.
 *
 * Native `0x5960D85E51D7D4E1`. Its name is unconfirmed.
 * @param action Id of the action.
 */
declare function SetInteractionActionFlagBit_5(this: void, action: number): void;

/**
 * Sets the interaction action label.
 *
 * Native `0x6377BDA09140EF83`. Its name is unconfirmed.
 * @param action Id of the action.
 * @param labelKey The label. Takes a number: a text name becomes 0.
 */
declare function SetInteractionActionLabel(this: void, action: number, labelKey: number): void;

/**
 * Sets the interaction prompt discoverable name.
 *
 * Native `0xA8EB713BC9EADFD5`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param nameKey The name. Takes a number: a text name becomes 0.
 */
declare function SetInteractionPromptDiscoverableName(
  this: void,
  prompt: number,
  nameKey: number
): void;

/**
 * Sets the interaction prompt flag bit 1.
 *
 * Native `0xEE180F2C60D99935`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function SetInteractionPromptFlagBit_1(this: void, prompt: number): void;

/**
 * Sets the item interaction state.
 *
 * Native `0xCAC66A344CAC8F2A`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param itemInteractionState The item interaction state. Takes a hash or a name.
 * @param p2 Decimal number. What it does is not known yet.
 */
declare function SetItemInteractionState(
  this: void,
  ped: AmericasmEntity,
  itemInteractionState: number | string,
  p2: number
): void;

/**
 * Sets the max wanted level.
 *
 * Native `0x11DC91E6D75B42D3`.
 * @param maxWantedLevel Highest wanted level allowed.
 */
declare function SetMaxWantedLevel(this: void, maxWantedLevel: number): void;

/**
 * Sets the max wanted level 2.
 *
 * Native `0xEA51341D15921F32`. Its name is unconfirmed.
 * @param maxWantedLevel Highest wanted level allowed.
 */
declare function SetMaxWantedLevel_2(this: void, maxWantedLevel: number): void;

/**
 * Sets the milliseconds per game minute.
 *
 * Native `0xB7253097FB1124C7`. Its name is unconfirmed.
 * @param ms Time in milliseconds.
 */
declare function SetMillisecondsPerGameMinute(this: void, ms: number): void;

/**
 * Sets the min petrol level fraction.
 *
 * Native `0x6B5AE56CDDA2D72A`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param fraction Lowest fuel level allowed, 0.0 to 1.0. 1.0 keeps the tank full.
 */
declare function SetMinPetrolLevelFraction(
  this: void,
  vehicle: AmericasmEntity,
  fraction: number
): void;

/**
 * Sets the mission flag.
 *
 * Native `0xA57D0A7C46C570F5`. Its name is unconfirmed.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetMissionFlag(this: void, toggle: boolean): void;

/**
 * Sets the next desired move state.
 *
 * Native `0xF8608BD96BB7A1E7`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param nextMoveState Movement state to change to.
 */
declare function SetNextDesiredMoveState(
  this: void,
  vehicle: AmericasmEntity,
  nextMoveState: number
): void;

/**
 * Sets the pausemap position with radius.
 *
 * Native `0xB8D738A41F77B3E7`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 * @param b2 `true` or `false`. What it does is not known yet.
 */
declare function SetPausemapCoordsWithRadius(
  this: void,
  coords: vector3,
  radius: number,
  b2: boolean
): void;

/**
 * Sets the persistent character outfit.
 *
 * Native `0x12E2F421D207632D`. Its name is unconfirmed.
 * @param persCharHash The persistent character. Takes a hash or a name. The game's scripts use
 * `marv_carpenter`, `cal`, `scarlet_sun`.
 * @param outfit The outfit. Takes a hash or a name.
 */
declare function SetPerscharOutfit(
  this: void,
  persCharHash: number | string,
  outfit: number | string
): void;

/**
 * Sets the persistent character schedule.
 *
 * Native `0x513A2986E7829A0C`. Its name is unconfirmed.
 * @param persCharHash The persistent character. Takes a hash or a name.
 * @param schedule Which schedule to use.
 */
declare function SetPerscharSchedule(
  this: void,
  persCharHash: number | string,
  schedule: number
): void;

/**
 * Sets the petrol level fraction.
 *
 * Native `0x27AF2B2CB362AC7B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param fraction Fuel level, 0.0 (empty) to 1.0 (full). Values outside that range are rejected.
 */
declare function SetPetrolLevelFraction(
  this: void,
  vehicle: AmericasmEntity,
  fraction: number
): void;

/**
 * Sets the pop control sphere this frame.
 *
 * Native `0xC8DA141170B917D8`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param min Lowest value.
 * @param max Highest value.
 */
declare function SetPopControlSphereThisFrame(
  this: void,
  coords: vector3,
  min: number,
  max: number
): void;

/**
 * Sets the ragdoll blocking flags.
 *
 * Native `0x988D727BD996A138`.
 * @param ped The ped (a person or animal).
 * @param blockingFlag The blocking flag.
 */
declare function SetRagdollBlockingFlags(
  this: void,
  ped: AmericasmEntity,
  blockingFlag: number
): void;

/**
 * Sets the random boats.
 *
 * Native `0xB1C924780BB2BB92`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetRandomBoats(this: void, toggle: boolean): void;

/**
 * Sets the random trains.
 *
 * Native `0x817D5675EEA93911`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetRandomTrains(this: void, toggle: boolean): void;

/**
 * Sets the relationship between groups.
 *
 * Native `0xC8A5C85240DA1476`.
 * @param relationship How the first group treats the second.
 * @param group1 The first relationship group. Takes a hash or a name. The game's scripts use
 * `PLAYER`, `rel_player_ally`, `rel_player_enemy`.
 * @param group2 The second relationship group. Takes a hash or a name. The game's scripts use
 * `PLAYER`, `rel_player_ally`, `rel_player_enemy`.
 */
declare function SetRelationshipBetweenGroups(
  this: void,
  relationship: number,
  group1: number | string,
  group2: number | string
): void;

/**
 * Sets the relationship group affects wanted level.
 *
 * Native `0x72B764C3DFEE0542`. Its name is unconfirmed.
 * @param group The relationship group. Takes a hash or a name.
 * @param p1 `true` or `false`. What it does is not known yet.
 */
declare function SetRelationshipGroupAffectsWantedLevel(
  this: void,
  group: number | string,
  p1: boolean
): void;

/**
 * Sets the script context flag.
 *
 * Native `0x0B980F3A6C922340`. Its name is unconfirmed.
 * @param flagIndex Which flag or flags to use. The values are not documented yet.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetScriptContextFlag(this: void, flagIndex: number, enabled: boolean): void;

/**
 * Sets the script control override flag.
 *
 * Native `0xE7B4FE10ADC1E3B8`. Its name is unconfirmed.
 * @param target The target. Its type is not known yet.
 * @param flagMask The flag mask. Its type is not known yet.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetScriptControlOverrideFlag(
  this: void,
  target: unknown,
  flagMask: unknown,
  enabled: boolean
): void;

/**
 * Sets the script placement key.
 *
 * Native `0x1739EA0648CE27FD`. Its name is unconfirmed.
 * @param script The script. Takes a number: a text name becomes 0.
 * @param placementKey The placement. Takes a number: a text name becomes 0.
 */
declare function SetScriptPlacementKey(this: void, script: number, placementKey: number): void;

/**
 * Sets the script with name hash as no longer needed.
 *
 * Native `0x9837C9E1AF8DC5EA`.
 * @param scriptHash The script. Takes a hash or a name.
 */
declare function SetScriptWithNameHashAsNoLongerNeeded(
  this: void,
  scriptHash: number | string
): void;

/**
 * Sets the show info card.
 *
 * Native `0x4C0C8FDC23977D64`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param showingInfoCard `true` or `false` for the option “showing info card”.
 */
declare function SetShowInfoCard(this: void, i0: number, showingInfoCard: boolean): void;

/**
 * Sets the siren bypass mp driver check.
 *
 * Native `0x04D0F85B323D4C0B`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetSirenBypassMpDriverCheck(
  this: void,
  vehicle: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the siren with no driver.
 *
 * Native `0x4691430DE010F97C`.
 * @param vehicle The vehicle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetSirenWithNoDriver(this: void, vehicle: AmericasmEntity, toggle: boolean): void;

/**
 * Sets the skidmark range scale.
 *
 * Native `0xF0738B2F5AC37282`. Its name is unconfirmed.
 * @param scale Size factor: 1.0 is normal size.
 */
declare function SetSkidmarkRangeScale(this: void, scale: number): void;

/**
 * Sets the special ability type.
 *
 * Native `0x5FA523DCFF45CCC2`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param type Which type to use.
 */
declare function SetSpecialAbilityType(
  this: void,
  player: AmericasmEntity,
  i1: number,
  type: number
): void;

/**
 * Sets the special flight mode ratio.
 *
 * Native `0x097595D7B800F25D`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param ratio The ratio.
 */
declare function SetSpecialFlightModeRatio(
  this: void,
  vehicle: AmericasmEntity,
  ratio: number
): void;

/**
 * Sets the stamina depletion multiplier.
 *
 * Native `0x7A276DB410A5C2DD`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetStaminaDepletionMultiplier(this: void, ped: AmericasmEntity, f1: number): void;

/**
 * Sets the stamina recharge multiplier.
 *
 * Native `0xC5754B5BCBA36066`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param f1 Decimal number. What it does is not known yet.
 */
declare function SetStaminaRechargeMultiplier(this: void, ped: AmericasmEntity, f1: number): void;

/**
 * Sets the streamed texture dictionary as no longer needed.
 *
 * Native `0x089D534D7DCD0C82`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 */
declare function SetStreamedTxdAsNoLongerNeeded(this: void, any0: unknown): void;

/**
 * Sets the stunt jumps can trigger.
 *
 * Native `0x58B086DFD377A745`. Its name is unconfirmed.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetStuntJumpsCanTrigger(this: void, toggle: boolean): void;

/**
 * Sets the this script can be paused.
 *
 * Native `0x860915E7CDEAC891`.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetThisScriptCanBePaused(this: void, toggle: boolean): void;

/**
 * Sets the this thread priority.
 *
 * Native `0x0D120D5EBD49A211`.
 * @param priority The priority.
 */
declare function SetThisThreadPriority(this: void, priority: number): void;

/**
 * Sets the tracked point info.
 *
 * Native `0xBFB2B0D309025C2B`.
 * @param point Id of the tracked point.
 * @param coords Position in the world.
 * @param radius Radius in metres.
 */
declare function SetTrackedPointInfo(
  this: void,
  point: number,
  coords: vector3,
  radius: number
): void;

/**
 * Sets the transform rate for animation.
 *
 * Native `0x99464807E038E5FF`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param transformRate Speed of the change.
 */
declare function SetTransformRateForAnimation(
  this: void,
  vehicle: AmericasmEntity,
  transformRate: number
): void;

/**
 * Sets the transport config flag.
 *
 * Native `0xD9CCAFF54577E7DE`.
 * @param transportEntity The transport the seats belong to.
 * @param flagId Which flag or flags to use. The values are not documented yet.
 * @param value `true` to turn it on, `false` to turn it off.
 */
declare function SetTransportConfigFlag(
  this: void,
  transportEntity: AmericasmEntity,
  flagId: number,
  value: boolean
): void;

/**
 * Sets the volume position.
 *
 * Native `0x9EA3CC21ABE47A89`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param pos Position in the world.
 */
declare function SetVolumeCoords(this: void, volume: number, pos: vector3): boolean;

/**
 * Sets the volume rotation.
 *
 * Native `0xE4A90FBE5F830E4D`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param rot Rotation in degrees around each axis.
 */
declare function SetVolumeRotation(this: void, volume: number, rot: vector3): boolean;

/**
 * Sets the volume scale.
 *
 * Native `0x3BF81DC25B916742`.
 * @param volume Id of the volume (a 3D area made by a script).
 * @param scale Size along each axis.
 */
declare function SetVolumeScale(this: void, volume: number, scale: vector3): boolean;

/**
 * Sets the wait for collisions before probe.
 *
 * Native `0xC556D3E2BE065033`. Its name is unconfirmed.
 * @param entity The entity: a ped, vehicle or object.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function SetWaitForCollisionsBeforeProbe(
  this: void,
  entity: AmericasmEntity,
  toggle: boolean
): void;

/**
 * Sets the wanted level difficulty.
 *
 * Native `0x6A7ECA88BD1256CE`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param difficulty The difficulty.
 */
declare function SetWantedLevelDifficulty(
  this: void,
  player: AmericasmEntity,
  difficulty: number
): void;

/**
 * Sets the waypoint off.
 *
 * Native `0xFDF2CBC60573BE17`.
 */
declare function SetWaypointOff(this: void): void;

/**
 * Sets the wheelie enabled.
 *
 * Native `0x8FB505306D7A104C`. Its name is unconfirmed.
 * @param vehicle The vehicle.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function SetWheelieEnabled(this: void, vehicle: AmericasmEntity, enabled: boolean): void;

/**
 * Should use metric measurements? Returns `true` or `false`.
 *
 * Native `0xFCB571B66B36854D`. Its name is unconfirmed.
 */
declare function ShouldUseMetricMeasurements(this: void): boolean;

/**
 * Should use metric measurements 2? Returns `true` or `false`.
 *
 * Native `0x45ADEEF5A743238A`. Its name is unconfirmed.
 */
declare function ShouldUseMetricMeasurements_2(this: void): boolean;

/**
 * Should use metric temperature? Returns `true` or `false`.
 *
 * Native `0x8A4554B000B550CD`. Its name is unconfirmed.
 */
declare function ShouldUseMetricTemperature(this: void): boolean;

/**
 * Should use metric weight? Returns `true` or `false`.
 *
 * Native `0x1247A15D70DBEA80`. Its name is unconfirmed.
 */
declare function ShouldUseMetricWeight(this: void): boolean;

/**
 * Simulated route create.
 *
 * Native `0x547C02B702A44CA5`. Its name is unconfirmed.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 */
declare function SimulatedRouteCreate(this: void, vec0: vector3, vec1: vector3): number;

/**
 * Simulated route delete.
 *
 * Native `0x04D9119AB6F82F1B`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function SimulatedRouteDelete(this: void, p0: number): void;

/**
 * Simulated route exists.
 *
 * Native `0x7280A1F49A57E694`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function SimulatedRouteExists(this: void, p0: number): boolean;

/**
 * Simulated route get eta.
 *
 * Native `0x6111FBB121476EE9`. Its name is unconfirmed.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function SimulatedRouteGetEta(this: void, p0: number): number;

/**
 * Simulated route is loaded.
 *
 * Native `0xC3486628DBF6EAFB`.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function SimulatedRouteIsLoaded(this: void, p0: number): boolean;

/**
 * Skip to next scripted conversation line.
 *
 * Native `0x859E14FF699C0194`.
 * @param p0 Whole number. What it does is not known yet.
 */
declare function SkipToNextScriptedConversationLine(this: void, p0: number): void;

/**
 * Spawnpoints cancel search.
 *
 * Native `0x6B8D5607011B5ABA`.
 */
declare function SpawnpointsCancelSearch(this: void): void;

/**
 * Spawnpoints get num search results.
 *
 * Native `0x73BB503D59CA3EE4`.
 */
declare function SpawnpointsGetNumSearchResults(this: void): number;

/**
 * Spawnpoints get search result.
 *
 * Native `0x380A916FD7F381C5`.
 * @param randomInt Which search result to return.
 * @returns x: Vector. Its meaning is not known yet. y: Vector. Its meaning is not known yet. z:
 * Vector. Its meaning is not known yet.
 */
declare function SpawnpointsGetSearchResult(
  this: void,
  randomInt: number
): LuaMultiReturn<[x: vector3, y: vector3, z: vector3]>;

/**
 * Spawnpoints is search active.
 *
 * Native `0x69FFE0A1C398AF96`.
 */
declare function SpawnpointsIsSearchActive(this: void): boolean;

/**
 * Spawnpoints is search complete.
 *
 * Native `0xCD5AC2445A790414`.
 */
declare function SpawnpointsIsSearchComplete(this: void): boolean;

/**
 * Spawnpoints is search failed.
 *
 * Native `0x57F5E86D0BBA2172`.
 */
declare function SpawnpointsIsSearchFailed(this: void): boolean;

/**
 * Spawnpoints start search.
 *
 * Native `0x6F52AD9BD206FC73`.
 * @param coords Position in the world.
 * @param width Width in metres.
 * @param p4 Decimal number. What it does is not known yet.
 * @param spawnpointsFlag Options, as bits.
 * @param p6 Decimal number. What it does is not known yet.
 * @param duration How long it lasts, normally in milliseconds.
 * @param f6 Decimal number. What it does is not known yet.
 * @param p8 Decimal number. What it does is not known yet.
 */
declare function SpawnpointsStartSearch(
  this: void,
  coords: vector3,
  width: number,
  p4: number,
  spawnpointsFlag: number,
  p6: number,
  duration: number,
  f6: number,
  p8: number
): void;

/**
 * Special ability set activate.
 *
 * Native `0xD4EA5753445EBFF9`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function SpecialAbilitySetActivate(this: void, player: AmericasmEntity, i1: number): void;

/**
 * Special ability set disabled.
 *
 * Native `0x10FE878A519C8447`. Its name is unconfirmed.
 * @param player The player's ped.
 * @param i1 Whole number. What it does is not known yet.
 * @param disabled `true` to turn it off, `false` to turn it on.
 */
declare function SpecialAbilitySetDisabled(
  this: void,
  player: AmericasmEntity,
  i1: number,
  disabled: boolean
): void;

/**
 * Start expensive synchronous shape test los probe.
 *
 * Native `0x5CE1AA79C886F927`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function StartExpensiveSynchronousShapeTestLosProbe(
  this: void,
  vec0: vector3,
  vec1: vector3,
  flags: number,
  entity: AmericasmEntity,
  p8: number
): number;

/**
 * Start petrol trail decals.
 *
 * Native `0xAFB0FFCEB90DB929`.
 * @param p0 Whole number. What it does is not known yet.
 * @param p1 Decimal number. What it does is not known yet.
 */
declare function StartPetrolTrailDecals(this: void, p0: number, p1: number): void;

/**
 * Start shape test box.
 *
 * Native `0x3BBFE2E701B99E9D`.
 * @param pos Position in the world.
 * @param dimensions Size along each axis.
 * @param rot Rotation in degrees around each axis.
 * @param rotationOrder Order the rotation axes are applied in.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entityToIgnore An entity the test leaves out.
 * @param options Options. The values are not documented yet.
 */
declare function StartShapeTestBox(
  this: void,
  pos: vector3,
  dimensions: vector3,
  rot: vector3,
  rotationOrder: number,
  flags: number,
  entityToIgnore: AmericasmEntity,
  options: number
): number;

/**
 * Start shape test capsule.
 *
 * Native `0x7075537FD7A862E4`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param radius Radius in metres.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p9 Whole number. What it does is not known yet.
 */
declare function StartShapeTestCapsule(
  this: void,
  vec0: vector3,
  vec1: vector3,
  radius: number,
  flags: number,
  entity: AmericasmEntity,
  p9: number
): number;

/**
 * Start shape test los probe.
 *
 * Native `0xC22B06F181160A27`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p8 Whole number. What it does is not known yet.
 */
declare function StartShapeTestLosProbe(
  this: void,
  vec0: vector3,
  vec1: vector3,
  flags: number,
  entity: AmericasmEntity,
  p8: number
): number;

/**
 * Start shape test swept sphere.
 *
 * Native `0xF608CDCF55A4837C`.
 * @param vec0 Position, direction or size: which one is not known yet.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param radius Radius in metres.
 * @param flags Which flag or flags to use. The values are not documented yet.
 * @param entity The entity: a ped, vehicle or object.
 * @param p9 Whole number. What it does is not known yet.
 */
declare function StartShapeTestSweptSphere(
  this: void,
  vec0: vector3,
  vec1: vector3,
  radius: number,
  flags: number,
  entity: AmericasmEntity,
  p9: number
): number;

/**
 * Stat id set bool.
 *
 * Native `0xCD98285EC4AEF8CA`.
 * @param value `true` to turn it on, `false` to turn it off.
 * @param p2 `true` or `false`. What it does is not known yet.
 */
declare function StatIdSetBool(this: void, value: boolean, p2: boolean): boolean;

/**
 * Stop all scripted conversions.
 *
 * Native `0x4877AC4CC9AA6EB7`. Its name is unconfirmed.
 * @param currentScriptOnly `true` to count only this script's conversations.
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function StopAllScriptedConversions(
  this: void,
  currentScriptOnly: boolean,
  arg1: boolean,
  arg2: boolean
): void;

/**
 * Stop bink movie.
 *
 * Native `0x2A7CF556B27DD496`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function StopBinkMovie(this: void, i0: number): void;

/**
 * Stop control shake.
 *
 * Native `0xA1732372C73E95CF`.
 * @param control Control index, 0 to 360.
 */
declare function StopControlShake(this: void, control: number): void;

/**
 * Stop rendering script cams using catch up.
 *
 * Native `0x30F1AEAC73838008`.
 * @param render `true` to show script cameras, `false` to go back to the game camera.
 * @param p1 Decimal number. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function StopRenderingScriptCamsUsingCatchUp(
  this: void,
  render: boolean,
  p1: number,
  p2: number,
  p3: boolean
): void;

/**
 * Stop scripted conversation.
 *
 * Native `0xACBAA14528621104`.
 * @param scene The scene.
 * @param arg1 `true` or `false`. What it does is not known yet.
 * @param arg2 `true` or `false`. What it does is not known yet.
 */
declare function StopScriptedConversation(
  this: void,
  scene: number,
  arg1: boolean,
  arg2: boolean
): number;

/**
 * Submit keyed script field reference.
 *
 * Native `0x329EE9EE5730DA8C`. Its name is unconfirmed.
 * @param fieldKey The field. Takes a number: a text name becomes 0.
 * @param fieldAddress The field address. Its type is not known yet.
 */
declare function SubmitKeyedScriptFieldReference(
  this: void,
  fieldKey: number,
  fieldAddress: unknown
): void;

/**
 * Suppress crime this frame.
 *
 * Native `0x2A828C7687AE881B`.
 * @param player The player's ped.
 * @param crimeType The crime. Takes a hash or a name.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 * @param p4 Whole number. What it does is not known yet.
 */
declare function SuppressCrimeThisFrame(
  this: void,
  player: AmericasmEntity,
  crimeType: number | string,
  p2: number,
  p3: number,
  p4: number
): void;

/**
 * Suppress shocking events next frame.
 *
 * Native `0xB1B1B1967B66B052`.
 */
declare function SuppressShockingEventsNextFrame(this: void): void;

/**
 * Terminate thread.
 *
 * Native `0xBF15E5AD7812AD51`.
 * @param threadId The thread id.
 */
declare function TerminateThread(this: void, threadId: number): void;

/**
 * Try get context placement by keys.
 *
 * Native `0x530F84B8F3334ACC`. Its name is unconfirmed.
 * @param placementKey The placement. Takes a number: a text name becomes 0.
 * @param sectionKey The section. Takes a number: a text name becomes 0. The game's scripts pass the
 * hash of `intro`, `main`, `global`.
 * @param position The position. Its type is not known yet.
 * @param rotation The rotation. Its type is not known yet.
 */
declare function TryGetContextPlacementByKeys(
  this: void,
  placementKey: number,
  sectionKey: number,
  position: unknown,
  rotation: unknown
): boolean;

/**
 * Ui3dscene clear patched data.
 *
 * Native `0x7FD1CCEAE434BF6D`. Its name is unconfirmed.
 */
declare function Ui3dsceneClearPatchedData(this: void): void;

/**
 * Uilog clear cached objective.
 *
 * Native `0xD884BE07200F2BE8`. Its name is unconfirmed.
 */
declare function UilogClearCachedObjective(this: void): void;

/**
 * Uilog print cached objective.
 *
 * Native `0x2138E9FF1666FAAD`. Its name is unconfirmed.
 * @param durationMs Time in milliseconds.
 */
declare function UilogPrintCachedObjective(this: void, durationMs: number): void;

/**
 * UI prompt clear horizontal orientation.
 *
 * Native `0xBEBD6CD59F6ACA73`. Its name is unconfirmed.
 * @param id The id.
 */
declare function UiPromptClearHorizontalOrientation(this: void, id: number): void;

/**
 * UI prompt context set point.
 *
 * Native `0xD3C7B04C517B3A11`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param coords Position in the world.
 */
declare function UiPromptContextSetPoint(this: void, prompt: number, coords: vector3): void;

/**
 * UI prompt context set radius.
 *
 * Native `0x48835B97F38E7FFE`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param radius Radius in metres.
 */
declare function UiPromptContextSetRadius(this: void, prompt: number, radius: number): void;

/**
 * UI prompt context set volume.
 *
 * Native `0x998BDC41B2EF8BF9`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param volume The volume (a 3D area made by a script).
 */
declare function UiPromptContextSetVolume(
  this: void,
  prompt: number,
  volume: AmericasmEntity
): void;

/**
 * UI prompt delete.
 *
 * Native `0xB2EC30A6FF121772`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptDelete(this: void, prompt: number): void;

/**
 * UI prompt has hold mode completed.
 *
 * Native `0xBF10F9E81F09A0F9`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptHasHoldModeCompleted(this: void, prompt: number): boolean;

/**
 * UI prompt is enabled.
 *
 * Native `0x4A7480D7F2FF1220`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptIsEnabled(this: void, prompt: number): boolean;

/**
 * UI prompt is just pressed.
 *
 * Native `0xE2C0533AD878339E`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptIsJustPressed(this: void, prompt: number): boolean;

/**
 * UI prompt is pressed.
 *
 * Native `0xFF799680DE19F1DC`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptIsPressed(this: void, prompt: number): boolean;

/**
 * UI prompt is valid.
 *
 * Native `0x22EA7656CB8B9604`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptIsValid(this: void, prompt: number): boolean;

/**
 * UI prompt register begin.
 *
 * Native `0xA5AE6BE6FB06821B`. Its name is unconfirmed.
 * @returns Handle of a button prompt.
 */
declare function UiPromptRegisterBegin(this: void): number;

/**
 * UI prompt register end.
 *
 * Native `0x5DD527460855D969`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptRegisterEnd(this: void, prompt: number): void;

/**
 * UI prompt set allowed action.
 *
 * Native `0x7C34F150A9A3E31E`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param action The action. Takes a hash or a name.
 */
declare function UiPromptSetAllowedAction(
  this: void,
  prompt: number,
  action: number | string
): void;

/**
 * UI prompt set attribute.
 *
 * Native `0x1D1E7FC0A9F1892A`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param attribute Which attribute to use.
 * @param enabled `true` to turn it on, `false` to turn it off.
 */
declare function UiPromptSetAttribute(
  this: void,
  prompt: number,
  attribute: number,
  enabled: boolean
): void;

/**
 * UI prompt set control action.
 *
 * Native `0x6B5F7DA74ACAD48B`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param action The action. Takes a hash or a name.
 */
declare function UiPromptSetControlAction(
  this: void,
  prompt: number,
  action: number | string
): number;

/**
 * UI prompt set enabled.
 *
 * Native `0xC59CF2DE75F04B2F`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function UiPromptSetEnabled(this: void, prompt: number, toggle: boolean): void;

/**
 * UI prompt set hold auto fill mode.
 *
 * Native `0xC83EBA29C316CD18`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param autoFillTimeMs How long the prompt takes to fill, in milliseconds.
 * @param holdTimeMs How long the button must be held, in milliseconds.
 */
declare function UiPromptSetHoldAutoFillMode(
  this: void,
  prompt: number,
  autoFillTimeMs: number,
  holdTimeMs: number
): void;

/**
 * UI prompt set hold indefinitely mode.
 *
 * Native `0x14D07D2E15A330B1`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptSetHoldIndefinitelyMode(this: void, prompt: number): void;

/**
 * UI prompt set mash auto fill mode.
 *
 * Native `0x833997FE93C6A782`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param autoFillTimeMs How long the prompt takes to fill, in milliseconds.
 * @param mashes How many button presses are needed.
 */
declare function UiPromptSetMashAutoFillMode(
  this: void,
  prompt: number,
  autoFillTimeMs: number,
  mashes: number
): void;

/**
 * UI prompt set mash indefinitely mode.
 *
 * Native `0xED8D8D8B8499176C`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 */
declare function UiPromptSetMashIndefinitelyMode(this: void, prompt: number): void;

/**
 * UI prompt set mash manual mode.
 *
 * Native `0x742C3E39CD208D62`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param p1 Decimal number. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function UiPromptSetMashManualMode(
  this: void,
  prompt: number,
  p1: number,
  p2: number,
  p3: number,
  p4: number
): void;

/**
 * UI prompt set mash manual mode decay speed.
 *
 * Native `0x80464BCE82C6C3DB`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param speed How fast to move.
 */
declare function UiPromptSetMashManualModeDecaySpeed(
  this: void,
  prompt: number,
  speed: number
): void;

/**
 * UI prompt set mash manual mode increase per press.
 *
 * Native `0x9FC957AA5F2E2863`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param rate How much each press adds.
 */
declare function UiPromptSetMashManualModeIncreasePerPress(
  this: void,
  prompt: number,
  rate: number
): void;

/**
 * UI prompt set mash manual mode pressed growth speed.
 *
 * Native `0x67A7D3D6A9244D90`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param speed How fast to move.
 */
declare function UiPromptSetMashManualModePressedGrowthSpeed(
  this: void,
  prompt: number,
  speed: number
): void;

/**
 * UI prompt set mash mode.
 *
 * Native `0xF8E3808E209BDC40`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param mashes How many button presses are needed.
 */
declare function UiPromptSetMashMode(this: void, prompt: number, mashes: number): void;

/**
 * UI prompt set mash with resistance mode.
 *
 * Native `0xA105860A32E4200E`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param mashes How many button presses are needed.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 */
declare function UiPromptSetMashWithResistanceMode(
  this: void,
  prompt: number,
  mashes: number,
  p2: number,
  p3: number
): void;

/**
 * UI prompt set pressed timed mode.
 *
 * Native `0xAE2ABD89EB8C2C50`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param depletionTimeMs How long the timer takes to run out, in milliseconds.
 */
declare function UiPromptSetPressedTimedMode(
  this: void,
  prompt: number,
  depletionTimeMs: number
): void;

/**
 * UI prompt set priority.
 *
 * Native `0x2F2E9D7635DB0AD7`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param priority The priority.
 */
declare function UiPromptSetPriority(this: void, prompt: number, priority: number): void;

/**
 * UI prompt set register horizontal orientation.
 *
 * Native `0x14DD376A26BA6EA8`. Its name is unconfirmed.
 */
declare function UiPromptSetRegisterHorizontalOrientation(this: void): number;

/**
 * UI prompt set rotate mode.
 *
 * Native `0x04C2DA7E85418F6A`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param p1 Decimal number. What it does is not known yet.
 * @param counterclockwise Turn direction of the prompt.
 */
declare function UiPromptSetRotateMode(
  this: void,
  prompt: number,
  p1: number,
  counterclockwise: number
): void;

/**
 * UI prompt set standard mode.
 *
 * Native `0x66888BE43399A986`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param releaseMode Which mode to use.
 */
declare function UiPromptSetStandardMode(this: void, prompt: number, releaseMode: number): void;

/**
 * UI prompt set transport mode.
 *
 * Native `0x38C599AA7891B5CA`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param mode Which mode to use.
 */
declare function UiPromptSetTransportMode(this: void, prompt: number, mode: number): void;

/**
 * UI prompt set type.
 *
 * Native `0x6406DC4E0B5A3BAF`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param type Which type to use.
 */
declare function UiPromptSetType(this: void, prompt: number, type: number): void;

/**
 * UI prompt set urgent pulsing enabled.
 *
 * Native `0xF70580D33A0BD711`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function UiPromptSetUrgentPulsingEnabled(this: void, prompt: number, toggle: boolean): void;

/**
 * UI prompt set visible.
 *
 * Native `0x021F8A118EDEA533`. Its name is unconfirmed.
 * @param prompt The button prompt's handle.
 * @param toggle `true` to turn it on, `false` to turn it off.
 */
declare function UiPromptSetVisible(this: void, prompt: number, toggle: boolean): void;

/**
 * Unload camera data dictionary.
 *
 * Native `0x6C6C9CD486741BC3`. Its name is unconfirmed.
 * @param cameraDictionary The camera dictionary. Takes a number: a text name becomes 0.
 */
declare function UnloadCameraDataDict(this: void, cameraDictionary: number): void;

/**
 * Unlock is lootable.
 *
 * Native `0xF99FAF219940E681`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param unlockHash The unlock. Takes a hash or a name.
 */
declare function UnlockIsLootable(this: void, i0: number, unlockHash: number | string): boolean;

/**
 * Unlock is new.
 *
 * Native `0x855B62159BBE9945`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 * @param unlockHash The unlock. Takes a hash or a name.
 */
declare function UnlockIsNew(this: void, i0: number, unlockHash: number | string): boolean;

/**
 * Unlock is unlocked.
 *
 * Native `0x49FBF18A3B499F38`.
 * @param unlockHash The unlock. Takes a hash or a name. The game's scripts use
 * `unlock_flow_story000_story_complete`.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function UnlockIsUnlocked(this: void, unlockHash: number | string, i1: number): boolean;

/**
 * Unlock is visible.
 *
 * Native `0x8A50F6947A775EB4`.
 * @param unlockHash The unlock. Takes a hash or a name. The game's scripts use
 * `vehiclepreset_dominatorbuggy_pv_preset1`, `vehiclepreset_elegy_pv_preset1`.
 * @param i1 Whole number. What it does is not known yet.
 */
declare function UnlockIsVisible(this: void, unlockHash: number | string, i1: number): boolean;

/**
 * Unlock mission news story.
 *
 * Native `0xDB74D23E4E9A5483`.
 * @param newsStory The news story.
 */
declare function UnlockMissionNewsStory(this: void, newsStory: number): void;

/**
 * Unreserve ambient peds.
 *
 * Native `0x859AE38E82B18F59`. Its name is unconfirmed.
 * @param numPeds Number of peds.
 */
declare function UnreserveAmbientPeds(this: void, numPeds: number): void;

/**
 * Use footstep script sweeteners.
 *
 * Native `0xAE2EBD5AE0226149`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param p1 Whole number. What it does is not known yet.
 * @param hash What to use, by name. Takes a hash or a name.
 */
declare function UseFootstepScriptSweeteners(
  this: void,
  ped: AmericasmEntity,
  p1: number,
  hash: number | string
): void;

/**
 * Use waypoint recording as assisted movement route.
 *
 * Native `0x94EF6A4AA5CAC471`.
 * @param waypointRecording The waypoint recording.
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 Decimal number. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param b4 `true` or `false`. What it does is not known yet.
 * @param b5 `true` or `false`. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function UseWaypointRecordingAsAssistedMovementRoute(
  this: void,
  waypointRecording: number,
  p1: boolean,
  p2: number,
  p3: number,
  b4: boolean,
  b5: boolean,
  p4: boolean
): void;

/**
 * Charge special ability.
 *
 * Native `0x8C63A2329E25363C`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 * @param abilityType Which special ability to use.
 * @param amount The amount.
 * @param flagA `true` or `false` for the option “flag a”.
 * @param flagB `true` or `false` for the option “flag b”.
 */
declare function ViChargeSpecialAbility(
  this: void,
  ped: AmericasmEntity,
  abilityType: number,
  amount: number,
  flagA: boolean,
  flagB: boolean
): void;

/**
 * Create prop async.
 *
 * Native `0x38DF8677F06E106C`. Its name is unconfirmed.
 * @param model The model. Takes a number: a text name becomes 0.
 * @param vec1 Position, direction or size: which one is not known yet.
 * @param vec2 Position, direction or size: which one is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 * @param cancellationToken The cancellation token. Its type is not known yet.
 * @param taskType Number of the task type to look for.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreatePropAsync(
  this: void,
  model: number,
  vec1: vector3,
  vec2: vector3,
  p3: boolean,
  cancellationToken: unknown,
  taskType: number
): number;

/**
 * Create world item async.
 *
 * Native `0x369B62E9F091CA37`. Its name is unconfirmed.
 * @param any0 Neither its type nor its purpose is known yet.
 * @param any1 Neither its type nor its purpose is known yet.
 * @param any2 Neither its type nor its purpose is known yet.
 * @param any3 Neither its type nor its purpose is known yet.
 * @param any4 Neither its type nor its purpose is known yet.
 * @param any5 Neither its type nor its purpose is known yet.
 * @param any6 Neither its type nor its purpose is known yet.
 * @param any7 Neither its type nor its purpose is known yet.
 * @param any8 Neither its type nor its purpose is known yet.
 * @param any9 Neither its type nor its purpose is known yet.
 * @param any10 Neither its type nor its purpose is known yet.
 * @param any11 Neither its type nor its purpose is known yet.
 * @param any12 Neither its type nor its purpose is known yet.
 * @param any13 Neither its type nor its purpose is known yet.
 * @param any14 Neither its type nor its purpose is known yet.
 * @param any15 Neither its type nor its purpose is known yet.
 * @param any16 Neither its type nor its purpose is known yet.
 * @param any17 Neither its type nor its purpose is known yet.
 * @param any18 Neither its type nor its purpose is known yet.
 * @param i19 Whole number. What it does is not known yet.
 * @returns The meaning of this value is not known yet.
 */
declare function ViCreateWorldItemAsync(
  this: void,
  any0: unknown,
  any1: unknown,
  any2: unknown,
  any3: unknown,
  any4: unknown,
  any5: unknown,
  any6: unknown,
  any7: unknown,
  any8: unknown,
  any9: unknown,
  any10: unknown,
  any11: unknown,
  any12: unknown,
  any13: unknown,
  any14: unknown,
  any15: unknown,
  any16: unknown,
  any17: unknown,
  any18: unknown,
  i19: number
): number;

/**
 * Gets the bink movie state.
 *
 * Native `0x0435B9DE747F9CE2`. Its name is unconfirmed.
 * @param i0 Whole number. What it does is not known yet.
 */
declare function ViGetBinkMovieState(this: void, i0: number): number;

/**
 * Gets the persistent character character hash.
 *
 * Native `0xE14D40F7F7B2B95D`.
 * @param persChar The persistent character.
 */
declare function ViGetPerscharCharacterHash(this: void, persChar: AmericasmEntity): number;

/**
 * Gets the persistent character.
 *
 * Native `0xCFF4391AEED220A9`.
 * @param characterHash The persistent character. Takes a hash or a name. The game's scripts use
 * `player_lucia`, `player_jason`, `ek_ky_42_liquor_store_clerk_1`.
 * @returns Handle of an entity.
 */
declare function ViGetPersistentCharacter(
  this: void,
  characterHash: number | string
): AmericasmEntity;

/**
 * Gets the script array by name.
 *
 * Native `0x131BB29DFA1DB33C`.
 * @param nameHash The name. Takes a hash or a name.
 * @returns The meaning of this value is not known yet.
 */
declare function ViGetScriptArrayByName(this: void, nameHash: number | string): number;

/**
 * Gets the script array element by name.
 *
 * Native `0xA74F3E653F07CF97`.
 * @param nameHash The name. Takes a hash or a name.
 * @param index Which entry to use.
 */
declare function ViGetScriptArrayElementByName(
  this: void,
  nameHash: number | string,
  index: number
): number;

/**
 * Gets the script array length by name.
 *
 * Native `0xD7871DF8F0309F1A`.
 * @param nameHash The name. Takes a hash or a name.
 */
declare function ViGetScriptArrayLengthByName(this: void, nameHash: number | string): number;

/**
 * Gets the script index by name.
 *
 * Native `0x56681708268EE031`.
 * @param nameHash The name. Takes a hash or a name.
 */
declare function ViGetScriptIndexByName(this: void, nameHash: number | string): number;

/**
 * Gets the script persistent character by name.
 *
 * Native `0x3A50DE2EA1CAA9DD`.
 * @param nameHash The name. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function ViGetScriptPerscharByName(this: void, nameHash: number | string): AmericasmEntity;

/**
 * Gets the script prop by name.
 *
 * Native `0x50B831D1E99F53A5`.
 * @param nameHash The name. Takes a hash or a name.
 * @returns Handle of an entity.
 */
declare function ViGetScriptPropByName(this: void, nameHash: number | string): AmericasmEntity;

/**
 * Notify script field changed.
 *
 * Native `0x635B9DBEC306DF1D`. Its name is unconfirmed.
 * @param fieldAddress The field address. Its type is not known yet.
 */
declare function ViNotifyScriptFieldChanged(this: void, fieldAddress: unknown): void;

/**
 * Release mixer scene.
 *
 * Native `0xEA1371159A8FA03D`. Its name is unconfirmed.
 * @param mixerScene The mixer scene.
 */
declare function ViReleaseMixerScene(this: void, mixerScene: number): void;

/**
 * Release mixer scene set.
 *
 * Native `0xDD9CFCED8AC3AD81`. Its name is unconfirmed.
 * @param mixerSceneSet The mixer scene set.
 */
declare function ViReleaseMixerSceneSet(this: void, mixerSceneSet: number): void;

/**
 * Release prop set.
 *
 * Native `0x91076E7ED67819C1`. Its name is unconfirmed.
 * @param propSet The prop set.
 */
declare function ViReleasePropSet(this: void, propSet: number): void;

/**
 * Sets the script prop by name.
 *
 * Native `0x81A8462CE17BB2C0`. Its name is unconfirmed.
 * @param nameHash The name. Takes a hash or a name.
 * @param prop The prop.
 */
declare function ViSetScriptPropByName(
  this: void,
  nameHash: number | string,
  prop: AmericasmEntity
): boolean;

/**
 * Wash decals in range.
 *
 * Native `0xA46CA2766B1A6B7D`. Its name is unconfirmed.
 * @param coords Position in the world.
 * @param range Distance in metres.
 * @param p4 Decimal number. What it does is not known yet.
 */
declare function WashDecalsInRange(this: void, coords: vector3, range: number, p4: number): void;

/**
 * Waypoint playback get is aiming.
 *
 * Native `0xF2C2773992B8F9D5`. Its name is unconfirmed.
 * @param ped The ped (a person or animal).
 */
declare function WaypointPlaybackGetIsAiming(this: void, ped: AmericasmEntity): boolean;

/**
 * Waypoint playback get is paused.
 *
 * Native `0x2BC0FE348FEC8A58`.
 * @param ped The ped (a person or animal).
 */
declare function WaypointPlaybackGetIsPaused(this: void, ped: AmericasmEntity): boolean;

/**
 * Waypoint playback override speed.
 *
 * Native `0x0587717A8282D4B8`.
 * @param ped The ped (a person or animal).
 * @param speed How fast to move.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 Decimal number. What it does is not known yet.
 * @param p4 `true` or `false`. What it does is not known yet.
 */
declare function WaypointPlaybackOverrideSpeed(
  this: void,
  ped: AmericasmEntity,
  speed: number,
  p2: boolean,
  p3: number,
  p4: boolean
): void;

/**
 * Waypoint playback pause.
 *
 * Native `0x55F9012AF0CBDAB9`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 `true` or `false`. What it does is not known yet.
 * @param p3 `true` or `false`. What it does is not known yet.
 */
declare function WaypointPlaybackPause(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: boolean,
  p3: boolean
): void;

/**
 * Waypoint playback resume.
 *
 * Native `0xB3AB82D2DBB08F37`.
 * @param ped The ped (a person or animal).
 * @param p1 `true` or `false`. What it does is not known yet.
 * @param p2 Whole number. What it does is not known yet.
 * @param p3 Whole number. What it does is not known yet.
 */
declare function WaypointPlaybackResume(
  this: void,
  ped: AmericasmEntity,
  p1: boolean,
  p2: number,
  p3: number
): void;

/**
 * Waypoint playback start shooting at position.
 *
 * Native `0x3362498EFA85DA30`.
 * @param ped The ped (a person or animal).
 * @param coords Position in the world.
 * @param p4 `true` or `false`. What it does is not known yet.
 * @param firingPattern How the ped fires, for example in bursts. Takes a hash or a name.
 * @param f4 Decimal number. What it does is not known yet.
 */
declare function WaypointPlaybackStartShootingAtCoord(
  this: void,
  ped: AmericasmEntity,
  coords: vector3,
  p4: boolean,
  firingPattern: number | string,
  f4: number
): void;

/**
 * Waypoint playback stop aiming or shooting.
 *
 * Native `0x14471D15B8105FBF`.
 * @param ped The ped (a person or animal).
 */
declare function WaypointPlaybackStopAimingOrShooting(this: void, ped: AmericasmEntity): void;

/**
 * Waypoint playback use default speed.
 *
 * Native `0x4ED2F7FF9A6627CB`.
 * @param ped The ped (a person or animal).
 */
declare function WaypointPlaybackUseDefaultSpeed(this: void, ped: AmericasmEntity): void;

/**
 * Waypoint recording get closest waypoint.
 *
 * Native `0xF7E0789049D65D67`.
 * @param name The name. Takes a number: a text name becomes 0.
 * @param coords Position in the world.
 * @param startIndex First entry to look at.
 * @param count How many entries to look at.
 * @returns point: The point.
 */
declare function WaypointRecordingGetClosestWaypoint(
  this: void,
  name: number,
  coords: vector3,
  startIndex: number,
  count: number
): LuaMultiReturn<[result: boolean, point: number]>;

/**
 * Waypoint recording get position.
 *
 * Native `0xA36F4C9ED04768BF`.
 * @param name The name. Takes a number: a text name becomes 0.
 * @param point Id of the tracked point.
 * @returns coord: The position.
 */
declare function WaypointRecordingGetCoord(
  this: void,
  name: number,
  point: number
): LuaMultiReturn<[result: boolean, coord: vector3]>;

/**
 * Waypoint recording get num points.
 *
 * Native `0xFE5F8DCBACBCACD3`.
 * @param name The name. Takes a number: a text name becomes 0.
 * @returns points: The points.
 */
declare function WaypointRecordingGetNumPoints(
  this: void,
  name: number
): LuaMultiReturn<[result: boolean, points: number]>;

/**
 * Waypoint recording get speed at point.
 *
 * Native `0x43CC5356FFA9DD51`.
 * @param name The name. Takes a number: a text name becomes 0.
 * @param point Id of the tracked point.
 */
declare function WaypointRecordingGetSpeedAtPoint(this: void, name: number, point: number): number;
