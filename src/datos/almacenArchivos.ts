interface RegistroArchivo {
  id: string
  archivo: File
}

const nombreBaseDatos = 'sgd-iemb-archivos'
const almacen = 'documentos'

function abrirBaseDatos(): Promise<IDBDatabase> {
  return new Promise((resolver, rechazar) => {
    const solicitud = indexedDB.open(nombreBaseDatos, 1)
    solicitud.onupgradeneeded = () => {
      const base = solicitud.result
      if (!base.objectStoreNames.contains(almacen)) base.createObjectStore(almacen, { keyPath: 'id' })
    }
    solicitud.onsuccess = () => resolver(solicitud.result)
    solicitud.onerror = () => rechazar(solicitud.error ?? new Error('No se pudo abrir el almacenamiento local de archivos.'))
  })
}

export async function guardarArchivoLocal(id: string, archivo: File): Promise<void> {
  const base = await abrirBaseDatos()
  await new Promise<void>((resolver, rechazar) => {
    const transaccion = base.transaction(almacen, 'readwrite')
    transaccion.objectStore(almacen).put({ id, archivo } satisfies RegistroArchivo)
    transaccion.oncomplete = () => resolver()
    transaccion.onerror = () => rechazar(transaccion.error ?? new Error('No se pudo guardar el archivo en este dispositivo.'))
    transaccion.onabort = () => rechazar(transaccion.error ?? new Error('Se interrumpió el guardado del archivo.'))
  })
  base.close()
}

export async function leerArchivoLocal(id: string): Promise<File | null> {
  const base = await abrirBaseDatos()
  const archivo = await new Promise<File | null>((resolver, rechazar) => {
    const solicitud = base.transaction(almacen, 'readonly').objectStore(almacen).get(id)
    solicitud.onsuccess = () => resolver((solicitud.result as RegistroArchivo | undefined)?.archivo ?? null)
    solicitud.onerror = () => rechazar(solicitud.error ?? new Error('No se pudo recuperar el archivo guardado.'))
  })
  base.close()
  return archivo
}
