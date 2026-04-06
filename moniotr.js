const si = require('systeminformation');

async function lerHardware() {
    try {
        const cpu = await si.cpu();
        const mem = await si.mem();
        const os = await si.osInfo();
        const gpu = await si.graphics();
        
        console.log("=== ESPECIFICAÇÕES DO PC ===");
        console.log(`Sistema: ${os.distro} ${os.release}`);
        console.log(`CPU: ${cpu.brand} @ ${cpu.speed}GHz`);
        console.log(`RAM Total: ${(mem.total / 1024 / 1024 / 1024).toFixed(2)} GB`);
        console.log(`GPU: ${gpu.controllers[0].model}`);

    } catch (e) {
        console.log("Erro ao ler dados: ", e);
    }
}

lerHardware();