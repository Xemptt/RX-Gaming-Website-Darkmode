import ServerProfile from "@/component/server-profile";
import { rlcraft } from "@/lib/servers";

export default function RLCraftProfile() {
    const modpackList = [
        "Lycanites Mobs (Custom Dangerous Creatures & Bosses)",
        "Ice and Fire: Dragons (Mythical Creatures & Forged Gear)",
        "Dynamic Surroundings (Immersive Audio & Visuals)",
        "RLTweaker2 (Core Pack Adjustments & Balancing)",
        "Better Survival (Additional Weapons & Enchantments)",
        "First Aid (Localized Body Part Damage System)",
        "Waystones (Teleportation Network Systems)"
    ];

    const bannedItemsList = [
        "lostinfinity_vampyreon_prime_boots",
        "lostinfinity_vampyreon_prime_leggings",
        "lostinfinity_vampyreon_prime_chestplate",
        "lostinfinity_vampyreon_prime_helmet",
        "avaritia_infinity_pickaxe",
        "adminweapons_air_admin_sword",
        "adminweapons_fire_admin_sword",
        "adminweapons_water_admin_sword",
        "adminweapons_admin_gun",
        "adminweapons_lightningstaff",
        "adminweapons_poisonous_dynamite",
        "adminweapons_fire_dynamite",
        "adminweapons_heal_dynamite",
        "adminweapons_nuclear_dynamite",
        "adminweapons_attractive_dynamite",
        "adminweapons_repulsive_dynamite",
        "adminweapons_highjump_dynamite",
        "adminweapons_glass_launcher",
        "adminweapons_glass_bomb",
        "adminweapons_kickstaff",
        "adminweapons_ban_hammer",
        "adminweapons_admin_rocket_launcher",
        "adminweapons_teleport_admin_sword",
        "adminweapons_extinguisher",
        "draconicevolution_reactor_core",
        "avaritia_infinity_shovel",
        "draconicevolution_celestial_manipulator",
        "chickenchunks_chunk_loader",
        "extrautils2_bagofholding",
        "chancecubes_chance_icosahedron",
        "chancecubes_compact_giant_chance_cube",
        "chancecubes_chance_cube",
        "draconicevolution_reactor_component",
        "draconicevolution_flow_gate",
        "draconicevolution_reactor_part",
        "icbmclassic_explosives",
        "cyclicmagic_battery_infinite",
        "draconicadditions_chaos_stabilizer_core",
        "weather2_weather_machine",
        "weather2_anemometer",
        "weather2_weather_deflector",
        "weather2_weather_forecast",
        "weather2_wind_vane",
        "weather2_tornado_siren_manual",
        "weather2_tornado_siren",
        "weather2_tornado_sensor",
        "weather2_weather_item",
        "mahoutsukai_mystic_staff",
        "twilightforest_uncrafting_table",
        "barrier",
        "inventorypets_chest_pet",
        "inventorypets_double_chest_pet"
    ];

    return <ServerProfile
      server={rlcraft}
      modpackUrl="https://www.curseforge.com/minecraft/modpacks/rlcraft"
      mods={modpackList}
      bannedItems={bannedItemsList}
    >
      <p>Welcome to the most dangerous modpack in Minecraft. RLCraft stands for Real Life or Realism Craft, heavily altering the game to feature hardcore survival systems, unforgiving temperature environments, localized body damage, and aggressive mythical beasts that will test your gaming skill to its absolute limit!</p>
    </ServerProfile>;
}
