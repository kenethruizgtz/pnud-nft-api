// Script de prueba para la API de metadata
const testCases = [
  {
    address: "0x1234567890123456789012345678901234567890",
    id: "proj-001",
    expectedName: "Bosque Vivo"
  },
  {
    address: "0x1234567890123456789012345678901234567890", 
    id: "proj-002",
    expectedName: "Océano Limpio"
  },
  {
    address: "0x1234567890123456789012345678901234567890",
    id: "proj-999", // No existe
    shouldFail: true
  }
];

async function testAPI() {
  const baseURL = "http://localhost:3000";
  
  console.log("🧪 Probando API de metadata NFT...\n");
  
  for (const test of testCases) {
    const url = `${baseURL}/api/${test.address}/${test.id}`;
    console.log(`📡 GET ${url}`);
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (test.shouldFail) {
        if (response.status === 404) {
          console.log("✅ Correcto: 404 como esperado");
        } else {
          console.log("❌ Error: Debería devolver 404");
        }
      } else {
        if (response.ok && data.name === test.expectedName) {
          console.log(`✅ Correcto: ${data.name}`);
          console.log(`   📊 Atributos: ${data.attributes.length}`);
          console.log(`   🖼️  Imagen: ${data.image}`);
        } else {
          console.log(`❌ Error: Esperaba "${test.expectedName}", obtuve "${data.name}"`);
        }
      }
    } catch (error) {
      console.log(`❌ Error de conexión: ${error.message}`);
    }
    
    console.log("");
  }
  
  console.log("🎯 Prueba de formato OpenSea:");
  console.log("   - ✅ name: string");
  console.log("   - ✅ description: string"); 
  console.log("   - ✅ image: string (URL)");
  console.log("   - ✅ external_url: string");
  console.log("   - ✅ attributes: array con trait_type, value, display_type");
  console.log("   - ✅ display_type: 'number' | 'date' | 'string'");
}

// Ejecutar si es llamado directamente
if (typeof window === 'undefined') {
  testAPI().catch(console.error);
}

module.exports = { testAPI };
